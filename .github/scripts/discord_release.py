"""Post KXRN mod release announcements to the Discord #releases channel.

Runs in GitHub Actions (.github/workflows/discord-release.yml).
- push:  compares js/mods.js before and after the push and announces every
         released, visible mod whose version changed (or that was newly released).
- manual run (workflow_dispatch): SLUG announces that mod's current version;
         TEST=true marks the message as a connection test.

The webhook URL comes from the repository secret DISCORD_RELEASES_WEBHOOK.
Local check without posting:  python discord_release.py --dry-run --before <sha> --after <sha>
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

SITE = "https://kxrn.dev/"
REPO_RAW = "https://raw.githubusercontent.com/kxrn2012/mods"
COLOR = 0xE6E6E6
MAX_POSTS = 10  # a bulk data change should never flood the channel


def git_show(sha, path):
    try:
        return subprocess.run(["git", "show", f"{sha}:{path}"], check=True,
                              capture_output=True, text=True, encoding="utf-8").stdout
    except subprocess.CalledProcessError:
        return None


def parse_mods(text):
    if not text:
        return None
    return json.loads(text[text.index("["):text.rindex("]") + 1])


def parse_games(text):
    """{game id: (English name, Korean name)} from js/data.js."""
    return {gid: (name, ko) for gid, name, ko in re.findall(
        r"id:\s*'([\w-]+)',\s*name:\s*'([^']+)'(?:,\s*ko:\s*'([^']+)')?", text or "")}


def parse_ko(text):
    """Korean texts keyed by mod slug (js/mods.ko.js); changelog is {version: [notes]}."""
    if not text:
        return {}
    start = text.index("{", text.index("KXRN_KO"))
    return json.loads(text[start:text.rindex("}") + 1])


def is_public(mod):
    return mod and mod.get("status") == "released" and not mod.get("hidden")


def find_old(old_mods, mod):
    keys = {mod["slug"], *(mod.get("aliases") or [])}
    for m in old_mods:
        if m.get("slug") in keys:
            return m
    return None


def changes(old_mods, new_mods):
    out = []
    for mod in new_mods:
        if not is_public(mod):
            continue
        old = find_old(old_mods, mod)
        if not is_public(old):
            out.append(("New release", mod))
        elif str(old.get("version")) != str(mod.get("version")):
            out.append(("Update", mod))
    return out


def download_link(mod):
    dl = mod.get("download") or {}
    if dl.get("url"):
        return f"[{dl.get('source') or 'Download'}]({dl['url']})"
    if mod.get("nexus"):
        return f"[Nexus Mods]({mod['nexus']})"
    return None


KIND_KO = {"New release": "신규 출시", "Update": "업데이트", "Release": "배포"}


def build_embed(kind, mod, games, ko, sha, test=False):
    version = str(mod.get("version") or "")
    entry = next((c for c in mod.get("changelog") or []
                  if str(c.get("version")) == version), None)
    game_en, game_ko = games.get(mod.get("game"), (mod.get("game") or "", ""))
    ko_mod = ko.get(mod["slug"]) or {}
    ko_notes = (ko_mod.get("changelog") or {}).get(version) or []

    lines = [f"**{game_en}**"]
    if entry and entry.get("notes"):
        lines += [f"• {n}" for n in entry["notes"]]
    if game_ko or ko_notes:
        lines += ["", f"**{game_ko or game_en}**"]
        lines += [f"• {n}" for n in ko_notes]
    if test:
        lines += ["", "_Connection test. This message can be deleted._",
                  "_연결 테스트예요. 이 메시지는 지워도 돼요._"]
    page = f"{SITE}m/{mod['slug']}/"  # share page (tools/build_site.py) with this mod's preview card
    fields = [{"name": "Mod page · 모드 페이지",
               "value": f"[Details, requirements and install steps · 상세 정보와 설치 방법]({page})",
               "inline": False}]
    link = download_link(mod)
    if link:
        fields.append({"name": "Download · 다운로드", "value": link, "inline": False})
    embed = {
        "author": {"name": ("[TEST] " if test else "") + f"{kind} · {KIND_KO.get(kind, kind)}"},
        "title": f"{mod['title']} {version}".strip(),
        "url": page,
        "description": "\n".join(lines)[:4000],
        "color": COLOR,
        "fields": fields,
        "footer": {"text": "KXRN Mods"},
    }
    src = (mod.get("art") or {}).get("src")
    if src and not src.startswith("http"):
        embed["image"] = {"url": f"{REPO_RAW}/{sha}/{src}"}
    elif src:
        embed["image"] = {"url": src}
    return embed


def post(url, embed):
    body = json.dumps({"embeds": [embed], "allowed_mentions": {"parse": []}}).encode()
    req = urllib.request.Request(url, data=body, method="POST", headers={
        "Content-Type": "application/json",
        "User-Agent": "KXRN-release-notifier (https://kxrn.dev/, 1.0)",
    })
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30):
                return
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 2:
                time.sleep(float(e.headers.get("Retry-After") or 2) + 0.5)
                continue
            raise SystemExit(f"Discord webhook failed: HTTP {e.code} {e.read()[:300]!r}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--before", default=os.environ.get("BEFORE", ""))
    ap.add_argument("--after", default=os.environ.get("AFTER", "HEAD"))
    ap.add_argument("--slug", default=os.environ.get("SLUG", ""))
    ap.add_argument("--test", action="store_true", default=os.environ.get("TEST", "").lower() == "true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    after = a.after or "HEAD"
    new_mods = parse_mods(git_show(after, "js/mods.js")) or []
    games = parse_games(git_show(after, "js/data.js"))
    ko = parse_ko(git_show(after, "js/mods.ko.js"))
    manual = os.environ.get("EVENT") == "workflow_dispatch" or a.slug or a.test

    if manual:
        slug = a.slug.strip()
        mod = next((m for m in new_mods if m.get("slug") == slug), None) if slug else \
            next((m for m in new_mods if is_public(m)), None)
        if not mod:
            raise SystemExit(f"No mod with slug '{slug}'")
        todo = [("New release" if not slug else "Release", mod)]
    else:
        if not a.before or set(a.before) == {"0"}:
            print("No previous commit to compare with; nothing announced.")
            return
        old_mods = parse_mods(git_show(a.before, "js/mods.js"))
        if old_mods is None:
            print(f"js/mods.js not found at {a.before}; nothing announced.")
            return
        todo = changes(old_mods, new_mods)

    if not todo:
        print("No released mod changed version; nothing announced.")
        return
    if len(todo) > MAX_POSTS:
        print(f"{len(todo)} changes found; only the first {MAX_POSTS} are announced.")
        todo = todo[:MAX_POSTS]

    sha = subprocess.run(["git", "rev-parse", after], capture_output=True, text=True).stdout.strip() or "main"
    url = os.environ.get("DISCORD_WEBHOOK_URL", "")
    for kind, mod in todo:
        embed = build_embed(kind, mod, games, ko, sha, test=a.test)
        print(f"{kind}: {mod['slug']} {mod.get('version')}")
        if a.dry_run:
            print(json.dumps(embed, ensure_ascii=False, indent=2))
            continue
        if not url:
            raise SystemExit("DISCORD_RELEASES_WEBHOOK secret is not set.")
        post(url, embed)
        time.sleep(1)


if __name__ == "__main__":
    sys.exit(main())

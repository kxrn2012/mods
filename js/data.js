/*
 * KXRN — site settings and the game list.
 * Mods: js/mods.js + js/mods.ko.js (edited with admin.html). Nexus mod texts were checked 2026-12-03.
 */
window.KXRN = {
  site: {
    name: 'KXRN',
    links: {
      // `real: true` links open in a new tab (links checked against the CV-X launcher, 2026-12-08); the others only show a notice.
      discord:  { label: 'Discord',    url: 'https://discord.gg/C95UwpKAPz', real: true },
      youtube:  { label: 'YouTube',    url: 'https://www.youtube.com/@kxrn2012', real: true },
      github:   { label: 'GitHub',     url: 'https://github.com/kxrn2012', real: true },
      nexus:    { label: 'Nexus Mods', url: 'https://www.nexusmods.com/profile/kxrn/mods', real: true },
      kofi:     { label: 'Ko-fi',      url: 'https://ko-fi.com/kxrn2012', real: true }
    }
  },

  // Every game here gets a filter button on the Mods page, even before it has mods.
  // `ko`, `ja`, `zh` = the official name on those pages; Spanish uses the English name.
  games: [
    { id: 'cvx',  name: 'Resident Evil Code: Veronica X', ko: '바이오하자드 코드: 베로니카', ja: 'バイオハザード コード:ベロニカ', zh: '生化危机：代号维罗妮卡', abbr: 'CV-X' },
    { id: 're2',  name: 'Resident Evil 2',                ko: '바이오하자드 RE:2', ja: 'バイオハザード RE:2', zh: '生化危机2 重制版', abbr: 'RE2' },
    { id: 're3',  name: 'Resident Evil 3',                ko: '바이오하자드 RE:3', ja: 'バイオハザード RE:3', zh: '生化危机3 重制版', abbr: 'RE3' },
    { id: 're4',  name: 'Resident Evil 4',                ko: '바이오하자드 RE:4', ja: 'バイオハザード RE:4', zh: '生化危机4 重制版', abbr: 'RE4' },
    { id: 'rev2', name: 'Resident Evil Revelations 2',    ko: '바이오하자드 리벨레이션스 2', ja: 'バイオハザード リベレーションズ2', zh: '生化危机：启示录2', abbr: 'REV2' },
    { id: 're9',  name: 'Resident Evil Requiem',          ko: '바이오하자드 레퀴엠', ja: 'バイオハザード レクイエム', zh: '生化危机：安魂曲', abbr: 'Requiem' }
  ],

  // Mods are in js/mods.js (English) and js/mods.ko.js (Korean), written by admin.html.
  mods: []
};

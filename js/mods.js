/* KXRN mods (English text, images, links). Written by admin.html: edit mods there.
   Korean text: js/mods.ko.js. Featured order: js/featured.js. */
window.KXRN.mods = [
  {
    "slug": "re4-layout-control-fix",
    "title": "RE4 LAYOUT control fix",
    "heroTitle": "RE4 LAYOUT control fix",
    "game": "re9",
    "status": "released",
    "version": "1.1",
    "updated": "2026-12-25",
    "tagline": "RE4-style quick slots and item menu for Resident Evil Requiem.",
    "summary": "Two slots on Up, a movable light shortcut, a cross HUD for keyboard and mouse, and RE4 item menu order.",
    "description": [
      "RE4 LAYOUT control fix brings the quick slots and the item menu of Resident Evil Requiem closer to RE4 Remake.",
      "If you go back and forth between RE4 Remake and Requiem, the controls feel off right away. Up is reserved for the light, a direction does not always pick its first slot, and the item menu puts Register Shortcut above Equip. This mod changes those parts to work like RE4.",
      "Each part can be turned on or off separately in the REFramework menu. Extended quick slots and Edit context menu are on by default, but the item menu keeps its original order until you turn on Apply RE4 order or change the order in Manual editing. The optional parts are off until you turn them on. The mod menu follows the game language."
    ],
    "features": [
      {
        "title": "Extended Quick Slots",
        "text": "Up gets two slots like every other direction, and items can be assigned to both. The light can be moved to any of the 8 slots: open the inventory, press R3, the flashlight key or the mouse wheel button, then pick a slot. The light slot is remembered for each save."
      },
      {
        "title": "RE4-Style Quick Slot Input (optional)",
        "text": "On gamepad, the first press of a direction always picks its first slot. Press again while the quick slots are shown to switch between the two. On the Register Shortcut screen, the cursor moves one slot at a time."
      },
      {
        "title": "RE4-Style Cross HUD for Keyboard and Mouse (optional)",
        "text": "Shows the cross-shaped quick slots instead of the list, with the RE4 number key layout: 1 to 4 for the first slots, 5 to 8 for the second slots. Press a first slot key twice quickly to equip the item in its second slot."
      },
      {
        "title": "Edit Context Menu",
        "text": "Sorts the item menu in RE4 order or in your own order. Apply RE4 order sorts all 13 item categories at once, and Manual editing sets the order for each category. No command is added or removed."
      }
    ],
    "art": {
      "src": "assets/mods/re4-layout-control-fix/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/re4-layout-control-fix/01.jpg",
        "caption": "Extended Quick Slots: two slots on Up"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/02.gif",
        "caption": "Movable Light Shortcut: any of the 8 slots, assigned from the inventory"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/03.jpg",
        "caption": "Keyboard and mouse: list (vanilla) or cross HUD (optional)"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/04.jpg",
        "caption": "Edit Context Menu: RE4 order or your own (optional)"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/05.gif",
        "caption": "RE4-style quick slot input (gamepad, optional)"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/06.gif",
        "caption": "RE4-style quick slot input on the Register Shortcut screen (optional)"
      },
      {
        "src": "assets/mods/re4-layout-control-fix/07.jpg",
        "caption": "Default settings in the REFramework menu"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevilrequiem/mods/3523",
    "requirements": [
      "REFramework Nightly 01466"
    ],
    "install": [
      {
        "title": "Fluffy Mod Manager",
        "text": "Install the downloaded archive with Fluffy Mod Manager."
      },
      {
        "title": "Manual installation",
        "text": "Or extract the reframework folder from the archive into the Resident Evil Requiem game folder.",
        "code": "reframework/autorun/RE4_LAYOUT_control_fix.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.1",
        "date": "2026-12-25",
        "notes": [
          "Optimizations and improvements"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-12-25",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "veronica_reworked",
    "title": "Veronica RE:Worked",
    "heroTitle": "Veronica RE:Worked",
    "game": "cvx",
    "status": "released",
    "version": "v1.0",
    "updated": "2026-12-11",
    "tagline": "Play the classic Resident Evil Code: Veronica like a modern RE Engine Resident Evil!",
    "summary": "Play the PS2 Code: Veronica X in PCSX2 in a modern RE style, with its own launcher.",
    "description": [
      "Veronica RE:Worked is a mod that lets you play the PS2 version of Resident Evil Code: Veronica X in PCSX2 with a third-person shoulder camera. The original's fixed CCTV-style view now plays like the latest Resident Evil games. The original map layout, enemy placement and story flow stay as they were.",
      "Always wanted to try Code: Veronica but gave up on the clunky tank controls and fixed cameras of classic Resident Evil? This is a great chance to finally experience the masterpiece with modern controls.",
      "Everything starts from a single launcher. Download one EXE and run it: it walks you through setting up PCSX2 and your controller, and Korean players can build a Korean version from a Japanese ISO. New versions are installed automatically when you start the game.",
      "Playing with a gamepad is recommended."
    ],
    "features": [
      {
        "title": "RE Engine-style shoulder camera",
        "text": "Move with a third-person shoulder view just like the latest Resident Evil games. Turn the camera freely with the gamepad's right stick, and tune the field of view (40–90°), camera speed and acceleration to your liking."
      },
      {
        "title": "Modern RE-style aiming",
        "text": "Press aim and the view switches to a dedicated aiming camera, just like the modern games. Each weapon, such as the bowgun and shotgun, has its own reticle, and holding the fire button keeps shooting. Head destruction, which the original game never had, is now in as well."
      },
      {
        "title": "Ammo HUD and weapon shortcuts",
        "text": "Shows the ammo left in your current weapon on screen, and lets you switch weapons instantly with D-pad shortcuts, without opening the menu."
      },
      {
        "title": "Screen effects",
        "text": "Color grading, film grain and light bloom refine the original image. Film grain can be adjusted in the options."
      },
      {
        "title": "All-in-one launcher",
        "text": "The launcher handles PCSX2 setup, controller mapping, the Korean version and updates. Available in Korean, Japanese and English."
      }
    ],
    "art": {
      "src": "assets/mods/veronica_reworked/key.jpg"
    },
    "video": {
      "title": "Veronica REWorked Release Trailer",
      "duration": "0:28",
      "id": "1zDqsBkGrHQ",
      "url": "https://www.youtube.com/watch?v=1zDqsBkGrHQ"
    },
    "screenshots": [
      {
        "src": "assets/mods/veronica_reworked/01.webp",
        "caption": "Shoulder view in a dark corridor"
      },
      {
        "src": "assets/mods/veronica_reworked/02.webp",
        "caption": "Head destruction, not in the original game"
      },
      {
        "src": "assets/mods/veronica_reworked/03.webp",
        "caption": "Handgun reticle"
      },
      {
        "src": "assets/mods/veronica_reworked/04.webp",
        "caption": "Shotgun reticle"
      },
      {
        "src": "assets/mods/veronica_reworked/05.webp",
        "caption": "Bowgun reticle"
      },
      {
        "src": "assets/mods/veronica_reworked/06.webp",
        "caption": "Ammo HUD and D-pad weapon shortcuts"
      },
      {
        "src": "assets/mods/veronica_reworked/07.webp",
        "caption": "Light bloom"
      },
      {
        "src": "assets/mods/veronica_reworked/08.webp",
        "caption": "A hall with the shoulder camera"
      },
      {
        "src": "assets/mods/veronica_reworked/09.webp",
        "caption": "The same hall with the original fixed camera"
      },
      {
        "src": "assets/mods/veronica_reworked/10.png",
        "caption": "Launcher (English)",
        "fit": "contain"
      },
      {
        "src": "assets/mods/veronica_reworked/11.png",
        "caption": "Launcher (Korean)",
        "fit": "contain"
      }
    ],
    "download": {
      "source": "GitHub",
      "url": "https://github.com/kxrn2012/veronica_reworked/releases/latest",
      "asset": "Veronica.REWorked.exe"
    },
    "nexus": null,
    "requirements": [
      "Windows 10 or later (64-bit)",
      "Game ISO: Japanese Biohazard Code: Veronica Kanzenban (SLPM-65022) or North American Resident Evil Code: Veronica X (SLUS-20184)",
      "PCSX2 v2.0 or later (needs the 'Enable 128MB RAM' option): the launcher installs it, or uses the one you already have",
      "Gamepad (recommended)"
    ],
    "install": [
      {
        "title": "Download",
        "text": "Use the download button to get Veronica.REWorked.exe from the latest GitHub release and put it in any folder. There is nothing else to install. Game ISO files are not included."
      },
      {
        "title": "Set up PCSX2",
        "text": "Run the EXE, then pick your PCSX2 folder with 'Use existing PCSX2', or choose 'Install new' to put a portable PCSX2 next to the launcher."
      },
      {
        "title": "Korean version (optional)",
        "text": "On the Korean screen, 'Install Korean patch' finds your Japanese ISO and builds a separate Korean ISO, leaving the original untouched."
      },
      {
        "title": "Play",
        "text": "Press 'Start Game' to open the game in PCSX2. If a new version is out, the launcher updates itself first."
      }
    ],
    "changelog": [
      {
        "version": "v1.0",
        "date": "2026-12-11",
        "notes": [
          "Official release"
        ]
      }
    ],
    "aliases": [
      "cvx-third-person"
    ]
  },
  {
    "slug": "crosshair-requiem",
    "title": "Crosshair Requiem",
    "heroTitle": "Crosshair Requiem",
    "game": "re9",
    "status": "released",
    "version": "1.1",
    "updated": "2026-12-23",
    "tagline": "RE2-style crosshairs for Resident Evil Requiem, with optional Instant Focus.",
    "summary": "RE2-style crosshairs and center dots, chosen per weapon, with optional Instant Focus.",
    "description": [
      "Crosshair Requiem replaces the crosshairs in Resident Evil Requiem with RE2-style crosshairs and center dots for different weapons, with optional Instant Focus.",
      "The Resident Evil games share the same RE Engine, but their crosshair designs and aiming mechanics vary from title to title. Rather than drawing a static dot in the middle of the screen, this mod works with the game’s own aiming system: once aiming focus is fully achieved, the original reticle is replaced with an RE2-style crosshair and center dot.",
      "Cross, X and T-shaped reticles are applied depending on the weapon, giving a familiar aiming feel while preserving the character of Requiem’s weapons."
    ],
    "features": [
      {
        "title": "RE2-style crosshairs",
        "text": "Replaces the original reticles with RE2-style crosshairs and center dots when aiming focus is fully achieved."
      },
      {
        "title": "Weapon-specific reticles",
        "text": "Cross, X and T-shaped crosshairs are applied depending on the weapon."
      },
      {
        "title": "Works with the aiming system",
        "text": "Follows the game’s own aim focus instead of showing a static center dot."
      },
      {
        "title": "Optional Instant Focus",
        "text": "Speeds up aim focus and keeps it from dropping while you move, turn the camera or fire. Off by default."
      },
      {
        "title": "Rifle Scope Color Edit",
        "text": "Change the color of the rifle scope’s center dot with RGB sliders or five presets. Off by default."
      },
      {
        "title": "Dot Sight Reticle in First Person",
        "text": "Shows the standard crosshair when aiming in first person, even with a dot sight equipped. Off by default."
      }
    ],
    "art": {
      "src": "assets/mods/crosshair-requiem/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/crosshair-requiem/01.jpg",
        "caption": "Every weapon class supported"
      },
      {
        "src": "assets/mods/crosshair-requiem/02.jpg",
        "caption": "Event scenes supported"
      },
      {
        "src": "assets/mods/crosshair-requiem/06.jpg",
        "caption": "First person: dot sight reticle (optional)"
      },
      {
        "src": "assets/mods/crosshair-requiem/03.jpg",
        "caption": "Grace supported"
      },
      {
        "src": "assets/mods/crosshair-requiem/04.jpg",
        "caption": "Reticle / center dot color sync"
      },
      {
        "src": "assets/mods/crosshair-requiem/07.gif",
        "caption": "Rifle Scope Color Edit (optional)"
      },
      {
        "src": "assets/mods/crosshair-requiem/05.gif",
        "caption": "Instant Focus"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevilrequiem/mods/3279",
    "requirements": [
      "REFramework Nightly 01417",
      "REFramework Direct2D (D2D with HDR support)"
    ],
    "install": [
      {
        "title": "Fluffy Mod Manager",
        "text": "Install the downloaded archive with Fluffy Mod Manager."
      },
      {
        "title": "Manual installation",
        "text": "Or extract the reframework folder from the archive into the Resident Evil Requiem game folder.",
        "code": "reframework/autorun/Crosshair_Requiem.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.1",
        "date": "2026-12-23",
        "notes": [
          "Rifle Scope Color Edit",
          "Dot Sight Reticle in First Person"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-11-11",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "rebind-skip-y",
    "title": "REbind Skip: Y",
    "heroTitle": "REbind Skip: Y",
    "game": "re2",
    "status": "released",
    "version": "1.0",
    "updated": "2026-09-08",
    "tagline": "Rebinds the cutscene skip button from X to Y — and the icon too.",
    "summary": "Moves cutscene skip from X to Y and swaps the on-screen prompt to match. nonRT and RT supported.",
    "description": [
      "REbind Skip: Y changes the cutscene skip button in Resident Evil 2 from X to Y, and changes the on-screen skip prompt icon to match.",
      "The skip input is changed at the game level, so it works with any button prompt mod: the action moves to the top face button, and compatible prompt mods show the right icon automatically — Triangle instead of Square with PlayStation-style prompts, for example.",
      "Only the cutscene skip action and its prompt icon change. X and Y are not swapped globally, and no other controls are affected. Works on both the nonRT and RT versions of the game."
    ],
    "features": [
      {
        "title": "Cutscene skip: X → Y",
        "text": "Rebinds the cutscene skip action from X to Y."
      },
      {
        "title": "Matching prompt icon",
        "text": "The on-screen skip prompt changes to match the new button."
      },
      {
        "title": "Works with prompt mods",
        "text": "Compatible with button prompt mods that replace the game’s standard button icons."
      },
      {
        "title": "Nothing else changes",
        "text": "No global X/Y swap — every other control stays as it was."
      }
    ],
    "art": {
      "src": "assets/mods/rebind-skip-y/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/rebind-skip-y/01.jpg",
        "caption": "Y to skip, with the default prompts"
      },
      {
        "src": "assets/mods/rebind-skip-y/02.jpg",
        "caption": "With a DUALSHOCK prompt mod"
      },
      {
        "src": "assets/mods/rebind-skip-y/03.jpg",
        "caption": "With a DUALSENSE prompt mod"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil22019/mods/2824",
    "requirements": [
      "REFramework v1.5.9.1",
      "Fluffy Mod Manager 5000"
    ],
    "install": [
      {
        "title": "Fluffy Mod Manager",
        "text": "Install the downloaded archive with Fluffy Mod Manager."
      }
    ],
    "changelog": [
      {
        "version": "1.0",
        "date": "2026-09-08",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "ashley-armor-everywear",
    "title": "Ashley Armor EveryWEAR",
    "heroTitle": "Ashley Armor EveryWEAR",
    "game": "re4",
    "status": "released",
    "version": "1.2",
    "updated": "2026-12-21",
    "tagline": "Armor protection for every Ashley outfit.",
    "summary": "Ashley keeps the armor’s protection in any costume — no more swapping armor-replacement outfit mods.",
    "description": [
      "Ashley Armor EveryWEAR grants the protective properties of Ashley’s armor to every costume in Resident Evil 4.",
      "With the armor’s protection applied whatever she is wearing, install any costume mod you like and switch outfits whenever you want — no more exiting the game to swap armor-replacement outfit mods.",
      "Tested on REFramework v1.5.9.1 with RE4 game version 1.5.9.0 (Steam build 22377325)."
    ],
    "features": [
      {
        "title": "Armor in any outfit",
        "text": "Ashley is immune to all attacks in every costume — Leon’s included."
      },
      {
        "title": "Faithful behavior",
        "text": "Recreates how the real armor behaves instead of applying a basic invincibility effect."
      },
      {
        "title": "Breaks free from grabs",
        "text": "Ashley can still be grabbed, but breaks free immediately, just as she does in the armor."
      },
      {
        "title": "Turns itself off",
        "text": "When Ashley wears the original armor costume, the mod disables itself automatically."
      }
    ],
    "art": {
      "src": "assets/mods/ashley-armor-everywear/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/ashley-armor-everywear/01.jpg",
        "caption": "Gunfire blocked"
      },
      {
        "src": "assets/mods/ashley-armor-everywear/02.jpg",
        "caption": "Breaks free instantly"
      },
      {
        "src": "assets/mods/ashley-armor-everywear/03.jpg",
        "caption": "Damage blocked"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil42023/mods/6835",
    "requirements": [
      "REFramework v1.5.9.1"
    ],
    "install": [
      {
        "title": "Extract the mod",
        "text": "Extract the archive into the Resident Evil 4 game folder.",
        "code": "reframework/autorun/Ashley_Armor_EveryWEAR.lua"
      },
      {
        "title": "Or use Fluffy Mod Manager",
        "text": "The archive can also be installed with Fluffy Mod Manager."
      }
    ],
    "changelog": [
      {
        "version": "1.2",
        "date": "2026-12-21",
        "notes": [
          "Feature improvements and enhancements",
          "Performance optimization"
        ]
      },
      {
        "version": "1.1.1",
        "date": "2026-11-09",
        "notes": [
          "Bug fix"
        ]
      },
      {
        "version": "1.1",
        "date": null,
        "notes": [
          "Bug fix",
          "Added support for Fluffy Mod Manager"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-08-05",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "re2-crosshair-re4",
    "title": "RE2 Crosshair",
    "heroTitle": "RE2 Crosshair",
    "game": "re4",
    "status": "released",
    "version": "1.7",
    "updated": "2026-11-08",
    "tagline": "RE2-style crosshairs and center dots for most weapons in Resident Evil 4, laser sights included.",
    "summary": "RE2-style crosshairs and center dots for most weapons, including laser-sight weapons.",
    "description": [
      "The Resident Evil series handles aiming and reticle UI a little differently from game to game, and the difference is most noticeable when you play Resident Evil 4 alongside the other RE Engine titles.",
      "RE2 Crosshair reworks RE4’s reticle to match the RE2 style. Depending on the weapon and aiming state, it shows an RE2-style reticle and center dot in a way that feels natural — and some handgun reticles that were especially hard to handle are now fully replaced.",
      "Switch between RE Engine Resident Evil games and keep the same familiar aiming feel."
    ],
    "features": [
      {
        "title": "Most weapons supported",
        "text": "Every weapon except shotguns, with rifles supported under certain conditions. Separate Ways and The Mercenaries weapons included."
      },
      {
        "title": "Laser-sight weapons",
        "text": "The RE2-style reticle and center dot appear together with the laser as soon as you aim."
      },
      {
        "title": "Instant Focus",
        "text": "Optional Instant Focus, added in version 1.7."
      },
      {
        "title": "Legacy and rifle add-ons",
        "text": "A Legacy version and an optional third-person rifle support file are included."
      }
    ],
    "art": {
      "src": "assets/mods/re2-crosshair-re4/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/re2-crosshair-re4/01.jpg",
        "caption": "All handguns and laser sights supported"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/02.jpg",
        "caption": "All magnums and SMGs supported"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/03.jpg",
        "caption": "Sancho supported"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/04.jpg",
        "caption": "Separate Ways supported"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/05.jpg",
        "caption": "The Mercenaries supported"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/06.jpg",
        "caption": "In-game aim color sync"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/07.jpg",
        "caption": "Legacy version"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/08.jpg",
        "caption": "Third-person rifle mod supported (optional file)"
      },
      {
        "src": "assets/mods/re2-crosshair-re4/09.jpg",
        "caption": "Instant Focus"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil42023/mods/6532",
    "requirements": [
      "REFramework Nightly 01395",
      "REFramework Direct2D"
    ],
    "install": [
      {
        "title": "Extract the main mod",
        "text": "Extract the archive into the Resident Evil 4 game folder. Fluffy Mod Manager is also supported.",
        "code": "reframework/autorun/RE2_Crosshair.lua"
      },
      {
        "title": "Rifle support (optional)",
        "text": "Use together with the main mod and a third-person rifle mod.",
        "code": "reframework/autorun/RE2C_Rifle_Support.lua"
      },
      {
        "title": "Legacy version (alternative)",
        "text": "Run on its own — do not combine it with the main file or the optional file.",
        "code": "reframework/autorun/RE2_Dot_Crosshair.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.7",
        "date": "2026-11-08",
        "notes": [
          "Added Instant Focus",
          "Improved performance",
          "Added support for Fluffy Mod Manager"
        ]
      },
      {
        "version": "1.6.1",
        "date": null,
        "notes": [
          "Full support for Ultimate Trainer’s “No Iron Sights” option"
        ]
      },
      {
        "version": "1.6",
        "date": null,
        "notes": [
          "Bug fixes",
          "In-game aim color sync (not supported in the Legacy version)"
        ]
      },
      {
        "version": "1.5",
        "date": null,
        "notes": [
          "Major rework of the reticle system",
          "Full RE2-style reticle replacement for more weapons",
          "Fixed several weapon-specific reticle and laser-sight issues",
          "Optional third-person rifle support",
          "Added a Legacy version"
        ]
      },
      {
        "version": "1.4",
        "date": null,
        "notes": [
          "Center reticle hidden while paused and during cutscenes",
          "Fixed delayed reticle after reloading the Blast Crossbow while aiming",
          "Performance optimization"
        ]
      },
      {
        "version": "1.3",
        "date": null,
        "notes": [
          "Minecart Red9 supported"
        ]
      },
      {
        "version": "1.2",
        "date": null,
        "notes": [
          "Added Sentinel Nine and Matilda",
          "Added resolution scaling"
        ]
      },
      {
        "version": "1.1",
        "date": null,
        "notes": [
          "Error fixed"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-06-12",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "real-infinite-ammo",
    "title": "REal Infinite Ammo",
    "heroTitle": "REal Infinite Ammo",
    "game": "re2",
    "status": "released",
    "version": "1.2",
    "updated": "2026-08-01",
    "tagline": "Infinite ammo that displays correctly on every gun — plus optional Instant Focus.",
    "summary": "The infinite-ammo indicator finally works on weapons that switch ammo types. nonRT and RT supported.",
    "description": [
      "Despite the many infinite-ammo mods released over the years, weapons such as the GM 79 and the SLS 60 with the Reinforced Frame have never shown the indicator correctly with alternate ammunition. REal Infinite Ammo fixes that long-standing omission.",
      "Supports every gun in Resident Evil 2, DLC guns included, with an optional Instant Focus setting.",
      "Manual installation only — this mod cannot be installed with Fluffy Mod Manager. Do not use it together with other infinite-ammo or crosshair mods."
    ],
    "features": [
      {
        "title": "Perfect infinite ammo",
        "text": "Works on every gun, including DLC guns."
      },
      {
        "title": "Correct indicator",
        "text": "The infinite-ammo indicator shows properly on weapons that switch ammunition types."
      },
      {
        "title": "Instant Focus",
        "text": "Off by default. Enable the checkbox to turn it on; to turn it off again, uncheck it and restart the game."
      },
      {
        "title": "DWP compatibility patch",
        "text": "An optional 1.2.1 file for Dynamic Weapon Profiles users. Not needed if you do not use DWP."
      }
    ],
    "art": {
      "src": "assets/mods/real-infinite-ammo/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/real-infinite-ammo/01.jpg",
        "caption": "Infinite-ammo indicator in the HUD"
      },
      {
        "src": "assets/mods/real-infinite-ammo/02.jpg",
        "caption": "Indicator stays correct across ammo counts"
      },
      {
        "src": "assets/mods/real-infinite-ammo/03.jpg",
        "caption": "Firing with infinite ammo"
      },
      {
        "src": "assets/mods/real-infinite-ammo/04.jpg",
        "caption": "Aiming with infinite ammo"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil22019/mods/2586",
    "requirements": [
      "REFramework v1.5.9.1"
    ],
    "install": [
      {
        "title": "Extract the mod",
        "text": "Extract the archive into the game’s reframework folder. Fluffy Mod Manager is not supported.",
        "code": "reframework/autorun/REal_Infinite_Ammo.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.2.1",
        "date": null,
        "notes": [
          "Optional compatibility patch for Dynamic Weapon Profiles (DWP)",
          "While active, DWP’s Infinite Ammo and Perfect Focus settings are ignored; other DWP weapon settings keep working",
          "Not needed if you do not use DWP"
        ]
      },
      {
        "version": "1.2",
        "date": "2026-08-01",
        "notes": [
          "Fixed the Instant Focus setting resetting after restarting the game"
        ]
      },
      {
        "version": "1.1",
        "date": null,
        "notes": [
          "Added an Instant Focus option (off by default)"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-07-26",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "simplehp-overlay-re2",
    "title": "SimpleHP Overlay RE2",
    "heroTitle": "SimpleHP Overlay RE2",
    "game": "re2",
    "status": "released",
    "version": "1.4.1.1",
    "updated": "2026-07-26",
    "tagline": "Numbers alone are enough. Enemy HP as simple text.",
    "summary": "Shows each enemy’s HP as plain text above its head. nonRT and RT supported.",
    "description": [
      "SimpleHP Overlay displays each enemy’s current and max HP as simple text above its head, or at a fallback anchor position, so you can check enemy health at a glance during combat.",
      "HP is shown as Current HP / Max HP by default, or as current HP only. The overlay hides itself while the game is paused, the inventory is open, or a cutscene is playing.",
      "REFramework Direct2D is supported but not required: without it, the mod switches to an ImGui renderer automatically. This is a numeric text overlay, not an HP bar."
    ],
    "features": [
      {
        "title": "HP as text",
        "text": "Current HP / Max HP above each enemy, or current HP only."
      },
      {
        "title": "Filters",
        "text": "Visible enemies only, hide full-health enemies, hide Mr. X or Chief Irons, and a Max HP threshold."
      },
      {
        "title": "Auto-hide",
        "text": "Hidden while paused, in the inventory, and during cutscenes and events."
      },
      {
        "title": "Direct2D or ImGui",
        "text": "Uses Direct2D when available and falls back to ImGui otherwise."
      }
    ],
    "art": {
      "src": "assets/mods/simplehp-overlay-re2/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/simplehp-overlay-re2/01.jpg",
        "caption": "Enemy HP shown as text"
      },
      {
        "src": "assets/mods/simplehp-overlay-re2/02.jpg",
        "caption": "Hide Mr. X option"
      },
      {
        "src": "assets/mods/simplehp-overlay-re2/03.jpg",
        "caption": "Chief Irons HP shown"
      },
      {
        "src": "assets/mods/simplehp-overlay-re2/04.jpg",
        "caption": "Hide Chief Irons option"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil22019/mods/2585",
    "requirements": [
      "REFramework v1.5.9.1",
      "REFramework Direct2D (optional)"
    ],
    "install": [
      {
        "title": "Extract the whole archive",
        "text": "Extract the archive into the game’s reframework folder, keeping the whole folder structure (the fonts folder too), not just the Lua file. Fluffy Mod Manager is not supported.",
        "code": "reframework/autorun/SimpleHP_Overlay_RE2.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.4.1.1",
        "date": "2026-07-26",
        "notes": [
          "Fixed overlay stuttering with a custom build of reframework-d2d.dll"
        ]
      },
      {
        "version": "1.0",
        "date": "2026-07-25",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "simplehp-overlay-re4",
    "title": "SimpleHP Overlay",
    "heroTitle": "SimpleHP Overlay",
    "game": "re4",
    "status": "released",
    "version": "1.0",
    "updated": "2026-07-08",
    "tagline": "Numbers alone are enough. Scope zoom supported.",
    "summary": "Enemy HP as plain text in Resident Evil 4, aligned correctly even through a scope.",
    "description": [
      "SimpleHP Overlay displays the enemy’s current and max HP as simple text above its head, or at a set anchor position, so you can check enemy health at a glance during combat.",
      "It includes scope detection: while aiming through a magnified scope, positions are corrected separately so the HP text stays aligned — or you can hide the overlay while scoped.",
      "The overlay hides itself while the game is paused and during events. This is a numeric text overlay, not an HP bar."
    ],
    "features": [
      {
        "title": "HP as text",
        "text": "Current HP / Max HP above each enemy, or current HP only."
      },
      {
        "title": "Scope support",
        "text": "Separate position correction while zoomed, or hide the overlay while using a scope."
      },
      {
        "title": "Filters",
        "text": "Visible enemies only, hide full-health enemies, a Max HP threshold and detection distance."
      },
      {
        "title": "Offset settings",
        "text": "Defaults tuned for visibility, with sliders to adjust to your preference."
      }
    ],
    "art": {
      "src": "assets/mods/simplehp-overlay-re4/key.jpg",
      "titled": true
    },
    "video": null,
    "screenshots": [
      {
        "src": "assets/mods/simplehp-overlay-re4/01.jpg",
        "caption": "HP text above every enemy"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/02.jpg",
        "caption": "Scope zoom supported — 1x"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/03.jpg",
        "caption": "Scope zoom supported — 2x"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/04.jpg",
        "caption": "Thermal scope supported — 1x"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/05.jpg",
        "caption": "Thermal scope supported — 2x"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/06.jpg",
        "caption": "Hidden Novistadors stay hidden"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/07.jpg",
        "caption": "Hidden Novistadors stay hidden"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/08.jpg",
        "caption": "Hide At or Below Max HP Limit — off"
      },
      {
        "src": "assets/mods/simplehp-overlay-re4/09.jpg",
        "caption": "Hide At or Below Max HP Limit — on"
      }
    ],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevil42023/mods/6715",
    "requirements": [
      "REFramework v1.5.9.1",
      "REFramework Direct2D"
    ],
    "install": [
      {
        "title": "Extract the mod",
        "text": "Extract the archive into the game’s reframework folder. Fluffy Mod Manager is not supported.",
        "code": "reframework/autorun/SimpleHP_Overlay.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.0",
        "date": "2026-07-08",
        "notes": [
          "Release"
        ]
      }
    ]
  },
  {
    "slug": "fluid-movement-re",
    "title": "Fluid Movement RE",
    "heroTitle": "Fluid Movement RE",
    "game": "re9",
    "status": "released",
    "version": "1.0.2",
    "updated": "2026-05-15",
    "tagline": "Smoother third-person movement for Resident Evil Requiem — with a flashlight fix.",
    "summary": "Controls inertia when changing direction, stopping and starting to run. Based on rthomasv3’s Fluid Movement.",
    "description": [
      "A slightly modified version of rthomasv3’s Fluid Movement for Resident Evil Requiem, which makes third-person movement smoother and blends the transitions between animations.",
      "It controls inertia when you change direction, stop and start running. A few settings shape the feel, and even small changes make a big difference.",
      "This version fixes the mod not working with the flashlight on. All rights to the original work belong to rthomasv3. Manual installation only."
    ],
    "features": [
      {
        "title": "Smoother movement",
        "text": "Seamless transitions between turning, starting, stopping and walking animations."
      },
      {
        "title": "Adjustable feel",
        "text": "Animation speed and frame-gate sliders in the REFramework menu."
      },
      {
        "title": "Flashlight fix",
        "text": "Works with the flashlight turned on."
      },
      {
        "title": "Pickup fix",
        "text": "Picking up items no longer affects the frame rate."
      }
    ],
    "art": {
      "src": "assets/mods/fluid-movement-re/key.jpg",
      "titled": true,
      "fit": "contain"
    },
    "video": null,
    "screenshots": [],
    "download": {
      "source": "Nexus Mods"
    },
    "nexus": "https://www.nexusmods.com/residentevilrequiem/mods/2114",
    "requirements": [
      "REFramework (REF Nightly 01313)"
    ],
    "install": [
      {
        "title": "Extract the mod",
        "text": "Extract the archive into the game’s reframework folder. Fluffy Mod Manager is not supported.",
        "code": "reframework/autorun/FluidMovement.lua"
      }
    ],
    "changelog": [
      {
        "version": "1.0.2",
        "date": "2026-05-15",
        "notes": [
          "Fixed picking up items affecting the frame rate",
          "Optimized default slider values"
        ]
      },
      {
        "version": "1.0.1",
        "date": null,
        "notes": [
          "Fixed the mod not working with the flashlight on"
        ]
      }
    ]
  }
];

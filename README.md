# VexPlayer

**Your music. Your space.**

VexPlayer is a Windows desktop music player for your local audio library, developed by Samieian.

## Download

[Browse all releases](https://github.com/samieian/VexPlayer/releases)

[**VexPlayer 2.6 for Windows (x64)**](https://github.com/samieian/VexPlayer/raw/refs/heads/main/VexPlayer-2.6.exe)

Launch the executable on Windows. The native interface requires Microsoft Edge WebView2 and a compatible WebView2 loader. No music subscription is required to play your own local files.

## Technology

| Language | Role |
|---|---|
| C# | Native Windows desktop shell, title bar and WebView2 integration |
| JavaScript | Playback, library, playlists, listening stats and interactive controls |
| CSS | Themes, transitions, animations and component styling |
| HTML | Player interface structure |
| PowerShell | Windows build automation |

## Build from source

On Windows, clone this repository, open PowerShell in the project directory and run:

```powershell
.\build.ps1
```

The build embeds the HTML, JavaScript, CSS and artwork in a single Windows x64 executable at `dist/VexPlayer-2.6.exe`. The .NET Framework 4.x compiler is required to build. A compatible WebView2 loader and runtime are required to run the native player.

## Features

- Local music library, playlists, favorites, search and play queue
- Equalizer and dedicated Now Playing view
- Monthly Wrapped listening statistics
- Dark, Pure Black, Midnight Purple and Arctic Light themes with saved preferences
- Animated theme transitions, player controls and custom context menus
- Custom hover tooltips, dropdown menus and window chrome

## What's new in 2.6

- Pure Black: true black surfaces, graphite panels and silver controls
- Matching title bar, menus, Now Playing and Wrapped styling
- Persistent theme selection and cross-theme animations

## What's new in 2.5

- Unified custom tooltip design across the player
- Themed calendar and month selectors in Wrapped
- Refined focus states, scrollbars and validation messages
- Updated title-bar menu and About window

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| Space | Play / pause |
| F | Now Playing |
| Ctrl + K | Search |
| Ctrl + O | Add music |
| Ctrl + E | Equalizer |
| Esc | Back |

## File verification

SHA-256: `e63590d5d306c5be9f455ee2794d13aa91b8e1f514b27aba501d05744b49ce9b`

The executable is distributed as-is and is not code-signed. Windows may show a SmartScreen notice.

---

Developed by **Samieian**.

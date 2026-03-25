# Amperon KiCad Plugin

## Installation

1. Copy this directory to your KiCad plugins folder:
   - **Windows:** `%APPDATA%\kicad\8.0\scripting\plugins\amperon`
   - **macOS:** `~/Library/Preferences/kicad/8.0/scripting/plugins/amperon`
   - **Linux:** `~/.local/share/kicad/8.0/scripting/plugins/amperon`

2. Restart KiCad

3. In KiCad PCB Editor: **Tools → External Plugins → Amperon**

## Requirements

- KiCad 8.x (Python scripting enabled)
- Amperon API server running on `http://localhost:3001`
- Amperon web app running on `http://localhost:3000`

## Usage

1. Start the Amperon API: `npm run dev:api`
2. Start the web app: `npm run dev:web`
3. Open KiCad, launch the Amperon plugin
4. Type a circuit description in the web UI
5. Click **"Apply to KiCad"** in the web UI
6. Click **"Load Circuit into KiCad"** in the plugin dialog

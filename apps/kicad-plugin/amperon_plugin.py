#!/usr/bin/env python3
# =============================================================================
# Amperon KiCad Plugin
# A KiCad 8.x Action Plugin that embeds the Amperon web UI in a webview,
# communicates with the local bridge API, and loads generated schematics.
# =============================================================================

import pcbnew
import wx
import wx.html2
import os
import json
import threading
import urllib.request
import urllib.error
import tempfile


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

BRIDGE_URL = "http://localhost:3001/api/bridge"
WEB_APP_URL = "http://localhost:3000"
PLUGIN_VERSION = "0.1.0"


# ---------------------------------------------------------------------------
# Amperon Web View Dialog
# ---------------------------------------------------------------------------

class AmperonDialog(wx.Dialog):
    """Main dialog embedding the Amperon web app via wx.html2.WebView."""

    def __init__(self, parent: wx.Window):
        super().__init__(
            parent,
            title="Amperon — AI Circuit Designer",
            size=(1100, 700),
            style=wx.DEFAULT_DIALOG_STYLE | wx.RESIZE_BORDER | wx.MAXIMIZE_BOX,
        )
        self._build_ui()
        self._start_bridge_poll()

    # -------------------------------------------------------------------------
    # UI construction
    # -------------------------------------------------------------------------

    def _build_ui(self) -> None:
        panel = wx.Panel(self)
        vbox = wx.BoxSizer(wx.VERTICAL)

        # Toolbar row
        toolbar = wx.Panel(panel)
        toolbar.SetBackgroundColour(wx.Colour(18, 18, 26))
        tbox = wx.BoxSizer(wx.HORIZONTAL)

        title = wx.StaticText(toolbar, label="⚡  Amperon v" + PLUGIN_VERSION)
        title.SetForegroundColour(wx.Colour(232, 232, 240))
        font = title.GetFont()
        font.SetPointSize(11)
        font.SetWeight(wx.FONTWEIGHT_BOLD)
        title.SetFont(font)

        self.status_label = wx.StaticText(toolbar, label="Waiting for circuit…")
        self.status_label.SetForegroundColour(wx.Colour(152, 152, 176))

        self.load_btn = wx.Button(toolbar, label="Load Circuit into KiCad")
        self.load_btn.SetBackgroundColour(wx.Colour(108, 92, 231))
        self.load_btn.SetForegroundColour(wx.WHITE)
        self.load_btn.Enable(False)
        self.load_btn.Bind(wx.EVT_BUTTON, self._on_load_circuit)

        refresh_btn = wx.Button(toolbar, label="↺ Refresh")
        refresh_btn.Bind(wx.EVT_BUTTON, self._on_refresh)

        tbox.Add(title, 0, wx.ALIGN_CENTER_VERTICAL | wx.LEFT, 12)
        tbox.AddStretchSpacer()
        tbox.Add(self.status_label, 0, wx.ALIGN_CENTER_VERTICAL | wx.RIGHT, 16)
        tbox.Add(refresh_btn, 0, wx.ALIGN_CENTER_VERTICAL | wx.RIGHT, 8)
        tbox.Add(self.load_btn, 0, wx.ALIGN_CENTER_VERTICAL | wx.RIGHT, 12)
        toolbar.SetSizer(tbox)
        toolbar.SetMinSize((-1, 44))

        # WebView
        self.webview = wx.html2.WebView.New(panel)
        self.webview.LoadURL(WEB_APP_URL)

        vbox.Add(toolbar, 0, wx.EXPAND)
        vbox.Add(self.webview, 1, wx.EXPAND)
        panel.SetSizer(vbox)

        main_sizer = wx.BoxSizer(wx.VERTICAL)
        main_sizer.Add(panel, 1, wx.EXPAND)
        self.SetSizer(main_sizer)

        self.Centre()

    # -------------------------------------------------------------------------
    # Bridge polling (background thread)
    # -------------------------------------------------------------------------

    def _start_bridge_poll(self) -> None:
        """Poll the bridge API every 2 seconds for a new circuit."""
        self._poll_timer = wx.Timer(self)
        self.Bind(wx.EVT_TIMER, self._poll_bridge, self._poll_timer)
        self._poll_timer.Start(2000)

    def _poll_bridge(self, _event: wx.TimerEvent) -> None:
        def fetch():
            try:
                url = BRIDGE_URL + "/status"
                req = urllib.request.Request(url, headers={"Accept": "application/json"})
                with urllib.request.urlopen(req, timeout=2) as resp:
                    data = json.loads(resp.read().decode())
                    wx.CallAfter(self._update_bridge_status, data)
            except Exception:
                pass  # Server not running — silently ignore

        threading.Thread(target=fetch, daemon=True).start()

    def _update_bridge_status(self, data: dict) -> None:
        has_circuit = data.get("hasCircuit", False)
        name = data.get("circuitName", "")
        if has_circuit:
            self.status_label.SetLabel(f"Ready: {name}")
            self.status_label.SetForegroundColour(wx.Colour(0, 214, 143))
            self.load_btn.Enable(True)
        else:
            self.status_label.SetLabel("Waiting for circuit…")
            self.status_label.SetForegroundColour(wx.Colour(152, 152, 176))
            self.load_btn.Enable(False)

    # -------------------------------------------------------------------------
    # Load circuit into KiCad
    # -------------------------------------------------------------------------

    def _on_load_circuit(self, _event: wx.CommandEvent) -> None:
        def fetch_and_load():
            try:
                url = BRIDGE_URL + "/pull/kicad"
                req = urllib.request.Request(url)
                with urllib.request.urlopen(req, timeout=5) as resp:
                    if resp.status == 204:
                        wx.CallAfter(
                            wx.MessageBox,
                            "No circuit available in bridge yet. Generate one in the Amperon web UI first.",
                            "Amperon",
                            wx.ICON_INFORMATION,
                        )
                        return
                    schematic_content = resp.read().decode("utf-8")

                wx.CallAfter(self._write_schematic, schematic_content)
            except urllib.error.URLError as e:
                wx.CallAfter(
                    wx.MessageBox,
                    f"Could not reach Amperon bridge server.\n\nMake sure the API is running at:\n{BRIDGE_URL}\n\nError: {e}",
                    "Bridge Unreachable",
                    wx.ICON_ERROR,
                )

        threading.Thread(target=fetch_and_load, daemon=True).start()

    def _write_schematic(self, content: str) -> None:
        """Write the schematic to a temp file and prompt user to open it."""
        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                suffix=".kicad_sch",
                prefix="amperon_",
                delete=False,
                encoding="utf-8",
            ) as f:
                f.write(content)
                temp_path = f.name

            result = wx.MessageBox(
                f"Schematic written to:\n{temp_path}\n\nOpen it in KiCad Schematic Editor now?",
                "Amperon — Circuit Ready",
                wx.YES_NO | wx.ICON_INFORMATION,
            )

            if result == wx.YES:
                self._open_in_kicad(temp_path)

        except Exception as e:
            wx.MessageBox(f"Failed to write schematic: {e}", "Error", wx.ICON_ERROR)

    def _open_in_kicad(self, path: str) -> None:
        """Attempt to open the schematic in the KiCad schematic editor."""
        try:
            # KiCad 8: use the scripting console helper if available
            import subprocess
            import platform
            system = platform.system()
            if system == "Windows":
                os.startfile(path)
            elif system == "Darwin":
                subprocess.Popen(["open", path])
            else:
                subprocess.Popen(["xdg-open", path])
        except Exception as e:
            wx.MessageBox(
                f"Could not auto-open. Please open manually:\n{path}\n\nError: {e}",
                "Amperon",
                wx.ICON_INFORMATION,
            )

    def _on_refresh(self, _event: wx.CommandEvent) -> None:
        self.webview.Reload()


# ---------------------------------------------------------------------------
# KiCad Action Plugin entry point
# ---------------------------------------------------------------------------

class AmperonPlugin(pcbnew.ActionPlugin):
    """KiCad Action Plugin — launches Amperon AI circuit designer."""

    def defaults(self) -> None:
        self.name = "Amperon"
        self.category = "AI Tools"
        self.description = "AI-native circuit designer — generate circuits from natural language"
        self.show_toolbar_button = True
        self.icon_file_name = os.path.join(os.path.dirname(__file__), "amperon-icon.png")

    def Run(self) -> None:  # noqa: N802
        parent = wx.GetTopLevelWindows()[0] if wx.GetTopLevelWindows() else None
        dlg = AmperonDialog(parent)
        dlg.Show()  # Non-modal so KiCad remains usable


# ---------------------------------------------------------------------------
# Register plugin with KiCad
# ---------------------------------------------------------------------------

AmperonPlugin().register()

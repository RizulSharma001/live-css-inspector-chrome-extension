# Visual CSS Inspector

A Chrome extension for inspecting and editing CSS directly on a page. Hover over an element, pin its computed styles, then try a change and copy the CSS or Tailwind classes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/inspect-a-button-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="docs/images/inspect-a-button.jpg">
  <img alt="Visual CSS Inspector pinned to the Book stay button on a sample cabin listing. The Overview tab shows its blue background, 14 px radius and padding." src="docs/images/inspect-a-button.jpg" width="908">
</picture>

*The sample page above shows the pinned `button.book-stay` element in the v0.7.4 preview.* [Light view](docs/images/inspect-a-button.jpg) · [Dark view](docs/images/inspect-a-button-dark.jpg)

## Install

This Manifest V3 extension loads directly from the repository root.

1. Download the repository ZIP and extract it, or clone the repository.
2. Open `chrome://extensions` in Chrome 116 or later and enable **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Open a regular web page. Click **Visual CSS Inspector** in the extensions menu.

To update an unpacked copy, replace the files in its folder, click **Reload** on the extension card, then refresh any open test pages.

## Try it

Choose **Inspect** and move over an element. Click or press **P** to pin its details. Drag a panel by its header. Use the navigation arrows to inspect related elements. The six tabs show an overview, computed CSS, Tailwind classes, box dimensions, HTML and live edits.

| Measure spacing in **Box** | Preview a color in **Edit** |
| --- | --- |
| ![Box model of the Book stay button with 12 px vertical and 30 px horizontal padding](docs/images/box-model.jpg) | ![Dark editor showing the new indigo background and the Copy CSS and Copy Tailwind buttons](docs/images/live-color-edit.jpg) |
| The button is 46 px tall. Its 22 px line height plus 12 px of padding above and below account for the full height. | Change the background from `#2563EB` to `#5856D6`. Hold **Compare** to see the original blue, then choose **Copy CSS** to export the change. |

Choose **Edit styles** to change a background, text, border, radius, shadow or opacity. Choose **All matching** to apply an edit to a selector. Check the match count before making changes. Use **Reset all** to remove edits from the page. Reloading the page clears temporary changes.

In Settings, choose Light, Dark or System, toggle edge refraction and the box model, and select HEX, RGB or HSL. At 100% transparency the panel interior is clear. Labels and controls retain their own backgrounds. Reduce transparency for dense pages.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Alt + Shift + I | Toggle inspection |
| Alt + Shift + E | Toggle editing |
| P / E / C | Pin, edit or copy CSS for the current element |
| [ / ] | Move to the parent or first child |
| Alt + Left / Right | Move to the previous or next sibling |
| O | Toggle outlines |
| Ctrl or Cmd + Z | Undo |
| Ctrl or Cmd + Shift + Z | Redo |
| Esc | Leave the active field, close the menu or stop inspecting |

Chrome may leave a shortcut unassigned if it conflicts with a browser or system shortcut. Check `chrome://extensions/shortcuts` to set your preferred keys.

## Scope and privacy

The manifest requests `activeTab`, `scripting` and `storage`. Inspection runs in the selected tab. Preferences use Chrome sync storage and recent colors use local extension storage. Copied HTML, CSS and JSON can include page content and URLs. Review them before sharing.

Chrome restricts access to internal pages and some frames. Framework detection is heuristic. Live edits affect the current page and do not update the site's source files.

## Development

The extension has no build step. The checked-in runtime includes bundled JavaScript. Edit `content.js` for inspection and editing, `menu.js` for the on-page menu, `background.js` for Chrome events, and `popup.html`, `popup.js` and `popup.css` for the fallback settings window.

Run `node tests/run.cjs` from the repository root with Node.js 22 or newer. The checks use local fixtures, simulated Chrome events and the bundled runtime. To check native toolbar integration, load the unpacked extension in Chrome and use both toolbar actions on a regular tab.

## Version 0.7.4

- Hover cards and new pins avoid existing panels when space allows.
- High-transparency labels, toolbar icons and selector controls have better contrast.
- Arrow keys, Home and End select the color format.
- The editing badge survives page restoration. Failed reset and close requests show a message.

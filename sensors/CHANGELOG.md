# Changelog

All notable changes to the Sensors module. Versions are independent of the app's.

## 2.1.4

- **Declares the storage it uses.** Bored Manager 0.5.0 lets a module say in its
  manifest what it needs kept for it, and grants that rather than applying one
  fixed cap to everything. This module asks for what it already used: the same
  512 KB for its settings and for what it remembers per machine.
  It writes no history of its own - it reads the app's own streams - so it
  declares none rather than reserving a share it would never use.
- **Nothing else changed**, and nothing about it needs a newer app. `minAppVersion`
  is untouched: an app that has never heard of a `storage` block ignores it, so
  this release installs on 0.4.3 exactly as the previous one did. On 0.5.0 and
  later it also shows up in Settings → Data & storage with its own figures.

## 2.1.3

- **The module now lives in its own repository** and is installed rather than
  shipped: [FireStarsSoft/Bored-Manager-Sensors](https://github.com/FireStarsSoft/Bored-Manager-Sensors).
  Bored Manager 0.4.3 is the first release that does not bundle it - get it
  from Settings → Modules (the official list, `FireStarsSoft/Bored-Manager-Sensors`, or the
  release zip). An install that already has the bundled version keeps working
  untouched across the app update, and updating to 2.1.3 keeps its history
  and its Sensors widget setting: nothing about the module's behaviour,
  manifest ids or stored shapes changed here.
- README: an Installing section, since the module is no longer in the app
  download, and a link back to the repository.
- `minAppVersion` raised from `0.3.2` to **0.4.0**. The charts have declared
  `maxSeries` since 2.1.0 and only a 0.3.6-or-newer renderer honours it, so the
  old floor let a 0.3.2 app install a module whose charts would quietly draw
  every series instead of the eight they cap at. 0.4.0 is the oldest release
  this module is built and tested against.

## 2.1.2

- Fixed: two hwmon devices that report the same chip name (two NVMe drives, several SATA drives under `drivetemp`) produced identical sensor labels when lm-sensors was not installed. The Temperature chart silently kept only the last reading for that label, and the Sensors table rendered duplicate row ids. The hwmon fallback now folds each device's own hwmon id into its chip name, so same-named devices are told apart the same way `sensors -u` already tells apart two same-named chips on different buses.
- Fixed: on a machine exposing more distinct temperature sensors than a chart can show (8), a chip that sorts alphabetically ahead of the CPU (e.g. an `amdgpu` GPU) could push every CPU core temperature out of the chart entirely. A CPU-package chip (coretemp, k10temp, k8temp, zenpower) now always keeps its place when the cap is reached.

## 2.1.1

- Adds an opt-in “while page/card is visible” mode for sensor polling. The default remains Always so existing installs keep continuous charts.

## 2.1.0

- Overview widget and the Sensors page now share the same area charts as the Network traffic chart: one chart per unit (temperature, fans, voltage, power, current), up to 8 coloured series each. Kinds the machine does not expose stay hidden.
- Added live `temps` / `fans` / `voltages` / `power` / `current` series streams. `snapshots()` seeds the latest snapshot (not the whole history ring) plus those series.

## 2.0.0

- Moved to API v2: the UI is declared in `ui/pages/main.json` and `ui/widgets/summary.json`. The app renders the pages; this module no longer ships React. Install, update and reload no longer rebuild or restart the app.

## 1.0.0

- First version as a Bored Manager module. Behaviour is unchanged: the same probes, the same page, the same Overview widget.
- The widget is enabled through Settings → Overview instead of the old "extended cards" list, and the whole module can be disabled or uninstalled in Settings → Modules.

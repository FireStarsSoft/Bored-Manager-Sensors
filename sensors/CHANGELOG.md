# Changelog

All notable changes to the Sensors module. Versions are independent of the app's.

## 2.1.4

- **Declares the storage it uses.** Bored Manager 0.5.0 lets a module say in its
  manifest what it needs kept for it, and grants that rather than applying one
  fixed cap to everything. This module asks for what it already used: the same
  512 KB for its settings and for what it remembers per machine.
  It writes no persistent history; its live series use an in-memory ring, so
  it declares no history streams and requests only the 1 MB minimum.
- **Nothing else changed**, and nothing about it needs a newer app. `minAppVersion`
  is untouched: an app that has never heard of a `storage` block ignores it, so
  this release installs on 0.4.3 exactly as the previous one did. On 0.5.0 and
  later it also shows up in Settings → Data & storage with its own figures.

## Earlier releases

Notes for 2.1.3 and earlier are in this file at tag [`v2.1.4`](https://github.com/FireStarsSoft/Bored-Manager-Sensors/blob/v2.1.4/sensors/CHANGELOG.md). Release archives for 2.1.3 onward are on [GitHub Releases](https://github.com/FireStarsSoft/Bored-Manager-Sensors/releases).

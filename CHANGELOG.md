Changelog
=========

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog][keepachangelog], and this project adheres to [Semantic Versioning][semver].

[v0.21.3] | 2026-12-30
----------------------

### Fixed

- update dependency so unclosed directive don't break settings
- some extensions were losing their uuid when disabled

[v0.21.2] | 2026-07-07
----------------------

### Fixed

- validate data from `extensions.json`

[v0.21.1] | 2026-06-30
----------------------

### Fixed

- correctly use lowercase ids from `extensions.json`

[v0.21.0] | 2026-03-21
----------------------

### Changed

- pull remote repository before review or upload

### Fixed

- fix date formatter

[v0.20.0] | 2025-04-12
----------------------

### Changed

- save and restore the version of the extensions installed with a specific version
- on linux, improve restart when the editor uses a shared Electron (new `syncSettings.restartBinary` setting if the binary can't be found)

[v0.19.1] | 2025-12-27
----------------------

### Fixed

- fix bad release due to over-protected branch

[v0.19.0] | 2025-12-27
----------------------

### Changed

- include source in modal messages to improve traceability for users

### Fixed

- fix bug when loading snippets diff from the inherited profile

### Added

- add new `syncSettings.restartMode` setting (advanced)

[v0.18.2] | 2025-11-14
----------------------

### Fixed

- fix `viewDifferences` command with new profile

[v0.18.1] | 2025-11-11
----------------------

### Fixed

- directly catch git errors instead on relaying on VSCode behavior (!= TheiaIDE)

[v0.18.0] | 2025-11-06
----------------------

### Fixed

- correctly sort the extension list, thanks to **@cupcakearmy**

### Added

- support TheiaIDE but only sync the settings, the keymaps, the tasks and the additional files
- synchronize tasks, profiles and mcp (disabled by default and extra modal window to prevent erroneous suppressions)

[v0.17.3] | 2025-09-01
----------------------

### Changed

- display error messages when creating a new profile

[v0.17.2] | 2025-05-12
----------------------

### Fixed

- ignored property with `syncSettings.ignoredSettings` is correctly removed when in last position and without extra comma
- remove duplicate extensions from `disabled` extensions list
- for `disabled` extension, lookup for missing UUID in the `extensions.json` file

[v0.17.1] | 2025-04-06
----------------------

### Fixed

- fix missing `.sync.yml` when syncing with webdav, thanks to **@xvoid**

[v0.17.0] | 2025-04-20
----------------------

### Changed

- better app restart, thanks to **@MeteorSkyOne**

### Maintenance

- update dependencies

[v0.16.1] | 2025-01-27
----------------------

### Changed

- sort the extension list
- add an extra log on serialized resources
- remove the old path references

[v0.16.0] | 2023-03-17
----------------------

### Changed

- improve error management

### Added

- add existential operators (`?`, `!?`) to JSONC attributes

[v0.15.5] | 2023-03-14
----------------------

### Changed

- filter out empty hooks so the terminal isn't shown (it's now transient)
- catch errors on remote git so they can be shown in the output

[v0.15.4] | 2023-03-13
----------------------

### Fixed

- fix the location of where the hooks are executed (in the local repository)

### Added

- add missing `syncSettings.deleteProfile` command

[v0.15.3] | 2023-03-12
----------------------

### Fixed

- fix detection of an extension when its directory's name includes a target platform

[v0.15.2] | 2023-03-12
----------------------

### Fixed

- correctly find binary due to "wsl" binary

[v0.15.1] | 2023-03-03
----------------------

### Fixed

- fix management of extensions from VSIX Manager, thanks to **@manuth**

[v0.15.0] | 2022-12-25
----------------------

### Fixed

- correctly find binary due to new "tunnel" binary

### Added

- integrate [VSIX Manager](https://github.com/zokugun/vscode-vsix-manager)

[v0.14.0] | 2022-11-24
----------------------

### Added

- add `syncSettings.review` command: if any difference have been found, it will prompt if you would like to upload them
- add crons to automate the tasks `download`, `review` or `upload`

[v0.13.0] | 2022-09-25
----------------------

### Fixed

- fix error due to missing `profile.yml` when showing the differences

### Added

- install extensions found the `data/extensions` directory of the profile
- add hooks to run commands before/after a download or an upload
- add support for remote but limited to only extensions

[v0.12.2] | 2022-08-17
----------------------

### Maintenance

- use specific version of `jsonc-parser` so `ncc` can bundle the extension without issue

[v0.12.1] | 2022-08-17
----------------------

### Fixed

- fix `hostname` variable in git messages

### Maintenance

- improve documentation about the `hostname` properties

[v0.12.0] | 2022-04-25
----------------------

### Changed

- sort `ui-state.yml` by its keys

### Fixed

- fix showing the differences of an extended profile

### Added

- add command to open the repository's local copy

[v0.11.0] | 2022-04-15
----------------------

### Changed

- revert to a default UUID if missing in an extension

### Added

- add JSONC preprocessing rules: `rewrite-enable`, `rewrite-disable` and `rewrite-next-line`
- add JSONC attibute variables: `editorStorage`, `globalStorage` and `userStorage`
- add `~editorStorage` special path to `syncSettings.additionalFiles` setting

[v0.10.0] | 2022-03-10
----------------------

### Changed

- remove old files of newly excluded resources
- don't allow to synchronize `settings.yml`

### Added

- add support for builtin extensions

[v0.9.0] | 2022-03-03
---------------------

### Changed

- validate data in `extensions.yml`

### Added

- add `syncSettings.additionalFiles` setting to synchronize external files

[v0.8.1] | 2022-02-25
---------------------

### Added

- add settings `syncSettings.gitInitMessage`, `syncSettings.gitUpdateMessage` to share messages between computers
- add `syncSettings.hostname` setting to automatically generate the hostname

[v0.8.0] | 2022-02-21
---------------------

### Changed

- improve error messages

### Fixed

- fix reloading settings when changed
- fix restart Visual Studio Code - Insiders

### Added

- commit messages can be personalized
- display an alert when an error occurs
- default `settings.yml` contains an example and comments for all types of repository

[v0.7.0] | 2022-01-17
---------------------

### Added

- add support for WebDAV
- add documentation for JSONC attributes and WebDAV

[v0.6.2] | 2021-10-21
---------------------

### Changed

- improve handling of missing settings files

### Added

- display a message when there is no differences

[v0.6.1] | 2021-10-14
---------------------

### Fixed

- `.sync.yml` souldn't be required

[v0.6.0] | 2021-10-01
---------------------

### Added

- add command to show the differences between the actual settings and the saved ones

[v0.5.1] | 2021-08-27
---------------------

### Changed

- improve activation events

### Added

- add capabilities

[v0.5.0] | 2021-08-24
---------------------

### Added

- automatically reload the settings of the repository
- add icon

[v0.4.1] | 2021-08-24
---------------------

### Fixed

- fix restart of Visual Studio Code on macOS
- fix downloading extensions on sub-profile

[v0.4.0] | 2021-08-24
---------------------

### Added

- synchronize UI state
- synchronize disabled extensions

[v0.3.5] | 2021-08-22
---------------------

### Fixed

- fix several bugs in sub-profile:
  - fix sync settings matching for non-primary value
  - editor which can't manage extensions, can't uninstall disabled extensions
  - fix matching snippets

[v0.3.4] | 2021-08-22
---------------------

### Fixed

- fix hash calculation when multiple snippets

[v0.3.3] | 2021-08-22
---------------------

### Fixed

- a sub-profile doesn't require a sync settings file

[v0.3.2] | 2021-08-22
---------------------

### Fixed

- don't list badly uninstalled extension as full-fledged one

[v0.3.1] | 2021-08-22
---------------------

### Fixed

- fix error when profile file is empty

[v0.3.0] | 2021-08-22
---------------------

### Added

- add extended profile
- add command to open the profile's folder in the system file explorer

[v0.2.0] | 2021-08-12
---------------------

### Added

- synchronize with `rsync`
- add alert when the synchronization is done
- add confirmation before any download/upload
- preprocess the files `settings.json` and `keybindings.json` based on the attributes found inside those files
- downloading is keeping the `syncSettings.ignoredSettings` and `#ignored` properties

[v0.1.1] | 2021-08-02
---------------------

### Fixed

- fix extensions disabling in compatible editor

[v0.1.0] | 2021-08-02
---------------------

### Added

- initial release

[keepachangelog]: https://keepachangelog.com/en/2.0.0/
[semver]: https://semver.org/spec/v2.0.0.html
[unreleased]: https://github.com/zokugun/vscode-sync-settings/compare/v0.21.3...HEAD
[v0.21.3]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.21.3
[v0.21.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.21.2
[v0.21.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.21.1
[v0.21.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.21.0
[v0.20.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.20.0
[v0.19.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.19.1
[v0.19.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.19.0
[v0.18.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.18.1
[v0.18.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.18.0
[v0.17.3]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.17.3
[v0.17.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.17.2
[v0.17.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.17.1
[v0.17.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.17.0
[v0.16.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.16.1
[v0.16.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.16.0
[v0.15.5]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.5
[v0.15.4]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.4
[v0.15.3]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.3
[v0.15.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.2
[v0.15.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.1
[v0.15.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.15.0
[v0.14.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.14.0
[v0.13.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.13.0
[v0.12.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.12.2
[v0.12.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.12.1
[v0.12.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.12.0
[v0.11.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.11.0
[v0.10.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.10.0
[v0.9.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.9.0
[v0.8.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.8.1
[v0.8.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.8.0
[v0.7.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.7.0
[v0.6.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.6.2
[v0.6.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.6.1
[v0.6.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.6.0
[v0.5.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.5.1
[v0.5.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.5.0
[v0.4.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.4.1
[v0.4.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.4.0
[v0.3.5]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.5
[v0.3.4]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.4
[v0.3.3]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.3
[v0.3.2]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.2
[v0.3.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.1
[v0.3.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.3.0
[v0.2.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.2.0
[v0.1.1]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.1.1
[v0.1.0]: https://github.com/zokugun/vscode-sync-settings/releases/tag/v0.1.0

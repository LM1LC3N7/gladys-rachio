# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [0.1.4] - 2026-12-30

### Fixed

- Memory growth: the date formatters are now created once and reused. A new one at every call kept native memory that
  was freed too late for a container limited to 256 MB.

## [0.1.3] - 2026-12-09

### Changed

- Cover: the official logo of Rachio (with its trademark notice)

## [0.1.2] - 2026-12-03

### Security

- `ws` 8.23.1 in the lock (GHSA-37g9-w4hg-h9qr, memory exhaustion from unbounded pong replies; dependency of the integration SDK).

### Changed

- Declared for the United States and Canada only (`countries: ["US", "CA"]`): the Gladys catalog of an
  instance located elsewhere no longer lists it in its browse views (the
  search still finds it). Requires Gladys 5.3.0 or later.

## [0.1.1] - 2026-10-14

### Added

- One device per Rachio controller: online, on / standby switch, watering
  now, the zone watering now, the minutes left and the hours of rain delay
  left.
- One device per enabled zone: a watering switch (on waters for the default
  time, off stops the controller) and the last watering.
- Scene triggers "watering started", "watering finished", "rain delay set
  or cleared" and "controller offline or online".
- Scene actions "water a zone", "water several zones", "run a schedule",
  "skip a schedule", "stop watering" and "set a rain delay".
- The "Rachio garden" dashboard widget: a controller, its zones and their
  last watering, with buttons to water a zone, stop, run a schedule and set
  a rain delay.
- Real-time events through Gladys Plus webhooks (optional): a Rachio event
  triggers an immediate read.
- Reading paced for Rachio's daily API budget: the account every 10 minutes
  (configurable), a running watering every 2 minutes, slower below 100
  calls left and paused until the daily reset when the budget is spent.
- "Test Rachio" button: the controllers, zones, schedule names and API calls
  left today.

[Unreleased]: https://github.com/LM1LC3N7/gladys-rachio/compare/v0.1.4...HEAD
[0.1.4]: https://github.com/LM1LC3N7/gladys-rachio/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/LM1LC3N7/gladys-rachio/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/LM1LC3N7/gladys-rachio/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/LM1LC3N7/gladys-rachio/releases/tag/v0.1.1

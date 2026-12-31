# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and version numbers follow the [release rules in the README](README.md#releases).

Versions 1.0 to 1.6 were the React site, which kept its own changelog.

## [2.0.7] - 2026-12-31

### Added
- [Field Notes] Bluesky sharing option
- [Field Notes] Zoom capability on some images
- [Field Notes] Added external link handling
- [Field Notes] Added Spotify embed support

### Fixed
- [Field Notes] Evening posts now show the correct date

## [2.0.6] - 2026-12-28

### Changed
- [Home] Added tags and stack information for Projects
- [Projects] Various copy updates
- [Twitch] Updated theMainframe rankings tile to show avatars and titles

## [2.0.5] - 2026-12-27

### Added
- [Profile] "How I work" and "Levelling up" tiles
- [Field Notes] Lost Chronicles entries can end with a "Commentary track" reflection, starting with EdgeWalk
- [Field Notes] Lost Chronicles entries show their original date

### Changed
- [Home] Improved the visual of the opening card
- [Global] Style cleanup: more colours and corners come from the design tokens, with fewer inline styles
- [Global] Decorative shapes use `<span>` instead of `<i>`
- [Global] Accessibility checks use all available CPU cores
- [Accessibility] The statement now mentions the automatic checks
- [Projects] Expanded the reflections on the 300 Main kiosk page
- [Twitch] The live ticket has a "13th" emblem that fits itself around the title

### Fixed
- [Projects] Typo fixes on the 300 Main kiosk page
- [Field Notes] Removed a leftover image label from the Tamagotchi Smart excerpt
- [Twitch] The stream image no longer slides under the ticket when the title is long

### Removed
- [Global] Unused React packages

## [2.0.4] - 2026-12-26

### Added
- [Global] Automated a11y checks on every pull request

### Fixed
- [Global] Hero numbers are easier to read on phones
- [Field Notes] Code comments are easier to read
- [Field Notes] Video players have clearer labels for assistive tech
- [Field Notes] Fixed `<FONT>` literal tag in the Web Unleashed 2019 post
- [Field Notes] Fixed missing fallback image on the Tamagotchi Smart post

## [2.0.3] - 2026-12-26

### Changed
- [Global] Centralized versioning from `package.json`

## [2.0.2] - 2026-12-26

### Changed
- [Global] Added TM to the main homepage title
- [Twitch] Switched to public-safe and cached endpoints

## [2.0.1] - 2026-12-25

### Fixed
- [Home] The resume link in the hero opens in a new tab
- [Projects] the13thgeek.com is marked as live, and its tech list no longer mentions React

## [2.0.0] - 2026-12-25
**Project Kizuna.** A full rebuild in Astro, on a new design system.

### Added
- [Global] New design system: bento layouts, a colour for every section and rotated section numbers
- [Global] Share cards for each section, post and project page
- [Global] Accessibility statement and sitemap
- [Projects] Case studies for theMainframe, Anniversary Events and PMC Planner
- [Projects] Write-ups for this site and the 300 Main kiosk
- [Projects] Retrospect: every version of the site since 2005
- [Projects] Chat replays, glossary footnotes and zoomed-in figures in the write-ups
- [Field Notes] RSS feed, topic pages, a random entry link and a reading progress bar
- [Field Notes] Image galleries, and videos that only load when you click them
- [Twitch] Top 3 viewers from theMainframe, with their equipped nameplates
- [Twitch] Weekly stream times shown in the visitor's own time zone

### Changed
- [Global] Moved from a React single-page app to static pages built with Astro
- [Global] Real URLs instead of `/#/` links. Old links still land on the right page.
- [Profile] Renamed from About and rebuilt on the new design
- [Projects] New layout, with current projects up front and older client work in an archive
- [Field Notes] Posts moved from Sanity to Markdown files in this repository, with images converted to WebP
- [Twitch] New On Air layout for when the stream is live
- [Twitch] Live status is remembered for 3 minutes, so moving between pages makes fewer requests

### Removed
- [Global] React and Sanity from the live pages. Nothing a visitor loads depends on them any more.

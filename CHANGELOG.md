# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.1.0] 2026-12-16

### Changed

- Update the `janis-font-icon` font

## [3.0.0] 2026-12-15

### Added

- `SwipeUpModal` can be made non-dismissible with `isDismissible={false}`, so the user must answer it: dragging down, tapping outside or pressing back no longer closes it

### Fixed

- `HomeTemplate` header and `Menu` show the client logo whole and centered on the client's color, and disabled modules no longer look raised

### Removed

- **BREAKING** `HomeTemplate`'s `avatarBgColor` prop: pass the color as `client.bgColor` instead

## [2.10.0] 2026-12-09

### Added

- `SwipeUpModal`: a bottom sheet that opens above the whole app, tab bar included

### Changed

- `HomeTemplate`'s background uses less memory and renders faster on Android

### Fixed

- `Menu` logo and `LoadingFullScreen` icon now render at their designed size on every screen

## [2.9.0] 2026-11-23

### Added

- Apps can now render the header options menu (⋮) from ui-native without react-native-paper: it opens below the button, closes on selection, outside tap or back, shows disabled options greyed out without running them, and screen readers announce the button with the label the app passes [ATR-2950](https://janiscommerce.atlassian.net/browse/ATR-2950)

### Fixed

- `MenuButton`'s default icon is now scaled once, so it no longer renders larger than intended on screens wider than 360 dp [ATR-2950](https://janiscommerce.atlassian.net/browse/ATR-2950)

## [2.8.0] 2026-11-17

### Added

- Apps can now use the design system's on/off control with `Switch`: it toggles with a tap and notifies the new value, with the pressed and disabled states of the design [ATR-2949](https://janiscommerce.atlassian.net/browse/ATR-2949)

## [2.7.0] 2026-10-30

### Added

- Apps can now build the redesigned Home from a single `HomeTemplate`: a header with the menu button and the client logo, the greeting and user name with the environment chip, and the module cards over a light blue gradient, with badges, subtitles, loading skeletons and the disabled modules listed last. The section title stays fixed while the cards scroll, the menu button shows up when the app mounts `MenuProvider`, and every text is received already translated [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- Apps can now mount the side menu once with `MenuProvider` and open it from any screen with `useMenu()` and `MenuButton`, so no screen has to build or pass the menu state: it opens above the whole screen, navigation header included, closes from the overlay or the Android back button, and runs the selected item or logout action once it has finished closing. It shows the user, the client with its logo, the items with badges, the logout action and the version label [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- `Drawer` can now show any content in a side panel that slides in from the left or the right above the whole screen, and notifies with `onClosed` when it finishes closing [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- `palette` now includes `badge.main`, `midnightBlue.main` and `secondaryBlue` (`main` and `light`) [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- `Typography` now supports the `mediumRegular` size for the `title` type [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- **Internal** `composeTestID(testID, suffix)` in `utils` builds child `testID`s and returns `undefined` when the parent has none, so components stop emitting `undefined-*` ids [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)

### Changed

- `palette.environment` now uses the colors the apps already use for each environment, `qa` `#33415C` and `beta` `#FF6E08`, so the environment is identified the same way in every app [APPSRN-494](https://janiscommerce.atlassian.net/browse/APPSRN-494)
- The published package now ships only the font assets, still at `dist/android/app/src/main/assets` (the path apps add to `assets.srcDirs`), so installing it no longer brings the React Native template app that used to be copied into `dist/android` and `dist/ios` [APPSRN-521](https://janiscommerce.atlassian.net/browse/APPSRN-521)
- Component prop types now type-check against React 19 and React Native 0.80: `BaseButton` `pressedStyle` takes a view style, and `SwipeList` `renderHeader` and `Select` custom option renderers return a `ReactNode`, so TypeScript apps on those versions can pass them without casts [APPSRN-521](https://janiscommerce.atlassian.net/browse/APPSRN-521)
- **Internal** `npm run storybook:android` builds and opens the on-device Storybook again: the development environment now runs React Native 0.80.3, React 19.1 and Jest 29, the versions the apps run, `android/` and `ios/` were regenerated from the RN 0.80.3 template (New Architecture, Hermes, `armeabi-v7a` and `arm64-v8a` only) and the on-device Storybook moved from 6.5 to 10 [APPSRN-521](https://janiscommerce.atlassian.net/browse/APPSRN-521)
- **Internal** Migrated the web Storybook from 6.5 to 10 on Vite (`@storybook/react-native-web-vite`), since 6.5 renders with `ReactDOM.render`, which React 19 removed [APPSRN-521](https://janiscommerce.atlassian.net/browse/APPSRN-521)

## [2.6.1] 2026-09-02

### Fixed

- Fix `heading.small` fontWeight (400 → 500) to match Design System spec

## [2.6.0] 2026-08-13

### Added

- Add `store_filled` and `user_filled` icons to the `janis-font-icon` font [APPSRN-531](https://janiscommerce.atlassian.net/browse/APPSRN-531)

### Changed

- Rename `item_new` icon to `item` in the `janis-font-icon` font, matching the name used in the Views icon catalog

## [2.5.0] 2026-06-19

- Add `ScreenActions` organism: config-only API for composing multi-row, flex-weighted action bars; replaces local forks of `LayoutWithBottomButtons` [APPSRN-512](https://janiscommerce.atlassian.net/browse/APPSRN-512)

## [2.4.0] 2026-06-19

### Added

- `DatePicker` inline component wrapping `react-native-date-picker` with Janis palette theming [APPSRN-523](https://janiscommerce.atlassian.net/browse/APPSRN-523)
- `DatePickerModal` component with imperative ref API (`open`/`close`) and `onConfirm`/`onCancel` callbacks [APPSRN-523](https://janiscommerce.atlassian.net/browse/APPSRN-523)

### Removed

- Removed orphan `@react-native-community/datetimepicker` direct dependency [APPSRN-523](https://janiscommerce.atlassian.net/browse/APPSRN-523)

## [2.3.0] 2026-06-19

### Changed

- Rename `shirt` icon to `apparel` in the `janis-font-icon` font

## [2.2.0] 2026-06-16

### Added

- Add `shirt`, `backpack` and `shoe` icons to the `janis-font-icon` font

## [2.1.0] 2026-05-29

### Added

- container illustration svg

## [2.0.0] - 2026-05-24

### BREAKING CHANGES

- Minimum supported React Native is now `0.71.5` (peer dependency range `>=0.71.5 <0.82.0`).
- The following native modules moved from `dependencies` to `peerDependencies` — consumers must install them explicitly:
  - `react-native-gesture-handler` (`>=2.18.0`)
  - `react-native-reanimated` (`>=3.16.0`) — minimum bumped from pinned `2.17.0`
  - `react-native-svg` (`>=12.0.0`)
  - `react-native-safe-area-context` (`>=4.6.0`)
  - `@react-native-async-storage/async-storage` (`>=1.19.0`)
- React peer dependency range widened to `>=17.0.2 <20.0.0`.
- Node.js 22 is now required for development and CI.

### Added

- React Native 0.80.2 support.
- `BaseButton`/`Button` accept an `isGestureHandler` boolean prop (default `false`) to opt into `react-native-gesture-handler`'s `Pressable`. Use it on buttons rendered inside Modalize/Swipeable/native-stack on Android with new architecture (RN 0.74+) where the core `Pressable` cancels `onPress` mid-tap.
- Beta publish workflow (`npm-publish-beta.yml`) for pre-release branches; `npm-publish.yml` now ignores `beta`/`alpha`/`rc` tags.
- Test for `CheckedIcon` rendering with default props.

### Changed

- Modernized Android `build.gradle` with `safeExtGet` pattern, `compileSdk 35` and Java 17.
- Replaced `CheckedIcon.defaultProps` with default parameters for React 19 compatibility.
- Standardized Node.js to v22 in `.nvmrc`, `package.json` engines and all CI workflows.
- Upgraded GitHub Actions to v4 (`checkout`, `setup-node`).

### Fixed

- Shell injection vulnerability in CI workflows.
- Lint block in CI.

## [1.26.1] - 2026-03-12

### Changed

- MainCardList no longer require displayId prop.

## [1.26.0] - 2025-11-21

### Added

- Import Toast Component

### Fixed

- Toast styles

## [1.25.2] - 2025-11-12

### Fixed

- Modal width and horizontal margin

## [1.25.1] - 2025-11-04

### Fixed

- Package conflict dependencies

## [1.25.0] - 2025-10-22

### Changed

- Migrated ErrorBoundary from organisms to molecules layer
- Simplified ErrorFallback component to render fixed error message
- Updated import paths throughout codebase
- Updated tests to match new implementation

### Removed

- ErrorFallback props: errorMessage, isDebug, error
- Debug mode functionality from ErrorFallback

## [1.24.0] - 2025-09-26

### Added

- New Collapsible prop isDefaultOpen.

## [1.23.0] - 2025-08-13

### Added

- Possibility to render RadioButton component without children prop

## [1.22.0] - 2025-07-25

### Changed

- Updated janis font icon

### Fixed

- An error with list component in which props were not passing properly - [JUIP-171](https://janiscommerce.atlassian.net/browse/JUIP-171)
- ErrorBoundary component showing error to regular user when it is not supposed to - [JUIP-176](https://janiscommerce.atlassian.net/browse/JUIP-176)

## [1.21.0] - 2025-07-07

### Added

- Added new SVG components: `JanisIso`, `JanisCommerceLogo`, `JanisCommerceLogoQa`, `JanisCommerceLogoBeta`, `LoginIllustration`, `EmptyNotifications`, `EmptyListIllustration`, `EmptyIllustration`.
- Added new SVG icons to the `svgsMapping` object in the Svg component.
- Added exclusion for `src/components/atoms/Svg/svgs/**` in `jest.config.json` to ignore coverage for specific SVG files.

### Changed

- Renamed `JanisLogo` to `JanisIso` and updated its import path.
- Renamed `JanisLogoColor` to `JanisCommerceLogo` and updated its import path.
- Renamed `Notification` to `EmptyNotifications` and updated its import path.
- Updated the Svg component to use a mapping object (`svgsMapping`) for SVG icons.
- Updated tests and stories to use the new SVG icon names and mapping.
- Updated import paths for SVG interfaces and components to reflect the new structure.
- Changed the default value for the `svgName` prop from `janis-logo` to `janis-iso` in the `LoadingFullScreen` component.

### Removed

- Removed old SVG components: `JanisLogoColor`, `Notification`.
- Removed unused SVG interface file: `src/ts/interfaces/svgs.ts`.
- Removed test files for deleted or renamed SVG components: `JanisLogo`, `JanisLogoColor`, `Notification`, `EmptyIllustration`, `EmptyListIllustration`, `LoginIllustration`, `NoNotifications`.

## [1.20.1] - 2025-05-28

### Changed

- New janis logo for janis logo

## [1.20.0] - 2025-05-28

### Added

- New janis logo svg

## [1.19.1] - 2025-05-08

### Fixed

- Fixed ProductDetail styles for small screens.

## [1.19.0] - 2025-04-29

### Added

- BaseDetail component
- ProductDetail component

## [1.18.0] - 2025-04-28

### Added

- Modal component

### Changed

- Image to use FastImage and show placeholder when there is an error

## [1.17.0] - 2025-04-23

### Added

- Added ErrorBoundary

## [1.16.2] - 2025-02-24

### Fixed

- Test input

### Changed

- function to get text align from input

## [1.16.1] - 2025-02-24

### Fixed

- Styles of input

## [1.16.0] - 2025-02-21

### Changed

- isOpen flag to use useState in Collapsible component

## [1.15.3] - 2025-02-20

### Fixed

- Fixed Input props

## [1.15.2] - 2025-02-19

### Fixed

- Fixed Input styles by props

## [1.15.1] - 2025-02-19

### Fixed

- Storybooks doc publish on github page

## [1.15.0] - 2025-02-19

### Added

- Storybook for typography types and sizes

## [1.14.2] - 2025-02-18

- Fixed coverage

## [1.14.1] - 2025-02-18

### Fixed

- Disable Button colors.
- Fixed Input styles - [JUIP-166](https://janiscommerce.atlassian.net/browse/JUIP-166)

## [1.14.0] - 2025-02-05

### Added

- Collapsible component

## [1.13.3] - 2025-01-24

### Fixed

- Fixed utils coverage

## [1.13.2] - 2025-01-24

### Changed

- Removed Text console.warn()

## [1.13.1] - 2025-01-22

### Fixed

- An error with input types - [APPSRN-359](https://janiscommerce.atlassian.net/browse/APPSRN-359)

## [1.13.0] - 2025-01-10

### Added

- Input types - [APPSRN-314](https://janiscommerce.atlassian.net/browse/APPSRN-314)

## [1.12.0] - 2025-01-02

### Added

- Base input component - [JUIP-162](https://janiscommerce.atlassian.net/browse/JUIP-162)

### Fixed

- A typography error with full screen loading component - [JUIP-164](https://janiscommerce.atlassian.net/browse/JUIP-164)

### Added

- Added typography component

## [1.11.0] - 2024-11-27

### Added

- Added base input component

## [1.10.3] - 2024-10-24

### Fixed

- Adjusted action button and close button's sizing for toast component

## [1.10.2] - 2024-10-23

### Fixed

- Fixed shadow and pressed shadow for base card list component

## [1.10.1] - 2024-10-22

### Fixed

- Fixed shadow for base card list component

## [1.10.0] - 2024-10-14

### Fixed

- Fixed an error with layout buttons

### Added

- Added swipe item selection list component
- Added MainCardList component.

## [1.9.0] - 2024-07-22

### Added

- Added Tabs component

## [1.8.1] - 2024-07-12

### Fixed

- Fixed an error while trying to close toast component.

## [1.8.0] - 2024-06-27

- Added Toast component.

## [1.7.0] - 2024-06-06

- Added Button component.

## [1.6.0] - 2024-03-07

- Added FullScreenMessage component.

## [1.5.0] - 2024-02-14

### Added

- Added LayoutWithBottomButtons component.

## [1.4.0] - 2024-01-15

### Fixed

- Fixed Select component

## [1.3.0] - 2024-01-15

### Added

- Added scaling funtions for different resolutions

### Fixed

- Fixed storybook's components

## [1.2.0] - 2023-12-06

### Added

- Added progress bar component
- Added base button component
- Added list component
- Added possibility to change between app mode and storybook app mode

## [1.1.1] - 2023-10-31

### Changed

- Adjusted swipe up components dependencies

## [1.1.0] - 2023-10-25

### Added

- Added icon component with Janis fonts
- Added select component
- Added swipe up component and its children components
- Added carousel component

## [1.0.4] - 2023-09-29

### Changed

- Updated lockfileVersion to 2

### Added

- Added radio button component

### Fixed

- Fixed lint staged command in order to check typescript errors on commits
- Fixed Loading component in order to work with android 7 devices

## [1.0.3] - 2023-08-24

### Fixed

- Fixed script to publish slack message

## [1.0.2] - 2023-08-23

### Fixed

- Fixed action publish for npm
- Fixed import example of component in the readme file

## [1.0.1] - 2023-08-23

### Fixed

- Fixed command lint in github action

## [1.0.0] - 2023-08-23

### Added

- Added config for typescript
- Added component Avatar
- Added component Checkbox
- Added component Image
- Added component Text
- Added slack notification on each release
- Added storybook web
- Added component Loading
- Added component Svg
- Added component Status Chip
- Added component Input
- Added readme
- Added github action to deploy storybooks docs
- Added component LoadingFullScreen

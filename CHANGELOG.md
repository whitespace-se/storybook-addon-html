## [9.1.0](https://github.com/whitespace-se/storybook-addon-html/compare/v9.0.0...v9.1.0) (2026-12-16)


### Features

* Support Storybook 11 ([#162](https://github.com/whitespace-se/storybook-addon-html/pull/162))
* Add `panelTitle` parameter to rename the panel tab ([#163](https://github.com/whitespace-se/storybook-addon-html/pull/163))
* Add `removeAttributes` parameter to strip attributes by name, RegExp or function ([#163](https://github.com/whitespace-se/storybook-addon-html/pull/163))
* Add `collapseEmptyAttributes` parameter to show empty attributes bare ([#163](https://github.com/whitespace-se/storybook-addon-html/pull/163))


### Bug Fixes

* Fall back to the default root when a custom `root` selector isn't found ([#163](https://github.com/whitespace-se/storybook-addon-html/pull/163))


### Performance Improvements

* Format HTML lazily in the panel, only while it's open, and no longer bundle Prettier into the preview ([#163](https://github.com/whitespace-se/storybook-addon-html/pull/163))


### Other

* Relicense under MIT ([#164](https://github.com/whitespace-se/storybook-addon-html/pull/164))

# [9.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v8.0.2...v9.0.0) (2026-02-16)



### [8.0.2](https://github.com/whitespace-se/storybook-addon-html/compare/v8.0.1...v8.0.2) (2025-08-29)


### Bug Fixes

* Wrong Storybook peer dep version ([70fa4cf](https://github.com/whitespace-se/storybook-addon-html/commit/70fa4cf3e8eedc9b5ce9737e0c1f6965ebc7367d))

### [8.0.1](https://github.com/whitespace-se/storybook-addon-html/compare/v8.0.0...v8.0.1) (2025-08-28)

## [8.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v7.0.0...v8.0.0) (2025-08-28)


### ⚠ BREAKING CHANGES

* Support Storybook 9

### Features

* Support Storybook 9 ([68f6df1](https://github.com/whitespace-se/storybook-addon-html/commit/68f6df103ee58966e0d6393e18c8928c1ae1f3bd))

## [7.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v6.1.1...v7.0.0) (2025-05-07)


### ⚠ BREAKING CHANGES

* Refactor the code to use the syntax highlighter of Storybook (#137)

### Code Refactoring

* Refactor the code to use the syntax highlighter of Storybook ([#137](https://github.com/whitespace-se/storybook-addon-html/issues/137)) ([ad191ec](https://github.com/whitespace-se/storybook-addon-html/commit/ad191ec7385fea6ec7017eb30585ec7c6e47089d))

### [6.1.1](https://github.com/whitespace-se/storybook-addon-html/compare/v6.1.0...v6.1.1) (2024-05-11)


### Bug Fixes

* update syntax-highlighter language option and correct type reference ([#126](https://github.com/whitespace-se/storybook-addon-html/issues/126)) ([a653292](https://github.com/whitespace-se/storybook-addon-html/commit/a653292b8bac979d51ca7b48c956b6fe783b9b4f))

## [6.1.0](https://github.com/whitespace-se/storybook-addon-html/compare/v6.0.5...v6.1.0) (2024-05-07)


### Features

* add `paramKey` property to panel object. ([#120](https://github.com/whitespace-se/storybook-addon-html/issues/120)) ([1506cad](https://github.com/whitespace-se/storybook-addon-html/commit/1506cad8482a03959e585c7cd8dbe86c4dd16fde))

### [6.0.5](https://github.com/whitespace-se/storybook-addon-html/compare/v6.0.4...v6.0.5) (2024-04-11)


### Bug Fixes

* Remove unused preset file ([2a8299d](https://github.com/whitespace-se/storybook-addon-html/commit/2a8299d196fa3e19954bc30e9875aee230640cd1))

### [6.0.4](https://github.com/whitespace-se/storybook-addon-html/compare/v6.0.3...v6.0.4) (2024-04-02)

### [6.0.3](https://github.com/whitespace-se/storybook-addon-html/compare/v6.0.2...v6.0.3) (2024-04-02)


### Bug Fixes

* Replace all instances of "my addon" ([693c60e](https://github.com/whitespace-se/storybook-addon-html/commit/693c60eb28c802c330d0c184aa3fd53c0a4295d5))

### [6.0.2](https://github.com/whitespace-se/storybook-addon-html/compare/v6.0.1...v6.0.2) (2024-03-25)


### Bug Fixes

* Remove reference to preset ([f7997e8](https://github.com/whitespace-se/storybook-addon-html/commit/f7997e82f10aec49a5e716584c0c03cd44a0ddbe))

### [6.0.1](https://github.com/whitespace-se/storybook-addon-html/compare/6.0.0...v6.0.1) (2024-03-25)

## [6.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v5.1.4...6.0.0) (2024-03-25)


### ⚠ BREAKING CHANGES

* Rewrite in Typescript with support for Storybook 8 and Prettier 3 based on latest addon kit

### Code Refactoring

* Rewrite in Typescript with support for Storybook 8 and Prettier 3 based on latest addon kit ([4963646](https://github.com/whitespace-se/storybook-addon-html/commit/4963646a1b08eeb19cda90c36d036c11921060c0))

### [5.1.4](https://github.com/whitespace-se/storybook-addon-html/compare/v5.1.3...v5.1.4) (2023-03-13)


### Bug Fixes

* Incompatibility with Storybook 7.0 ([4751ec7](https://github.com/whitespace-se/storybook-addon-html/commit/4751ec73ff55cd9fb7a7a4e452ae8524e42797be))

### [5.1.3](https://github.com/whitespace-se/storybook-addon-html/compare/v5.1.2...v5.1.3) (2023-03-10)

### [5.1.2](https://github.com/whitespace-se/storybook-addon-html/compare/v5.1.1...v5.1.2) (2023-03-10)


### Bug Fixes

* Replace removed hljs theme ([d7204aa](https://github.com/whitespace-se/storybook-addon-html/commit/d7204aa57f66e102ea19719786c29a7115d97a8e))

### [5.1.1](https://github.com/whitespace-se/storybook-addon-html/compare/v5.1.0...v5.1.1) (2022-12-15)


### Bug Fixes

* Outdated peer dep ([81e74f6](https://github.com/whitespace-se/storybook-addon-html/commit/81e74f658b8e60e691a6631061960fc130a187d0))

## [5.1.0](https://github.com/whitespace-se/storybook-addon-html/compare/v5.0.3...v5.1.0) (2022-12-09)


### Features

* Add transform option for custom manipulation ([e7a35b8](https://github.com/whitespace-se/storybook-addon-html/commit/e7a35b87e9afc8d377460ee131c9501a14810b97))


### Bug Fixes

* Match multiline comments ([c23952b](https://github.com/whitespace-se/storybook-addon-html/commit/c23952b75f0e471fd5c50d1a94a5540a9c6c7ad2))


### Reverts

* Revert "ci: Remove autoit/conventional-commits" ([74628b2](https://github.com/whitespace-se/storybook-addon-html/commit/74628b2b3be2abe3bce0d7137e63a9ca1aea87a6))

### [5.0.3](https://github.com/whitespace-se/storybook-addon-html/compare/v5.0.2...v5.0.3) (2022-11-11)

### [5.0.2](https://github.com/whitespace-se/storybook-addon-html/compare/v5.0.1...v5.0.2) (2022-11-11)


### Features

* Add `removeComments` option ([5b4a6e6](https://github.com/whitespace-se/storybook-addon-html/commit/5b4a6e6cef0c53b528903eefd3bebd23963e4aa1)), closes [#73](https://github.com/whitespace-se/storybook-addon-html/issues/73) [#64](https://github.com/whitespace-se/storybook-addon-html/issues/64)

### [5.0.1](https://github.com/whitespace-se/storybook-addon-html/compare/v5.0.0...v5.0.1) (2022-11-11)


### ⚠ BREAKING CHANGES

* Complete rewrite based on the official addon kit structure

### Code Refactoring

* Complete rewrite based on the official addon kit structure ([836d4b9](https://github.com/whitespace-se/storybook-addon-html/commit/836d4b97bdbe52a321210e7d612c53b4f3c0c771))

## [5.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v4.2.0...v5.0.0) (2021-03-26)

## [4.2.0](https://github.com/whitespace-se/storybook-addon-html/compare/v4.1.0...v4.2.0) (2021-01-07)


### Features

* allow empty comments to be removed ([5cf46c0](https://github.com/whitespace-se/storybook-addon-html/commit/5cf46c0a1ff31ae4cf4e5b9a000436368e8df77c))
* allow overriding `showLineNumbers` and `wrapLines` for the highlighter ([121ffb6](https://github.com/whitespace-se/storybook-addon-html/commit/121ffb6260f5f1567d612a8f616d300dec53ed66)), closes [#21](https://github.com/whitespace-se/storybook-addon-html/issues/21)

## [4.1.0](https://github.com/whitespace-se/storybook-addon-html/compare/v4.0.2...v4.1.0) (2021-01-07)

### [4.0.2](https://github.com/whitespace-se/storybook-addon-html/compare/v4.0.1...v4.0.2) (2020-12-14)

### [4.0.1](https://github.com/whitespace-se/storybook-addon-html/compare/v4.0.0...v4.0.1) (2020-12-11)


### Bug Fixes

* show error message when trying to import framework-specific module ([1ef9e1b](https://github.com/whitespace-se/storybook-addon-html/commit/1ef9e1b68f7757558de8d25e47b50dcc8a96b5d7)), closes [#31](https://github.com/whitespace-se/storybook-addon-html/issues/31)

## [4.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v3.0.0...v4.0.0) (2020-12-10)


### ⚠ BREAKING CHANGES

* add preset and support for att frameworks

### Features

* add preset and support for att frameworks ([51a33c8](https://github.com/whitespace-se/storybook-addon-html/commit/51a33c8b23870dd47ac899b98fb92427329ab971))


### Bug Fixes

* assign peer deps ([ae0dabc](https://github.com/whitespace-se/storybook-addon-html/commit/ae0dabc8f316612a9dfa4fe50062667b90643416))
* **examples/react:** simplify Whitespace logo ([4884b04](https://github.com/whitespace-se/storybook-addon-html/commit/4884b0490c081104d896db7e7afdcf92fe893ffb))
* re-add support for options via parameters ([ed19b93](https://github.com/whitespace-se/storybook-addon-html/commit/ed19b93ec6c7f3776e5e16866c7a87694d6ec758))

## [3.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v2.0.1...v3.0.0) (2020-12-09)

### [2.0.1](https://github.com/whitespace-se/storybook-addon-html/compare/v2.0.0...v2.0.1) (2020-09-09)

## [2.0.0](https://github.com/whitespace-se/storybook-addon-html/compare/v1.2.2...v2.0.0) (2020-08-21)


### ⚠ BREAKING CHANGES

* **deps:** Minimum supported Storybook version is now 6.X.X

### Bug Fixes

* ensure code is shown on first render ([0f033b8](https://github.com/whitespace-se/storybook-addon-html/commit/0f033b8c77178d18e700cd5f105b1fa336a65d51))
* pin “Copy” button to bottom of panel ([ed0c7d4](https://github.com/whitespace-se/storybook-addon-html/commit/ed0c7d43b236427fb66995256972a31807a98d7b))


### Miscellaneous Chores

* **deps:** upgrade to support Storybook 6 ([2b049c9](https://github.com/whitespace-se/storybook-addon-html/commit/2b049c9de87216cedd399876a7bcb38770ef9e40))

### [1.2.2](https://github.com/whitespace-se/storybook-addon-html/compare/v1.2.0...v1.2.2) (2020-05-09)

## 1.2.0 (2020-01-07)


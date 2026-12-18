# Third-party licenses

Moss is MIT licensed (see [LICENSE](LICENSE)). It ships or builds on the following third-party work.

## Bundled into the app

| Project                                                                  | License    | Notice                                                                                         |
| ------------------------------------------------------------------------ | ---------- | ---------------------------------------------------------------------------------------------- |
| [three.js](https://threejs.org) (the 3D mascot on the landing)           | MIT        | [licenses/three-MIT.txt](licenses/three-MIT.txt)                                               |
| [tectra](https://tectra-ng.com) (`@tectra-ng/*`, `tectra-ng`)            | MIT        | [github.com/kulakovskyi/tectra-ng](https://github.com/kulakovskyi/tectra-ng/blob/main/LICENSE) |
| [Angular](https://angular.dev) (`@angular/*`)                            | MIT        | [angular.dev/license](https://angular.dev/license)                                             |
| [Transloco](https://jsverse.gitbook.io/transloco) (`@jsverse/transloco`) | MIT        | [github.com/jsverse/transloco](https://github.com/jsverse/transloco/blob/master/LICENSE)       |
| [RxJS](https://rxjs.dev)                                                 | Apache 2.0 | [github.com/ReactiveX/rxjs](https://github.com/ReactiveX/rxjs/blob/master/LICENSE.txt)         |
| [tslib](https://github.com/microsoft/tslib)                              | 0BSD       | [github.com/microsoft/tslib](https://github.com/microsoft/tslib/blob/main/LICENSE.txt)         |

The country flags come with `@tectra-ng/flags` (generated from flag-icons, MIT) and the brand logos with `@tectra-ng/brand-icons` (Simple Icons, CC0); their notices ship in those packages.

`npm run build` also writes `3rdpartylicenses.txt` with the license text of every JavaScript package in the bundle.

## Fonts

| Font                                                 | License                   | How it is loaded                                                                             | Notice                                                                                               |
| ---------------------------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [Onest](https://github.com/googlefonts/onest)        | SIL Open Font License 1.1 | Google Fonts in `src/index.html`; also bundled by `@tectra-ng/ui/export-font` for PDF export | [licenses/onest-OFL.txt](licenses/onest-OFL.txt)                                                     |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | SIL Open Font License 1.1 | Google Fonts in `src/index.html`                                                             | [github.com/JetBrains/JetBrainsMono](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt) |

## Images

The mascot, logo, demo pictures and product images in `public/` are drawn for Moss and are MIT licensed with the rest of the project. The 3D mascot is built in code from the tectra mascot sprite; there are no model files.

## Development tools

Angular CLI, ESLint, Prettier, Tailwind CSS and TypeScript build and check the project and are not shipped to visitors.

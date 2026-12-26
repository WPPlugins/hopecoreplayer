/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const tailwindCss = `/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */
@layer properties {
  @supports (((-webkit-hyphens: none)) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color: rgb(from red r g b)))) {
    *, :before, :after, ::backdrop {
      --tw-border-style: solid;
      --tw-gradient-position: initial;
      --tw-gradient-from: #0000;
      --tw-gradient-via: #0000;
      --tw-gradient-to: #0000;
      --tw-gradient-stops: initial;
      --tw-gradient-via-stops: initial;
      --tw-gradient-from-position: 0%;
      --tw-gradient-via-position: 50%;
      --tw-gradient-to-position: 100%;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-duration: initial;
    }
  }
}

@layer theme {
  :root, :host {
    --hp-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue",
      "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol", "Noto Color Emoji";
    --hp-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    --hp-color-black: #000;
    --hp-color-white: #fff;
    --hp-spacing: .25rem;
    --hp-container-xs: 20rem;
    --hp-text-xs: .75rem;
    --hp-text-xs--line-height: calc(1 / .75);
    --hp-text-sm: .875rem;
    --hp-text-sm--line-height: calc(1.25 / .875);
    --hp-text-base: 1rem;
    --hp-text-base--line-height: calc(1.5 / 1);
    --hp-text-lg: 1.125rem;
    --hp-text-lg--line-height: calc(1.75 / 1.125);
    --hp-text-xl: 1.25rem;
    --hp-text-xl--line-height: calc(1.75 / 1.25);
    --hp-text-2xl: 1.5rem;
    --hp-text-2xl--line-height: calc(2 / 1.5);
    --hp-font-weight-medium: 500;
    --hp-font-weight-semibold: 600;
    --hp-radius-lg: .5rem;
    --hp-animate-spin: spin 1s linear infinite;
    --hp-aspect-video: 16 / 9;
    --hp-default-transition-duration: .15s;
    --hp-default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
    --hp-default-font-family: var(--hp-font-sans);
    --hp-default-mono-font-family: var(--hp-font-mono);
    --hp-color-accent: #fff;
    --hp-color-on-accent: #0a0a0a;
    --hp-color-surface: #0a0a0a;
    --hp-color-surface-elev: #1a1a1a;
    --hp-color-on-surface: #fff;
    --hp-color-on-surface-muted: #a3a3a3;
  }
}

@layer base {
  *, :after, :before, ::backdrop {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  ::file-selector-button {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  html, :host {
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    line-height: 1.5;
    font-family: var(--hp-default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");
    font-feature-settings: var(--hp-default-font-feature-settings, normal);
    font-variation-settings: var(--hp-default-font-variation-settings, normal);
    -webkit-tap-highlight-color: transparent;
  }

  hr {
    height: 0;
    color: inherit;
    border-top-width: 1px;
  }

  abbr:where([title]) {
    -webkit-text-decoration: underline dotted;
    text-decoration: underline dotted;
  }

  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  a {
    color: inherit;
    -webkit-text-decoration: inherit;
    -webkit-text-decoration: inherit;
    -webkit-text-decoration: inherit;
    text-decoration: inherit;
  }

  b, strong {
    font-weight: bolder;
  }

  code, kbd, samp, pre {
    font-family: var(--hp-default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);
    font-feature-settings: var(--hp-default-mono-font-feature-settings, normal);
    font-variation-settings: var(--hp-default-mono-font-variation-settings, normal);
    font-size: 1em;
  }

  small {
    font-size: 80%;
  }

  sub, sup {
    vertical-align: baseline;
    font-size: 75%;
    line-height: 0;
    position: relative;
  }

  sub {
    bottom: -.25em;
  }

  sup {
    top: -.5em;
  }

  table {
    text-indent: 0;
    border-color: inherit;
    border-collapse: collapse;
  }

  :-moz-focusring:where(:not(iframe)) {
    outline: auto;
  }

  progress {
    vertical-align: baseline;
  }

  summary {
    display: list-item;
  }

  ol, ul, menu {
    list-style: none;
  }

  img, svg, video, canvas, audio, iframe, embed, object {
    vertical-align: middle;
    display: block;
  }

  img, video {
    max-width: 100%;
    height: auto;
  }

  button, input, select, optgroup, textarea {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    opacity: 1;
    background-color: #0000;
    border-radius: 0;
  }

  ::file-selector-button {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    opacity: 1;
    background-color: #0000;
    border-radius: 0;
  }

  :where(select:is([multiple], [size])) optgroup {
    font-weight: bolder;
  }

  :where(select:is([multiple], [size])) optgroup option {
    padding-inline-start: 20px;
  }

  ::file-selector-button {
    margin-inline-end: 4px;
  }

  ::placeholder {
    opacity: 1;
  }

  @supports (not ((-webkit-appearance: -apple-pay-button))) or (contain-intrinsic-size: 1px) {
    ::placeholder {
      color: currentColor;
    }

    @supports (color: color-mix(in lab, red, red)) {
      ::placeholder {
        color: color-mix(in oklab, currentcolor 50%, transparent);
      }
    }
  }

  textarea {
    resize: vertical;
  }

  ::-webkit-search-decoration {
    -webkit-appearance: none;
  }

  ::-webkit-date-and-time-value {
    min-height: 1lh;
    text-align: inherit;
  }

  ::-webkit-datetime-edit {
    display: inline-flex;
  }

  ::-webkit-datetime-edit-fields-wrapper {
    padding: 0;
  }

  ::-webkit-datetime-edit {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-year-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-month-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-day-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-hour-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-minute-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-second-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-millisecond-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-meridiem-field {
    padding-block: 0;
  }

  ::-webkit-calendar-picker-indicator {
    line-height: 1;
  }

  :-moz-ui-invalid {
    box-shadow: none;
  }

  button, input:where([type="button"], [type="reset"], [type="submit"]) {
    appearance: button;
  }

  ::file-selector-button {
    appearance: button;
  }

  ::-webkit-inner-spin-button {
    height: auto;
  }

  ::-webkit-outer-spin-button {
    height: auto;
  }

  [hidden]:where(:not([hidden="until-found"])) {
    display: none !important;
  }
}

@layer components;

@layer utilities {
  .hp\\:pointer-events-auto {
    pointer-events: auto;
  }

  .hp\\:pointer-events-none {
    pointer-events: none;
  }

  .hp\\:absolute {
    position: absolute;
  }

  .hp\\:relative {
    position: relative;
  }

  .hp\\:sticky {
    position: sticky;
  }

  .hp\\:inset-0 {
    inset: 0;
  }

  .hp\\:inset-x-0 {
    inset-inline: 0;
  }

  .hp\\:inset-y-0 {
    inset-block: 0;
  }

  .hp\\:top-1 {
    top: var(--hp-spacing);
  }

  .hp\\:top-1\\/2 {
    top: 50%;
  }

  .hp\\:right-0 {
    right: 0;
  }

  .hp\\:right-1 {
    right: var(--hp-spacing);
  }

  .hp\\:right-2 {
    right: calc(var(--hp-spacing) * 2);
  }

  .hp\\:bottom-0 {
    bottom: 0;
  }

  .hp\\:bottom-full {
    bottom: 100%;
  }

  .hp\\:z-10 {
    z-index: 10;
  }

  .hp\\:z-20 {
    z-index: 20;
  }

  .hp\\:z-30 {
    z-index: 30;
  }

  .hp\\:z-40 {
    z-index: 40;
  }

  .hp\\:m-0 {
    margin: 0;
  }

  .hp\\:my-1 {
    margin-block: var(--hp-spacing);
  }

  .hp\\:mt-0\\.5 {
    margin-top: calc(var(--hp-spacing) * .5);
  }

  .hp\\:mt-1 {
    margin-top: var(--hp-spacing);
  }

  .hp\\:mt-2 {
    margin-top: calc(var(--hp-spacing) * 2);
  }

  .hp\\:mt-8 {
    margin-top: calc(var(--hp-spacing) * 8);
  }

  .hp\\:mb-1 {
    margin-bottom: var(--hp-spacing);
  }

  .hp\\:mb-2 {
    margin-bottom: calc(var(--hp-spacing) * 2);
  }

  .hp\\:mb-16 {
    margin-bottom: calc(var(--hp-spacing) * 16);
  }

  .hp\\:ml-1 {
    margin-left: var(--hp-spacing);
  }

  .hp\\:block {
    display: block;
  }

  .hp\\:flex {
    display: flex;
  }

  .hp\\:hidden {
    display: none;
  }

  .hp\\:inline-block {
    display: inline-block;
  }

  .hp\\:aspect-\\[9\\/16\\] {
    aspect-ratio: 9 / 16;
  }

  .hp\\:aspect-video {
    aspect-ratio: var(--hp-aspect-video);
  }

  .hp\\:h-0\\.5 {
    height: calc(var(--hp-spacing) * .5);
  }

  .hp\\:h-1 {
    height: var(--hp-spacing);
  }

  .hp\\:h-1\\/3 {
    height: 33.3333%;
  }

  .hp\\:h-3 {
    height: calc(var(--hp-spacing) * 3);
  }

  .hp\\:h-6 {
    height: calc(var(--hp-spacing) * 6);
  }

  .hp\\:h-7 {
    height: calc(var(--hp-spacing) * 7);
  }

  .hp\\:h-8 {
    height: calc(var(--hp-spacing) * 8);
  }

  .hp\\:h-9 {
    height: calc(var(--hp-spacing) * 9);
  }

  .hp\\:h-10 {
    height: calc(var(--hp-spacing) * 10);
  }

  .hp\\:h-16 {
    height: calc(var(--hp-spacing) * 16);
  }

  .hp\\:h-\\[var\\(--hp-ctrl-btn-size\\)\\] {
    height: var(--hp-ctrl-btn-size);
  }

  .hp\\:h-\\[var\\(--hp-seek-hit-h\\)\\] {
    height: var(--hp-seek-hit-h);
  }

  .hp\\:h-\\[var\\(--hp-seek-track-h\\)\\] {
    height: var(--hp-seek-track-h);
  }

  .hp\\:h-full {
    height: 100%;
  }

  .hp\\:max-h-64 {
    max-height: calc(var(--hp-spacing) * 64);
  }

  .hp\\:max-h-80 {
    max-height: calc(var(--hp-spacing) * 80);
  }

  .hp\\:w-0 {
    width: 0;
  }

  .hp\\:w-1 {
    width: var(--hp-spacing);
  }

  .hp\\:w-3 {
    width: calc(var(--hp-spacing) * 3);
  }

  .hp\\:w-6 {
    width: calc(var(--hp-spacing) * 6);
  }

  .hp\\:w-7 {
    width: calc(var(--hp-spacing) * 7);
  }

  .hp\\:w-8 {
    width: calc(var(--hp-spacing) * 8);
  }

  .hp\\:w-9 {
    width: calc(var(--hp-spacing) * 9);
  }

  .hp\\:w-10 {
    width: calc(var(--hp-spacing) * 10);
  }

  .hp\\:w-14 {
    width: calc(var(--hp-spacing) * 14);
  }

  .hp\\:w-16 {
    width: calc(var(--hp-spacing) * 16);
  }

  .hp\\:w-72 {
    width: calc(var(--hp-spacing) * 72);
  }

  .hp\\:w-\\[var\\(--hp-ctrl-btn-size\\)\\] {
    width: var(--hp-ctrl-btn-size);
  }

  .hp\\:w-full {
    width: 100%;
  }

  .hp\\:w-max {
    width: max-content;
  }

  .hp\\:max-w-\\[80\\%\\] {
    max-width: 80%;
  }

  .hp\\:max-w-\\[85\\%\\] {
    max-width: 85%;
  }

  .hp\\:max-w-\\[min\\(18rem\\,calc\\(100vw_-_1rem\\)\\)\\] {
    max-width: min(18rem, 100vw - 1rem);
  }

  .hp\\:max-w-full {
    max-width: 100%;
  }

  .hp\\:max-w-xs {
    max-width: var(--hp-container-xs);
  }

  .hp\\:min-w-0 {
    min-width: 0;
  }

  .hp\\:min-w-48 {
    min-width: calc(var(--hp-spacing) * 48);
  }

  .hp\\:flex-1 {
    flex: 1;
  }

  .hp\\:flex-shrink-0, .hp\\:shrink-0 {
    flex-shrink: 0;
  }

  .hp\\:animate-spin {
    animation: var(--hp-animate-spin);
  }

  .hp\\:cursor-pointer {
    cursor: pointer;
  }

  .hp\\:touch-none {
    touch-action: none;
  }

  .hp\\:list-none {
    list-style-type: none;
  }

  .hp\\:flex-col {
    flex-direction: column;
  }

  .hp\\:flex-wrap {
    flex-wrap: wrap;
  }

  .hp\\:items-center {
    align-items: center;
  }

  .hp\\:items-end {
    align-items: flex-end;
  }

  .hp\\:justify-between {
    justify-content: space-between;
  }

  .hp\\:justify-center {
    justify-content: center;
  }

  .hp\\:gap-0\\.5 {
    gap: calc(var(--hp-spacing) * .5);
  }

  .hp\\:gap-1 {
    gap: var(--hp-spacing);
  }

  .hp\\:gap-1\\.5 {
    gap: calc(var(--hp-spacing) * 1.5);
  }

  .hp\\:gap-2 {
    gap: calc(var(--hp-spacing) * 2);
  }

  .hp\\:gap-3 {
    gap: calc(var(--hp-spacing) * 3);
  }

  .hp\\:gap-4 {
    gap: calc(var(--hp-spacing) * 4);
  }

  .hp\\:self-end {
    align-self: flex-end;
  }

  .hp\\:truncate {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }

  .hp\\:overflow-hidden {
    overflow: hidden;
  }

  .hp\\:overflow-y-auto {
    overflow-y: auto;
  }

  .hp\\:rounded {
    border-radius: .25rem;
  }

  .hp\\:rounded-full {
    border-radius: 3.40282e38px;
  }

  .hp\\:rounded-lg {
    border-radius: var(--hp-radius-lg);
  }

  .hp\\:border {
    border-style: var(--tw-border-style);
    border-width: 1px;
  }

  .hp\\:border-0 {
    border-style: var(--tw-border-style);
    border-width: 0;
  }

  .hp\\:border-2 {
    border-style: var(--tw-border-style);
    border-width: 2px;
  }

  .hp\\:border-\\[3px\\] {
    border-style: var(--tw-border-style);
    border-width: 3px;
  }

  .hp\\:border-t {
    border-top-style: var(--tw-border-style);
    border-top-width: 1px;
  }

  .hp\\:border-on-surface\\/10 {
    border-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:border-on-surface\\/10 {
      border-color: color-mix(in oklab, var(--hp-color-on-surface) 10%, transparent);
    }
  }

  .hp\\:border-on-surface\\/20 {
    border-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:border-on-surface\\/20 {
      border-color: color-mix(in oklab, var(--hp-color-on-surface) 20%, transparent);
    }
  }

  .hp\\:border-on-surface\\/30 {
    border-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:border-on-surface\\/30 {
      border-color: color-mix(in oklab, var(--hp-color-on-surface) 30%, transparent);
    }
  }

  .hp\\:border-t-accent {
    border-top-color: var(--hp-color-accent);
  }

  .hp\\:bg-accent, .hp\\:bg-accent\\/15 {
    background-color: var(--hp-color-accent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-accent\\/15 {
      background-color: color-mix(in oklab, var(--hp-color-accent) 15%, transparent);
    }
  }

  .hp\\:bg-black, .hp\\:bg-black\\/30 {
    background-color: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-black\\/30 {
      background-color: color-mix(in oklab, var(--hp-color-black) 30%, transparent);
    }
  }

  .hp\\:bg-black\\/40 {
    background-color: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-black\\/40 {
      background-color: color-mix(in oklab, var(--hp-color-black) 40%, transparent);
    }
  }

  .hp\\:bg-black\\/60 {
    background-color: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-black\\/60 {
      background-color: color-mix(in oklab, var(--hp-color-black) 60%, transparent);
    }
  }

  .hp\\:bg-black\\/70 {
    background-color: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-black\\/70 {
      background-color: color-mix(in oklab, var(--hp-color-black) 70%, transparent);
    }
  }

  .hp\\:bg-black\\/85 {
    background-color: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-black\\/85 {
      background-color: color-mix(in oklab, var(--hp-color-black) 85%, transparent);
    }
  }

  .hp\\:bg-on-surface\\/20 {
    background-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-on-surface\\/20 {
      background-color: color-mix(in oklab, var(--hp-color-on-surface) 20%, transparent);
    }
  }

  .hp\\:bg-on-surface\\/25 {
    background-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-on-surface\\/25 {
      background-color: color-mix(in oklab, var(--hp-color-on-surface) 25%, transparent);
    }
  }

  .hp\\:bg-on-surface\\/40 {
    background-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-on-surface\\/40 {
      background-color: color-mix(in oklab, var(--hp-color-on-surface) 40%, transparent);
    }
  }

  .hp\\:bg-surface {
    background-color: var(--hp-color-surface);
  }

  .hp\\:bg-surface-elev {
    background-color: var(--hp-color-surface-elev);
  }

  .hp\\:bg-transparent {
    background-color: #0000;
  }

  .hp\\:bg-white, .hp\\:bg-white\\/15 {
    background-color: var(--hp-color-white);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-white\\/15 {
      background-color: color-mix(in oklab, var(--hp-color-white) 15%, transparent);
    }
  }

  .hp\\:bg-white\\/30 {
    background-color: var(--hp-color-white);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-white\\/30 {
      background-color: color-mix(in oklab, var(--hp-color-white) 30%, transparent);
    }
  }

  .hp\\:bg-white\\/40 {
    background-color: var(--hp-color-white);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:bg-white\\/40 {
      background-color: color-mix(in oklab, var(--hp-color-white) 40%, transparent);
    }
  }

  .hp\\:bg-gradient-to-t {
    --tw-gradient-position: to top in oklab;
    background-image: linear-gradient(var(--tw-gradient-stops));
  }

  .hp\\:from-black\\/80 {
    --tw-gradient-from: var(--hp-color-black);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:from-black\\/80 {
      --tw-gradient-from: color-mix(in oklab, var(--hp-color-black) 80%, transparent);
    }
  }

  .hp\\:from-black\\/80 {
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .hp\\:to-transparent {
    --tw-gradient-to: transparent;
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .hp\\:bg-cover {
    background-size: cover;
  }

  .hp\\:bg-center {
    background-position: center;
  }

  .hp\\:object-cover {
    object-fit: cover;
  }

  .hp\\:p-0 {
    padding: 0;
  }

  .hp\\:p-1\\.5 {
    padding: calc(var(--hp-spacing) * 1.5);
  }

  .hp\\:p-2 {
    padding: calc(var(--hp-spacing) * 2);
  }

  .hp\\:p-3 {
    padding: calc(var(--hp-spacing) * 3);
  }

  .hp\\:p-4 {
    padding: calc(var(--hp-spacing) * 4);
  }

  .hp\\:px-1 {
    padding-inline: var(--hp-spacing);
  }

  .hp\\:px-1\\.5 {
    padding-inline: calc(var(--hp-spacing) * 1.5);
  }

  .hp\\:px-2 {
    padding-inline: calc(var(--hp-spacing) * 2);
  }

  .hp\\:px-3 {
    padding-inline: calc(var(--hp-spacing) * 3);
  }

  .hp\\:px-4 {
    padding-inline: calc(var(--hp-spacing) * 4);
  }

  .hp\\:py-1 {
    padding-block: var(--hp-spacing);
  }

  .hp\\:py-1\\.5 {
    padding-block: calc(var(--hp-spacing) * 1.5);
  }

  .hp\\:py-2 {
    padding-block: calc(var(--hp-spacing) * 2);
  }

  .hp\\:pt-6 {
    padding-top: calc(var(--hp-spacing) * 6);
  }

  .hp\\:pb-2 {
    padding-bottom: calc(var(--hp-spacing) * 2);
  }

  .hp\\:text-center {
    text-align: center;
  }

  .hp\\:text-left {
    text-align: left;
  }

  .hp\\:font-mono {
    font-family: var(--hp-font-mono);
  }

  .hp\\:text-2xl {
    font-size: var(--hp-text-2xl);
    line-height: var(--tw-leading, var(--hp-text-2xl--line-height));
  }

  .hp\\:text-base {
    font-size: var(--hp-text-base);
    line-height: var(--tw-leading, var(--hp-text-base--line-height));
  }

  .hp\\:text-lg {
    font-size: var(--hp-text-lg);
    line-height: var(--tw-leading, var(--hp-text-lg--line-height));
  }

  .hp\\:text-sm {
    font-size: var(--hp-text-sm);
    line-height: var(--tw-leading, var(--hp-text-sm--line-height));
  }

  .hp\\:text-xl {
    font-size: var(--hp-text-xl);
    line-height: var(--tw-leading, var(--hp-text-xl--line-height));
  }

  .hp\\:text-xs {
    font-size: var(--hp-text-xs);
    line-height: var(--tw-leading, var(--hp-text-xs--line-height));
  }

  .hp\\:text-\\[length\\:var\\(--hp-ctrl-icon-size\\)\\] {
    font-size: var(--hp-ctrl-icon-size);
  }

  .hp\\:leading-none {
    --tw-leading: 1;
    line-height: 1;
  }

  .hp\\:font-medium {
    --tw-font-weight: var(--hp-font-weight-medium);
    font-weight: var(--hp-font-weight-medium);
  }

  .hp\\:font-semibold {
    --tw-font-weight: var(--hp-font-weight-semibold);
    font-weight: var(--hp-font-weight-semibold);
  }

  .hp\\:whitespace-nowrap {
    white-space: nowrap;
  }

  .hp\\:text-accent {
    color: var(--hp-color-accent);
  }

  .hp\\:text-on-accent {
    color: var(--hp-color-on-accent);
  }

  .hp\\:text-on-surface {
    color: var(--hp-color-on-surface);
  }

  .hp\\:text-on-surface-muted {
    color: var(--hp-color-on-surface-muted);
  }

  .hp\\:text-white {
    color: var(--hp-color-white);
  }

  .hp\\:tabular-nums {
    --tw-numeric-spacing: tabular-nums;
    font-variant-numeric: var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );
  }

  .hp\\:underline {
    text-decoration-line: underline;
  }

  .hp\\:opacity-0 {
    opacity: 0;
  }

  .hp\\:opacity-60 {
    opacity: .6;
  }

  .hp\\:opacity-70 {
    opacity: .7;
  }

  .hp\\:opacity-80 {
    opacity: .8;
  }

  .hp\\:opacity-90 {
    opacity: .9;
  }

  .hp\\:shadow-lg {
    --tw-shadow: 0 10px 15px -3px var(--tw-shadow-color, #0000001a), 0 4px 6px -4px var(--tw-shadow-color, #0000001a);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .hp\\:shadow-xl {
    --tw-shadow: 0 20px 25px -5px var(--tw-shadow-color, #0000001a), 0 8px 10px -6px var(--tw-shadow-color, #0000001a);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .hp\\:drop-shadow {
    --tw-drop-shadow-size: drop-shadow(0 1px 2px var(--tw-drop-shadow-color, #0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color, #0000000f));
    --tw-drop-shadow: drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);
    filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
  }

  .hp\\:transition-\\[height\\] {
    transition-property: height;
    transition-timing-function: var(--tw-ease, var(--hp-default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--hp-default-transition-duration));
  }

  .hp\\:transition-opacity {
    transition-property: opacity;
    transition-timing-function: var(--tw-ease, var(--hp-default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--hp-default-transition-duration));
  }

  .hp\\:transition-transform {
    transition-property: transform, translate, scale, rotate;
    transition-timing-function: var(--tw-ease, var(--hp-default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--hp-default-transition-duration));
  }

  .hp\\:duration-100 {
    --tw-duration: .1s;
    transition-duration: .1s;
  }

  .hp\\:duration-150 {
    --tw-duration: .15s;
    transition-duration: .15s;
  }

  .hp\\:duration-200 {
    --tw-duration: .2s;
    transition-duration: .2s;
  }

  .hp\\:duration-300 {
    --tw-duration: .3s;
    transition-duration: .3s;
  }

  .hp\\:duration-\\[180ms\\] {
    --tw-duration: .18s;
    transition-duration: .18s;
  }

  .hp\\:select-none {
    -webkit-user-select: none;
    user-select: none;
  }

  @media (hover: hover) {
    .hp\\:group-hover\\:h-\\[var\\(--hp-seek-track-h-hover\\)\\]:is(:where(.hp\\:group):hover *) {
      height: var(--hp-seek-track-h-hover);
    }

    .hp\\:hover\\:bg-on-surface\\/5:hover {
      background-color: var(--hp-color-on-surface);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hp\\:hover\\:bg-on-surface\\/5:hover {
        background-color: color-mix(in oklab, var(--hp-color-on-surface) 5%, transparent);
      }
    }

    .hp\\:hover\\:bg-on-surface\\/10:hover {
      background-color: var(--hp-color-on-surface);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hp\\:hover\\:bg-on-surface\\/10:hover {
        background-color: color-mix(in oklab, var(--hp-color-on-surface) 10%, transparent);
      }
    }

    .hp\\:hover\\:opacity-80:hover {
      opacity: .8;
    }
  }

  .hp\\:active\\:bg-on-surface\\/15:active {
    background-color: var(--hp-color-on-surface);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:active\\:bg-on-surface\\/15:active {
      background-color: color-mix(in oklab, var(--hp-color-on-surface) 15%, transparent);
    }
  }

  .hp\\:data-\\[active\\=true\\]\\:bg-accent\\/15[data-active="true"] {
    background-color: var(--hp-color-accent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .hp\\:data-\\[active\\=true\\]\\:bg-accent\\/15[data-active="true"] {
      background-color: color-mix(in oklab, var(--hp-color-accent) 15%, transparent);
    }
  }

  .hp\\:data-\\[active\\=true\\]\\:text-on-surface[data-active="true"] {
    color: var(--hp-color-on-surface);
  }
}

.hp-icon {
  font-variant: normal;
  text-transform: none;
  speak: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-family: hope-icons;
  font-style: normal;
  font-weight: normal;
  line-height: 1;
}

.hp-icon-airplay:before {
  content: "";
}

.hp-icon-cast-connected:before {
  content: "";
}

.hp-icon-cast:before {
  content: "";
}

.hp-icon-check:before {
  content: "";
}

.hp-icon-chevron-left:before {
  content: "";
}

.hp-icon-close:before {
  content: "";
}

.hp-icon-fullscreen-enter:before {
  content: "";
}

.hp-icon-fullscreen-exit:before {
  content: "";
}

.hp-icon-grid:before {
  content: "";
}

.hp-icon-loop:before {
  content: "";
}

.hp-icon-pause:before {
  content: "";
}

.hp-icon-pip:before {
  content: "";
}

.hp-icon-play:before {
  content: "";
}

.hp-icon-settings:before {
  content: "";
}

.hp-icon-share:before {
  content: "";
}

.hp-icon-skip-back:before {
  content: "";
}

.hp-icon-skip-forward:before {
  content: "";
}

.hp-icon-transcript:before {
  content: "";
}

.hp-icon-volume-high:before {
  content: "";
}

.hp-icon-volume-low:before {
  content: "";
}

.hp-icon-volume-muted:before {
  content: "";
}

.hp-icon-warning:before {
  content: "";
}

:host {
  --hp-radius: 8px;
  --hp-chip-bg: #ffffff14;
  --hp-chip-bg-hover: #ffffff2e;
  --hp-chip-bg-active: #ffffff42;
  --hp-chip-border: #ffffff29;
  --hp-chip-border-hover: #ffffff4d;
  --hp-chip-blur: 14px;
  --hp-chip-shadow: 0 4px 18px #00000047, inset 0 1px 0 #ffffff12;
  --hp-chip-radius: 10px;
  --hp-chip-text: var(--hp-color-on-surface, #fff);
  --hp-chrome-scrim: linear-gradient(to top, #00000080 0%, #0000003d 50%, #0000 100%);
  --hp-chrome-scrim-height: min(150px, 45%);
  --hp-chip-backdrop-brightness: .78;
  --hp-ctrl-shadow: drop-shadow(0 1px 1.5px #0000008c);
  --hp-panel-bg: #ffffffb8;
  --hp-panel-blur: 26px;
  --hp-panel-border: #0f11171a;
  --hp-panel-text: #15171c;
  --hp-panel-text-muted: #5b6270;
  --hp-panel-text-shadow: none;
  --hp-ctrl-btn-size: 32px;
  --hp-ctrl-icon-size: 16px;
  --hp-seek-hit-h: 16px;
  --hp-seek-track-h: 4px;
  --hp-seek-track-h-hover: 6px;
  --hp-seek-thumb-size: 12px;
  --hp-tooltip-bg: #ffffffe6;
  --hp-tooltip-text: #15171c;
  --hp-tooltip-key-bg: #0f11171a;
  --hp-tooltip-key-text: #15171c;
  --hp-caption-font-size: 16px;
  --hp-caption-bg: #000000bf;
  --hp-caption-text: #fff;
  --hp-caption-radius: 4px;
  background: var(--hp-color-surface, #0a0a0a);
  width: 100%;
  color: var(--hp-color-on-surface, #fff);
  border-radius: var(--hp-radius);
  font-family: var(--hp-font-family, system-ui, -apple-system, sans-serif);
  line-height: 1;
  display: block;
}

.hp-chip {
  background: var(--hp-chip-bg);
  border: 1px solid var(--hp-chip-border);
  border-radius: var(--hp-chip-radius);
  -webkit-backdrop-filter: blur(var(--hp-chip-blur)) saturate(160%);
  box-shadow: var(--hp-chip-shadow);
  color: var(--hp-chip-text);
  transition: background-color .16s, border-color .16s, box-shadow .16s, transform .12s;
}

@media (hover: hover) {
  .hp-chip:hover {
    background: var(--hp-chip-bg-hover);
    border-color: var(--hp-chip-border-hover);
  }
}

button.hp-chip:active {
  background: var(--hp-chip-bg-active);
  transform: scale(.94);
}

.hp-chip:focus-visible {
  outline: 2px solid var(--hp-color-accent, #fff);
  outline-offset: 2px;
}

.hp-chip-panel, .hp-chip-panel:hover {
  background: var(--hp-panel-bg);
  border-color: var(--hp-panel-border);
  -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
  text-shadow: var(--hp-panel-text-shadow, none);
}

.hp-chip-panel {
  --hp-color-on-surface: var(--hp-panel-text);
  --hp-color-on-surface-muted: var(--hp-panel-text-muted);
  color: var(--hp-panel-text);
}

.hp-tooltip {
  background: var(--hp-tooltip-bg);
  color: var(--hp-tooltip-text);
  border-radius: calc(var(--hp-radius) * .75);
  box-shadow: var(--hp-pop-shadow, 0 4px 14px #00000059);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  font-weight: 500;
}

.hp-tooltip-key {
  background: var(--hp-tooltip-key-bg);
  min-width: 16px;
  height: 16px;
  color: var(--hp-tooltip-key-text);
  text-transform: uppercase;
  border-radius: 4px;
  justify-content: center;
  align-items: center;
  padding: 0 4px;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  display: inline-flex;
}

.hp-group {
  background: var(--hp-chip-bg);
  border: 1px solid var(--hp-chip-border);
  -webkit-backdrop-filter: blur(var(--hp-chip-blur)) saturate(160%) brightness(var(--hp-chip-backdrop-brightness, 1));
  box-shadow: var(--hp-chip-shadow);
  border-radius: 9999px;
}

.hp-group-left {
  position: relative;
}

.hp-loading-ring {
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  filter: drop-shadow(0 0 3px var(--hp-color-accent, #fff));
  transition: opacity .22s;
  position: absolute;
  inset: -1px;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-loading-ring {
    filter: drop-shadow(0 0 3px color-mix(in srgb, var(--hp-color-accent, #fff) 70%, transparent));
  }
}

.hp-loading-ring-mask {
  border-radius: inherit;
  -webkit-mask-composite: xor;
  -webkit-mask-composite: xor, source-over;
  padding: 2px;
  position: absolute;
  inset: 0;
  overflow: hidden;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor, source-over;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}

.hp-loading-ring-mask > span {
  aspect-ratio: 1;
  background: conic-gradient(from 0deg, transparent 0deg 150deg, var(--hp-color-accent, #fff) 260deg, var(--hp-color-accent, #fff) 340deg, transparent 360deg);
  width: max(100%, 160px);
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-loading-ring-mask > span {
    background: conic-gradient(from 0deg, transparent 0deg 150deg, color-mix(in srgb, var(--hp-color-accent, #fff) 30%, transparent) 260deg, var(--hp-color-accent, #fff) 340deg, transparent 360deg);
  }
}

.hp-loading-ring-mask > span {
  animation: 1.1s linear infinite paused hp-loading-ring-spin;
}

.hp-group-left[data-loading] > .hp-loading-ring {
  opacity: 1;
}

.hp-group-left[data-loading] > .hp-loading-ring .hp-loading-ring-mask > span {
  animation-play-state: running;
}

@keyframes hp-loading-ring-spin {
  to {
    rotate: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp-loading-ring-mask > span {
    background: var(--hp-color-accent, #fff);
    animation: none;
  }

  .hp-group-left[data-loading] > .hp-loading-ring {
    animation: 1.6s ease-in-out infinite hp-loading-ring-pulse;
  }
}

@keyframes hp-loading-ring-pulse {
  50% {
    opacity: .35;
  }
}

.hp-center-play > .hp-chip {
  -webkit-backdrop-filter: blur(var(--hp-chip-blur)) saturate(160%) brightness(var(--hp-chip-backdrop-brightness, 1));
}

.hp-group .hp-icon, .hp-group [part="time-display"], .hp-group .hp-live-badge, .hp-group [part="live-clock"], .hp-group .hp-skip-num, .hp-center-play .hp-icon {
  filter: var(--hp-ctrl-shadow, none);
}

.hp-chrome:before {
  content: "";
  height: var(--hp-chrome-scrim-height);
  background: var(--hp-chrome-scrim);
  pointer-events: none;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

.video-area[data-compact] > .hp-chrome:after {
  content: "";
  background: var(--hp-chrome-scrim);
  opacity: .7;
  pointer-events: none;
  height: min(90px, 30%);
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  transform: scaleY(-1);
}

.hp-group button.hp-chip {
  box-shadow: none;
  -webkit-backdrop-filter: none;
  background: none;
  border-color: #0000;
}

@media (hover: hover) {
  .hp-group button.hp-chip:hover {
    background: var(--hp-chip-bg-hover);
  }
}

.hp-group button.hp-chip:active {
  background: var(--hp-chip-bg-active);
}

:host([data-theme="glass-dark"]), :host([data-theme="neo-dark"]), :host([data-theme="mono"]) {
  --hp-panel-bg: #0a0a0e8c;
  --hp-panel-border: #ffffff1a;
  --hp-panel-text: #fff;
  --hp-panel-text-muted: #a3a3a3;
  --hp-panel-text-shadow: 0 1px 3px #000000a6;
  --hp-tooltip-bg: #0a0a0aeb;
  --hp-tooltip-text: #fff;
  --hp-tooltip-key-bg: #ffffff2e;
  --hp-tooltip-key-text: #fff;
}

:host([data-theme="glass-dark"]) {
  --hp-chip-bg: #0a0a0e73;
  --hp-chip-bg-hover: #0a0a0e9e;
  --hp-chip-bg-active: #0a0a0ebf;
  --hp-chip-border: #ffffff14;
  --hp-chip-border-hover: #ffffff29;
  --hp-chip-shadow: 0 4px 18px #0006, inset 0 1px 0 #ffffff0a;
  --hp-panel-bg: #08080cb8;
  --hp-chip-backdrop-brightness: 1;
}

:host([data-theme="neo-dark"]) {
  --hp-chip-bg: #24242a;
  --hp-chip-bg-hover: #2a2a31;
  --hp-chip-bg-active: #1e1e23;
  --hp-chip-border: transparent;
  --hp-chip-border-hover: transparent;
  --hp-chip-blur: 0px;
  --hp-chip-shadow: 5px 5px 10px #00000080, -4px -4px 9px #ffffff09;
  --hp-chip-radius: 12px;
  --hp-color-surface: #1b1b20;
  --hp-panel-bg: #1e1e23;
  --hp-panel-text-shadow: none;
  --hp-chrome-scrim: none;
  --hp-chip-backdrop-brightness: 1;
  --hp-ctrl-shadow: none;
}

:host([data-theme="neo-dark"]) button.hp-chip:active {
  box-shadow: inset 3px 3px 6px #00000080, inset -2px -2px 5px #ffffff08;
}

:host([data-theme="mono"]) {
  --hp-chip-bg: #ffffff0a;
  --hp-chip-bg-hover: #ffffff1a;
  --hp-chip-border: #ffffff14;
  --hp-chip-border-hover: #ffffff24;
  --hp-chip-blur: 0px;
  --hp-chip-shadow: none;
  --hp-panel-bg: #0a0a0aeb;
  --hp-panel-text-shadow: none;
}

@media (pointer: coarse) {
  :host {
    --hp-ctrl-btn-size: 40px;
    --hp-ctrl-icon-size: 18px;
    --hp-seek-hit-h: 28px;
    --hp-seek-track-h: 5px;
    --hp-seek-track-h-hover: 7px;
    --hp-seek-thumb-size: 14px;
    --hp-caption-font-size: 19px;
  }
}

:host(:is(:fullscreen, :-webkit-full-screen)) {
  --hp-ctrl-btn-size: 44px;
  --hp-ctrl-icon-size: 20px;
  --hp-seek-hit-h: 26px;
  --hp-seek-track-h: 6px;
  --hp-seek-track-h-hover: 8px;
  --hp-seek-thumb-size: 18px;
  --hp-caption-font-size: 22px;
}

:host(:is(:fullscreen, :-webkit-full-screen)) [part="control-bar"] {
  padding: 28px 20px 18px;
}

[part="control-bar"][data-compact] {
  padding-inline: 0;
  padding-bottom: 0;
}

[part="control-bar"][data-compact] > :not(.hp-seekbar) {
  padding-inline: 12px;
}

[part="control-bar"][data-compact] > .hp-seekbar {
  order: 2;
}

[part="control-bar"][data-compact] :is(.hp-seekbar, .hp-chapters) {
  align-items: flex-end;
}

[part="control-bar"][data-compact] .hp-seek-marker {
  top: calc(100% - var(--hp-seek-track-h) / 2);
}

[part="control-bar"][data-compact] .hp-seek-thumb {
  display: none;
}

[part="control-bar"][data-mobile] {
  --hp-ctrl-btn-size: 38px;
  background: linear-gradient(to top, #000000b3, #0000);
  padding-top: 18px;
}

[part="control-bar"][data-mobile] > :not(.hp-seekbar) {
  padding-inline: 4px;
}

[part="control-bar"][data-mobile] .hp-skip-btn {
  display: none !important;
}

[part="control-bar"][data-mobile] .hp-group {
  box-shadow: none;
  -webkit-backdrop-filter: none;
  background: none;
  border-color: #0000;
  gap: 0;
  padding-inline: 0;
}

[part="control-bar"][data-mobile] [part="time-display"] {
  margin-inline-start: 2px;
  font-size: 12.5px;
}

.video-area {
  width: 100%;
  aspect-ratio: var(--hp-aspect-ratio, 16 / 9);
  border-radius: var(--hp-radius);
  background: var(--hp-color-surface, #0a0a0a);
  position: relative;
  overflow: hidden;
}

.video-area[data-compact] {
  --hp-caption-font-size: 13px;
}

.video-area[data-story] {
  aspect-ratio: 9 / 16;
  max-width: 49.5vh;
  max-height: 88vh;
  margin: 0 auto;
}

:host(:is(:fullscreen, :-webkit-full-screen)) {
  background: #000;
  border-radius: 0;
}

:host(:is(:fullscreen, :-webkit-full-screen)) .hp-root {
  height: 100%;
}

:host(:is(:fullscreen, :-webkit-full-screen)) .video-area {
  aspect-ratio: auto;
  background: #000;
  border-radius: 0;
  width: 100%;
  height: 100%;
}

:host(:is(:fullscreen, :-webkit-full-screen)) .video-area[data-story] {
  aspect-ratio: 9 / 16;
  width: auto;
  max-width: 100%;
  height: 100%;
  max-height: none;
  margin: 0 auto;
}

.media-layer {
  position: absolute;
  inset: 0;
}

.media-layer video {
  object-fit: contain;
  background: #000;
  width: 100%;
  height: 100%;
}

.hp-center-x {
  transform: translateX(-50%);
}

.hp-center-y {
  transform: translateY(-50%);
}

.hp-chip-panel[data-drop] {
  margin-top: 8px;
  margin-bottom: 0;
  top: 100%;
  bottom: auto;
}

.hp-top-bar {
  pointer-events: none;
  display: flex;
  position: absolute;
  top: 8px;
  right: 8px;
}

.hp-top-bar > * {
  pointer-events: auto;
}

.hp-top-bar {
  max-width: calc(100% - 16px);
}

.hp-top-bar > .hp-group {
  flex-wrap: wrap;
  flex-shrink: 1;
  justify-content: flex-end;
  min-width: 0;
}

.hp-group[data-collapsed] > :not(.hp-more, .hp-settings, .hp-cc), .hp-more[hidden] {
  display: none !important;
}

.hp-more .hp-icon {
  transition: transform .2s;
}

.hp-more[data-open] .hp-icon {
  transform: rotate(180deg);
}

.hp-story-list-btn {
  top: calc(8px + var(--hp-ctrl-btn-size) + 18px);
  right: 12px;
}

:host([data-cursor-hidden]), :host([data-cursor-hidden]) * {
  cursor: none !important;
}

.hp-unmute-badge {
  z-index: 25;
  background: var(--hp-tooltip-bg);
  color: var(--hp-tooltip-text);
  box-shadow: var(--hp-pop-shadow, 0 4px 14px #00000059);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  font: inherit;
  cursor: pointer;
  border: 0;
  border-radius: 9999px;
  align-items: center;
  gap: 6px;
  padding: 6px 12px 6px 10px;
  font-size: 13px;
  font-weight: 600;
  display: none;
  position: absolute;
  top: 10px;
  left: 10px;
}

@media (hover: none) and (pointer: coarse) {
  .hp-volume .hp-vol-slider {
    display: none !important;
  }

  .hp-unmute-badge[data-visible] {
    display: inline-flex;
  }
}

.hp-vol-slider {
  cursor: pointer;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  outline: none;
  transition: opacity .15s;
  position: relative;
}

.hp-vol-track {
  border-radius: 9999px;
  position: relative;
  overflow: hidden;
}

.hp-vol-fill {
  will-change: transform;
  position: absolute;
  inset: 0;
}

.hp-vol-thumb {
  pointer-events: none;
  border-radius: 9999px;
  position: absolute;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-seek-track, .hp-vol-track {
    background: var(--hp-seek-track-bg, color-mix(in oklab, var(--hp-color-on-surface) 25%, transparent));
  }

  .hp-seek-buffer {
    background: var(--hp-seek-buffer-bg, color-mix(in oklab, var(--hp-color-on-surface) 40%, transparent));
  }
}

.hp-seek-hover-fill, .hp-chapter-hover {
  transform-origin: 0;
  opacity: 0;
  pointer-events: none;
  background: var(--hp-seek-hover-bg, var(--hp-color-on-surface));
  border-radius: 9999px;
  transition: opacity .12s;
  position: absolute;
  inset: 0;
  transform: scaleX(0);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-seek-hover-fill, .hp-chapter-hover {
    background: var(--hp-seek-hover-bg, color-mix(in srgb, var(--hp-color-on-surface) 62%, transparent));
  }
}

.hp-seekbar[data-hover-fill] :is(.hp-seek-hover-fill, .hp-chapter-hover) {
  opacity: 1;
}

.hp-seek-played, .hp-vol-fill {
  background: var(--hp-seek-played-bg, var(--hp-color-accent));
}

.hp-vol-thumb {
  background: var(--hp-seek-thumb-color, var(--hp-color-accent));
}

.hp-vol-slider:focus-visible {
  outline: 2px solid var(--hp-color-accent, #fff);
  outline-offset: 2px;
  border-radius: 9999px;
}

.hp-volume[data-orientation="vertical"] .hp-vol-slider {
  box-sizing: border-box;
  border-radius: 9999px;
  justify-content: center;
  align-items: flex-end;
  width: 28px;
  height: 80px;
  margin-bottom: 8px;
  padding: 6px;
  display: flex;
  position: absolute;
  bottom: 100%;
  left: 50%;
  translate: -50%;
}

.hp-volume[data-orientation="vertical"][data-open]:before {
  content: "";
  width: 28px;
  height: 8px;
  position: absolute;
  bottom: 100%;
  left: 50%;
  translate: -50%;
}

.hp-volume[data-orientation="vertical"] .hp-vol-track {
  width: 6px;
  height: 100%;
}

.hp-volume[data-orientation="vertical"] .hp-vol-fill {
  transform-origin: bottom;
}

.hp-volume[data-orientation="vertical"] .hp-vol-thumb {
  display: none;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-slider {
  width: 0;
  height: var(--hp-ctrl-btn-size);
  align-items: center;
  margin-inline: 0;
  transition: width .2s cubic-bezier(.2, .8, .2, 1), margin .2s cubic-bezier(.2, .8, .2, 1), opacity .15s;
  display: flex;
}

.hp-volume[data-orientation="horizontal"][data-open] .hp-vol-slider {
  width: var(--hp-vol-slider-w, 72px);
  margin-inline: 2px 10px;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-track {
  width: 100%;
  height: 4px;
  transition: height .15s;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-slider:hover .hp-vol-track, .hp-volume[data-orientation="horizontal"] .hp-vol-slider[data-dragging] .hp-vol-track {
  height: 5px;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-fill {
  transform-origin: 0;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-thumb {
  top: 50%;
  left: calc(var(--hp-vol, 0) * 100%);
  width: 12px;
  height: 12px;
  transition: scale .15s;
  translate: -50% -50%;
  box-shadow: 0 1px 4px #0006;
}

.hp-volume[data-orientation="horizontal"] .hp-vol-slider[data-dragging] .hp-vol-thumb {
  scale: 1.2;
}

.hp-volume button[data-level-fill] {
  --hp-vol-fill: var(--hp-color-accent, #fff);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-volume button[data-level-fill] {
    --hp-vol-fill: color-mix(in srgb, var(--hp-color-accent, #fff) 34%, transparent);
  }
}

.hp-volume button[data-level-fill] {
  isolation: isolate;
  position: relative;
  overflow: hidden;
}

.hp-volume button[data-level-fill]:after {
  content: "";
  z-index: -1;
  width: calc(100% + 16px);
  height: calc(var(--hp-ctrl-btn-size) + 6px);
  background: var(--hp-vol-fill);
  translate: 0 calc((1 - var(--hp-vol, 0)) * var(--hp-ctrl-btn-size) - 3px);
  pointer-events: none;
  transition: translate .16s, opacity .16s;
  animation: 1.4s linear infinite paused hp-vol-wave;
  position: absolute;
  top: 0;
  left: 0;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 6' preserveAspectRatio='none'%3E%3Cpath d='M0 3 Q4 0 8 3 T16 3 V6 H0Z'/%3E%3C/svg%3E") 0 0 / 16px 6px repeat-x, linear-gradient(#000, #000) 0 5.5px / 100% 100% no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 6' preserveAspectRatio='none'%3E%3Cpath d='M0 3 Q4 0 8 3 T16 3 V6 H0Z'/%3E%3C/svg%3E") 0 0 / 16px 6px repeat-x, linear-gradient(#000, #000) 0 5.5px / 100% 100% no-repeat;
}

.hp-volume button[data-level-fill][data-full]:after {
  translate: 0 -7px;
}

.hp-volume button[data-level-fill][data-silent]:after {
  opacity: 0;
}

.hp-volume:hover button[data-level-fill]:after, .hp-volume button[data-level-fill][data-changing]:after {
  animation-play-state: running;
}

@keyframes hp-vol-wave {
  to {
    transform: translateX(-16px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp-volume button[data-level-fill]:after {
    animation: none;
  }
}

.hp-vol-icon svg path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hp-vol-icon svg .hp-vol-spk {
  fill: currentColor;
  stroke: none;
}

.hp-vol-icon .hp-vol-w1, .hp-vol-icon .hp-vol-w2 {
  transform-box: view-box;
  transform-origin: 11px 12px;
  transform: scale(calc(.88 + var(--hp-vol, 1) * .12));
  transition: opacity .18s, transform .26s cubic-bezier(.2, .8, .2, 1);
}

.hp-vol-icon .hp-vol-x {
  stroke-dasharray: 7;
  stroke-dashoffset: 7px;
  opacity: 0;
  transition: stroke-dashoffset .22s, opacity .12s;
}

.hp-vol-icon[data-level="0"] .hp-vol-w1, .hp-vol-icon[data-level="0"] .hp-vol-w2, .hp-vol-icon[data-level="1"] .hp-vol-w2 {
  opacity: 0;
  transform: scale(.6);
}

.hp-vol-icon[data-level="0"] .hp-vol-x {
  stroke-dashoffset: 0;
  opacity: 1;
}

.hp-vol-icon[data-bump="a"] svg {
  animation: .32s cubic-bezier(.2, .8, .2, 1) hp-vol-bump-a;
}

.hp-vol-icon[data-bump="b"] svg {
  animation: .32s cubic-bezier(.2, .8, .2, 1) hp-vol-bump-b;
}

@keyframes hp-vol-bump-a {
  40% {
    transform: scale(1.14);
  }
}

@keyframes hp-vol-bump-b {
  40% {
    transform: scale(1.14);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp-vol-icon svg, .hp-vol-icon svg path, .hp-vol-slider, .hp-volume .hp-vol-slider {
    transition: none !important;
    animation: none !important;
  }
}

.hp-error-screen {
  z-index: 30;
  background: var(--hp-color-surface);
  justify-content: center;
  align-items: center;
  padding: 12px;
  display: none;
  position: absolute;
  inset: 0;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-error-screen {
    background: color-mix(in srgb, var(--hp-color-surface) 94%, transparent);
  }
}

.hp-error-screen {
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  color: var(--hp-color-on-surface);
  text-align: center;
  container-type: size;
}

.hp-error-screen[data-visible] {
  animation: .22s hp-error-in;
  display: flex;
}

@keyframes hp-error-in {
  from {
    opacity: 0;
  }
}

.hp-error-card {
  flex-direction: column;
  align-items: center;
  gap: 10px;
  max-width: 340px;
  display: flex;
}

.hp-error-icon {
  border: 1px solid var(--hp-color-on-surface);
  border-radius: 9999px;
  place-items: center;
  width: 48px;
  height: 48px;
  display: grid;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-error-icon {
    border: 1px solid color-mix(in srgb, var(--hp-color-on-surface) 18%, transparent);
  }
}

.hp-error-icon {
  background: var(--hp-color-on-surface);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-error-icon {
    background: color-mix(in srgb, var(--hp-color-on-surface) 8%, transparent);
  }
}

.hp-error-icon {
  margin-bottom: 2px;
  font-size: 22px;
}

.hp-error-message {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
}

.hp-error-code {
  color: var(--hp-color-on-surface-muted);
  font-variant-numeric: tabular-nums;
  margin: -4px 0 0;
  font-size: 12px;
}

.hp-error-retry {
  border: 1px solid var(--hp-chip-border);
  background: var(--hp-chip-bg);
  color: var(--hp-color-on-surface);
  font: inherit;
  cursor: pointer;
  border-radius: 9999px;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  padding: 7px 14px 7px 12px;
  font-size: 13px;
  font-weight: 600;
  transition: background-color .15s, border-color .15s;
  display: inline-flex;
}

.hp-error-retry:hover {
  background: var(--hp-chip-bg-hover);
  border-color: var(--hp-chip-border-hover);
}

.hp-error-retry:focus-visible {
  outline: 2px solid var(--hp-color-accent);
  outline-offset: 2px;
}

@container (max-height: 240px) {
  .hp-error-card {
    gap: 6px;
  }

  .hp-error-icon {
    width: 36px;
    height: 36px;
    margin-bottom: 0;
    font-size: 16px;
  }

  .hp-error-message {
    font-size: 13px;
  }

  .hp-error-code {
    margin-top: -2px;
    font-size: 11px;
  }

  .hp-error-retry {
    margin-top: 2px;
    padding: 5px 12px 5px 10px;
    font-size: 12px;
  }
}

.hp-context-menu, .hp-stats, .hp-debug {
  border: 1px solid var(--hp-panel-border);
  background: var(--hp-panel-bg);
  -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
  color: var(--hp-panel-text);
  text-shadow: var(--hp-panel-text-shadow, none);
  border-radius: 10px;
  position: absolute;
  box-shadow: 0 8px 28px #00000059;
}

.hp-context-menu {
  z-index: 40;
  min-width: 200px;
  padding: 4px;
  font-size: 13px;
  display: none;
}

.hp-context-menu[data-open] {
  animation: .12s hp-context-menu-in;
  display: block;
}

@keyframes hp-context-menu-in {
  from {
    opacity: 0;
    transform: scale(.97);
  }
}

.hp-context-menu-item {
  width: 100%;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 6px;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 8px 10px;
  display: flex;
}

.hp-context-menu-item[data-info] {
  cursor: default;
  font-weight: 600;
}

button.hp-context-menu-item:hover, button.hp-context-menu-item:focus-visible {
  background: var(--hp-panel-text);
}

@supports (color: color-mix(in lab, red, red)) {
  button.hp-context-menu-item:hover, button.hp-context-menu-item:focus-visible {
    background: color-mix(in srgb, var(--hp-panel-text) 10%, transparent);
  }
}

button.hp-context-menu-item:hover, button.hp-context-menu-item:focus-visible {
  outline: none;
}

.hp-context-menu-item + .hp-context-menu-item {
  margin-top: 2px;
}

.hp-context-menu-meta {
  color: var(--hp-panel-text-muted);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.hp-stats-close {
  color: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 9999px;
  padding: 4px;
  display: inline-flex;
}

.hp-stats-close:hover {
  background: var(--hp-panel-text);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-stats-close:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 12%, transparent);
  }
}

.hp-seek-fb {
  z-index: 8;
  border: 1px solid var(--hp-chip-border);
  background: var(--hp-chip-bg);
  -webkit-backdrop-filter: blur(var(--hp-chip-blur)) saturate(160%);
  box-shadow: var(--hp-chip-shadow);
  color: var(--hp-chip-text);
  pointer-events: none;
  opacity: 0;
  border-radius: 9999px;
  align-items: center;
  gap: 10px;
  padding: 12px 20px 12px 16px;
  transition: opacity .18s, translate .22s cubic-bezier(.2, .8, .2, 1);
  display: flex;
  position: absolute;
  top: 50%;
}

.hp-seek-fb[data-side="forward"] {
  right: 7%;
  translate: 14px -50%;
}

.hp-seek-fb[data-side="back"] {
  flex-direction: row-reverse;
  padding: 12px 16px 12px 20px;
  left: 7%;
  translate: -14px -50%;
}

.hp-seek-fb[data-visible] {
  opacity: 1;
  translate: 0 -50%;
}

.hp-seek-fb-chevrons {
  display: flex;
}

.hp-seek-fb-chevrons svg {
  fill: currentColor;
  opacity: .25;
  width: 16px;
  height: 16px;
  margin: 0 -3px;
  animation: .9s ease-in-out infinite hp-seek-fb-chevron;
}

.hp-seek-fb[data-side="back"] .hp-seek-fb-chevrons {
  transform: scaleX(-1);
}

.hp-seek-fb-chevrons svg:nth-child(2) {
  animation-delay: .15s;
}

.hp-seek-fb-chevrons svg:nth-child(3) {
  animation-delay: .3s;
}

@keyframes hp-seek-fb-chevron {
  0%, 100% {
    opacity: .25;
  }

  40% {
    opacity: 1;
  }
}

.hp-seek-fb-value {
  white-space: nowrap;
  align-items: baseline;
  gap: 3px;
  display: flex;
}

.hp-seek-fb-num {
  font-variant-numeric: tabular-nums;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  display: inline-block;
}

.hp-seek-fb-unit {
  opacity: .75;
  font-size: 12px;
  font-weight: 600;
}

.hp-seek-fb-bump {
  animation: .26s cubic-bezier(.2, .8, .2, 1) hp-seek-fb-bump;
}

@keyframes hp-seek-fb-bump {
  0% {
    transform: scale(1.25);
  }

  100% {
    transform: scale(1);
  }
}

.video-area[data-compact] .hp-seek-fb {
  padding: 8px 12px;
}

.video-area[data-compact] .hp-seek-fb[data-side="forward"] {
  right: 4%;
}

.video-area[data-compact] .hp-seek-fb[data-side="back"] {
  padding: 8px 12px;
  left: 4%;
}

.video-area[data-compact] .hp-seek-fb-chevrons {
  display: none;
}

.video-area[data-compact] .hp-seek-fb-num {
  font-size: 16px;
}

.hp-sr-only {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .hp-seek-fb, .hp-seek-fb-chevrons svg, .hp-seek-fb-bump {
    transition: none;
    animation: none;
  }

  .hp-seek-fb-chevrons svg {
    opacity: .8;
  }
}

.hp-skip-btn {
  position: relative;
}

.hp-skip-btn > .hp-icon {
  font-size: calc(var(--hp-ctrl-icon-size) * 1.45);
}

.hp-skip-num {
  padding-top: calc(var(--hp-ctrl-icon-size) * .14);
  font-size: calc(var(--hp-ctrl-icon-size) * .56);
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  justify-content: center;
  align-items: center;
  font-weight: 700;
  line-height: 1;
  display: flex;
  position: absolute;
  inset: 0;
}

.hp-skip-num[data-long] {
  font-size: calc(var(--hp-ctrl-icon-size) * .42);
}

.hp-skip-btn:disabled {
  opacity: .4;
  cursor: default;
}

.hp-center-play > .hp-chip {
  z-index: 7;
  position: relative;
}

.video-area[data-center-play-shifted] .hp-center-play > .hp-chip {
  width: var(--hp-center-play-size);
  height: var(--hp-center-play-size);
  translate: var(--hp-center-play-shift-x, 0px) var(--hp-center-play-shift);
}

.hp-seek-thumb {
  width: var(--hp-seek-thumb-size);
  height: var(--hp-seek-thumb-size);
  background: var(--hp-seek-thumb-color, var(--hp-color-accent));
  will-change: translate, scale;
  pointer-events: none;
  z-index: 2;
  border-radius: 9999px;
  transition: scale .15s;
  position: absolute;
  left: 0;
  scale: .5;
}

@media (hover: hover) {
  .hp-seekbar:hover .hp-seek-thumb {
    scale: 1;
  }
}

.hp-seekbar[data-dragging] .hp-seek-thumb, .hp-seekbar:focus-visible .hp-seek-thumb {
  scale: 1;
}

@media (pointer: coarse) {
  .hp-seekbar[data-dragging] .hp-seek-thumb {
    scale: 1.25;
  }
}

.hp-seekbar[data-dragging] > div:first-child {
  height: var(--hp-seek-track-h-hover);
}

.hp-seekbar[data-no-duration] .hp-seek-thumb {
  display: none;
}

.hp-seekbar[data-jump] .hp-seek-thumb {
  transition: scale .15s, translate .1s ease-out;
}

.hp-seekbar[data-jump] :is(.hp-seek-played, .hp-chapter-played) {
  transition: transform .1s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .hp-seekbar[data-jump] :is(.hp-seek-thumb, .hp-seek-played, .hp-chapter-played) {
    transition: none;
  }
}

.hp-seek-marker {
  width: var(--hp-seek-marker-size, 6px);
  height: var(--hp-seek-marker-size, 6px);
  background: var(--hp-seek-marker-color, var(--hp-color-on-surface, #fff));
  pointer-events: none;
  z-index: 1;
  border-radius: 9999px;
  transition: scale .15s, opacity .15s;
  position: absolute;
  top: 50%;
  translate: -50% -50%;
  box-shadow: 0 0 0 1.5px #00000073, 0 1px 4px #00000059;
}

@media (hover: hover) {
  .hp-seekbar:hover .hp-seek-marker {
    scale: 1.35;
  }
}

.hp-seekbar[data-dragging] .hp-seek-marker, .hp-seekbar:focus-visible .hp-seek-marker {
  scale: 1.35;
}

.hp-seek-marker[data-passed] {
  opacity: .6;
}

.hp-seekbar .hp-seek-marker[data-hover] {
  opacity: 1;
  scale: 1.8;
}

.hp-seek-time-label {
  text-overflow: ellipsis;
  vertical-align: top;
  max-width: 220px;
  padding-bottom: 1px;
  font-weight: 600;
  line-height: 1.4;
  display: inline-block;
  overflow: hidden;
}

.hp-seek-marker.hp-seek-marker-loop {
  background: var(--hp-color-accent, #fff);
  opacity: 1;
  border-radius: 2px;
  width: 3px;
  height: 14px;
}

@media (hover: hover) {
  .hp-seekbar:hover .hp-seek-marker-loop {
    scale: 1 1.15;
  }
}

.hp-seekbar[data-dragging] .hp-seek-marker-loop {
  scale: 1 1.15;
}

@media (prefers-reduced-motion: reduce) {
  .hp-seek-marker {
    transition: none;
  }
}

.hp-mini-progress {
  z-index: 6;
  pointer-events: none;
  background: var(--hp-seek-track-bg, var(--hp-color-on-surface));
  height: 1px;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-mini-progress {
    background: var(--hp-seek-track-bg, color-mix(in srgb, var(--hp-color-on-surface) 25%, transparent));
  }
}

.hp-mini-progress {
  opacity: 0;
  transition: opacity .2s;
}

.hp-mini-progress[data-visible]:not([data-disabled]) {
  opacity: 1;
}

.hp-mini-progress-fill {
  transform-origin: 0;
  will-change: transform;
  position: absolute;
  inset: 0;
  transform: scaleX(0);
}

.hp-mini-progress-buffered {
  background: var(--hp-seek-buffer-bg, var(--hp-color-on-surface));
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-mini-progress-buffered {
    background: var(--hp-seek-buffer-bg, color-mix(in srgb, var(--hp-color-on-surface) 40%, transparent));
  }
}

.hp-mini-progress-played {
  background: var(--hp-seek-played-bg, var(--hp-color-accent));
}

.hp-seek-time {
  border-radius: calc(var(--hp-radius) * .75);
  background: var(--hp-tooltip-bg);
  color: var(--hp-tooltip-text);
  box-shadow: var(--hp-pop-shadow, 0 4px 14px #00000059);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  visibility: hidden;
  z-index: 20;
  padding: 3px 7px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
}

.hp-seek-time[data-visible] {
  visibility: visible;
}

.hp-live-badge {
  height: var(--hp-ctrl-btn-size);
  color: var(--hp-color-on-surface);
  font: inherit;
  letter-spacing: .04em;
  white-space: nowrap;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 9999px;
  align-items: center;
  gap: 6px;
  padding: 0 8px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
}

.hp-live-badge:hover {
  background: var(--hp-chip-bg-hover);
}

.hp-live-badge:focus-visible, [part="time-display"]:focus-visible {
  outline: 2px solid var(--hp-color-accent, #fff);
  outline-offset: 2px;
}

.hp-live-dot {
  background: var(--hp-live-color, red);
  border-radius: 50%;
  width: 8px;
  height: 8px;
  transition: background-color .16s;
}

.hp-live-badge[data-behind] {
  color: var(--hp-color-on-surface-muted);
}

.hp-live-badge[data-behind] .hp-live-dot {
  background: var(--hp-color-on-surface);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-live-badge[data-behind] .hp-live-dot {
    background: color-mix(in srgb, var(--hp-color-on-surface) 45%, transparent);
  }
}

.hp-chapters {
  pointer-events: none;
  inset-inline: 0;
  align-items: center;
  gap: 2px;
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
}

.hp-chapter {
  min-width: 1px;
  height: var(--hp-seek-track-h);
  background: var(--hp-seek-track-bg, var(--hp-color-on-surface));
  border-radius: 1px;
  position: relative;
  overflow: hidden;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chapter {
    background: var(--hp-seek-track-bg, color-mix(in srgb, var(--hp-color-on-surface) 25%, transparent));
  }
}

.hp-chapter {
  transition: height .15s;
}

@media (hover: hover) {
  .hp-seekbar:hover .hp-chapter {
    height: var(--hp-seek-track-h-hover);
  }
}

.hp-seekbar[data-dragging] .hp-chapter {
  height: var(--hp-seek-track-h-hover);
}

.hp-seekbar .hp-chapter[data-hover] {
  height: calc(var(--hp-seek-track-h-hover) * 1.6);
}

.hp-chapter-fill {
  transform-origin: 0;
  will-change: transform;
  position: absolute;
  inset: 0;
  transform: scaleX(0);
}

.hp-chapter-buffered {
  background: var(--hp-seek-buffer-bg, var(--hp-color-on-surface));
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chapter-buffered {
    background: var(--hp-seek-buffer-bg, color-mix(in srgb, var(--hp-color-on-surface) 40%, transparent));
  }
}

.hp-chapter-played {
  background: var(--hp-seek-played-bg, var(--hp-color-accent));
}

.hp-chapter-hover {
  border-radius: 0;
}

.hp-chapter-tooltip {
  background: var(--hp-tooltip-bg);
  max-width: 240px;
  color: var(--hp-tooltip-text);
  border-radius: calc(var(--hp-radius) * .75);
  box-shadow: var(--hp-pop-shadow, 0 4px 14px #00000059);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  text-align: center;
  pointer-events: none;
  white-space: nowrap;
  visibility: hidden;
  z-index: 40;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 8px;
  font-size: 12px;
  line-height: 1.3;
  display: flex;
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
}

.hp-chapter-tooltip[data-visible] {
  visibility: visible;
}

.hp-chapter-tooltip-title {
  text-overflow: ellipsis;
  max-width: 100%;
  font-weight: 600;
  overflow: hidden;
}

.hp-chapter-tooltip-time {
  opacity: .75;
  font-variant-numeric: tabular-nums;
}

:host([data-sticky]) {
  z-index: 2147483000;
  border-radius: var(--hp-radius);
  box-shadow: 0 8px 28px #00000073;
  width: min(360px, 92vw) !important;
  aspect-ratio: var(--hp-aspect-ratio, 16 / 9) !important;
  position: fixed !important;
}

:host([data-sticky][data-sticky-corner="br"]) {
  inset: auto 16px 16px auto;
}

:host([data-sticky][data-sticky-corner="bl"]) {
  inset: auto auto 16px 16px;
}

:host([data-sticky][data-sticky-corner="tr"]) {
  inset: 16px 16px auto auto;
}

:host([data-sticky][data-sticky-corner="tl"]) {
  inset: 16px auto auto 16px;
}

.hp-caption-layer {
  z-index: 5;
  pointer-events: none;
  position: absolute;
  inset: 0;
}

.hp-caption-bubble {
  background: var(--hp-caption-bg);
  width: max-content;
  max-width: 86%;
  color: var(--hp-caption-text);
  border-radius: var(--hp-caption-radius);
  font-size: calc(var(--hp-caption-font-size) * var(--hp-caption-size-multiplier, 1));
  text-align: center;
  white-space: pre-line;
  text-wrap: balance;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  padding: .3em .6em;
  line-height: 1.4;
  transition: transform .24s cubic-bezier(.25, .8, .25, 1);
  display: none;
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}

.hp-caption-bubble.hp-caption-visible {
  display: inline-block;
}

.hp-caption-bubble.hp-caption-dragging, .hp-caption-bubble.hp-caption-no-transition {
  transition: none;
}

.hp-caption-bubble.hp-caption-dragging {
  cursor: grabbing;
}

.hp-caption-bubble {
  font-family: var(--hp-caption-font-family, inherit);
}

[part="ad-layer"][data-nonlinear] {
  top: auto;
  bottom: var(--hp-nonlinear-ad-offset, 72px);
  height: var(--hp-nonlinear-ad-height, 33%);
  pointer-events: none;
}

[part="ad-layer"][data-nonlinear] * {
  pointer-events: none;
}

[part="ad-layer"][data-nonlinear] :is(iframe, img, a, button) {
  pointer-events: auto;
}

.hp-ad-return {
  z-index: 25;
  border: 1px solid var(--hp-card-border, #ffffff40);
  background: var(--hp-card-bg, #0e0e12d1);
  color: var(--hp-card-text, #fff);
  font: 600 14px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  border-radius: 999px;
  padding: 10px 16px;
  animation: .2s ease-out hp-ad-return-in;
  position: absolute;
  bottom: 64px;
  right: 12px;
}

@keyframes hp-ad-return-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

:host([data-audio]) .hp-center-play {
  display: none;
}

[part="ad-layer"][data-audio-ad] {
  background: none;
}

[part="ad-layer"][data-audio-ad] video {
  opacity: 0;
}

:host([data-audio-compact]) .video-area {
  aspect-ratio: auto;
  height: var(--hp-audio-bar-height, 84px);
  overflow: visible;
}

:host([data-audio-compact]) .hp-caption-layer, :host([data-audio-compact]) .hp-loading-spinner, :host([data-audio-compact]) .hp-chrome:before, :host([data-audio-compact]) .hp-chrome:after {
  display: none;
}

@keyframes hp-redirect-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(.97);
  }
}

@keyframes hp-redirect-fade {
  from {
    opacity: 0;
  }
}

.hp-quality-badge {
  background: var(--hp-quality-badge-bg, var(--hp-color-accent, #fff));
  color: var(--hp-quality-badge-color, var(--hp-color-on-accent, #0a0a0a));
  font: 800 8px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
  letter-spacing: .02em;
  pointer-events: none;
  border-radius: 3px;
  padding: 0 2px;
  position: absolute;
  top: 1px;
  right: -5px;
  box-shadow: 0 1px 3px #00000073;
}

.hp-quality-badge[hidden] {
  display: none;
}

.video-area[data-compact] .hp-quality-badge {
  font-size: 7px;
  top: 0;
}

.hp-quality-badge[data-low] {
  color: #0a0a0a;
  background: #ffffffb3;
}

.hp-chevron-forward {
  font-size: 11px;
  display: inline-block;
  transform: rotate(180deg);
}

:host([data-large-controls]) {
  --hp-ctrl-btn-size: 48px;
  --hp-ctrl-icon-size: 22px;
  --hp-seek-hit-h: 30px;
  --hp-seek-track-h: 8px;
  --hp-seek-track-h-hover: 10px;
  --hp-seek-thumb-size: 20px;
  --hp-caption-font-size: 24px;
}

:host([data-large-controls]) .video-area[data-compact] {
  --hp-caption-font-size: 17px;
}

:host([data-zoomed]) video {
  cursor: grab;
}

:host([data-zoomed]) video:active {
  cursor: grabbing;
}

.hp-plugin-layer {
  z-index: 5;
  transition: opacity .2s;
  position: absolute;
}

.hp-plugin-layer[data-above] {
  z-index: 30;
}

.hp-plugin-layer[hidden] {
  display: none;
}

.hp-plugin-layer:not([data-interactive]) {
  pointer-events: none;
}

.hp-plugin-layer:not([data-interactive]) :is(button, a, input, select, textarea, [data-interactive]) {
  pointer-events: auto;
}

.hp-plugin-layer[data-position="fill"] {
  inset: 0;
}

.hp-plugin-layer[data-position="top"] {
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
}

.hp-plugin-layer[data-position="bottom"] {
  bottom: 76px;
  left: 50%;
  transform: translateX(-50%);
}

.hp-plugin-layer[data-position="center"] {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.hp-plugin-layer[data-position="top-left"] {
  top: 12px;
  left: 12px;
}

.hp-plugin-layer[data-position="top-right"] {
  top: 12px;
  right: 12px;
}

.hp-plugin-layer[data-position="bottom-left"] {
  bottom: 76px;
  left: 12px;
}

.hp-plugin-layer[data-position="bottom-right"] {
  bottom: 76px;
  right: 12px;
}

.video-area[data-chrome-hidden] .hp-plugin-layer:is([data-position="bottom"], [data-position="bottom-left"], [data-position="bottom-right"]) {
  bottom: 12px;
}

.video-area[data-compact] .hp-plugin-layer:is([data-position="bottom"], [data-position="bottom-left"], [data-position="bottom-right"]) {
  bottom: 56px;
}

.video-area[data-chrome-hidden] .hp-plugin-layer[data-autohide] {
  opacity: 0;
  pointer-events: none;
}

.video-area[data-chrome-hidden] .hp-plugin-layer[data-autohide] * {
  pointer-events: none;
}

.hp-plugin-btn svg {
  width: var(--hp-ctrl-icon-size);
  height: var(--hp-ctrl-icon-size);
}

.hp-plugin-btn[aria-pressed="true"] {
  color: var(--hp-color-accent, #fff);
  background: var(--hp-color-accent, #fff);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-plugin-btn[aria-pressed="true"] {
    background: color-mix(in srgb, var(--hp-color-accent, #fff) 18%, transparent);
  }
}

.hp-plugin-toast {
  z-index: 35;
  background: var(--hp-card-bg, #0e0e12d9);
  max-width: calc(100% - 32px);
  color: var(--hp-card-text, #fff);
  font: 500 13px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
  opacity: 0;
  pointer-events: none;
  border-radius: 999px;
  padding: 8px 14px;
  transition: opacity .2s, transform .2s;
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translate(-50%, -6px);
}

.hp-plugin-toast[data-visible] {
  opacity: 1;
  transform: translate(-50%);
}

@media (prefers-reduced-motion: reduce) {
  .hp-plugin-layer, .hp-plugin-toast {
    transition: none;
  }
}

.hp-icon-svg > svg {
  fill: currentColor;
  width: 1em;
  height: 1em;
  display: block;
}

.video-area {
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}

.video-area :is(input, textarea, [contenteditable]) {
  -webkit-user-select: text;
  user-select: text;
}

@keyframes hp-pop-a {
  0% {
    scale: .7;
  }

  60% {
    scale: 1.14;
  }
}

@keyframes hp-pop-b {
  0% {
    scale: .7;
  }

  60% {
    scale: 1.14;
  }
}

.hp-icon.hp-pp {
  width: 1em;
  height: 1em;
  display: inline-block;
  position: relative;
}

.hp-icon.hp-pp:before {
  content: none !important;
}

.hp-pp > span {
  background: currentColor;
  transition: clip-path .22s cubic-bezier(.4, 0, .2, 1);
  position: absolute;
  inset: 0;
}

.hp-pp.hp-icon-pause > span:first-child {
  clip-path: polygon(25% 20.8%, 41.7% 20.8%, 41.7% 79.2%, 25% 79.2%);
}

.hp-pp.hp-icon-pause > span:last-child {
  clip-path: polygon(58.3% 20.8%, 75% 20.8%, 75% 79.2%, 58.3% 79.2%);
}

.hp-pp.hp-icon-play > span:first-child {
  clip-path: polygon(29.2% 20.8%, 54.2% 35.4%, 54.2% 64.6%, 29.2% 79.2%);
}

.hp-pp.hp-icon-play > span:last-child {
  clip-path: polygon(54.2% 35.4%, 79.2% 50%, 79.2% 50%, 54.2% 64.6%);
}

.hp-flash {
  z-index: 6;
  pointer-events: none;
  opacity: 0;
  color: var(--hp-color-on-surface, #fff);
  justify-content: center;
  align-items: center;
  display: flex;
  position: absolute;
  inset: 0;
}

.hp-flash > .hp-chip {
  border-radius: 9999px;
  justify-content: center;
  align-items: center;
  width: 64px;
  height: 64px;
  font-size: 1.5rem;
  display: flex;
}

.hp-flash[data-anim="a"] {
  animation: .52s ease-out hp-flash-a;
}

.hp-flash[data-anim="b"] {
  animation: .52s ease-out hp-flash-b;
}

@keyframes hp-flash-a {
  0% {
    opacity: .95;
    scale: .8;
  }

  100% {
    opacity: 0;
    scale: 1.35;
  }
}

@keyframes hp-flash-b {
  0% {
    opacity: .95;
    scale: .8;
  }

  100% {
    opacity: 0;
    scale: 1.35;
  }
}

.hp-center-play[data-anim="a"] > .hp-chip {
  animation: .28s cubic-bezier(.2, .8, .2, 1) hp-pop-a;
}

.hp-center-play[data-anim="b"] > .hp-chip {
  animation: .28s cubic-bezier(.2, .8, .2, 1) hp-pop-b;
}

.hp-settings .hp-icon-settings {
  transition: rotate .32s cubic-bezier(.2, .8, .2, 1);
}

.hp-settings[data-open] .hp-icon-settings {
  rotate: 60deg;
}

.hp-settings .hp-chip-panel {
  transform-origin: 100% 100%;
  animation: .17s cubic-bezier(.2, .8, .2, 1) hp-menu-in;
}

.hp-settings .hp-chip-panel[data-drop] {
  transform-origin: 100% 0;
}

.hp-settings .hp-chip-panel[data-start] {
  transform-origin: 0 100%;
  left: 0;
  right: auto;
}

.hp-settings .hp-chip-panel[data-start][data-drop] {
  transform-origin: 0 0;
}

.hp-settings .hp-chip-panel {
  transition: opacity .12s ease, scale .12s ease, display .12s allow-discrete, overlay .12s allow-discrete, background-color .16s ease, border-color .16s ease;
}

.hp-settings .hp-chip-panel.hp\\:hidden {
  opacity: 0;
  scale: .96;
}

.hp-settings {
  anchor-name: --hp-settings;
}

.hp-settings .hp-chip-panel[popover] {
  position-anchor: --hp-settings;
  inset: auto anchor(right) anchor(top) auto;
  margin: 0 0 8px;
  padding-inline: 0;
  position: fixed;
}

.hp-settings .hp-chip-panel[popover][data-drop] {
  top: anchor(bottom);
  margin: 8px 0 0;
  bottom: auto;
}

.hp-settings .hp-chip-panel[popover][data-start] {
  left: anchor(left);
  right: auto;
}

@keyframes hp-menu-in {
  from {
    opacity: 0;
    scale: .94;
  }
}

.hp-chip-panel[data-dir="fwd"] > * {
  animation: .6s cubic-bezier(.2, .8, .2, 1) both hp-slide-fwd;
}

.hp-chip-panel[data-dir="back"] > * {
  animation: .6s cubic-bezier(.2, .8, .2, 1) both hp-slide-back;
}

@keyframes hp-slide-fwd {
  from {
    opacity: 0;
    translate: 14px;
  }
}

@keyframes hp-slide-back {
  from {
    opacity: 0;
    translate: -14px;
  }
}

.hp-chrome {
  transition: opacity .2s;
}

[part="control-bar"], .hp-top-bar {
  transition: opacity .2s, translate .24s cubic-bezier(.2, .8, .2, 1);
}

.video-area[data-chrome-hidden] [part="control-bar"] {
  translate: 0 8px;
}

.video-area[data-chrome-hidden] .hp-top-bar {
  translate: 0 -8px;
}

[data-ctrl="fullscreen"][data-anim="a"] .hp-icon {
  animation: .28s cubic-bezier(.2, .8, .2, 1) hp-pop-a;
}

[data-ctrl="fullscreen"][data-anim="b"] .hp-icon {
  animation: .28s cubic-bezier(.2, .8, .2, 1) hp-pop-b;
}

[part="skip-back-button"] {
  --hp-skip-turn: -30deg;
}

[part="skip-forward-button"] {
  --hp-skip-turn: 30deg;
}

.hp-skip-btn[data-anim="a"] > .hp-icon {
  animation: .34s cubic-bezier(.2, .8, .2, 1) hp-skip-a;
}

.hp-skip-btn[data-anim="b"] > .hp-icon {
  animation: .34s cubic-bezier(.2, .8, .2, 1) hp-skip-b;
}

.hp-skip-btn[data-anim="a"] > .hp-skip-num {
  animation: .3s cubic-bezier(.2, .8, .2, 1) hp-pop-a;
}

.hp-skip-btn[data-anim="b"] > .hp-skip-num {
  animation: .3s cubic-bezier(.2, .8, .2, 1) hp-pop-b;
}

@keyframes hp-skip-a {
  40% {
    rotate: var(--hp-skip-turn);
  }
}

@keyframes hp-skip-b {
  40% {
    rotate: var(--hp-skip-turn);
  }
}

.hp-cc {
  position: relative;
}

.hp-cc:after {
  content: "";
  background: var(--hp-color-accent, #fff);
  pointer-events: none;
  border-radius: 2px;
  height: 2px;
  transition: scale .2s cubic-bezier(.2, .8, .2, 1);
  position: absolute;
  bottom: 5px;
  left: 26%;
  right: 26%;
  scale: 0 1;
}

.hp-cc[data-active]:after {
  scale: 1;
}

.hp-cc[data-anim="a"] .hp-icon {
  animation: .26s cubic-bezier(.2, .8, .2, 1) hp-pop-a;
}

.hp-cc[data-anim="b"] .hp-icon {
  animation: .26s cubic-bezier(.2, .8, .2, 1) hp-pop-b;
}

.hp-quality-badge[data-anim="a"] {
  animation: .32s cubic-bezier(.2, .8, .2, 1) hp-pop-a;
}

.hp-quality-badge[data-anim="b"] {
  animation: .32s cubic-bezier(.2, .8, .2, 1) hp-pop-b;
}

.hp-tooltip {
  transition: opacity .12s, translate .16s cubic-bezier(.2, .8, .2, 1);
}

.hp-live-dot {
  position: relative;
}

.hp-live-badge:not([data-behind]) .hp-live-dot:after {
  content: "";
  background: inherit;
  pointer-events: none;
  border-radius: 50%;
  animation: 1.8s ease-out infinite hp-live-pulse;
  position: absolute;
  inset: 0;
}

.video-area[data-chrome-hidden] .hp-live-dot:after {
  animation-play-state: paused;
}

@keyframes hp-live-pulse {
  0% {
    opacity: .7;
    scale: 1;
  }

  100% {
    opacity: 0;
    scale: 2.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp-pp > span, .hp-settings .hp-icon-settings, .hp-settings .hp-chip-panel, [part="control-bar"], .hp-top-bar, [data-ctrl="fullscreen"] .hp-icon, .hp-cc:after, .hp-tooltip {
    transition: none !important;
  }

  .hp-flash, .hp-center-play > .hp-chip, .hp-settings .hp-chip-panel, .hp-chip-panel > *, [data-ctrl="fullscreen"] .hp-icon, .hp-skip-btn > *, .hp-cc .hp-icon, .hp-quality-badge, .hp-live-dot:after {
    animation: none !important;
  }

  .video-area[data-chrome-hidden] [part="control-bar"], .video-area[data-chrome-hidden] .hp-top-bar {
    translate: none;
  }
}

.hp-chip-panel {
  scrollbar-width: thin;
  scrollbar-color: var(--hp-color-on-surface, #fff) transparent;
  overflow-x: hidden;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chip-panel {
    scrollbar-color: color-mix(in srgb, var(--hp-color-on-surface, #fff) 28%, transparent) transparent;
  }
}

.hp-chip-panel:hover {
  scrollbar-color: var(--hp-color-on-surface, #fff) transparent;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chip-panel:hover {
    scrollbar-color: color-mix(in srgb, var(--hp-color-on-surface, #fff) 45%, transparent) transparent;
  }
}

.hp-chip-panel::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

.hp-chip-panel::-webkit-scrollbar-track {
  background: none;
  margin-block: 8px;
}

.hp-chip-panel::-webkit-scrollbar-thumb {
  background: var(--hp-color-on-surface, #fff);
  border-radius: 9999px;
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chip-panel::-webkit-scrollbar-thumb {
    background: color-mix(in srgb, var(--hp-color-on-surface, #fff) 28%, transparent);
  }
}

.hp-chip-panel:hover::-webkit-scrollbar-thumb {
  background: var(--hp-color-on-surface, #fff);
}

@supports (color: color-mix(in lab, red, red)) {
  .hp-chip-panel:hover::-webkit-scrollbar-thumb {
    background: color-mix(in srgb, var(--hp-color-on-surface, #fff) 45%, transparent);
  }
}

.hp-fs-icon svg .hp-fs-c {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2px;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-box: view-box;
  transition: rotate .26s cubic-bezier(.2, .8, .2, 1);
}

.hp-fs-icon .hp-fs-tl {
  transform-origin: 6.5px 6.5px;
}

.hp-fs-icon .hp-fs-tr {
  transform-origin: 17.5px 6.5px;
}

.hp-fs-icon .hp-fs-br {
  transform-origin: 17.5px 17.5px;
}

.hp-fs-icon .hp-fs-bl {
  transform-origin: 6.5px 17.5px;
}

.hp-fs-icon[data-exit] .hp-fs-c {
  rotate: 180deg;
}

@media (hover: hover) {
  [data-ctrl="fullscreen"]:hover .hp-fs-icon:not([data-exit]) .hp-fs-tl {
    translate: -1px -1px;
  }

  [data-ctrl="fullscreen"]:hover .hp-fs-icon:not([data-exit]) .hp-fs-tr {
    translate: 1px -1px;
  }

  [data-ctrl="fullscreen"]:hover .hp-fs-icon:not([data-exit]) .hp-fs-br {
    translate: 1px 1px;
  }

  [data-ctrl="fullscreen"]:hover .hp-fs-icon:not([data-exit]) .hp-fs-bl {
    translate: -1px 1px;
  }
}

.hp-fs-icon svg .hp-fs-c {
  transition: rotate .26s cubic-bezier(.2, .8, .2, 1), translate .18s;
}

@media (prefers-reduced-motion: reduce) {
  .hp-fs-icon svg .hp-fs-c {
    transition: none;
  }
}

@media (forced-colors: active) {
  .hp-chip, .hp-chip-panel {
    color: buttontext;
    -webkit-backdrop-filter: none;
    forced-color-adjust: none;
    background: buttonface;
    border: 1px solid buttontext;
  }

  .hp-chip:focus-visible, .hp-seekbar:focus-visible, .hp-vol-slider:focus-visible {
    outline: 2px solid highlight;
  }

  .hp-seek-track, .hp-vol-track {
    forced-color-adjust: none;
    background: graytext;
  }

  .hp-seek-buffer {
    opacity: .5;
    background: canvastext;
  }

  .hp-seek-played, .hp-vol-fill, .hp-seek-thumb, .hp-vol-thumb {
    forced-color-adjust: none;
    background: highlight;
  }
}

.hp-root[dir="rtl"] :is(.hp-seekbar, .hp-vol-slider, [part="time-display"], .hp-mini-progress) {
  direction: ltr;
  unicode-bidi: isolate;
}

.hp-embed {
  background: #000;
  position: absolute;
  inset: 0;
}

.hp-embed iframe, .hp-embed > div {
  pointer-events: none;
  border: 0;
  width: 100%;
  height: 100%;
}

.media-layer video[data-embed] {
  background: none;
  position: relative;
}

.media-layer video[data-embed-started] {
  opacity: 0;
}

.hp-root:has(video[data-embed]) [data-ctrl="pip"] {
  display: none !important;
}

@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}

@property --tw-gradient-position {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-from {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-via {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-to {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-stops {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-via-stops {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-from-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 0%;
}

@property --tw-gradient-via-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 50%;
}

@property --tw-gradient-to-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-leading {
  syntax: "*";
  inherits: false
}

@property --tw-font-weight {
  syntax: "*";
  inherits: false
}

@property --tw-ordinal {
  syntax: "*";
  inherits: false
}

@property --tw-slashed-zero {
  syntax: "*";
  inherits: false
}

@property --tw-numeric-figure {
  syntax: "*";
  inherits: false
}

@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false
}

@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false
}

@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-ring-color {
  syntax: "*";
  inherits: false
}

@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false
}

@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-ring-inset {
  syntax: "*";
  inherits: false
}

@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0;
}

@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}

@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-blur {
  syntax: "*";
  inherits: false
}

@property --tw-brightness {
  syntax: "*";
  inherits: false
}

@property --tw-contrast {
  syntax: "*";
  inherits: false
}

@property --tw-grayscale {
  syntax: "*";
  inherits: false
}

@property --tw-hue-rotate {
  syntax: "*";
  inherits: false
}

@property --tw-invert {
  syntax: "*";
  inherits: false
}

@property --tw-opacity {
  syntax: "*";
  inherits: false
}

@property --tw-saturate {
  syntax: "*";
  inherits: false
}

@property --tw-sepia {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false
}

@property --tw-duration {
  syntax: "*";
  inherits: false
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
`;
function keepScreenAwake(host, video, signal, enabled) {
  const api = navigator.wakeLock;
  if (!api) return;
  let lock = null;
  let pending2 = false;
  let ad = false;
  const wanted = () => enabled() && document.visibilityState === "visible" && (ad || !video.paused && !video.ended && video.videoWidth > 0 && !(video.muted && video.loop));
  const sync = () => {
    if (wanted()) {
      if (lock && !lock.released || pending2) return;
      pending2 = true;
      api.request("screen").then((l) => {
        lock = l;
        if (!wanted() || signal.aborted) void release();
      }).catch(() => {
      }).finally(() => pending2 = false);
    } else void release();
  };
  const release = async () => {
    const l = lock;
    lock = null;
    if (l && !l.released) await l.release().catch(() => {
    });
  };
  for (const ev of ["playing", "pause", "ended", "emptied", "volumechange"]) video.addEventListener(ev, sync, { signal });
  host.addEventListener("hp:adstart", () => (ad = true, sync()), { signal });
  host.addEventListener("hp:adend", () => (ad = false, sync()), { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  signal.addEventListener("abort", () => void release(), { once: true });
  sync();
}
function embedProvider(src, type) {
  const t = type == null ? void 0 : type.toLowerCase();
  if (t === "video/youtube" || /^(?:https?:)?\/\/(?:[\w-]+\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)/i.test(src)) return "youtube";
  return null;
}
function isAudioOutputError(err) {
  return !!err && /MediaSinkAudio/i.test(err.message || "");
}
function hasFatalMediaError(video) {
  return !!video.error && !isAudioOutputError(video.error);
}
const state = { ads: true, personalizedAds: true, analytics: true, functional: true };
const listeners$2 = /* @__PURE__ */ new Set();
let pending$1 = null;
let waiting = false;
function getPrivacy() {
  return state;
}
function updatePrivacy(next, source) {
  let changed = false;
  const hadFunctional = state.functional;
  for (const k of ["ads", "personalizedAds", "analytics", "functional"]) {
    const v = next[k];
    if (typeof v === "boolean" && state[k] !== v) {
      state[k] = v;
      changed = true;
    }
  }
  if (hadFunctional && !state.functional && source !== "options") void import("./clear-C3Fv2rCz.js").then((m) => m.clearStoredData());
  if (changed) for (const fn of listeners$2) fn(state, source);
}
function onPrivacyChange(fn) {
  listeners$2.add(fn);
  return () => listeners$2.delete(fn);
}
function setPrivacyPending(p) {
  pending$1 = p;
  waiting = !!p;
  void (p == null ? void 0 : p.finally(() => {
    if (pending$1 === p) waiting = false;
  }));
}
function privacyWaiting() {
  return waiting;
}
function privacyReady() {
  return pending$1 ?? Promise.resolve();
}
function newId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
function prefersNativeHls() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS = /iP(hone|od|ad)/.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  const safari = /^((?!chrome|chromium|android|crios|fxios|edg|opr).)*safari/i.test(ua);
  return iOS || safari;
}
function hasDrm(drm) {
  return !!drm && Object.values(drm).some((k) => !!(k == null ? void 0 : k.licenseUrl));
}
function hasMse() {
  const w = window;
  return typeof w.MediaSource !== "undefined" || typeof w.ManagedMediaSource !== "undefined";
}
function detectSourceType(src, type) {
  var _a;
  const normalizedType = (_a = type == null ? void 0 : type.split(";")[0]) == null ? void 0 : _a.trim().toLowerCase();
  const embed = embedProvider(src, type);
  if (embed) return embed;
  if (normalizedType === "application/vnd.apple.mpegurl" || normalizedType === "application/x-mpegurl" || /\.m3u8(?:$|[?#])/i.test(src)) {
    return "hls";
  }
  if (normalizedType === "application/dash+xml" || /\.mpd(?:$|[?#])/i.test(src)) {
    return "dash";
  }
  if (normalizedType === "video/mp4" || /\.mp4(?:$|[?#])/i.test(src)) {
    return "mp4";
  }
  return "unknown";
}
class SourceManager {
  constructor(video, callbacks) {
    __publicField(this, "hls", null);
    __publicField(this, "video");
    /** Son yüklenen kaynak — `reload()` (hata ekranındaki "Tekrar dene") için. */
    __publicField(this, "last", null);
    /** Native HLS denemesi sürerken (ilk loadedmetadata'ya kadar) — başarısız olursa hls.js'e geçilir. */
    __publicField(this, "nativeHlsProbe", null);
    __publicField(this, "engineInfo", { engine: "native" });
    /** YouTube iframe'ini kaldırır, video elemanını geri verir. */
    __publicField(this, "embedCleanup", null);
    __publicField(this, "hlsOptions", {});
    __publicField(this, "streamTextTracks", /* @__PURE__ */ new Map());
    /** Safari native HLS ses izi dinleyicilerini kaldırır. */
    __publicField(this, "nativeAudioCleanup", null);
    __publicField(this, "dash", null);
    __publicField(this, "dashOptions");
    __publicField(this, "drm");
    __publicField(this, "nativeEme", null);
    __publicField(this, "qualityLimit");
    __publicField(this, "cmcd", null);
    /** Her `load()`'da yenilenir. */
    __publicField(this, "sid", newId());
    /** SCTE-35 sinyal alıcısı (`options.scte35`); null = kapalı. */
    __publicField(this, "scte35", null);
    __publicField(this, "scte35Cleanup", null);
    /** `options.ssai`: parçayı yükleyen fonksiyon; null = kapalı. */
    __publicField(this, "ssai", null);
    __publicField(this, "ssaiCleanup", null);
    __publicField(this, "airplayCleanup", null);
    this.callbacks = callbacks;
    this.video = video;
  }
  /** `options.hls` — sonraki `load()`'da uygulanır. */
  configure(options, media) {
    this.hlsOptions = options ?? {};
    this.cmcd = (media == null ? void 0 : media.cmcd) ?? null;
    this.qualityLimit = media == null ? void 0 : media.qualityLimit;
    this.dashOptions = media == null ? void 0 : media.dash;
    this.drm = media == null ? void 0 : media.drm;
  }
  /** SCTE-35 sinyallerini okumayı aç / kapat — sonraki `load()`'da uygulanır. */
  setScte35(sink) {
    this.scte35 = sink;
  }
  /** SSAI / HLS Interstitials — sonraki `load()`'da uygulanır (hls.js tam paketi). */
  setSsai(loader) {
    this.ssai = loader;
  }
  /** Bu kaynak zaten yüklü ve hatasız mı — aynı kaynak için yeniden yükleme (başa sarma) gerekmez. */
  isLoaded(src, type) {
    return !!this.last && this.last.src === src && this.last.type === type && !hasFatalMediaError(this.video) && this.video.readyState > 0;
  }
  /** O anki oynatma oturumu (CMCD `sid`). */
  get sessionId() {
    return this.sid;
  }
  async load(src, type) {
    var _a, _b, _c, _d, _e;
    this.last = { src, type };
    this.sid = newId();
    this.destroy();
    this.video.pause();
    const sourceType = detectSourceType(src, type);
    (_b = (_a = this.callbacks).onSourceLoad) == null ? void 0 : _b.call(_a, src, sourceType === "hls" || sourceType === "dash" ? sourceType : "native");
    if (this.video.defaultPlaybackRate !== this.video.playbackRate) this.video.defaultPlaybackRate = this.video.playbackRate;
    this.callbacks.onLevelsChanged([], -1);
    this.callbacks.onAudioTracksChanged([], -1);
    this.streamTextTracks.clear();
    this.callbacks.onTextTracksFound([]);
    if (sourceType === "dash") {
      await this.attachDash(src);
      return;
    }
    if (sourceType === "youtube") {
      this.engineInfo = { engine: sourceType };
      const { attachEmbed, parseEmbed } = await import("./embed-DVW_HuKk.js");
      const embed = parseEmbed(src, type);
      if (((_c = this.last) == null ? void 0 : _c.src) !== src) return;
      if (!embed) {
        this.callbacks.onFatalError("unsupported");
        return;
      }
      this.embedCleanup = attachEmbed(this.video, embed);
      return;
    }
    if (sourceType !== "hls") {
      this.engineInfo = { engine: "native" };
      await this.prepareNativeDrm();
      if (((_d = this.last) == null ? void 0 : _d.src) !== src) return;
      this.video.src = src;
      return;
    }
    const engine = this.hlsOptions.engine ?? "auto";
    const canNative = this.video.canPlayType("application/vnd.apple.mpegurl") !== "";
    if (engine === "native" && canNative) {
      await this.prepareNativeDrm();
      this.loadNativeHls(src, "option");
      return;
    }
    const fairPlay = prefersNativeHls() && hasDrm(this.drm);
    if (engine !== "hls.js" && canNative && (!hasMse() || fairPlay)) {
      await this.prepareNativeDrm();
      if (((_e = this.last) == null ? void 0 : _e.src) !== src) return;
      this.loadNativeHls(src, fairPlay ? "apple-native" : "no-mse");
      return;
    }
    await this.attachHlsJs(src);
  }
  /** Şu anki oynatma yolu — docs demosu/entegratör teşhisi için (ör. CORS yüzünden native'e düşüldü mü). */
  get engine() {
    return this.engineInfo;
  }
  /** hls.js ile oynatılıyorsa instance (gelişmiş kullanım: olaylar, istatistik); değilse null. */
  get hlsInstance() {
    return this.hls;
  }
  /** dash.js ile oynatılıyorsa MediaPlayer (DAI olay iletimi için); değilse null. */
  get dashPlayer() {
    var _a;
    return ((_a = this.dash) == null ? void 0 : _a.mediaPlayer) ?? null;
  }
  /** Native oynatmada şifreli içerik için EME işleyicisi (kaynak atanmadan önce). */
  async prepareNativeDrm() {
    var _a;
    if (!hasDrm(this.drm)) return;
    const { NativeEme } = await import("./NativeEme-jSaeWZ-3.js");
    (_a = this.nativeEme) == null ? void 0 : _a.destroy();
    this.nativeEme = new NativeEme(this.video, this.drm, {
      onError: (message, keySystem) => {
        var _a2, _b;
        (_b = (_a2 = this.callbacks).onStreamError) == null ? void 0 : _b.call(_a2, { type: "drm", details: message, fatal: true, engine: "eme", reason: keySystem });
        this.callbacks.onFatalError("drm");
      },
      onLicense: (keySystem) => {
        this.engineInfo = { ...this.engineInfo, drm: keySystem };
      }
    });
  }
  async attachDash(src) {
    var _a, _b;
    if (!hasMse()) {
      this.engineInfo = { engine: "dash.js" };
      this.video.removeAttribute("src");
      this.video.load();
      this.callbacks.onFatalError("unsupported");
      return;
    }
    const sink = this.scte35;
    const [{ DashEngine }, scte] = await Promise.all([import("./dash-D7j03UVK.js"), sink ? import("./scte35-BRLsV_xn.js") : null]);
    if (((_a = this.last) == null ? void 0 : _a.src) !== src) return;
    this.engineInfo = { engine: "dash.js" };
    const scte35 = scte && sink ? (player) => scte.watchDash(player, this.video, sink) : null;
    this.dash = new DashEngine(this.video, src, { dash: this.dashOptions, drm: this.drm, autoplay: this.video.autoplay, fitPlayer: !!((_b = this.qualityLimit) == null ? void 0 : _b.fitPlayer), cmcd: this.cmcd && getPrivacy().analytics ? { ...this.cmcd, sessionId: this.sid } : null, scte35 }, {
      onLevels: (levels, active) => this.callbacks.onLevelsChanged(levels, active),
      onAudioTracks: (tracks, active) => this.callbacks.onAudioTracksChanged(tracks, active),
      onFatal: (kind) => this.callbacks.onFatalError(kind),
      onError: (e) => {
        var _a2, _b2;
        return (_b2 = (_a2 = this.callbacks).onStreamError) == null ? void 0 : _b2.call(_a2, { type: "dash", details: `${e.code}: ${e.message}`, fatal: e.fatal, engine: "dash.js" });
      },
      onTextTracks: (tracks) => {
        this.streamTextTracks.clear();
        for (const t of tracks) this.streamTextTracks.set(t.id, t);
        this.callbacks.onTextTracksFound([...this.streamTextTracks.values()]);
      },
      onCues: (id, cues) => this.callbacks.onCues(id, cues),
      onDrm: (keySystem) => {
        this.engineInfo = { ...this.engineInfo, drm: keySystem };
      },
      onRendition: (level, auto) => {
        var _a2, _b2;
        return (_b2 = (_a2 = this.callbacks).onRendition) == null ? void 0 : _b2.call(_a2, level, auto);
      }
    });
  }
  /** O an oynayan kalite (ABR'de de gerçek seviye). */
  currentLevel() {
    if (this.dash) return this.dash.currentLevel();
    if (this.hls) {
      const l = this.hls.levels[this.hls.currentLevel];
      return l ? { height: l.height, bitrate: l.bitrate } : null;
    }
    return this.video.videoHeight ? { height: this.video.videoHeight, bitrate: null } : null;
  }
  loadNativeHls(src, reason) {
    this.engineInfo = { engine: "native-hls", reason };
    this.probeNativeHls(src);
    this.watchNativeAudioTracks();
    const sink = this.scte35;
    if (sink) {
      void import("./scte35-BRLsV_xn.js").then(({ watchNativeCues }) => {
        var _a, _b;
        if (((_a = this.last) == null ? void 0 : _a.src) !== src || this.hls) return;
        (_b = this.scte35Cleanup) == null ? void 0 : _b.call(this);
        this.scte35Cleanup = watchNativeCues(this.video, sink);
      });
    }
    this.video.src = src;
  }
  /** Native HLS denemesi sürüyor mu — ErrorScreen bu sırada gelen hatayı göstermez (hls.js'e geçilecek). */
  isRecovering() {
    return this.nativeHlsProbe !== null;
  }
  /**
   * Bazı ortamlar canPlayType'a "maybe" deyip HLS'i native oynatamıyor (bazı Android tarayıcıları/WebView'lar).
   * İlk metadata'dan önce kod 4 gelirse ve MSE varsa hls.js'e geç.
   */
  probeNativeHls(src) {
    if (!hasMse() || this.engineInfo.reason === "hlsjs-failed" || this.engineInfo.reason === "option") return;
    const onMeta = () => cleanup();
    const onError = () => {
      var _a, _b;
      const unsupported = ((_a = this.video.error) == null ? void 0 : _a.code) === 4;
      cleanup();
      if (unsupported) {
        (_b = this.nativeAudioCleanup) == null ? void 0 : _b.call(this);
        void this.attachHlsJs(src);
      }
    };
    const ac = new AbortController();
    const cleanup = () => {
      ac.abort();
      this.nativeHlsProbe = null;
    };
    this.video.addEventListener("loadedmetadata", onMeta, { signal: ac.signal });
    this.video.addEventListener("error", onError, { signal: ac.signal });
    this.nativeHlsProbe = cleanup;
  }
  /** Safari native HLS: alternatif ses izleri `video.audioTracks`'te (diğer tarayıcılarda bu API yok). */
  watchNativeAudioTracks() {
    const list = this.video.audioTracks;
    if (!list) return;
    const report = () => {
      const tracks = Array.from(list, (t, index) => ({
        index,
        label: t.label || t.language || `${index + 1}`,
        lang: t.language,
        description: t.kind === "description" || t.kind === "main-desc"
      }));
      this.callbacks.onAudioTracksChanged(tracks, Array.from(list).findIndex((t) => t.enabled));
    };
    const ac = new AbortController();
    for (const ev of ["addtrack", "removetrack", "change"]) list.addEventListener(ev, report, { signal: ac.signal });
    this.nativeAudioCleanup = () => {
      ac.abort();
      this.nativeAudioCleanup = null;
    };
  }
  async attachHlsJs(src) {
    var _a, _b, _c, _d;
    const build = this.hlsOptions.build === "light" && !hasDrm(this.drm) && !this.cmcd && !this.ssai ? "light" : "full";
    const sink = this.scte35;
    const [{ default: Hls }, scte, ssai] = await Promise.all([
      build === "light" ? import("./hlsLight-DYj7r3EU.js") : import("./hls-BF-R4oAS.js"),
      sink ? import("./scte35-BRLsV_xn.js") : null,
      this.ssai ? this.ssai() : null
    ]);
    if (((_a = this.last) == null ? void 0 : _a.src) !== src) return;
    if (!Hls.isSupported()) {
      this.engineInfo = { engine: "native-hls", reason: "no-mse" };
      this.video.src = src;
      return;
    }
    const drmConfig = hasDrm(this.drm) ? (await import("./keySystems-CPxGWGsK.js")).hlsDrmConfig(this.drm, this.hlsOptions.config ?? {}) : {};
    if (((_b = this.last) == null ? void 0 : _b.src) !== src) return;
    const hls = new Hls(this.buildHlsConfig(drmConfig));
    this.hls = hls;
    this.engineInfo = { engine: "hls.js", build };
    if (scte && sink) {
      (_c = this.scte35Cleanup) == null ? void 0 : _c.call(this);
      this.scte35Cleanup = scte.watchHlsJs(hls, Hls.Events.FRAG_CHANGED, this.video, sink);
    }
    if (ssai) {
      (_d = this.ssaiCleanup) == null ? void 0 : _d.call(this);
      this.ssaiCleanup = ssai(hls, Hls.Events);
    }
    let parsed = false;
    let mediaRecoveryTried = false;
    hls.on(Hls.Events.ERROR, (_event, data) => {
      var _a2, _b2, _c2, _d2, _e, _f, _g;
      if (this.hls === hls) {
        const d = data;
        (_f = (_e = this.callbacks).onStreamError) == null ? void 0 : _f.call(_e, {
          engine: "hls.js",
          type: String(data.type),
          details: String(data.details),
          fatal: !!data.fatal,
          url: d.url ?? ((_a2 = d.frag) == null ? void 0 : _a2.url) ?? ((_b2 = d.context) == null ? void 0 : _b2.url),
          httpStatus: (_c2 = d.response) == null ? void 0 : _c2.code,
          reason: d.reason ?? ((_d2 = d.error) == null ? void 0 : _d2.message)
        });
      }
      if (!data.fatal || this.hls !== hls) return;
      const loadFailed = [Hls.ErrorDetails.MANIFEST_LOAD_ERROR, Hls.ErrorDetails.MANIFEST_LOAD_TIMEOUT].includes(data.details);
      if (!parsed && loadFailed && this.video.canPlayType("application/vnd.apple.mpegurl") !== "") {
        (_g = this.airplayCleanup) == null ? void 0 : _g.call(this);
        this.airplayCleanup = null;
        hls.destroy();
        this.hls = null;
        this.loadNativeHls(src, "hlsjs-failed");
        return;
      }
      if (data.type === Hls.ErrorTypes.MEDIA_ERROR && !mediaRecoveryTried) {
        mediaRecoveryTried = true;
        hls.recoverMediaError();
        return;
      }
      hls.stopLoad();
      const kind = data.type === Hls.ErrorTypes.KEY_SYSTEM_ERROR ? "drm" : data.type === Hls.ErrorTypes.NETWORK_ERROR ? "network" : "media";
      this.callbacks.onFatalError(kind);
    });
    const levels = () => hls.levels.map((level, index) => ({ index, height: level.height, bitrate: level.bitrate }));
    hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
      var _a2, _b2, _c2, _d2;
      parsed = true;
      const uri = (_b2 = (_a2 = data.sessionData) == null ? void 0 : _a2["com.apple.hls.chapters"]) == null ? void 0 : _b2.URI;
      if (uri) (_d2 = (_c2 = this.callbacks).onChaptersUrl) == null ? void 0 : _d2.call(_c2, new URL(uri, hls.url ?? location.href).href);
      this.callbacks.onLevelsChanged(levels(), hls.currentLevel);
    });
    hls.on(Hls.Events.LEVEL_SWITCHED, (_event, data) => {
      var _a2, _b2;
      this.callbacks.onLevelsChanged(levels(), hls.autoLevelEnabled ? -1 : data.level);
      const l = hls.levels[data.level];
      if (l) (_b2 = (_a2 = this.callbacks).onRendition) == null ? void 0 : _b2.call(_a2, { height: l.height, bitrate: l.bitrate ?? null }, hls.autoLevelEnabled);
    });
    const audio = () => hls.audioTracks.map((t, index) => ({
      index,
      label: t.name || t.lang || `${index + 1}`,
      lang: t.lang ?? "",
      description: /describes-video/.test(t.characteristics ?? "")
    }));
    hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, () => this.callbacks.onAudioTracksChanged(audio(), hls.audioTrack));
    hls.on(Hls.Events.AUDIO_TRACK_SWITCHED, (_event, data) => this.callbacks.onAudioTracksChanged(audio(), data.id));
    hls.on(Hls.Events.NON_NATIVE_TEXT_TRACKS_FOUND, (_event, data) => {
      var _a2;
      for (const t of data.tracks) {
        const sub = t.subtitleTrack;
        const id = sub ? `sub:${sub.id}` : `cc:${t._id ?? t.label}`;
        const kind = t.kind === "captions" ? "captions" : "subtitles";
        this.streamTextTracks.set(id, { id, kind, label: t.label, lang: (sub == null ? void 0 : sub.lang) ?? ((_a2 = t.closedCaptions) == null ? void 0 : _a2.lang) ?? "" });
      }
      this.callbacks.onTextTracksFound([...this.streamTextTracks.values()]);
    });
    hls.on(Hls.Events.CUES_PARSED, (_event, data) => {
      const id = data.type === "subtitles" && data.subtitleTrack ? `sub:${data.subtitleTrack.id}` : `cc:${data.track}`;
      this.callbacks.onCues(id, data.cues);
    });
    this.airplayBridge(hls, Hls.Events.MEDIA_ATTACHED, src);
    hls.attachMedia(this.video);
    hls.loadSource(src);
  }
  /**
   * Safari: hls.js (MSE) ile oynarken AirPlay. Videoya HLS adresiyle yedek <source> eklenir — AirPlay seçilince
   * Safari cihaza onu verir; hls.js indirmeyi durdurur, AirPlay bitince yeniden bağlanıp aynı yerden devam eder.
   */
  airplayBridge(hls, attachedEvent, src) {
    var _a;
    (_a = this.airplayCleanup) == null ? void 0 : _a.call(this);
    this.airplayCleanup = null;
    if (typeof window === "undefined" || !("WebKitPlaybackTargetAvailabilityEvent" in window)) return;
    const v = this.video;
    const addSource = () => {
      var _a2;
      if (this.hls !== hls) return;
      (_a2 = v.querySelector("source[data-hp-airplay]")) == null ? void 0 : _a2.remove();
      const s = document.createElement("source");
      s.type = "application/x-mpegURL";
      s.src = src;
      s.setAttribute("data-hp-airplay", "");
      v.appendChild(s);
      v.disableRemotePlayback = false;
    };
    const onWireless = () => {
      if (this.hls !== hls) return;
      if (v.webkitCurrentPlaybackTargetIsWireless) {
        hls.stopLoad();
        return;
      }
      const t = v.currentTime;
      if (!hls.media) hls.attachMedia(v);
      hls.startLoad(t);
    };
    const bus = hls;
    bus.on(attachedEvent, addSource);
    v.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", onWireless);
    this.airplayCleanup = () => {
      var _a2;
      bus.off(attachedEvent, addSource);
      v.removeEventListener("webkitcurrentplaybacktargetiswirelesschanged", onWireless);
      (_a2 = v.querySelector("source[data-hp-airplay]")) == null ? void 0 : _a2.remove();
    };
  }
  buildHlsConfig(drmConfig) {
    var _a;
    const user = this.hlsOptions.config ?? {};
    const config = {
      enableWorker: true,
      renderTextTracksNatively: false,
      liveDurationInfinity: true,
      ...((_a = this.qualityLimit) == null ? void 0 : _a.fitPlayer) ? { capLevelToPlayerSize: true } : {},
      ...this.cmcd && getPrivacy().analytics ? { cmcd: { sessionId: this.sid, contentId: this.cmcd.contentId, useHeaders: this.cmcd.mode === "header" } } : {},
      ...user,
      ...drmConfig
    };
    if (this.hlsOptions.withCredentials) {
      const { xhrSetup, fetchSetup } = user;
      config.xhrSetup = (xhr, url, context) => {
        xhr.withCredentials = true;
        return xhrSetup == null ? void 0 : xhrSetup(xhr, url, context);
      };
      config.fetchSetup = (context, init) => {
        const withCreds = { ...init, credentials: "include" };
        return fetchSetup ? fetchSetup(context, withCreds) : new Request(context.url, withCreds);
      };
    }
    return config;
  }
  /** Son kaynağı baştan yükler — hls.js ile oynayan kaynakta da çalışır (çıplak video.load() blob'u yeniden açamaz). */
  /** Son `load()` edilen kaynak (playlist/dublaj gibi eklentilerin yüklediği dahil). */
  get currentSrc() {
    var _a;
    return ((_a = this.last) == null ? void 0 : _a.src) ?? null;
  }
  reload() {
    return this.last ? this.load(this.last.src, this.last.type) : Promise.resolve();
  }
  /** ABR'nin çıkabileceği en yüksek seviye (kalite kilidi); -1 = sınır yok. */
  setMaxLevel(index) {
    var _a;
    (_a = this.dash) == null ? void 0 : _a.setMaxLevel(index);
    if (this.hls && this.hls.autoLevelCapping !== index) this.hls.autoLevelCapping = index;
  }
  /** -1 = otomatik kalite (ABR). */
  setLevel(index) {
    var _a;
    (_a = this.dash) == null ? void 0 : _a.setLevel(index);
    if (this.hls) {
      this.hls.currentLevel = index;
    }
  }
  setAudioTrack(index) {
    if (this.dash) {
      this.dash.setAudioTrack(index);
      return;
    }
    if (this.hls) {
      this.hls.audioTrack = index;
      return;
    }
    const list = this.video.audioTracks;
    if (!list) return;
    if (list[index]) list[index].enabled = true;
    Array.from(list).forEach((t, i) => {
      if (i !== index) t.enabled = false;
    });
  }
  /**
   * Yayın altyazısı seçildi (null = yayın altyazısı yok). hls.js manifest altyazısının segmentlerini yalnızca
   * seçili `subtitleTrack` için indirir; CEA-608 cue'ları zaten video segmentlerinden sürekli gelir.
   */
  selectTextTrack(id) {
    if (this.dash) {
      this.dash.selectText(id);
      return;
    }
    if (!this.hls) return;
    const hlsId = (id == null ? void 0 : id.startsWith("sub:")) ? Number(id.slice(4)) : NaN;
    this.hls.subtitleTrack = Number.isNaN(hlsId) ? -1 : this.hls.subtitleTracks.findIndex((t) => t.id === hlsId);
  }
  destroy() {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    (_a = this.embedCleanup) == null ? void 0 : _a.call(this);
    this.embedCleanup = null;
    (_b = this.airplayCleanup) == null ? void 0 : _b.call(this);
    this.airplayCleanup = null;
    (_c = this.nativeHlsProbe) == null ? void 0 : _c.call(this);
    (_d = this.nativeAudioCleanup) == null ? void 0 : _d.call(this);
    (_e = this.scte35Cleanup) == null ? void 0 : _e.call(this);
    this.scte35Cleanup = null;
    (_f = this.ssaiCleanup) == null ? void 0 : _f.call(this);
    this.ssaiCleanup = null;
    if (this.hls) {
      this.hls.destroy();
      this.hls = null;
    }
    (_g = this.dash) == null ? void 0 : _g.destroy();
    this.dash = null;
    (_h = this.nativeEme) == null ? void 0 : _h.destroy();
    this.nativeEme = null;
  }
}
const FILE_MIME = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  webm: "video/webm",
  ogv: "video/ogg",
  ogg: "video/ogg",
  mov: "video/quicktime",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  wav: "audio/wav",
  flac: "audio/flac"
};
function sourceFormat(s) {
  var _a, _b;
  const detected = detectSourceType(s.src, s.type);
  if (detected !== "unknown") return detected;
  const mime = (_b = (_a = s.type) == null ? void 0 : _a.split(";")[0]) == null ? void 0 : _b.trim().toLowerCase();
  if (mime) {
    const ext = Object.keys(FILE_MIME).find((k) => FILE_MIME[k] === mime);
    if (ext) return ext;
  }
  const m = /\.([a-z0-9]{2,5})(?:$|[?#])/i.exec(s.src);
  return m ? m[1].toLowerCase() : "other";
}
function groupSources(sources, priority) {
  const groups = [];
  for (const s of sources) {
    const format = sourceFormat(s);
    const g = groups.find((x) => x.format === format);
    if (g) g.sources.push(s);
    else groups.push({ format, sources: [s] });
  }
  if (!(priority == null ? void 0 : priority.length)) return groups;
  const rank = (f) => {
    const i = priority.findIndex((p) => p.toLowerCase() === f);
    return i === -1 ? priority.length : i;
  };
  return groups.sort((a, b) => rank(a.format) - rank(b.format));
}
function cannotPlay(group, video) {
  var _a;
  if (group.format === "youtube") return false;
  if (group.format === "dash") {
    const w = window;
    return typeof w.MediaSource === "undefined" && typeof w.ManagedMediaSource === "undefined";
  }
  if (group.format === "hls") {
    const w = window;
    const mse = typeof w.MediaSource !== "undefined" || typeof w.ManagedMediaSource !== "undefined";
    return !mse && video.canPlayType("application/vnd.apple.mpegurl") === "";
  }
  const mime = ((_a = group.sources.find((s) => s.type)) == null ? void 0 : _a.type) ?? FILE_MIME[group.format];
  return !!mime && video.canPlayType(mime) === "";
}
function parseKey(spec) {
  const parts = spec.split("+");
  let key = (parts.pop() || "+").toLowerCase();
  if (key === "space" || key === "spacebar") key = " ";
  const mods = parts.map((p) => p.toLowerCase());
  const letter = /^[a-z]$/.test(key);
  return { key, shift: mods.includes("shift") ? true : letter ? false : null, alt: mods.includes("alt"), ctrl: mods.includes("ctrl") || mods.includes("control"), meta: mods.includes("meta") || mods.includes("cmd") };
}
function matchesKey(spec, e) {
  return e.key.toLowerCase() === spec.key && e.altKey === spec.alt && e.ctrlKey === spec.ctrl && e.metaKey === spec.meta && (spec.shift === null || e.shiftKey === spec.shift);
}
const NAMES = { " ": "Space", arrowleft: "←", arrowright: "→", arrowup: "↑", arrowdown: "↓", home: "Home", end: "End" };
function keyLabel(spec) {
  const parts = spec.split("+");
  const key = parts.pop() || "+";
  const lower = key.toLowerCase();
  const name = NAMES[lower === "spacebar" || lower === "space" ? " " : lower] ?? (key.length === 1 ? key.toUpperCase() : key);
  return [...parts, name].join("+");
}
function ariaKey(spec) {
  const parts = spec.split("+");
  const key = parts.pop() || "+";
  const name = key === " " || /^space(bar)?$/i.test(key) ? "Space" : key.length === 1 ? key.toUpperCase() : key;
  return [...parts.map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase()), name].join("+");
}
function applyShortcut(btn, keys) {
  if (!keys.length) {
    delete btn.dataset.shortcut;
    btn.removeAttribute("aria-keyshortcuts");
    return;
  }
  btn.dataset.shortcut = keyLabel(keys.find((k) => /^[a-z]$/i.test(k)) ?? keys[0]);
  btn.setAttribute("aria-keyshortcuts", keys.map(ariaKey).join(" "));
}
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const totalSeconds = Math.floor(seconds);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor(totalSeconds % 3600 / 60);
  const s = totalSeconds % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
const cache = /* @__PURE__ */ new Map();
function formatter(lang, zero) {
  const key = `${lang}|${zero}`;
  let fn = cache.get(key);
  if (fn) return fn;
  try {
    const DF = Intl.DurationFormat;
    if (DF) {
      const df = new DF(lang, zero ? { style: "long", secondsDisplay: "always" } : { style: "long" });
      fn = (p) => df.format(p);
    } else {
      const unit = (u) => new Intl.NumberFormat(lang, { style: "unit", unit: u, unitDisplay: "long" });
      const nf = { hours: unit("hour"), minutes: unit("minute"), seconds: unit("second") };
      fn = (p) => Object.keys(nf).filter((k) => p[k] !== void 0).map((k) => nf[k].format(p[k])).join(" ");
    }
  } catch {
    fn = (p) => formatTime((p.hours ?? 0) * 3600 + (p.minutes ?? 0) * 60 + (p.seconds ?? 0));
  }
  cache.set(key, fn);
  return fn;
}
function durationText(seconds, lang) {
  const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total % 3600 / 60);
  const secs = total % 60;
  const parts = {};
  if (hours) parts.hours = hours;
  if (minutes) parts.minutes = minutes;
  if (secs || !total) parts.seconds = secs;
  return formatter(lang, !total)(parts);
}
function percentText(ratio, lang) {
  try {
    return new Intl.NumberFormat(lang, { style: "percent" }).format(ratio);
  } catch {
    return `${Math.round(ratio * 100)}%`;
  }
}
const END_SEEK_GUARD_SEC = 0.05;
function vodSeekTarget(video, time) {
  const d = video.duration;
  if (!Number.isFinite(d) || d <= END_SEEK_GUARD_SEC * 2) return time;
  return Math.min(time, d - END_SEEK_GUARD_SEC);
}
function seekBy(video, delta) {
  const start = video.seekable.length ? video.seekable.start(0) : 0;
  const end = Number.isFinite(video.duration) ? video.duration : video.seekable.length ? video.seekable.end(video.seekable.length - 1) : video.currentTime;
  video.currentTime = vodSeekTarget(video, Math.max(start, Math.min(end, video.currentTime + delta)));
}
function replayAnim(el, attr = "data-anim") {
  el.setAttribute(attr, el.getAttribute(attr) === "a" ? "b" : "a");
}
function haptic(ms = 10) {
  var _a;
  try {
    (_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, ms);
  } catch {
  }
}
class SmoothTime {
  constructor(video) {
    __publicField(this, "video");
    __publicField(this, "frameMedia", -1);
    __publicField(this, "frameAt", 0);
    __publicField(this, "frameStep", 0.05);
    __publicField(this, "holdBase", -1);
    __publicField(this, "holdUntil", 0);
    __publicField(this, "media", -1);
    __publicField(this, "at", 0);
    __publicField(this, "last", -1);
    __publicField(this, "tick", 0);
    __publicField(this, "clockStep", 0.05);
    __publicField(this, "handle", 0);
    /** Sürmekte olan sarmanın hedefi — sarma bitene kadar imleç bunda durur (ara değerler geri çekmesin). */
    __publicField(this, "seekTo", -1);
    __publicField(this, "frames");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onFrame", (now, meta) => {
      if (this.frameMedia < 0 && this.holdBase >= 0 && Math.abs(meta.mediaTime - this.holdBase) > 0.5) {
        this.handle = this.video.requestVideoFrameCallback(this.onFrame);
        return;
      }
      const step = meta.mediaTime - this.frameMedia;
      if (this.frameMedia >= 0 && step > 0 && step < 0.2) this.frameStep = step;
      this.frameMedia = meta.mediaTime;
      this.frameAt = now;
      this.handle = this.video.requestVideoFrameCallback(this.onFrame);
    });
    /** Sarma ve oynatma başlangıcı: ilk yeni kareye kadar (en fazla 1 sn) olduğu yerde dur. Görüntüsüz (ses) içerikte değil. */
    __publicField(this, "hold", () => {
      this.last = this.video.currentTime;
      if (!this.frames || typeof this.video.requestVideoFrameCallback !== "function" || !this.video.videoWidth) return;
      this.frameMedia = -1;
      this.holdBase = this.video.currentTime;
      this.holdUntil = performance.now() + 1500;
    });
    __publicField(this, "onSeeking", () => {
      this.seekTo = this.video.currentTime;
      this.hold();
    });
    __publicField(this, "onPlay", this.hold);
    this.video = video;
    this.frames = typeof this.video.requestVideoFrameCallback === "function";
    const o = { signal: this.abort.signal };
    video.addEventListener("seeking", this.onSeeking, o);
    if (!this.frames) return;
    this.handle = this.video.requestVideoFrameCallback(this.onFrame);
    video.addEventListener("play", this.onPlay, o);
  }
  get() {
    const v = this.video;
    const t = v.currentTime;
    if (v.seeking && this.seekTo >= 0) return this.seekTo;
    if (v.paused || v.seeking || v.ended || v.readyState < 2 || !(v.playbackRate > 0)) {
      this.media = -1;
      return t;
    }
    const now = performance.now();
    if (t !== this.media) {
      const step = t - this.media;
      if (this.media >= 0 && step > 0 && step < 0.2) this.clockStep = step;
      this.media = t;
      this.at = now;
    }
    const since = (now - this.at) / 1e3 * v.playbackRate;
    const clock = t + (since <= this.clockStep * 1.5 ? Math.min(since, this.clockStep) : 0);
    const age = (now - this.frameAt) / 1e3;
    const fresh = this.frameMedia >= 0 && age < 1.5;
    const flowing = age <= this.frameStep * 2.5;
    const holding = !fresh && this.frameMedia < 0 && this.holdBase >= 0 && now < this.holdUntil;
    const hi = holding ? Math.min(clock, this.holdBase) : fresh ? Math.min(clock, this.frameMedia + (flowing ? this.frameStep * 1.5 : 0)) : clock;
    const lo = holding ? hi : Math.min(hi, fresh ? this.frameMedia - this.frameStep : t - 0.1);
    let s = this.last >= 0 ? this.last + Math.min(100, now - this.tick) / 1e3 * v.playbackRate : hi;
    if (Math.abs(s - t) > 1) s = hi;
    s = Math.max(lo, Math.min(hi, s));
    if (this.last >= 0 && s < this.last && this.last - s < 0.15) s = this.last;
    this.last = s;
    this.tick = now;
    return s;
  }
  destroy() {
    var _a, _b;
    (_b = (_a = this.video).cancelVideoFrameCallback) == null ? void 0 : _b.call(_a, this.handle);
    this.abort.abort();
  }
}
const MIN_LIVE_WINDOW_SEC = 10;
const LIVE_EDGE_SAFETY_SEC = 1;
const LIVE_EDGE_TOLERANCE_SEC = 15;
class SeekBar {
  constructor(video, labels) {
    __publicField(this, "el");
    __publicField(this, "trackEl");
    __publicField(this, "chaptersEl", null);
    __publicField(this, "chapters", []);
    /** İmlecin üstündeki zaman (varsayılan, plugin gerektirmez) — kendi zamanını gösteren plugin'ler `suppressHoverTime` ile gizler. */
    __publicField(this, "hoverTimeEl");
    __publicField(this, "hoverTimeSuppressors", /* @__PURE__ */ new Set());
    __publicField(this, "playedEl");
    __publicField(this, "bufferedEl");
    /** Üzerine gelme / sürükleme dolgusu: baştan imlecin olduğu yere kadar (YouTube gibi). */
    __publicField(this, "hoverFillEl");
    __publicField(this, "thumbEl");
    __publicField(this, "video");
    __publicField(this, "smooth");
    __publicField(this, "labels");
    __publicField(this, "dragging", false);
    __publicField(this, "markerEls", []);
    __publicField(this, "trackWidth", 0);
    __publicField(this, "resizeObserver");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "rafId", null);
    /** Canlıda hover zamanını başka bir bileşen gösteriyor mu (live-wall-clock tooltip'i) — üst üste binmesin. */
    __publicField(this, "liveHoverHandled", false);
    /**
     * Canlıda oynatıcının hedef konumu (hls.js `liveSyncPosition` — yayını bilerek uçtan ~3 segment geride oynatır).
     * Seek bar'ın sağ ucu burasıdır; verilmezse seekable sonu.
     */
    __publicField(this, "liveTarget", null);
    __publicField(this, "onHoverMove", (e) => {
      const tl = this.timeline();
      const ratio = this.ratioAtClientX(e.clientX);
      this.paintHoverFill(tl ? ratio : null);
      if (this.hoverTimeSuppressors.size || !tl || tl.live && this.liveHoverHandled) {
        this.hoverTimeEl.removeAttribute("data-visible");
        return;
      }
      const marker = this.markerAt(e.clientX);
      const at = marker ? Number(marker.dataset.ratio) : ratio;
      const time = tl.start + at * (tl.end - tl.start);
      const timeText = tl.live ? `-${formatTime(tl.end - time)}` : formatTime(time);
      const label = (marker == null ? void 0 : marker.dataset.label) ?? null;
      if (label) {
        const l = document.createElement("span");
        l.className = "hp-seek-time-label";
        l.textContent = label;
        this.hoverTimeEl.replaceChildren(l, ` · ${timeText}`);
      } else {
        this.hoverTimeEl.textContent = timeText;
      }
      this.hoverTimeEl.setAttribute("data-visible", "");
      const w = this.hoverTimeEl.offsetWidth;
      const x = Math.min(Math.max(this.layoutXAtClientX(e.clientX) - w / 2, 0), Math.max(this.trackWidth - w, 0));
      this.hoverTimeEl.style.transform = `translateX(${x}px)`;
    });
    __publicField(this, "onHoverLeave", () => {
      if (!this.dragging) this.paintHoverFill(null);
      for (const m of this.markerEls) m.removeAttribute("data-hover");
      this.hoverTimeEl.removeAttribute("data-visible");
    });
    /** Sürüklerken thumb'ın gösterdiği konum (video sarmayı henüz bitirmemiş olabilir); null = videonun konumu. */
    __publicField(this, "scrubTime", null);
    /** Sarma sürerken gelen son hedef — o sarma bitince uygulanır. */
    __publicField(this, "pendingSeek", null);
    __publicField(this, "onSeeked", () => {
      if (this.pendingSeek === null) return this.render();
      const t = this.pendingSeek;
      this.pendingSeek = null;
      this.video.currentTime = t;
    });
    /** Bırakınca thumb'ı tutmanın son anı (ms) — video oturmasa da en geç o zaman bırakılır. */
    __publicField(this, "holdUntil", 0);
    /** Bırakılan sürükleme oynatmayı sürdürecek mi (thumb tutma kararı için). */
    __publicField(this, "holdResume", false);
    /** Sürüklerken video durur (parmak beklerken ilerlemesin); bırakınca oynuyorduysa devam eder. */
    __publicField(this, "resumeAfterScrub", false);
    /** Bırakıldı, oynatma yeniden başlıyor — `play` olayı gelene kadar (o da sürüklemenin parçası). */
    __publicField(this, "resuming", false);
    __publicField(this, "onPointerDown", (e) => {
      if (this.dragging) return;
      this.dragging = true;
      this.el.setAttribute("data-dragging", "");
      this.el.setPointerCapture(e.pointerId);
      this.resumeAfterScrub = !this.video.paused;
      this.notifyScrub();
      if (this.resumeAfterScrub) this.video.pause();
      this.markJump();
      this.seekToRatio(this.ratioFromEvent(e));
      this.el.addEventListener("pointermove", this.onPointerMove);
      this.el.addEventListener("pointerup", this.onPointerUp);
      this.el.addEventListener("pointercancel", this.onPointerUp);
      this.el.addEventListener("lostpointercapture", this.onPointerUp);
    });
    __publicField(this, "onPointerMove", (e) => {
      if (!this.dragging) return;
      this.endJump();
      this.seekToRatio(this.ratioFromEvent(e));
    });
    /** Sıçramalar (tıklama, klavye, atlama butonları) 100 ms'lik geçişle — oynarken / sürüklerken geçiş yok. */
    __publicField(this, "jumpTimer", null);
    __publicField(this, "prevShown", -1);
    /** Bırakma, iptal (ör. iOS sistem hareketi) ya da yakalamanın kaybı — sürükleme biter, oynatma sürer. */
    __publicField(this, "onPointerUp", (e) => {
      if (!this.dragging) return;
      this.el.removeEventListener("pointermove", this.onPointerMove);
      this.el.removeEventListener("pointerup", this.onPointerUp);
      this.el.removeEventListener("pointercancel", this.onPointerUp);
      this.el.removeEventListener("lostpointercapture", this.onPointerUp);
      if (this.el.hasPointerCapture(e.pointerId)) this.el.releasePointerCapture(e.pointerId);
      const resume = this.resumeAfterScrub;
      this.resumeAfterScrub = false;
      this.dragging = false;
      if (e.type === "pointerup" && e.pointerType === "touch") haptic();
      this.el.removeAttribute("data-dragging");
      if (e.pointerType !== "mouse") this.paintHoverFill(null);
      if (this.pendingSeek !== null && !this.video.seeking) this.onSeeked();
      this.holdResume = resume;
      this.holdUntil = performance.now() + 1500;
      this.render();
      if (!resume) return this.notifyScrub();
      this.resuming = true;
      const done2 = () => {
        this.video.removeEventListener("play", done2);
        if (!this.resuming) return;
        this.resuming = false;
        this.notifyScrub();
      };
      this.video.addEventListener("play", done2);
      void this.video.play().catch(done2);
      setTimeout(done2, 1e3);
    });
    /** Sürükleme başladı / bitti (player `data-scrubbing` işaretini buna göre koyar). */
    __publicField(this, "onScrubChange", null);
    __publicField(this, "lastScrub", false);
    /** Odaktayken ←/→ sarma süresi (sn) — player'ın klavye kısayoluyla aynı (options.keyboardSeekStep). */
    __publicField(this, "keyboardStep", 5);
    /** Odaktayken ok tuşuyla sarıldığında (sn, negatif = geri) — sarma bildirimi için. */
    __publicField(this, "onKeyboardSeek", null);
    __publicField(this, "onKeyDown", (e) => {
      var _a, _b;
      const tl = this.timeline();
      if (!tl) return;
      if (!this.dragging) this.scrubTime = null;
      if (e.key === "ArrowRight") {
        this.video.currentTime = vodSeekTarget(this.video, Math.min(tl.end, this.video.currentTime + this.keyboardStep));
        (_a = this.onKeyboardSeek) == null ? void 0 : _a.call(this, this.keyboardStep);
        e.preventDefault();
      } else if (e.key === "ArrowLeft") {
        this.video.currentTime = Math.max(tl.start, this.video.currentTime - this.keyboardStep);
        (_b = this.onKeyboardSeek) == null ? void 0 : _b.call(this, -this.keyboardStep);
        e.preventDefault();
      }
    });
    /** Kontroller görünür mü — gizliyken kare döngüsü durur (konum timeupdate ile güncel kalır). */
    __publicField(this, "shown", true);
    __publicField(this, "hideTimer", null);
    /** Son yazılan stil / nitelik değerleri — aynısı tekrar yazılmaz (her karede gereksiz stil hesabı olmasın). */
    __publicField(this, "written", /* @__PURE__ */ new WeakMap());
    __publicField(this, "startLoop", () => {
      if (this.rafId !== null || !this.shown) return;
      const tick = () => {
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    });
    __publicField(this, "stopLoop", () => {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.render();
    });
    __publicField(this, "render", () => {
      const tl = this.timeline();
      this.el.toggleAttribute("data-no-duration", !tl);
      this.el.toggleAttribute("data-live", !!(tl == null ? void 0 : tl.live));
      if (!tl) {
        this.hoverTimeEl.removeAttribute("data-visible");
        this.put(this.playedEl, "transform", "scaleX(0)");
        this.put(this.thumbEl, "translate", "-50% 0");
        this.put(this.bufferedEl, "transform", "scaleX(0)");
        return;
      }
      const span = tl.end - tl.start;
      const toRatio = (t) => Math.min(1, Math.max(0, (t - tl.start) / span));
      if (this.scrubTime !== null && !this.dragging && this.holdSettled(this.scrubTime)) this.scrubTime = null;
      const shown = this.scrubTime ?? this.smooth.get();
      if (this.prevShown >= 0 && !this.dragging && this.video.seeking && Math.abs(shown - this.prevShown) > 0.5) this.markJump();
      this.prevShown = shown;
      const playedRatio = tl.live && this.atLiveEdge(tl) && this.scrubTime === null ? 1 : toRatio(shown);
      this.put(this.thumbEl, "translate", `calc(${this.xAtRatio(playedRatio).toFixed(2)}px - 50%) 0`);
      let bufferedEnd = 0;
      for (let i = 0; i < this.video.buffered.length; i++) {
        if (this.video.buffered.start(i) <= this.video.currentTime) {
          bufferedEnd = Math.max(bufferedEnd, this.video.buffered.end(i));
        }
      }
      const bufferedRatio = toRatio(bufferedEnd);
      if (this.chapters.length) {
        for (const c of this.chapters) {
          const span2 = c.end - c.start;
          const local = (r) => span2 > 0 ? Math.min(1, Math.max(0, (r - c.start) / span2)) : 0;
          this.put(c.playedEl, "transform", `scaleX(${local(playedRatio).toFixed(4)})`);
          this.put(c.bufferedEl, "transform", `scaleX(${local(bufferedRatio).toFixed(4)})`);
        }
      } else {
        this.put(this.playedEl, "transform", `scaleX(${playedRatio.toFixed(4)})`);
        this.put(this.bufferedEl, "transform", `scaleX(${bufferedRatio.toFixed(4)})`);
      }
      for (const m of this.markerEls) m.toggleAttribute("data-passed", Number(m.dataset.ratio) <= playedRatio);
      this.attr("aria-valuemin", String(Math.floor(tl.start)));
      this.attr("aria-valuemax", String(Math.floor(tl.end)));
      this.attr("aria-valuenow", String(Math.floor(this.video.currentTime)));
      this.attr("aria-valuetext", this.valueText(tl));
    });
    __publicField(this, "valueKey", "");
    __publicField(this, "valueTextCache", "");
    this.video = video;
    this.smooth = new SmoothTime(video);
    this.labels = labels;
    this.el = document.createElement("div");
    this.el.setAttribute("part", "seek-bar");
    this.el.className = "hp-seekbar hp:relative hp:h-[var(--hp-seek-hit-h)] hp:flex hp:items-center hp:cursor-pointer hp:group hp:touch-none";
    this.el.setAttribute("role", "slider");
    this.el.setAttribute("tabindex", "0");
    this.el.setAttribute("aria-label", labels.seekBar);
    this.el.setAttribute("aria-valuemin", "0");
    this.el.setAttribute("aria-valuemax", "0");
    this.el.setAttribute("aria-valuenow", "0");
    const track = document.createElement("div");
    track.className = "hp-seek-track hp:absolute hp:inset-x-0 hp:h-[var(--hp-seek-track-h)] hp:rounded-full hp:bg-on-surface/25 hp:group-hover:h-[var(--hp-seek-track-h-hover)] hp:transition-[height] hp:duration-150";
    this.el.appendChild(track);
    this.trackEl = track;
    this.bufferedEl = document.createElement("div");
    this.bufferedEl.className = "hp-seek-buffer hp:absolute hp:inset-0 hp:rounded-full hp:bg-on-surface/40";
    this.bufferedEl.style.transformOrigin = "left";
    this.bufferedEl.style.willChange = "transform";
    track.appendChild(this.bufferedEl);
    this.hoverFillEl = document.createElement("div");
    this.hoverFillEl.className = "hp-seek-hover-fill";
    track.appendChild(this.hoverFillEl);
    this.playedEl = document.createElement("div");
    this.playedEl.className = "hp-seek-played hp:absolute hp:inset-0 hp:rounded-full hp:bg-accent";
    this.playedEl.style.transformOrigin = "left";
    this.playedEl.style.willChange = "transform";
    track.appendChild(this.playedEl);
    this.thumbEl = document.createElement("div");
    this.thumbEl.className = "hp-seek-thumb";
    this.thumbEl.setAttribute("part", "seek-thumb");
    this.el.appendChild(this.thumbEl);
    this.hoverTimeEl = document.createElement("div");
    this.hoverTimeEl.className = "hp-seek-time";
    this.hoverTimeEl.setAttribute("part", "seek-time");
    this.el.appendChild(this.hoverTimeEl);
    this.el.addEventListener("pointerdown", this.onPointerDown);
    this.el.addEventListener("pointermove", this.onHoverMove);
    this.el.addEventListener("pointerleave", this.onHoverLeave);
    this.el.addEventListener("keydown", this.onKeyDown);
    const o = { signal: this.abort.signal };
    video.addEventListener("play", this.startLoop, o);
    video.addEventListener("pause", this.stopLoop, o);
    video.addEventListener("ended", this.stopLoop, o);
    video.addEventListener("seeked", this.onSeeked, o);
    video.addEventListener("timeupdate", this.render, o);
    video.addEventListener("progress", this.render, o);
    video.addEventListener("loadedmetadata", this.render, o);
    if (!video.paused) this.startLoop();
    this.resizeObserver = new ResizeObserver(() => {
      this.trackWidth = this.layoutWidth();
      this.measureChapters();
      this.render();
    });
    this.resizeObserver.observe(this.el);
    this.trackWidth = this.layoutWidth();
  }
  /**
   * Seek bar'ın temsil ettiği zaman aralığı: VOD'da 0 → süre; canlıda (duration Infinity) yayının izin verdiği
   * geri sarma penceresi (seekable başı → canlı hedef konum). Pencere çok kısaysa (DVR yok) ya da süre bilinmiyorsa null.
   */
  timeline() {
    var _a;
    const duration = this.video.duration;
    if (Number.isFinite(duration) && duration > 0) return { start: 0, end: duration, live: false };
    if (duration !== Infinity) return null;
    const { seekable } = this.video;
    if (!seekable.length) return null;
    const start = seekable.start(0);
    const seekableEnd = seekable.end(seekable.length - 1);
    const target = (_a = this.liveTarget) == null ? void 0 : _a.call(this);
    const end = target != null && target > start && target <= seekableEnd ? target : seekableEnd;
    return end - start >= MIN_LIVE_WINDOW_SEC ? { start, end, live: true } : null;
  }
  /** Canlıda izleyici canlı konumda mı — kontrol çubuğundaki "● CANLI" rozetiyle aynı ölçü. */
  atLiveEdge(tl) {
    return tl.end - this.video.currentTime <= LIVE_EDGE_TOLERANCE_SEC;
  }
  /** Kendi zamanını gösteren plugin'ler (sprite/segments) varsayılan hover zamanını gizler — keyed set. */
  suppressHoverTime(key, suppressed) {
    if (suppressed) this.hoverTimeSuppressors.add(key);
    else this.hoverTimeSuppressors.delete(key);
    if (suppressed) this.hoverTimeEl.removeAttribute("data-visible");
  }
  /** Baştan `ratio`'ya kadar açık dolgu; null gizler. Bölümlü çizgide her bölüm kendi payına göre. */
  paintHoverFill(ratio) {
    this.el.toggleAttribute("data-hover-fill", ratio !== null);
    if (ratio === null) return;
    if (this.chapters.length) {
      for (const c of this.chapters) {
        const span = c.end - c.start;
        const local = span > 0 ? Math.min(1, Math.max(0, (ratio - c.start) / span)) : 0;
        c.hoverEl.style.transform = `scaleX(${local.toFixed(4)})`;
      }
    } else {
      this.hoverFillEl.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio)).toFixed(4)})`;
    }
  }
  ratioFromEvent(e) {
    return this.ratioAtClientX(e.clientX);
  }
  /** Ekran x koordinatını 0–1 zaman oranına çevirir — chapter modunda parça boşluklarını hesaba katar (segments plugin'inin hover popup'ı da bunu kullanıyor). */
  ratioAtClientX(clientX) {
    const x = this.layoutXAtClientX(clientX);
    if (!this.chapters.length) return this.trackWidth > 0 ? Math.min(1, Math.max(0, x / this.trackWidth)) : 0;
    for (let i = 0; i < this.chapters.length; i++) {
      const c = this.chapters[i];
      const next = this.chapters[i + 1];
      const zoneEnd = next ? next.left : Infinity;
      if (x < zoneEnd || !next) {
        const local = c.width > 0 ? Math.min(1, Math.max(0, (x - c.left) / c.width)) : 0;
        return c.start + local * (c.end - c.start);
      }
    }
    return 1;
  }
  /** 0–1 zaman oranının seek bar üzerindeki px konumu (thumb için). */
  xAtRatio(ratio) {
    if (!this.chapters.length) return ratio * this.trackWidth;
    const c = this.chapters.find((ch) => ratio < ch.end) ?? this.chapters[this.chapters.length - 1];
    const span = c.end - c.start;
    const local = span > 0 ? Math.min(1, Math.max(0, (ratio - c.start) / span)) : 0;
    return c.left + local * c.width;
  }
  /** Track'i sıralı, 0→1'i kesintisiz kapsayan oran aralıklarına göre ayrı parçalara böler. */
  setChapters(ranges) {
    this.clearChapters();
    if (!ranges.length) return [];
    const container = document.createElement("div");
    container.className = "hp-chapters";
    this.chapters = ranges.map((r) => {
      const el = document.createElement("div");
      el.className = "hp-chapter";
      el.setAttribute("part", "segment-band");
      el.style.flex = `${Math.max(r.end - r.start, 0)} 1 0px`;
      const bufferedEl = document.createElement("div");
      bufferedEl.className = "hp-chapter-fill hp-chapter-buffered";
      const hoverEl = document.createElement("div");
      hoverEl.className = "hp-chapter-fill hp-chapter-hover";
      const playedEl = document.createElement("div");
      playedEl.className = "hp-chapter-fill hp-chapter-played";
      if (r.color) playedEl.style.background = r.color;
      el.append(bufferedEl, hoverEl, playedEl);
      container.appendChild(el);
      return { ...r, el, bufferedEl, hoverEl, playedEl, left: 0, width: 0 };
    });
    this.trackEl.style.display = "none";
    this.trackEl.after(container);
    this.chaptersEl = container;
    this.measureChapters();
    this.render();
    return this.chapters.map((c) => c.el);
  }
  clearChapters() {
    var _a;
    (_a = this.chaptersEl) == null ? void 0 : _a.remove();
    this.chaptersEl = null;
    this.chapters = [];
    this.trackEl.style.display = "";
    this.render();
  }
  /**
   * Seek bar'ın DÜZEN genişliği (px). getBoundingClientRect() ata elementlerin CSS transform'undan etkilenir: player
   * ölçekli bir giriş animasyonuyla (ör. scale(0.985)) gösterilirken ölçülürse genişlik küçük kalıyor, animasyon
   * bitince düzen boyutu değişmediği için ResizeObserver tekrar tetiklenmiyor ve thumb dolu kısmın gerisinde kalıyordu.
   */
  /** Ekran x koordinatının seek bar içindeki DÜZEN px'i (ata transform'u ölçekliyorsa ona göre düzeltilmiş). */
  layoutXAtClientX(clientX) {
    const rect = this.el.getBoundingClientRect();
    return rect.width > 0 ? (clientX - rect.left) * this.trackWidth / rect.width : 0;
  }
  layoutWidth() {
    return parseFloat(getComputedStyle(this.el).width) || this.el.offsetWidth;
  }
  measureChapters() {
    if (!this.chapters.length) return;
    const bar = this.el.getBoundingClientRect();
    const k = bar.width > 0 ? this.trackWidth / bar.width : 1;
    for (const c of this.chapters) {
      const r = c.el.getBoundingClientRect();
      c.left = (r.left - bar.left) * k;
      c.width = r.width * k;
    }
  }
  /** Bırakıldıktan sonra video hedefe oturdu mu (sarma bitti, devam edecekse oynuyor ve hedefe ulaştı). */
  holdSettled(hold) {
    if (performance.now() > this.holdUntil) return true;
    if (this.video.seeking || this.pendingSeek !== null) return false;
    if (this.resuming || this.holdResume && this.video.paused) return false;
    return !this.holdResume || this.video.currentTime >= hold - 0.05;
  }
  /** Sürükleme sürüyor mu — bu sıradaki duraklatma izleyicinin duraklatması sayılmaz (olay / ikon değişmez). */
  get scrubbing() {
    return this.dragging || this.resuming;
  }
  markJump() {
    if (this.jumpTimer) clearTimeout(this.jumpTimer);
    this.el.setAttribute("data-jump", "");
    this.jumpTimer = setTimeout(() => this.endJump(), 160);
  }
  endJump() {
    if (this.jumpTimer) clearTimeout(this.jumpTimer);
    this.jumpTimer = null;
    this.el.removeAttribute("data-jump");
  }
  notifyScrub() {
    var _a;
    const now = this.scrubbing;
    if (now === this.lastScrub) return;
    this.lastScrub = now;
    (_a = this.onScrubChange) == null ? void 0 : _a.call(this, now);
  }
  seekToRatio(ratio) {
    const tl = this.timeline();
    if (!tl) return;
    const time = tl.start + ratio * (tl.end - tl.start);
    const target = tl.live ? Math.min(time, tl.end - LIVE_EDGE_SAFETY_SEC) : vodSeekTarget(this.video, time);
    this.scrubTime = this.dragging ? target : null;
    if (this.dragging && this.video.seeking) this.pendingSeek = target;
    else this.video.currentTime = target;
    this.render();
  }
  get isShown() {
    return this.shown;
  }
  setShown(shown) {
    if (shown === this.shown) return;
    this.shown = shown;
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = null;
    if (!shown) {
      this.hideTimer = setTimeout(() => {
        this.hideTimer = null;
        if (this.shown || this.rafId === null) return;
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }, 300);
      return;
    }
    this.render();
    if (!this.video.paused) this.startLoop();
  }
  put(el, prop, value) {
    let w = this.written.get(el);
    if (!w) this.written.set(el, w = {});
    if (w[prop] === value) return;
    w[prop] = value;
    el.style[prop] = value;
  }
  attr(name, value) {
    if (this.el.getAttribute(name) !== value) this.el.setAttribute(name, value);
  }
  /** "1 dakika 5 saniye / 10 dakika"; canlıda "CANLI" ya da uçtan geride kalan süre. */
  valueText(tl) {
    const now = Math.floor(this.scrubTime ?? this.video.currentTime);
    const lang = this.labels.lang;
    const key = `${now}|${Math.floor(tl.end)}|${tl.live}|${lang}`;
    if (key === this.valueKey) return this.valueTextCache;
    this.valueKey = key;
    if (tl.live) this.valueTextCache = this.atLiveEdge(tl) ? this.labels.live : `${this.labels.live} -${durationText(tl.end - now, lang)}`;
    else this.valueTextCache = this.labels.seekValueText(durationText(now, lang), durationText(tl.end, lang));
    return this.valueTextCache;
  }
  /** 0–1 arası oranda, çizginin ortasına bir işaret noktası ekler (markers, etkileşimli öğeler, A-B döngü). */
  addMarker(ratio, extraClass = "", label) {
    var _a;
    const r = Math.min(1, Math.max(0, ratio));
    const marker = document.createElement("div");
    marker.className = `hp-seek-marker ${extraClass}`.trim();
    marker.setAttribute("part", "seek-marker");
    marker.dataset.ratio = String(r);
    if (label) marker.dataset.label = label;
    marker.style.left = `${r * 100}%`;
    this.el.appendChild(marker);
    for (let i = this.markerEls.length - 1; i >= 0; i--) if (((_a = this.markerEls[i]) == null ? void 0 : _a.parentNode) !== this.el) this.markerEls.splice(i, 1);
    this.markerEls.push(marker);
    this.render();
    return marker;
  }
  /** İmlecin yakınındaki (±8 px) etiketli işaretin metni — önizleme balonları "Etiket · 0:42" gösterir. */
  markerLabelAt(clientX) {
    var _a;
    return ((_a = this.markerAt(clientX)) == null ? void 0 : _a.dataset.label) ?? null;
  }
  markerAt(clientX) {
    const x = this.layoutXAtClientX(clientX);
    let best = null;
    let bestDist = Infinity;
    for (const m of this.markerEls) {
      if (!m.dataset.label || !m.isConnected) continue;
      const d = Math.abs(this.xAtRatio(Number(m.dataset.ratio)) - x);
      const hit = Math.max(8, Number(m.dataset.hitRatio ?? 0) * this.trackWidth);
      if (d <= hit && d < bestDist) {
        best = m;
        bestDist = d;
      }
    }
    for (const m of this.markerEls) m.toggleAttribute("data-hover", m === best);
    return best;
  }
  clearMarkers() {
    this.markerEls.forEach((m) => m.remove());
    this.markerEls.length = 0;
  }
  refreshLabels() {
    this.el.setAttribute("aria-label", this.labels.seekBar);
    this.valueKey = "";
  }
  /** Sayfadan ayrılınca çizim döngüsü durur (oynayınca yeniden başlar). */
  disconnect() {
    this.stopLoop();
  }
  destroy() {
    var _a;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.hideTimer) clearTimeout(this.hideTimer);
    if (this.jumpTimer) clearTimeout(this.jumpTimer);
    this.smooth.destroy();
    this.resizeObserver.disconnect();
    this.abort.abort();
    this.clearMarkers();
    (_a = this.chaptersEl) == null ? void 0 : _a.remove();
  }
}
function createIcon(name, extraClass = "") {
  const el = document.createElement("i");
  const svg = name.startsWith("<svg");
  el.className = `hp-icon ${svg ? "hp-icon-svg" : `hp-icon-${name}`}${extraClass ? ` ${extraClass}` : ""}`;
  el.setAttribute("aria-hidden", "true");
  if (svg) el.innerHTML = name;
  return el;
}
function setIconName(el, name) {
  el.className = el.className.replace(/hp-icon-[\w-]+/, `hp-icon-${name}`);
}
const WHEEL_VOLUME_STEP = 0.05;
const HIDE_DELAY_MS$1 = 150;
const WAVE_MS = 1200;
const KEY_VOLUME_STEP = 0.1;
const VOLUME_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="hp-vol-spk" d="M4 9.5h3.2l4.4-3.9a.6.6 0 0 1 1 .45v11.9a.6.6 0 0 1-1 .45l-4.4-3.9H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path class="hp-vol-w1" d="M15.3 9.2a4 4 0 0 1 0 5.6"/><path class="hp-vol-w2" d="M17.9 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="hp-vol-x" d="M16.2 9.7l4.6 4.6M20.8 9.7l-4.6 4.6"/></svg>';
class VolumePanel {
  constructor(video, labels, adHooks) {
    __publicField(this, "el");
    /** Sessiz oynarken görünen "Sesi aç" rozeti (dokunmatikte; chrome dışında monte edilir, otomatik gizlenmez). */
    __publicField(this, "unmuteBadge");
    __publicField(this, "unmuteText");
    __publicField(this, "button");
    __publicField(this, "iconEl");
    __publicField(this, "slider");
    __publicField(this, "sliderFill");
    /** options.volumePercent: buton seviye kadar dolar, tooltip yüzdeyi yazar. */
    __publicField(this, "percent", false);
    __publicField(this, "waveTimer", null);
    __publicField(this, "video");
    __publicField(this, "labels");
    __publicField(this, "adHooks");
    __publicField(this, "orientation", "horizontal");
    __publicField(this, "dragging", false);
    __publicField(this, "hideTimer", null);
    __publicField(this, "abort", new AbortController());
    /** Son çizilen seviye — değişince ikon "atar". */
    __publicField(this, "lastLevel", null);
    __publicField(this, "bump", false);
    __publicField(this, "openNow", () => {
      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
      }
      this.el.setAttribute("data-open", "");
      this.slider.style.opacity = "1";
      this.slider.style.pointerEvents = "auto";
    });
    __publicField(this, "scheduleHide", () => {
      if (this.dragging) return;
      if (this.hideTimer) clearTimeout(this.hideTimer);
      this.hideTimer = setTimeout(() => {
        this.hideTimer = null;
        this.el.removeAttribute("data-open");
        this.slider.style.opacity = "0";
        this.slider.style.pointerEvents = "none";
      }, HIDE_DELAY_MS$1);
    });
    __publicField(this, "onWheel", (e) => {
      e.preventDefault();
      const step = e.deltaY < 0 ? WHEEL_VOLUME_STEP : -WHEEL_VOLUME_STEP;
      if (this.adHooks.isAdActive()) {
        this.adHooks.setVolume(Math.min(1, Math.max(0, this.adHooks.getVolume() + step)));
        this.render();
        return;
      }
      const current = this.video.muted ? 0 : this.video.volume;
      const next = Math.min(1, Math.max(0, current + step));
      this.video.volume = next;
      this.video.muted = next === 0;
    });
    __publicField(this, "onToggleMute", () => {
      if (this.adHooks.isAdActive()) {
        this.adHooks.toggleMute();
        this.render();
        return;
      }
      this.video.muted = !this.video.muted;
      if (!this.video.muted && this.video.volume === 0) this.video.volume = 0.5;
    });
    /** Sürükleme başında ölçülen çubuk (her harekette yeniden ölçüp layout zorlamasın). */
    __publicField(this, "dragRect", null);
    __publicField(this, "onSliderPointerDown", (e) => {
      if (this.dragging) return;
      e.preventDefault();
      this.dragging = true;
      this.slider.setAttribute("data-dragging", "");
      this.slider.setPointerCapture(e.pointerId);
      this.slider.focus({ preventScroll: true });
      this.dragRect = this.slider.getBoundingClientRect();
      this.setFromPointer(e);
      this.slider.addEventListener("pointermove", this.onSliderPointerMove);
      this.slider.addEventListener("pointerup", this.onSliderPointerUp);
      this.slider.addEventListener("pointercancel", this.onSliderPointerUp);
      this.slider.addEventListener("lostpointercapture", this.onSliderPointerUp);
    });
    __publicField(this, "onSliderPointerMove", (e) => {
      if (this.dragging) this.setFromPointer(e);
    });
    /** Bırakma, iptal ya da yakalamanın kaybı — sürükleme takılı kalmaz. */
    __publicField(this, "onSliderPointerUp", (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.dragRect = null;
      this.slider.removeAttribute("data-dragging");
      this.slider.removeEventListener("pointermove", this.onSliderPointerMove);
      this.slider.removeEventListener("pointerup", this.onSliderPointerUp);
      this.slider.removeEventListener("pointercancel", this.onSliderPointerUp);
      this.slider.removeEventListener("lostpointercapture", this.onSliderPointerUp);
      if (this.slider.hasPointerCapture(e.pointerId)) this.slider.releasePointerCapture(e.pointerId);
      const active = this.el.getRootNode().activeElement;
      if (!this.el.matches(":hover") && !this.el.contains(active)) this.scheduleHide();
    });
    __publicField(this, "onSliderKeyDown", (e) => {
      const map = { ArrowUp: KEY_VOLUME_STEP, ArrowRight: KEY_VOLUME_STEP, ArrowDown: -KEY_VOLUME_STEP, ArrowLeft: -KEY_VOLUME_STEP };
      if (e.key in map) this.set(this.current() + map[e.key]);
      else if (e.key === "Home") this.set(0);
      else if (e.key === "End") this.set(1);
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    __publicField(this, "render", () => {
      const v = this.current();
      const vertical = this.orientation === "vertical";
      this.sliderFill.style.transform = vertical ? `scaleY(${v})` : `scaleX(${v})`;
      this.slider.style.setProperty("--hp-vol", String(v));
      this.slider.setAttribute("aria-valuenow", String(Math.round(v * 100)));
      this.slider.setAttribute("aria-valuetext", percentText(Math.round(v * 100) / 100, this.labels.lang));
      if (this.percent) {
        this.button.style.setProperty("--hp-vol", String(v));
        const value = `${Math.round(v * 100)}%`;
        this.button.toggleAttribute("data-silent", v === 0);
        this.button.toggleAttribute("data-full", v >= 0.995);
        if (this.button.dataset.tooltipValue !== value) {
          const first = this.button.dataset.tooltipValue === void 0;
          this.button.dataset.tooltipValue = value;
          this.slider.dataset.tooltipValue = value;
          this.button.dispatchEvent(new Event("hp-tooltip-update", { bubbles: true }));
          this.slider.dispatchEvent(new Event("hp-tooltip-update", { bubbles: true }));
          if (!first) {
            this.button.setAttribute("data-changing", "");
            if (this.waveTimer) clearTimeout(this.waveTimer);
            this.waveTimer = setTimeout(() => {
              this.waveTimer = null;
              this.button.removeAttribute("data-changing");
            }, WAVE_MS);
          }
        }
      }
      this.button.setAttribute("aria-label", v === 0 ? this.labels.unmute : this.labels.mute);
      const playing = this.adHooks.isAdActive() || !this.video.paused;
      this.unmuteBadge.toggleAttribute("data-visible", v === 0 && playing);
      this.unmuteText.textContent = this.labels.unmute;
      const level = v === 0 ? 0 : v < 0.5 ? 1 : 2;
      this.iconEl.dataset.level = String(level);
      this.iconEl.style.setProperty("--hp-vol", String(v));
      if (this.lastLevel !== null && level !== this.lastLevel) {
        this.bump = !this.bump;
        this.iconEl.dataset.bump = this.bump ? "a" : "b";
      }
      this.lastLevel = level;
    });
    this.video = video;
    this.labels = labels;
    this.adHooks = adHooks;
    this.el = document.createElement("div");
    this.el.className = "hp-volume hp:relative hp:flex hp:items-center";
    this.unmuteBadge = document.createElement("button");
    this.unmuteBadge.type = "button";
    this.unmuteBadge.className = "hp-unmute-badge";
    this.unmuteBadge.setAttribute("part", "unmute-badge");
    this.unmuteBadge.appendChild(createIcon("volume-muted", "hp:text-base"));
    this.unmuteText = document.createElement("span");
    this.unmuteText.textContent = labels.unmute;
    this.unmuteBadge.appendChild(this.unmuteText);
    this.unmuteBadge.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.unmuteBadge.addEventListener("click", (e) => {
      e.stopPropagation();
      this.unmute();
    });
    this.button = document.createElement("button");
    this.button.type = "button";
    this.button.setAttribute("part", "volume-button");
    this.button.className = "hp-chip hp:flex hp:items-center hp:justify-center hp:w-[var(--hp-ctrl-btn-size)] hp:h-[var(--hp-ctrl-btn-size)] hp:cursor-pointer";
    this.button.setAttribute("aria-label", labels.mute);
    this.iconEl = createIcon(VOLUME_SVG, "hp-vol-icon hp:text-[length:var(--hp-ctrl-icon-size)]");
    this.button.appendChild(this.iconEl);
    this.el.appendChild(this.button);
    this.slider = document.createElement("div");
    this.slider.setAttribute("part", "volume-slider");
    this.slider.className = "hp-vol-slider";
    this.slider.style.opacity = "0";
    this.slider.style.pointerEvents = "none";
    this.slider.setAttribute("role", "slider");
    this.slider.setAttribute("tabindex", "0");
    this.slider.setAttribute("aria-label", labels.volume);
    this.slider.setAttribute("aria-valuemin", "0");
    this.slider.setAttribute("aria-valuemax", "100");
    const track = document.createElement("div");
    track.className = "hp-vol-track hp:bg-on-surface/25";
    this.slider.appendChild(track);
    this.sliderFill = document.createElement("div");
    this.sliderFill.className = "hp-vol-fill hp:bg-accent";
    track.appendChild(this.sliderFill);
    const thumb = document.createElement("div");
    thumb.className = "hp-vol-thumb hp:bg-accent";
    this.slider.appendChild(thumb);
    this.el.appendChild(this.slider);
    this.button.addEventListener("click", this.onToggleMute);
    this.slider.addEventListener("pointerdown", this.onSliderPointerDown);
    this.slider.addEventListener("keydown", this.onSliderKeyDown);
    const signal = this.abort.signal;
    const o = { signal };
    this.el.addEventListener("mouseenter", this.openNow, o);
    this.el.addEventListener("mouseleave", this.scheduleHide, o);
    this.el.addEventListener("focusin", this.openNow, o);
    this.el.addEventListener("focusout", this.scheduleHide, o);
    this.el.addEventListener("wheel", this.onWheel, { passive: false, signal });
    video.addEventListener("volumechange", this.render, o);
    video.addEventListener("play", this.render, o);
    video.addEventListener("pause", this.render, o);
    this.setOrientation("horizontal");
  }
  /** `options.volumeSlider` — yatay (varsayılan) ya da dikey çubuk. */
  setOrientation(orientation) {
    this.orientation = orientation;
    this.el.dataset.orientation = orientation;
    this.slider.setAttribute("aria-orientation", orientation);
    this.slider.classList.toggle("hp-chip", orientation === "vertical");
    this.render();
  }
  /** `options.volumePercent` — buton içi seviye kadar dolar, tooltip'te "70%". */
  setPercentVisible(visible) {
    this.percent = visible;
    this.button.toggleAttribute("data-level-fill", visible);
    if (!visible) {
      delete this.button.dataset.tooltipValue;
      delete this.slider.dataset.tooltipValue;
    }
    this.render();
  }
  /** "Sesi aç" rozeti: yalnızca AÇAR (toggle değil) — reklam sırasında reklamın sesini. */
  unmute() {
    if (this.adHooks.isAdActive()) {
      if (this.adHooks.getVolume() === 0) this.adHooks.toggleMute();
      this.render();
      return;
    }
    this.video.muted = false;
    if (this.video.volume === 0) this.video.volume = 0.5;
  }
  set(volume) {
    const v = Math.min(1, Math.max(0, volume));
    if (this.adHooks.isAdActive()) {
      this.adHooks.setVolume(v);
    } else {
      this.video.volume = v;
      this.video.muted = v === 0;
    }
    this.render();
  }
  /** Yatayda sol = sessiz, sağ = tam; dikeyde alt = sessiz, üst = tam. */
  setFromPointer(e) {
    const r = this.dragRect ?? this.slider.getBoundingClientRect();
    const ratio = this.orientation === "vertical" ? r.height > 0 ? 1 - (e.clientY - r.top) / r.height : 0 : r.width > 0 ? (e.clientX - r.left) / r.width : 0;
    this.set(ratio);
  }
  current() {
    if (this.adHooks.isAdActive()) return this.adHooks.getVolume();
    return this.video.muted ? 0 : this.video.volume;
  }
  refreshLabels() {
    this.slider.setAttribute("aria-label", this.labels.volume);
    this.render();
  }
  /** Reklam modu açılıp/kapanınca (`ControlBar.setAdMode`) görüntüyü hemen ad/içerik ses kaynağına göre tazeler — `volumechange` event'i beklemeden. */
  refreshForAdMode() {
    this.render();
  }
  setShortcut(keys) {
    applyShortcut(this.button, keys);
  }
  destroy() {
    if (this.hideTimer) clearTimeout(this.hideTimer);
    if (this.waveTimer) clearTimeout(this.waveTimer);
    this.abort.abort();
    this.unmuteBadge.remove();
  }
}
const LOCK_SVG = '<svg class="hp-lock" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z"/></svg>';
function qualityBadgeText(width, height) {
  if (!width || !height) return null;
  const short = Math.min(width, height);
  const long = Math.max(width, height);
  if (short >= 4e3 || long >= 7600) return "8K";
  if (short >= 2e3 || long >= 3800) return "4K";
  if (short >= 1400 || long >= 2500) return "2K";
  if (short >= 700 || long >= 1260) return "HD";
  return String(LOW_HEIGHTS.reduce((best, h) => Math.abs(h - short) < Math.abs(best - short) ? h : best));
}
const LOW_HEIGHTS = [144, 240, 360, 480, 540, 576];
let panels = null;
let loading = null;
const loadPanels = () => loading ?? (loading = import("./settingsPanels-De9vTSg5.js").then((m) => panels = m));
const topLayer = () => {
  var _a, _b;
  return "showPopover" in HTMLElement.prototype && !!((_b = (_a = globalThis.CSS) == null ? void 0 : _a.supports) == null ? void 0 : _b.call(_a, "anchor-name: --a"));
};
class SettingsMenu {
  constructor(video, playbackRates, labels) {
    __publicField(this, "el");
    /** @internal */
    __publicField(this, "button");
    __publicField(this, "badge");
    __publicField(this, "quickSlot");
    /** Paneli en son açan hızlı erişim butonu — aynı butona tekrar basınca kapatmak için. */
    __publicField(this, "quickOwner", null);
    __publicField(this, "quickObserver");
    __publicField(this, "badgeEnabled", true);
    /** @internal settings-panels */
    __publicField(this, "panel");
    /** @internal */
    __publicField(this, "video");
    /** @internal */
    __publicField(this, "playbackRates");
    /** @internal */
    __publicField(this, "labels");
    /** @internal */
    __publicField(this, "qualities", []);
    /** @internal */
    __publicField(this, "activeQualityLabel");
    /** @internal */
    __publicField(this, "captions", []);
    /** @internal */
    __publicField(this, "activeCaptionLabel");
    /** @internal */
    __publicField(this, "captionAppearance", null);
    /** @internal */
    __publicField(this, "qrResumeToggle", null);
    __publicField(this, "open", false);
    /** Menü açılıp kapanınca — HopePlayerElement açıkken kontrolleri otomatik gizlemez. */
    __publicField(this, "onOpenChange", null);
    __publicField(this, "panelObserver");
    __publicField(this, "popoverWatch", null);
    __publicField(this, "abort", new AbortController());
    /** @internal */
    __publicField(this, "currentPanel", "main");
    /** @internal */
    __publicField(this, "submenus", []);
    /** @internal Eklenti aç / kapa satırları. */
    __publicField(this, "toggles", /* @__PURE__ */ new Map());
    /**
     * Rozet gerçekten oynayan görüntüden okunur (`videoWidth` / `videoHeight`): menüde "Otomatik" seçiliyken de ABR'nin
     * o an indirdiği kaliteyi gösterir; MP4, hls.js ve Safari'nin kendi HLS oynatıcısında aynı çalışır. Dikey videoda
     * kısa kenar sayılır (1080×1920 → HD). Ses modu / görüntüsüz kaynakta rozet yok.
     */
    /** Son çizilen panel — değişince içerik kayarak gelir (ileri / geri); aynı panel tazelenirse kaymaz. */
    __publicField(this, "lastPanelKey", null);
    /** @internal */
    __publicField(this, "navBack", false);
    __publicField(this, "updateBadge", () => {
      const text = this.badgeEnabled ? qualityBadgeText(this.video.videoWidth, this.video.videoHeight) : null;
      const prev = this.badge.textContent;
      if (text && prev && prev !== text) replayAnim(this.badge);
      this.badge.textContent = text ?? "";
      this.badge.hidden = !text;
      if (text) this.badge.setAttribute("data-quality", text);
      else this.badge.removeAttribute("data-quality");
      this.badge.toggleAttribute("data-low", !!text && /^\d+$/.test(text));
    });
    /** Tam ekrana girince ya da player taşınınca panel yeniden en üste alınır. */
    __publicField(this, "restack", () => {
      if (!this.open || !this.panel.popover) return;
      this.show(false);
      this.show(true);
      this.fit();
    });
    /** PiP penceresi gibi ek bir belgede de dışarı tıklayınca kapansın. */
    __publicField(this, "onDocumentClick", (e) => {
      if (this.open && !e.composedPath().includes(this.el)) this.close();
    });
    /** Dışarı tıklayınca kapanma (sayfa dinleyicisi; ControlBar bağlanınca kurar). */
    __publicField(this, "doc", null);
    this.video = video;
    this.playbackRates = playbackRates;
    this.labels = labels;
    this.activeQualityLabel = labels.autoQuality;
    this.activeCaptionLabel = labels.captionsOff;
    this.el = document.createElement("div");
    this.el.className = "hp:relative";
    this.button = document.createElement("button");
    this.button.type = "button";
    this.button.setAttribute("aria-label", labels.settings);
    this.button.className = "hp-chip hp:flex hp:items-center hp:justify-center hp:w-[var(--hp-ctrl-btn-size)] hp:h-[var(--hp-ctrl-btn-size)] hp:cursor-pointer";
    this.button.appendChild(createIcon("settings", "hp:text-[length:var(--hp-ctrl-icon-size)]"));
    this.badge = document.createElement("span");
    this.badge.className = "hp-quality-badge";
    this.badge.setAttribute("part", "quality-badge");
    this.badge.setAttribute("aria-hidden", "true");
    this.badge.hidden = true;
    for (const ev of ["resize", "loadedmetadata", "emptied"]) video.addEventListener(ev, this.updateBadge, { signal: this.abort.signal });
    this.panel = document.createElement("div");
    this.panel.className = "hp-chip hp-chip-panel hp:hidden hp:absolute hp:bottom-full hp:right-0 hp:mb-2 hp:w-max hp:min-w-48 hp:max-w-[min(18rem,calc(100vw_-_1rem))] hp:max-h-64 hp:overflow-y-auto hp:text-sm hp:py-1";
    this.panelObserver = new MutationObserver(() => this.fit());
    this.panelObserver.observe(this.panel, { childList: true });
    if (topLayer()) {
      this.panel.popover = "manual";
      this.popoverWatch = new ResizeObserver(() => {
        if (this.open && !this.panel.matches(":popover-open")) this.restack();
      });
      this.popoverWatch.observe(this.panel);
    }
    const buttonWrap = document.createElement("span");
    buttonWrap.className = "hp:relative hp:flex";
    buttonWrap.appendChild(this.button);
    buttonWrap.appendChild(this.badge);
    this.quickSlot = document.createElement("span");
    this.quickSlot.className = "hp-quick-slot hp:flex hp:items-center hp:gap-1";
    this.quickSlot.hidden = true;
    this.quickObserver = new MutationObserver(() => {
      this.quickSlot.hidden = this.quickSlot.childElementCount === 0;
      if (this.quickOwner && !this.quickOwner.isConnected) this.quickOwner = null;
    });
    this.quickObserver.observe(this.quickSlot, { childList: true });
    this.el.className = "hp:relative hp:flex hp:items-center hp:gap-1";
    this.el.append(buttonWrap, this.quickSlot, this.panel);
    this.button.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggle();
    });
    this.el.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape" || !this.open) return;
        e.stopPropagation();
        this.close();
        this.button.focus({ preventScroll: true });
      },
      { signal: this.abort.signal }
    );
    for (const ev of ["pointerenter", "focusin", "touchstart"]) this.el.addEventListener(ev, () => void loadPanels(), { once: true, passive: true, signal: this.abort.signal });
    const idle = globalThis.requestIdleCallback;
    if (idle) idle(() => void loadPanels(), { timeout: 4e3 });
    else setTimeout(() => void loadPanels(), 2e3);
  }
  /** Çizim parçası hazırsa hemen, değilse yüklenince (menü hâlâ açıksa) çizer. */
  draw(fn) {
    if (panels) fn(panels);
    else void loadPanels().then((m) => this.open && fn(m));
  }
  /** @internal Açıksa yerleşimi player'a göre ayarlar (parça yüklüyse — menü açıkken hep yüklü). */
  fit() {
    if (this.open) panels == null ? void 0 : panels.fit(this);
  }
  /** @internal Açık paneli yeniden çizer. */
  render() {
    this.draw((m) => m.render(this));
  }
  /** @internal Hız / altyazı görünüm panelleri. */
  showPanel(id) {
    this.currentPanel = id;
    this.draw((m) => this.currentPanel === id && m.renderPanel(this, id));
  }
  /**
   * Ayarlar butonunun sağına hızlı erişim butonu ekler; `def` verilen alt menüyü doğrudan açar (aynı butona tekrar
   * basınca kapanır). `parents`: alt menüdeki "geri" satırının döneceği üst menüler. Kaldırmak için `btn.remove()`.
   */
  addQuickButton(btn, getDef, getParents = () => []) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const def = getDef();
      if (this.open && this.currentPanel === `custom:${def.key}` && this.quickOwner === btn) {
        this.close();
        return;
      }
      this.openSubmenu(def, getParents());
      this.quickOwner = btn;
    });
    this.quickSlot.appendChild(btn);
  }
  /** Menüyü doğrudan bir alt menüde açar (hızlı erişim butonları için). */
  openSubmenu(def, parents = []) {
    var _a;
    if (!this.open) {
      this.open = true;
      this.el.setAttribute("data-open", "");
      this.lastPanelKey = null;
      this.show(true);
      (_a = this.onOpenChange) == null ? void 0 : _a.call(this, true);
    }
    this.currentPanel = `custom:${def.key}`;
    this.draw((m) => {
      m.renderSubmenu(this, def, parents);
      m.fit(this);
    });
  }
  /**
   * `options.playbackRates` — menüdeki hızlar (sıralanır, tekrarlar atılır, geçersizler yok sayılır). Boş dizi: "Oynatma
   * hızı" satırı kalkar. Liste o anki hızı içermiyorsa ve 1 (normal) listedeyse hız 1'e döner — menüde seçili satır
   * olmayan bir hızda kalınmasın.
   */
  setPlaybackRates(rates) {
    this.playbackRates = [...new Set(rates.filter((r) => Number.isFinite(r) && r > 0 && r <= 16))].sort((a, b) => a - b);
    if (this.playbackRates.length && !this.playbackRates.includes(this.video.playbackRate) && this.playbackRates.includes(1)) this.video.playbackRate = 1;
    if (this.open && (this.currentPanel === "main" || this.currentPanel === "speed")) this.draw((m) => m.renderMain(this));
  }
  /** `options.qualityBadge` — false ise rozet hiç gösterilmez. */
  setQualityBadgeEnabled(enabled) {
    this.badgeEnabled = enabled;
    this.updateBadge();
  }
  /** @internal Panel çizilmeden önce: kayma yönü (`data-dir`) — yeni satırlar bu yönde kayarak gelir. */
  beginRender(key) {
    const dir = this.lastPanelKey === null || key === this.lastPanelKey ? "" : this.navBack ? "back" : "fwd";
    this.navBack = false;
    this.lastPanelKey = key;
    this.panel.dataset.dir = dir;
  }
  /** Kalite menüsünün o anki içeriği (player API'si okur). */
  get qualityState() {
    return { options: this.qualities, active: this.activeQualityLabel };
  }
  setQualities(options, activeLabel) {
    this.qualities = options;
    this.activeQualityLabel = activeLabel;
    if (this.currentPanel === "main" || this.currentPanel === "quality") this.render();
  }
  setCaptions(options, activeLabel) {
    this.captions = options;
    this.activeCaptionLabel = activeLabel;
    if (this.currentPanel === "main" || this.currentPanel === "captions") this.render();
  }
  /** Seçili altyazıyı dışarıdan günceller (ör. iOS native tam ekranda yapılan seçim) — seçenekler aynı kalır. */
  setActiveCaption(label) {
    if (this.activeCaptionLabel === label) return;
    this.activeCaptionLabel = label;
    if (this.currentPanel === "main" || this.currentPanel === "captions") this.render();
  }
  /** Altyazı AÇIKKEN "Altyazı" alt menüsüne eklenecek Boyut/Renk/Konum satırları — `null` kaldırır. */
  setCaptionAppearance(appearance) {
    this.captionAppearance = appearance;
    if (this.currentPanel === "captions" || this.currentPanel === "captions-settings" || this.currentPanel === "captions-size" || this.currentPanel === "captions-bg" || this.currentPanel === "captions-text") {
      this.render();
    }
  }
  /** Ana menüye tek aç/kapa satırı ekler (ör. QrResume). */
  setQrResumeToggle(toggle) {
    this.qrResumeToggle = toggle;
    if (this.currentPanel === "main") this.render();
  }
  /** Plugin'lerin (ör. dubbing) ana menüye kendi satır + alt menüsünü eklemesi için. */
  registerSubmenu(def) {
    this.submenus = this.submenus.filter((s) => s.key !== def.key);
    this.submenus.push(def);
    if (this.currentPanel === "main") this.render();
  }
  /** Aç / kapa satırı ekler (aynı anahtar yerine geçer). */
  registerToggle(key, row) {
    this.toggles.set(key, row);
    if (this.open && this.currentPanel === "main") this.render();
  }
  unregisterToggle(key) {
    if (!this.toggles.delete(key)) return;
    if (this.open && this.currentPanel === "main") this.render();
  }
  unregisterSubmenu(key) {
    this.submenus = this.submenus.filter((s) => s.key !== key);
    if (this.currentPanel === "main" || this.currentPanel === `custom:${key}`) this.draw((m) => m.renderMain(this));
  }
  toggle() {
    this.open ? this.close() : this.openMenu();
  }
  openMenu() {
    var _a;
    this.open = true;
    this.el.setAttribute("data-open", "");
    this.lastPanelKey = null;
    this.currentPanel = "main";
    this.show(true);
    this.draw((m) => {
      m.renderMain(this);
      m.fit(this);
    });
    (_a = this.onOpenChange) == null ? void 0 : _a.call(this, true);
  }
  get isOpen() {
    return this.open;
  }
  /** Açıksa menü panelinin ekran dikdörtgeni (tooltip çakışma kontrolü için). */
  get panelRect() {
    return this.open ? this.panel.getBoundingClientRect() : null;
  }
  /** Düzen değişince (ör. kompakt ↔ normal) açık menüyü kapat — eski konumunda asılı kalmasın. */
  closeMenu() {
    if (this.open) this.close();
  }
  /** @internal */
  close() {
    var _a;
    this.open = false;
    this.el.removeAttribute("data-open");
    this.quickOwner = null;
    this.show(false);
    (_a = this.onOpenChange) == null ? void 0 : _a.call(this, false);
  }
  /** Paneli gösterir / gizler; popover ise en üst katmana alınır. */
  show(on) {
    this.panel.classList.toggle("hp:hidden", !on);
    if (!this.panel.popover || !this.panel.isConnected) return;
    try {
      if (on) this.panel.showPopover();
      else this.panel.hidePopover();
    } catch {
    }
  }
  /** Dil sonradan değişince statik buton etiketini tazeler + mevcut panel zaten güncel `this.labels`'ı okuyarak yeniden render edilir. */
  refreshLabels() {
    this.button.setAttribute("aria-label", this.labels.settings);
    this.render();
  }
  connect() {
    this.restack();
    if (this.doc) return;
    this.doc = new AbortController();
    document.addEventListener("click", this.onDocumentClick, { capture: true, signal: this.doc.signal });
    document.addEventListener("fullscreenchange", this.restack, { signal: this.doc.signal });
  }
  disconnect() {
    var _a;
    (_a = this.doc) == null ? void 0 : _a.abort();
    this.doc = null;
  }
  destroy() {
    var _a;
    this.disconnect();
    this.abort.abort();
    this.panelObserver.disconnect();
    this.quickObserver.disconnect();
    (_a = this.popoverWatch) == null ? void 0 : _a.disconnect();
  }
}
const COMPACT_MAX_WIDTH = 480;
const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";
const LOADING_RING_DELAY_MS = 150;
const LOADING_RING_MIN_MS = 400;
const CC_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.6 10.3a2.2 2.2 0 1 0 0 3.4M16.4 10.3a2.2 2.2 0 1 0 0 3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const FULLSCREEN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="hp-fs-c hp-fs-tl" d="M4 9V4h5"/><path class="hp-fs-c hp-fs-tr" d="M15 4h5v5"/><path class="hp-fs-c hp-fs-br" d="M20 15v5h-5"/><path class="hp-fs-c hp-fs-bl" d="M9 20H4v-5"/></svg>';
const LOADING_START_EVENTS = ["waiting", "seeking"];
const LOADING_END_EVENTS = ["playing", "canplay", "canplaythrough", "seeked", "pause", "error", "emptied"];
function skipButton(direction, part) {
  const { btn } = iconButton("", `skip-${direction}`);
  btn.classList.add("hp-skip-btn");
  btn.setAttribute("part", part);
  const num = document.createElement("span");
  num.className = "hp-skip-num";
  num.setAttribute("aria-hidden", "true");
  btn.appendChild(num);
  btn.style.display = "none";
  return { btn, num };
}
function setText(el, text) {
  if (el.textContent !== text) el.textContent = text;
}
function setDisplay(el, shown) {
  const v = shown ? "" : "none";
  if (el.style.display !== v) el.style.display = v;
}
function setButtonLabel(btn, label) {
  btn.setAttribute("aria-label", label);
}
function iconButton(label, iconName, shortcut) {
  const btn = document.createElement("button");
  btn.type = "button";
  setButtonLabel(btn, label);
  if (shortcut) btn.dataset.shortcut = shortcut;
  btn.className = "hp-chip hp:flex hp:items-center hp:justify-center hp:w-[var(--hp-ctrl-btn-size)] hp:h-[var(--hp-ctrl-btn-size)] hp:cursor-pointer hp:shrink-0";
  const icon = createIcon(iconName, "hp:text-[length:var(--hp-ctrl-icon-size)]");
  btn.appendChild(icon);
  return { btn, icon };
}
class ControlBar {
  constructor(video, playbackRates, callbacks, labels) {
    __publicField(this, "el");
    __publicField(this, "seekBar");
    __publicField(this, "volumePanel");
    __publicField(this, "settingsMenu");
    __publicField(this, "video");
    __publicField(this, "labels");
    __publicField(this, "playButton");
    __publicField(this, "playIcon");
    __publicField(this, "pipButton");
    /** Kompakt düzende kalabalık sağ grubu daraltan / açan ok ("‹" ↔ "›"). */
    __publicField(this, "moreBtn");
    __publicField(this, "moreOpen", false);
    __publicField(this, "skipBack");
    __publicField(this, "skipForward");
    /** Etkin sarma süreleri (sn); null = buton gizli. */
    __publicField(this, "skipSeconds", { back: null, forward: null });
    __publicField(this, "seekingEnabled", true);
    __publicField(this, "leftGroup");
    __publicField(this, "loadingTimer", null);
    /** Medya halkasının kapanması (en az görünme süresi dolunca). */
    __publicField(this, "loadingOffTimer", null);
    __publicField(this, "mediaLoadingAt", 0);
    /** Halkayı açık tutan sebepler: 'media' (buffer bekleniyor) ve player'ın verdikleri (ör. 'preroll'). */
    __publicField(this, "loadingReasons", /* @__PURE__ */ new Set());
    /** Preroll beklenirken video duraklatılmış olsa da kullanıcı oynatmak istedi — buton "duraklat" görünür. */
    __publicField(this, "pendingPlay", false);
    /** Sarma butonuyla sarıldığında (sn, negatif = geri) — sarma bildirimi için. */
    __publicField(this, "onSkip", null);
    __publicField(this, "fullscreenButton");
    __publicField(this, "fullscreenIcon");
    __publicField(this, "timeLabel");
    /** Reklam sırasında süre etiketinin yerinde: "Reklam 2/3 · 0:12". */
    __publicField(this, "adInfoEl");
    __publicField(this, "showRemaining", false);
    /** Kompakt düzende (player < 480px) sağ grubun taşındığı üst bar; tam ekran altta kalır. */
    __publicField(this, "topEl");
    __publicField(this, "bottomRow");
    __publicField(this, "rightGroup");
    __publicField(this, "fullscreenSlot");
    __publicField(this, "compact", false);
    /** options.mobileLayout — dar + dokunmatik ekranda sade alt satır (tailwind.css `[data-mobile]`). */
    __publicField(this, "mobileLayout", "always");
    __publicField(this, "mobile", false);
    /** Mobil düzen açılıp kapandığında (çift dokunuşla sarma buna bağlı). */
    __publicField(this, "onMobileChange", null);
    /** İnce ses çubuğu (audio.layout: 'compact'): dar ekranda da tek satır — üst bar yok. */
    __publicField(this, "forceInline", false);
    /** İnce ses çubuğunda başlık / sanatçı (+ çalarken ekolayzır) — boşluk elemanının içinde. */
    __publicField(this, "barMetaEl", null);
    __publicField(this, "spacerEl");
    __publicField(this, "resizeObserver");
    __publicField(this, "abort", new AbortController());
    /** Sayfa geneli dinleyiciler: ayrılınca kalkar, bağlanınca geri gelir. */
    __publicField(this, "page", null);
    __publicField(this, "liveBadge");
    __publicField(this, "liveText");
    __publicField(this, "adMode", false);
    __publicField(this, "hideLiveSeekBar", false);
    /** Ses modu: tam ekran / PiP yok — dar düzende tam ekran kutusu da boş kalmasın. */
    __publicField(this, "audioMode", false);
    __publicField(this, "showPipButton", true);
    __publicField(this, "showFullscreenButton", true);
    __publicField(this, "callbacks");
    __publicField(this, "row");
    __publicField(this, "extraButtonAnchor");
    __publicField(this, "ringEl");
    /** Kullanıcının sıralaması (`controlsOrder`); null = varsayılan. */
    __publicField(this, "order", null);
    /** Doğal (varsayılan) sıra ve grup: kuruluş sırası + eklentilerin eklendiği yer. Sıralama hep buradan kurulur. */
    __publicField(this, "natural", []);
    /** Altyazı (CC) butonu: `options.captionsButton`. */
    __publicField(this, "captionsButton");
    __publicField(this, "onCaptionsToggle", null);
    __publicField(this, "captionsButtonEnabled", true);
    __publicField(this, "captionsAvailable", false);
    __publicField(this, "captionsOn", false);
    /** Süre etiketine tıklama: geçen süre ↔ kalan süre. */
    __publicField(this, "onTimeClick", (e) => {
      e.stopPropagation();
      this.toggleTimeMode();
    });
    __publicField(this, "docPipAvailable", false);
    __publicField(this, "docPipActive", false);
    __publicField(this, "renderPlayState", () => {
      var _a;
      const paused = this.callbacks.isAdActive() ? this.callbacks.adIsPaused() : this.video.paused && !this.pendingPlay && !this.seekBar.scrubbing;
      setIconName(this.playIcon, paused ? "play" : "pause");
      setButtonLabel(this.playButton, paused ? this.labels.play : this.labels.pause);
      (_a = this.barMetaEl) == null ? void 0 : _a.toggleAttribute("data-playing", !paused && !this.callbacks.isAdActive());
    });
    __publicField(this, "renderTime", () => {
      var _a, _b, _c, _d;
      const isLive = this.video.duration === Infinity;
      this.applySeekBarVisibility();
      setDisplay(this.timeLabel, !(this.adMode || isLive));
      setDisplay(this.liveBadge, !this.adMode && isLive);
      if (!isLive) {
        this.lastLiveBehind = null;
        const duration = this.video.duration;
        const current = this.video.currentTime;
        if (this.showRemaining) {
          const total = Number.isFinite(duration) ? Math.floor(duration) : 0;
          const remaining = Math.max(0, total - Math.floor(current));
          setText(this.timeLabel, `-${formatTime(remaining)} / ${formatTime(duration)}`);
        } else {
          setText(this.timeLabel, `${formatTime(current)} / ${formatTime(duration)}`);
        }
        return;
      }
      const target = ((_b = (_a = this.callbacks).liveSyncPosition) == null ? void 0 : _b.call(_a)) ?? this.liveEdge();
      const behind = target !== null && target - this.video.currentTime > LIVE_EDGE_TOLERANCE_SEC;
      this.liveBadge.toggleAttribute("data-behind", behind);
      if (target !== null && behind !== this.lastLiveBehind) {
        this.lastLiveBehind = behind;
        (_d = (_c = this.callbacks).onLiveState) == null ? void 0 : _d.call(_c, !behind, Math.max(0, Math.round(target - this.video.currentTime)));
      }
    });
    __publicField(this, "lastLiveBehind", null);
    /** Buffer bekleniyor (oynarken takılma ya da buffer'lanmamış bir yere atlama). */
    __publicField(this, "onLoadingStart", (e) => {
      if (e.type === "seeking" && this.video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
      if (this.loadingOffTimer) clearTimeout(this.loadingOffTimer);
      this.loadingOffTimer = null;
      if (this.loadingTimer || this.loadingReasons.has("media")) return;
      this.loadingTimer = setTimeout(() => {
        this.loadingTimer = null;
        this.mediaLoadingAt = performance.now();
        this.setLoading("media", true);
      }, LOADING_RING_DELAY_MS);
    });
    __publicField(this, "onLoadingEnd", (e) => {
      if (e.type === "seeked" && this.video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !this.video.paused) return;
      if (this.loadingTimer) clearTimeout(this.loadingTimer);
      this.loadingTimer = null;
      if (!this.loadingReasons.has("media") || this.loadingOffTimer) return;
      const left = LOADING_RING_MIN_MS - (performance.now() - this.mediaLoadingAt);
      if (left <= 0) return this.setLoading("media", false);
      this.loadingOffTimer = setTimeout(() => {
        this.loadingOffTimer = null;
        this.setLoading("media", false);
      }, left);
    });
    __publicField(this, "goToLive", () => {
      var _a, _b;
      const sync = (_b = (_a = this.callbacks).liveSyncPosition) == null ? void 0 : _b.call(_a);
      const edge = this.liveEdge();
      if (edge === null && sync == null) return;
      this.video.currentTime = sync ?? Math.max(0, edge - 1);
      if (this.video.paused) void this.video.play().catch(() => {
      });
      this.renderTime();
    });
    this.video = video;
    this.callbacks = callbacks;
    this.labels = labels;
    this.el = document.createElement("div");
    this.el.setAttribute("part", "control-bar");
    this.el.className = "hp:absolute hp:inset-x-0 hp:bottom-0 hp:flex hp:flex-col hp:gap-1 hp:px-3 hp:pb-2 hp:pt-6 hp:pointer-events-none hp:transition-opacity hp:duration-200";
    this.seekBar = new SeekBar(video, labels);
    this.seekBar.el.classList.add("hp:pointer-events-auto");
    this.seekBar.liveTarget = () => {
      var _a, _b;
      return ((_b = (_a = this.callbacks).liveSyncPosition) == null ? void 0 : _b.call(_a)) ?? null;
    };
    this.el.appendChild(this.seekBar.el);
    const row = document.createElement("div");
    row.className = "hp:flex hp:items-center hp:gap-2";
    this.el.appendChild(row);
    this.bottomRow = row;
    const leftGroup = document.createElement("div");
    leftGroup.className = "hp-group hp-group-left hp:flex hp:items-center hp:gap-1 hp:px-1.5 hp:py-1 hp:shrink-0 hp:pointer-events-auto";
    row.appendChild(leftGroup);
    this.leftGroup = leftGroup;
    const ring = document.createElement("span");
    ring.className = "hp-loading-ring";
    ring.setAttribute("aria-hidden", "true");
    this.ringEl = ring;
    const ringMask = document.createElement("span");
    ringMask.className = "hp-loading-ring-mask";
    ringMask.appendChild(document.createElement("span"));
    ring.appendChild(ringMask);
    leftGroup.appendChild(ring);
    const play = iconButton(labels.play, "play", "K");
    play.icon.classList.add("hp-pp");
    play.icon.append(document.createElement("span"), document.createElement("span"));
    this.playButton = play.btn;
    this.playIcon = play.icon;
    this.playButton.setAttribute("part", "play-pause-button");
    this.playButton.dataset.ctrl = "play";
    this.playButton.addEventListener("click", () => this.togglePlay());
    leftGroup.appendChild(this.playButton);
    this.skipBack = skipButton("back", "skip-back-button");
    this.skipBack.btn.addEventListener("click", () => this.skip(-(this.skipSeconds.back ?? 0)));
    this.skipForward = skipButton("forward", "skip-forward-button");
    this.skipForward.btn.addEventListener("click", () => this.skip(this.skipSeconds.forward ?? 0));
    this.skipBack.btn.dataset.ctrl = "skipBack";
    this.skipForward.btn.dataset.ctrl = "skipForward";
    leftGroup.append(this.skipBack.btn, this.skipForward.btn);
    this.volumePanel = new VolumePanel(video, labels, callbacks.adVolume);
    this.volumePanel.el.dataset.ctrl = "volume";
    leftGroup.appendChild(this.volumePanel.el);
    this.timeLabel = document.createElement("button");
    this.timeLabel.type = "button";
    this.timeLabel.setAttribute("part", "time-display");
    this.timeLabel.dataset.ctrl = "time";
    this.timeLabel.className = "hp:text-xs hp:text-on-surface hp:tabular-nums hp:whitespace-nowrap hp:px-1 hp:bg-transparent hp:border-0 hp:cursor-pointer hp:select-none hp:p-0 hp:hover:opacity-80 hp:transition-opacity hp:rounded";
    this.timeLabel.textContent = "0:00 / 0:00";
    this.timeLabel.addEventListener("click", this.onTimeClick);
    leftGroup.appendChild(this.timeLabel);
    this.adInfoEl = document.createElement("span");
    this.adInfoEl.setAttribute("part", "ad-countdown");
    this.adInfoEl.className = "hp:text-xs hp:text-on-surface hp:tabular-nums hp:whitespace-nowrap hp:px-1 hp:select-none";
    this.adInfoEl.setAttribute("aria-live", "off");
    this.adInfoEl.style.display = "none";
    this.liveBadge = document.createElement("button");
    this.liveBadge.type = "button";
    this.liveBadge.className = "hp-live-badge";
    this.liveBadge.setAttribute("part", "live-badge");
    this.liveBadge.setAttribute("aria-label", labels.goToLive);
    const liveDot = document.createElement("span");
    liveDot.className = "hp-live-dot";
    this.liveText = document.createElement("span");
    this.liveText.textContent = labels.live;
    this.liveBadge.append(liveDot, this.liveText);
    this.liveBadge.style.display = "none";
    this.liveBadge.addEventListener("click", this.goToLive);
    leftGroup.appendChild(this.liveBadge);
    leftGroup.appendChild(this.adInfoEl);
    const spacer = document.createElement("div");
    spacer.className = "hp:flex-1 hp:min-w-0";
    row.appendChild(spacer);
    this.spacerEl = spacer;
    const rightGroup = document.createElement("div");
    rightGroup.className = "hp-group hp:flex hp:items-center hp:gap-1 hp:px-1.5 hp:py-1 hp:shrink-0 hp:pointer-events-auto";
    row.appendChild(rightGroup);
    this.rightGroup = rightGroup;
    const cc = iconButton(labels.captionsTurnOn, CC_SVG, "C");
    this.captionsButton = cc.btn;
    this.captionsButton.setAttribute("part", "captions-button");
    this.captionsButton.setAttribute("aria-pressed", "false");
    this.captionsButton.classList.add("hp-cc");
    this.captionsButton.dataset.ctrl = "captions";
    this.captionsButton.style.display = "none";
    this.captionsButton.addEventListener("click", () => {
      var _a;
      return (_a = this.onCaptionsToggle) == null ? void 0 : _a.call(this);
    });
    rightGroup.appendChild(this.captionsButton);
    this.settingsMenu = new SettingsMenu(video, playbackRates, labels);
    this.settingsMenu.el.dataset.ctrl = "settings";
    rightGroup.appendChild(this.settingsMenu.el);
    this.extraButtonAnchor = this.settingsMenu.el;
    this.row = rightGroup;
    const pip = iconButton(labels.pip, "pip");
    this.pipButton = pip.btn;
    this.pipButton.dataset.ctrl = "pip";
    this.pipButton.addEventListener("click", () => this.togglePip());
    rightGroup.appendChild(this.pipButton);
    const more = iconButton(labels.moreControls, "chevron-left");
    this.moreBtn = more.btn;
    this.moreBtn.classList.add("hp-more");
    this.moreBtn.hidden = true;
    this.moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.moreOpen = !this.moreOpen;
      this.updateOverflow();
    });
    rightGroup.appendChild(this.moreBtn);
    this.settingsMenu.el.classList.add("hp-settings");
    new MutationObserver(() => this.updateOverflow()).observe(rightGroup, { childList: true, subtree: true, attributeFilter: ["style", "hidden"] });
    const fullscreen = iconButton(labels.fullscreenEnter, FULLSCREEN_SVG, "F");
    fullscreen.icon.classList.add("hp-fs-icon");
    this.fullscreenButton = fullscreen.btn;
    this.fullscreenIcon = fullscreen.icon;
    this.fullscreenButton.dataset.ctrl = "fullscreen";
    this.fullscreenButton.addEventListener("click", () => this.toggleFullscreen());
    rightGroup.appendChild(this.fullscreenButton);
    this.natural = [
      ...[this.playButton, this.skipBack.btn, this.skipForward.btn, this.volumePanel.el, this.timeLabel].map((el) => ({ el, group: "left" })),
      ...[this.captionsButton, this.settingsMenu.el, this.pipButton, this.fullscreenButton].map((el) => ({ el, group: "right" }))
    ];
    if (!document.pictureInPictureEnabled) this.pipButton.style.display = "none";
    this.topEl = document.createElement("div");
    this.topEl.className = "hp-top-bar";
    this.topEl.setAttribute("part", "top-bar");
    this.fullscreenSlot = document.createElement("div");
    this.fullscreenSlot.className = "hp-group hp:items-center hp:px-1.5 hp:py-1 hp:shrink-0 hp:pointer-events-auto";
    this.fullscreenSlot.style.display = "none";
    row.appendChild(this.fullscreenSlot);
    this.resizeObserver = new ResizeObserver(() => this.updateLayout());
    this.resizeObserver.observe(this.el);
    this.connect();
    const o = { signal: this.abort.signal };
    video.addEventListener("play", this.renderPlayState, o);
    video.addEventListener("pause", this.renderPlayState, o);
    video.addEventListener("timeupdate", this.renderTime, o);
    video.addEventListener("loadedmetadata", this.renderTime, o);
    video.addEventListener("durationchange", this.renderTime, o);
    video.addEventListener("progress", this.renderTime, o);
    video.addEventListener("emptied", this.renderTime, o);
    for (const ev of LOADING_START_EVENTS) video.addEventListener(ev, this.onLoadingStart, o);
    for (const ev of LOADING_END_EVENTS) video.addEventListener(ev, this.onLoadingEnd, o);
    this.renderPlayState();
    this.renderTime();
  }
  /** Player genişliğine göre normal / kompakt (mobil) düzen arasında geçiş — yalnızca eşik geçilince DOM taşınır. */
  updateLayout() {
    var _a;
    const width = this.el.getBoundingClientRect().width;
    if (width === 0) return;
    const compact = !this.forceInline && width < COMPACT_MAX_WIDTH;
    this.syncMobile(compact);
    if (compact === this.compact) return;
    this.compact = compact;
    this.settingsMenu.closeMenu();
    this.el.toggleAttribute("data-compact", compact);
    (_a = this.el.closest(".video-area")) == null ? void 0 : _a.toggleAttribute("data-compact", compact);
    if (compact) {
      this.fullscreenSlot.appendChild(this.fullscreenButton);
      this.applyButtonVisibility();
      this.topEl.appendChild(this.rightGroup);
    } else {
      this.rightGroup.appendChild(this.fullscreenButton);
      this.bottomRow.insertBefore(this.rightGroup, this.fullscreenSlot);
      this.fullscreenSlot.style.display = "none";
    }
    this.moreOpen = false;
    this.applyOrder();
    this.updateOverflow();
  }
  /** Kompakt düzende ayarlar dışında birden fazla buton varsa grup daralır: ayarlar + "‹"; açınca hepsi + "›". */
  updateOverflow() {
    const g = this.rightGroup;
    const visible = Array.from(g.children).filter(
      // Ayarlar ve altyazı (CC) daralmaz — mobilde en çok kullanılanlar.
      (c) => c !== this.moreBtn && c !== this.settingsMenu.el && c !== this.captionsButton && !c.hidden && c.style.display !== "none"
    ).length;
    const show = this.compact && visible > 1;
    const open = show && this.moreOpen;
    if (this.moreBtn.hidden === show) this.moreBtn.hidden = !show;
    if (g.hasAttribute("data-collapsed") !== (show && !open)) g.toggleAttribute("data-collapsed", show && !open);
    if (this.moreBtn.hasAttribute("data-open") === open) return;
    this.moreBtn.toggleAttribute("data-open", open);
    this.moreBtn.setAttribute("aria-expanded", String(open));
    setButtonLabel(this.moreBtn, open ? this.labels.close : this.labels.moreControls);
  }
  /** options.mobileLayout (varsayılan açık). */
  setMobileLayout(on) {
    this.mobileLayout = on;
    this.syncMobile(this.compact);
  }
  /** Mobil düzen: kompakt + dokunmatik (fare yok) + açık; 'always' = dokunmatik olmasa da. */
  syncMobile(compact) {
    var _a;
    const touch = typeof matchMedia === "function" && matchMedia(TOUCH_QUERY).matches;
    const mobile = compact && (this.mobileLayout === "always" || this.mobileLayout && touch);
    if (mobile === this.mobile) return;
    this.mobile = mobile;
    this.el.toggleAttribute("data-mobile", mobile);
    (_a = this.onMobileChange) == null ? void 0 : _a.call(this, mobile);
  }
  get isMobileLayout() {
    return this.mobile;
  }
  /**
   * İnce ses çubuğu: başlık / sanatçı kontrol satırının ortasında; dar ekranda da kompakt (üst bar) düzene geçilmez.
   * `null` kaldırır.
   */
  setAudioBar(meta) {
    var _a;
    this.forceInline = !!meta;
    if (meta) {
      if (!this.barMetaEl) {
        const el = document.createElement("div");
        el.className = "hp-bar-meta";
        el.setAttribute("part", "audio-bar-meta");
        el.innerHTML = '<span class="hp-bar-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="hp-bar-text"><span class="hp-bar-title"></span><span class="hp-bar-sub"></span></span>';
        this.spacerEl.appendChild(el);
        this.barMetaEl = el;
      }
      this.barMetaEl.querySelector(".hp-bar-title").textContent = meta.title;
      this.barMetaEl.querySelector(".hp-bar-sub").textContent = meta.subtitle;
      this.barMetaEl.toggleAttribute("data-empty", !meta.title && !meta.subtitle);
    } else {
      (_a = this.barMetaEl) == null ? void 0 : _a.remove();
      this.barMetaEl = null;
    }
    this.renderPlayState();
    this.updateLayout();
  }
  /** Ses modu: görüntü olmadığı için tam ekran ve PiP butonları gizlenir. */
  setAudioMode(on) {
    this.audioMode = on;
    this.applyButtonVisibility();
  }
  /** `options.pipButton` / `options.fullscreenButton` — false ise buton gösterilmez. */
  setButtonsVisible({ pip, fullscreen }) {
    this.showPipButton = pip;
    this.showFullscreenButton = fullscreen;
    this.applyButtonVisibility();
  }
  /**
   * Tam ekran ve PiP butonlarının görünürlüğü tek yerden: seçenek, ses modu (görüntü yok), reklam modu, tarayıcı
   * desteği (PiP) ve kompakt düzende tam ekranın ayrı yuvası — hepsi birlikte değerlendirilir, biri diğerini açmasın.
   */
  applyButtonVisibility() {
    const fullscreen = this.showFullscreenButton && !this.audioMode && !this.docPipActive;
    this.fullscreenButton.style.display = fullscreen ? "" : "none";
    if (this.compact) this.fullscreenSlot.style.display = fullscreen && !this.adMode ? "flex" : "none";
    this.pipButton.style.display = this.showPipButton && !this.audioMode && (document.pictureInPictureEnabled || this.docPipAvailable) ? "" : "none";
  }
  setCaptionsButtonEnabled(enabled) {
    this.captionsButtonEnabled = enabled;
    this.renderCaptionsButton();
  }
  /** Altyazı var mı / açık mı — buton görünürlüğü, vurgu çizgisi ve etiketi. */
  setCaptionsState(available, on) {
    if (on !== this.captionsOn && this.captionsAvailable) replayAnim(this.captionsButton);
    this.captionsAvailable = available;
    this.captionsOn = on;
    this.renderCaptionsButton();
  }
  renderCaptionsButton() {
    const b = this.captionsButton;
    b.style.display = this.captionsButtonEnabled && this.captionsAvailable ? "" : "none";
    b.toggleAttribute("data-active", this.captionsOn);
    b.setAttribute("aria-pressed", String(this.captionsOn));
    setButtonLabel(b, this.captionsOn ? this.labels.captionsTurnOff : this.labels.captionsTurnOn);
  }
  setFullscreenState(isFullscreen) {
    if (this.fullscreenIcon.hasAttribute("data-exit") !== isFullscreen) replayAnim(this.fullscreenButton);
    this.fullscreenIcon.toggleAttribute("data-exit", isFullscreen);
    setButtonLabel(this.fullscreenButton, isFullscreen ? this.labels.fullscreenExit : this.labels.fullscreenEnter);
  }
  /** Dil sonradan değişince (`options.locale`/`labels`) statik (reaktif olarak yeniden render edilmeyen) etiketleri tazeler. */
  /** Geri/ileri sarma butonları — `null` süre o butonu gizler. */
  setSkipButtons(back, forward) {
    this.skipSeconds = { back, forward };
    this.renderSkipButtons();
  }
  /** DAI reklam arasında seek kapalıyken sarma butonları da devre dışı. */
  setSeekingEnabled(enabled) {
    this.seekingEnabled = enabled;
    this.skipBack.btn.disabled = !enabled;
    this.skipForward.btn.disabled = !enabled;
  }
  renderSkipButtons() {
    const render = (b, seconds, label) => {
      b.btn.style.display = seconds === null || this.adMode ? "none" : "";
      if (seconds === null) return;
      b.num.textContent = String(seconds);
      b.num.toggleAttribute("data-long", String(seconds).length > 2);
      setButtonLabel(b.btn, label(seconds));
    };
    render(this.skipBack, this.skipSeconds.back, this.labels.skipBack);
    render(this.skipForward, this.skipSeconds.forward, this.labels.skipForward);
  }
  skip(delta) {
    var _a;
    if (!delta || !this.seekingEnabled) return;
    replayAnim(delta < 0 ? this.skipBack.btn : this.skipForward.btn);
    seekBy(this.video, delta);
    (_a = this.onSkip) == null ? void 0 : _a.call(this, delta);
  }
  /** Kısayollar değişince buton ipuçları + aria-keyshortcuts. */
  setShortcuts(keys) {
    applyShortcut(this.playButton, keys.play);
    applyShortcut(this.captionsButton, keys.captions);
    applyShortcut(this.pipButton, keys.pip);
    applyShortcut(this.fullscreenButton, keys.fullscreen);
    this.volumePanel.setShortcut(keys.mute);
  }
  refreshLabels() {
    this.renderPlayState();
    this.renderCaptionsButton();
    this.renderSkipButtons();
    setButtonLabel(this.pipButton, this.labels.pip);
    this.moreBtn.toggleAttribute("data-open", !this.moreBtn.hasAttribute("data-open"));
    this.updateOverflow();
    setButtonLabel(this.liveBadge, this.labels.goToLive);
    this.liveText.textContent = this.labels.live;
    this.setFullscreenState(this.callbacks.isFullscreen());
    this.seekBar.refreshLabels();
    this.volumePanel.refreshLabels();
    this.settingsMenu.refreshLabels();
  }
  /** Reklam modu: seek bar, süre ve sağ grup gizlenir; oynat/duraklat + ses kalır. */
  setAdMode(active) {
    const display = active ? "none" : "";
    this.adMode = active;
    this.renderSkipButtons();
    this.applySeekBarVisibility();
    this.row.style.display = display;
    this.applyButtonVisibility();
    this.renderTime();
    if (!active) this.setAdInfo(null);
    this.renderPlayState();
    this.volumePanel.refreshForAdMode();
  }
  /**
   * Reklam geri sayımı + pod göstergesi ("Reklam 2/3 · 0:12"). `null` → gizle. Pod tek reklamsa yalnızca "Reklam · 0:12";
   * kalan süre bilinmiyorsa (bazı VPAID reklamları) yalnızca etiket.
   */
  setAdInfo(info) {
    if (!info || !this.adMode) {
      this.adInfoEl.style.display = "none";
      this.adInfoEl.textContent = "";
      return;
    }
    const pod = info.total > 1 ? ` ${info.position}/${info.total}` : "";
    const time = info.remaining >= 0 ? ` · ${formatTime(Math.ceil(info.remaining))}` : "";
    this.adInfoEl.textContent = `${this.labels.adLabel}${pod}${time}`;
    this.adInfoEl.style.display = "";
  }
  /** `AdsController`'ın IMA'nın KENDİ UI'ı üzerinden (ör. reklam video'suna tıklama) gelen PAUSED/RESUMED event'leri için — oynat/duraklat ikonunu tazeler. */
  refreshAdPlayState() {
    this.renderPlayState();
  }
  setQualities(options, activeLabel) {
    this.settingsMenu.setQualities(options, activeLabel);
  }
  setCaptions(options, activeLabel) {
    this.settingsMenu.setCaptions(options, activeLabel);
  }
  /** Plugin'lerin (loop-section vb.) kontrol çubuğuna kendi butonlarını eklemesi için — ayarlar menüsünden önce yerleştirilir. */
  addButton(label, iconName, onClick, key) {
    const { btn, icon } = iconButton(label, iconName);
    btn.addEventListener("click", onClick);
    if (key) btn.dataset.ctrl = key;
    this.row.insertBefore(btn, this.extraButtonAnchor);
    this.addNatural(btn, "right", "before", this.settingsMenu.el);
    return { btn, icon };
  }
  toggleTimeMode() {
    this.showRemaining = !this.showRemaining;
    this.renderTime();
  }
  setShowRemaining(show) {
    if (this.showRemaining === show) return;
    this.showRemaining = show;
    this.renderTime();
  }
  getShowRemaining() {
    return this.showRemaining;
  }
  /**
   * Eklenti butonu: sol grubun sonu ya da ayarlardan önce; `before` / `after` verilirse o kontrolün yanına
   * (anahtarla: 'settings', 'play', başka bir eklentinin id'si…). `key`: `controlsOrder`'da kullanılan ad.
   */
  addPluginButton(btn, position, place = {}) {
    var _a;
    if (place.key) btn.dataset.ctrl = place.key;
    const target = this.findControl(place.before ?? place.after);
    const targetGroup = target ? (_a = this.natural.find((n) => n.el === target)) == null ? void 0 : _a.group : void 0;
    this.leftGroup.appendChild(btn);
    if (target && targetGroup) this.addNatural(btn, targetGroup, place.before ? "before" : "after", target);
    else if (position === "left") this.addNatural(btn, "left", "end");
    else this.addNatural(btn, "right", "before", this.settingsMenu.el);
  }
  /** Plugin'lerin (live-wall-clock vb.) kontrol çubuğuna buton olmayan bir element (ör. saat göstergesi) eklemesi için. */
  addElement(el, key) {
    if (key) el.dataset.ctrl = key;
    this.row.insertBefore(el, this.extraButtonAnchor);
    this.addNatural(el, "right", "before", this.settingsMenu.el);
  }
  /** Doğal sıraya ekler (`before` / `after` hedefin yanına, `end` grubun sonuna) ve sıralamayı uygular. */
  addNatural(el, group, where, target) {
    this.natural = this.natural.filter((n) => n.el !== el);
    const i = target ? this.natural.findIndex((n) => n.el === target) : -1;
    if (where === "end" || i < 0) {
      let last = -1;
      this.natural.forEach((n, j) => {
        if (n.group === group) last = j;
      });
      this.natural.splice(last + 1, 0, { el, group });
    } else this.natural.splice(where === "before" ? i : i + 1, 0, { el, group });
    this.applyOrder();
  }
  /** `controlsOrder`: kontrollerin sırası ve grubu. null = varsayılan sıra. */
  setOrder(order) {
    var _a, _b;
    this.order = order && (((_a = order.left) == null ? void 0 : _a.length) || ((_b = order.right) == null ? void 0 : _b.length)) ? order : null;
    this.applyOrder();
  }
  findControl(key) {
    if (!key) return null;
    for (const g of [this.leftGroup, this.rightGroup, this.fullscreenSlot]) {
      for (const c of Array.from(g.children)) if (c.dataset.ctrl === key) return c;
    }
    return null;
  }
  /**
   * Sıralama doğal sıradan kurulur: `controlsOrder` listesindeki anahtarlar verilen sırayla; listede olmayanlar kendi
   * doğal sıralarıyla `'...'` yer tutucusunun yerine, yoksa grubun sonuna. Başka gruptaki bir anahtar o gruba taşınır.
   * Süre etiketinin yanındaki canlı rozeti ve reklam sayacı onunla birlikte, "daha fazla" butonu grubun sonunda kalır.
   */
  applyOrder() {
    var _a, _b;
    this.natural = this.natural.filter((n) => n.el.isConnected);
    const byKey = (key) => {
      var _a2;
      return (_a2 = this.natural.find((n) => n.el.dataset.ctrl === key)) == null ? void 0 : _a2.el;
    };
    const usable = (el) => !(this.compact && el === this.fullscreenButton);
    const lists = { left: ((_a = this.order) == null ? void 0 : _a.left) ?? [], right: ((_b = this.order) == null ? void 0 : _b.right) ?? [] };
    const listedAnywhere = /* @__PURE__ */ new Set();
    for (const k of [...lists.left, ...lists.right]) {
      const el = byKey(k);
      if (el) listedAnywhere.add(el);
    }
    for (const side of ["left", "right"]) {
      const group = side === "left" ? this.leftGroup : this.rightGroup;
      const keys = lists[side];
      const pick = (k) => k.map(byKey).filter((el) => !!el && usable(el));
      const rest = keys.indexOf("...");
      const head = pick(rest < 0 ? keys : keys.slice(0, rest));
      const tail = rest < 0 ? [] : pick(keys.slice(rest + 1));
      const others = this.natural.filter((n) => n.group === side && !listedAnywhere.has(n.el) && usable(n.el)).map((n) => n.el);
      const final = keys.length ? [...head, ...others, ...tail] : others;
      if (side === "left") group.appendChild(this.ringEl);
      for (const el of final) {
        group.appendChild(el);
        if (el === this.timeLabel) group.append(this.liveBadge, this.adInfoEl);
      }
      if (side === "right") {
        const last = group.lastElementChild;
        if (last === this.fullscreenButton) group.insertBefore(this.moreBtn, last);
        else group.appendChild(this.moreBtn);
      }
    }
  }
  togglePlay() {
    var _a, _b;
    if ((_b = (_a = this.callbacks).interceptTogglePlay) == null ? void 0 : _b.call(_a)) {
      this.renderPlayState();
      return;
    }
    if (this.callbacks.isAdActive()) {
      this.callbacks.adTogglePlay();
      this.renderPlayState();
      return;
    }
    if (this.video.paused) void this.video.play();
    else this.video.pause();
  }
  /** Document PiP kullanılabiliyor (normal PiP olmasa da buton görünsün) / açık (tam ekran butonu gizli). */
  setDocPip(available, active) {
    this.docPipAvailable = available;
    this.docPipActive = active;
    this.applyButtonVisibility();
  }
  async togglePip() {
    var _a, _b;
    if ((_b = (_a = this.callbacks).onTogglePip) == null ? void 0 : _b.call(_a)) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await this.video.requestPictureInPicture();
      }
    } catch {
    }
  }
  toggleFullscreen() {
    if (this.callbacks.isFullscreen()) this.callbacks.onExitFullscreen();
    else this.callbacks.onRequestFullscreen();
  }
  /** Preroll beklemesi: video duraklatılmış ama oynatma istendi — buton "duraklat" görünsün. */
  setPendingPlay(pending2) {
    this.pendingPlay = pending2;
    this.renderPlayState();
  }
  /** Player'ın kendi bekleme durumları (ör. 'preroll') için yükleme halkası — medya takılmasından bağımsız. */
  setLoading(reason, on) {
    if (on) this.loadingReasons.add(reason);
    else this.loadingReasons.delete(reason);
    this.renderLoading();
  }
  get isLoading() {
    return this.loadingReasons.size > 0;
  }
  renderLoading() {
    var _a, _b;
    const loading2 = this.loadingReasons.size > 0;
    if (loading2 === this.leftGroup.hasAttribute("data-loading")) return;
    this.leftGroup.toggleAttribute("data-loading", loading2);
    (_b = (_a = this.callbacks).onLoadingChange) == null ? void 0 : _b.call(_a, loading2);
  }
  /** Canlı uç (media-time) — seekable sonu; native HLS'te DVR'sız canlıda seekable boş kalabildiği için buffered sonu (bkz. LiveWallClock.isLive notu). */
  liveEdge() {
    const { seekable, buffered } = this.video;
    if (seekable.length) return seekable.end(seekable.length - 1);
    if (buffered.length) return buffered.end(buffered.length - 1);
    return null;
  }
  /** `options.liveSeekBar: false` — canlı yayında ilerleme çubuğu gizlenir. */
  setLiveSeekBar(show) {
    this.hideLiveSeekBar = !show;
    this.applySeekBarVisibility();
  }
  /** Reklamda ve (istenirse) canlı yayında seek bar gizli. */
  applySeekBarVisibility() {
    const hidden = this.adMode || this.hideLiveSeekBar && this.video.duration === Infinity;
    setDisplay(this.seekBar.el, !hidden);
  }
  /** Sayfaya (yeniden) bağlanınca: sayfa geneli dinleyiciler. */
  connect() {
    this.settingsMenu.connect();
    if (this.page) return;
    const o = { signal: (this.page = new AbortController()).signal };
    if (typeof matchMedia === "function") matchMedia(TOUCH_QUERY).addEventListener("change", () => this.syncMobile(this.compact), o);
  }
  /** Sayfadan ayrılınca: DOM ve kendi dinleyicileri kalır (geri eklenince çalışır), sayfaya bağlı olanlar kalkar. */
  disconnect() {
    var _a;
    (_a = this.page) == null ? void 0 : _a.abort();
    this.page = null;
    this.settingsMenu.disconnect();
    this.seekBar.disconnect();
  }
  destroy() {
    this.disconnect();
    this.abort.abort();
    if (this.loadingTimer) clearTimeout(this.loadingTimer);
    if (this.loadingOffTimer) clearTimeout(this.loadingOffTimer);
    this.resizeObserver.disconnect();
    this.topEl.remove();
    this.seekBar.destroy();
    this.settingsMenu.destroy();
  }
}
const SHOW_DELAY_MS$1 = 450;
const HIDE_DELAY_MS = 60;
const GAP_PX = 8;
const EDGE_PADDING_PX = 6;
const EXCLUDE_PARTS = /* @__PURE__ */ new Set(["seek-bar", "time-display"]);
function canHover() {
  return typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches;
}
class TooltipController {
  constructor(mountEl) {
    __publicField(this, "el");
    __publicField(this, "labelEl");
    __publicField(this, "keyEl");
    __publicField(this, "showTimer", null);
    __publicField(this, "hideTimer", null);
    __publicField(this, "currentTarget", null);
    __publicField(this, "isOccluded", null);
    /** Gösterim gecikmesi (SHOW_DELAY_MS) içinde bekleyen hedef — `currentTarget` yalnızca gerçekten gösterilince set ediliyor. */
    __publicField(this, "pendingTarget", null);
    __publicField(this, "abort", new AbortController());
    /** Görünen tooltip'in hedefi değerini değiştirdi (ör. ses ayarlanırken) — metin ve konum tazelenir. */
    __publicField(this, "onUpdate", (e) => {
      const target = e.target;
      if (target !== this.currentTarget) return;
      this.labelEl.textContent = this.text(target, target.getAttribute("aria-label") ?? "");
      if (this.el.style.visibility === "visible") this.position(target);
    });
    __publicField(this, "onMouseOver", (e) => {
      const target = this.matchTarget(e.target);
      if (!target || target === this.currentTarget) return;
      this.scheduleShow(target);
    });
    __publicField(this, "onMouseOut", (e) => {
      const target = this.matchTarget(e.target);
      if (!target || target !== this.currentTarget && target !== this.pendingTarget) return;
      const related = e.relatedTarget;
      if (related && target.contains(related)) return;
      this.scheduleHide();
    });
    __publicField(this, "onFocusIn", (e) => {
      const target = this.matchTarget(e.target);
      if (!target) return;
      this.show(target);
    });
    __publicField(this, "onFocusOut", (e) => {
      const target = this.matchTarget(e.target);
      if (!target || target !== this.currentTarget) return;
      this.hideNow();
    });
    __publicField(this, "hideNow", () => {
      if (this.showTimer) {
        clearTimeout(this.showTimer);
        this.showTimer = null;
      }
      this.pendingTarget = null;
      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
      }
      if (!this.currentTarget) return;
      this.currentTarget = null;
      this.el.style.opacity = "0";
      this.el.style.visibility = "hidden";
    });
    this.mountEl = mountEl;
    this.el = document.createElement("div");
    this.el.setAttribute("part", "tooltip");
    this.el.setAttribute("role", "tooltip");
    this.el.className = "hp-tooltip hp:absolute hp:z-40 hp:flex hp:items-center hp:gap-1.5 hp:px-2 hp:py-1 hp:rounded hp:text-xs hp:whitespace-nowrap hp:pointer-events-none hp:opacity-0 hp:transition-opacity hp:duration-100";
    this.el.style.visibility = "hidden";
    this.labelEl = document.createElement("span");
    this.el.appendChild(this.labelEl);
    this.keyEl = document.createElement("span");
    this.keyEl.className = "hp-tooltip-key";
    this.el.appendChild(this.keyEl);
    mountEl.appendChild(this.el);
    const o = { signal: this.abort.signal };
    mountEl.addEventListener("mouseover", this.onMouseOver, o);
    mountEl.addEventListener("mouseout", this.onMouseOut, o);
    mountEl.addEventListener("focusin", this.onFocusIn, o);
    mountEl.addEventListener("focusout", this.onFocusOut, o);
    mountEl.addEventListener("pointerdown", this.hideNow, o);
    mountEl.addEventListener("hp-tooltip-update", this.onUpdate, o);
  }
  destroy() {
    if (this.showTimer) clearTimeout(this.showTimer);
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.abort.abort();
    this.el.remove();
  }
  /**
   * Tooltip'i örten bir katman (ör. açık ayarlar menüsü) varsa çakışan tooltip gösterilmez — menü kontrol katmanının
   * (z-20) içinde olduğundan tooltip'i z-index ile menünün altına almak mümkün değil.
   */
  setOcclusionCheck(check) {
    this.isOccluded = check;
    this.recheckOcclusion();
  }
  /** Örten katman açıldı/kapandı — görünen tooltip artık çakışıyorsa gizle. */
  recheckOcclusion() {
    var _a;
    if (this.currentTarget && this.el.style.visibility === "visible" && ((_a = this.isOccluded) == null ? void 0 : _a.call(this, this.el.getBoundingClientRect()))) this.hideNow();
  }
  matchTarget(fromEl) {
    var _a;
    const el = fromEl;
    const target = (_a = el == null ? void 0 : el.closest) == null ? void 0 : _a.call(el, 'button[aria-label], [role="slider"][aria-label]');
    if (!target) return null;
    const part = target.getAttribute("part");
    if (part && EXCLUDE_PARTS.has(part)) return null;
    if (target.offsetParent === null && target !== document.activeElement) return null;
    return target;
  }
  /** Etiket + varsa değer (`data-tooltip-value`, ör. ses "70%"). */
  text(target, label) {
    const value = target.dataset.tooltipValue;
    return value ? `${label} · ${value}` : label;
  }
  scheduleShow(target) {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (this.showTimer) clearTimeout(this.showTimer);
    this.pendingTarget = target;
    this.showTimer = setTimeout(() => {
      this.showTimer = null;
      this.pendingTarget = null;
      this.show(target);
    }, SHOW_DELAY_MS$1);
  }
  scheduleHide() {
    if (this.showTimer) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
    this.pendingTarget = null;
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => this.hideNow(), HIDE_DELAY_MS);
  }
  show(target) {
    if (!canHover()) return;
    const label = target.getAttribute("aria-label");
    if (!label) return;
    this.currentTarget = target;
    this.labelEl.textContent = this.text(target, label);
    const shortcut = target.dataset.shortcut;
    if (shortcut) {
      this.keyEl.textContent = shortcut;
      this.keyEl.style.display = "";
    } else {
      this.keyEl.textContent = "";
      this.keyEl.style.display = "none";
    }
    this.el.style.visibility = "hidden";
    this.el.style.opacity = "0";
    this.el.style.translate = "0 4px";
    this.el.style.left = "0px";
    this.el.style.top = "0px";
    requestAnimationFrame(() => {
      var _a;
      if (this.currentTarget !== target) return;
      this.position(target);
      if ((_a = this.isOccluded) == null ? void 0 : _a.call(this, this.el.getBoundingClientRect())) return;
      this.el.style.visibility = "visible";
      this.el.style.opacity = "1";
      this.el.style.translate = "0 0";
    });
  }
  position(target) {
    const mountRect = this.mountEl.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const ttRect = this.el.getBoundingClientRect();
    let top = targetRect.top - mountRect.top - ttRect.height - GAP_PX;
    if (top < EDGE_PADDING_PX) {
      top = targetRect.bottom - mountRect.top + GAP_PX;
    }
    let left = targetRect.left - mountRect.left + targetRect.width / 2 - ttRect.width / 2;
    const maxLeft = mountRect.width - ttRect.width - EDGE_PADDING_PX;
    left = Math.max(EDGE_PADDING_PX, Math.min(left, maxLeft));
    this.el.style.top = `${top}px`;
    this.el.style.left = `${left}px`;
  }
}
const DEFAULT_HOTKEYS = {
  togglePlay: [" ", "k"],
  seekBack: ["ArrowLeft", "j"],
  seekForward: ["ArrowRight", "l"],
  volumeUp: ["ArrowUp"],
  volumeDown: ["ArrowDown"],
  toggleMute: ["m"],
  toggleFullscreen: ["f"],
  toggleCaptions: ["c"],
  togglePip: ["i"],
  frameBack: [","],
  frameForward: ["."],
  seekStart: ["Home"],
  seekEnd: ["End"],
  seekPercent: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  speedDown: ["<"],
  speedUp: [">"]
};
const FALLBACK_FPS = 30;
const FRAME_SAMPLES = 12;
const globalControllers = /* @__PURE__ */ new Set();
let lastActive = null;
function isEditable(el) {
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable) return true;
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return true;
  if (el instanceof HTMLInputElement) return !["button", "checkbox", "radio", "range", "reset", "submit", "image", "color", "file"].includes(el.type);
  return !!el.closest('[role="textbox"], [role="combobox"], [role="slider"], [role="spinbutton"]');
}
function visibleArea(el) {
  const r = el.getBoundingClientRect();
  const w = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
  const h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  return w > 0 && h > 0 ? w * h : 0;
}
function onDocumentKeyDown(e) {
  if (e.defaultPrevented || !globalControllers.size) return;
  const path = e.composedPath();
  if (path.some((n) => n instanceof HTMLElement && n.localName === "hope-player")) return;
  if (isEditable(path[0])) return;
  const focused = path[0];
  if ((e.key === " " || e.key === "Enter") && focused instanceof HTMLElement && focused.closest('a[href], button, summary, [role="button"], [role="link"], [role="checkbox"], [role="menuitem"], [role="tab"], [role="switch"]')) return;
  const live = [...globalControllers].filter((c) => c.host.isConnected);
  let target = lastActive && live.includes(lastActive) ? lastActive : null;
  if (!target) {
    let best = 0;
    for (const c of live) {
      const area = visibleArea(c.host);
      if (area > best) [best, target] = [area, c];
    }
  }
  target == null ? void 0 : target.handleKey(e);
}
class KeyboardController {
  constructor(host, video, toggleFullscreen) {
    __publicField(this, "host");
    __publicField(this, "video");
    __publicField(this, "toggleFullscreen");
    /** ←/→ ve J/L ile sarma süresi (sn) — options.keyboardSeekStep. */
    __publicField(this, "seekStep", 5);
    /** Klavyeyle sarıldığında (sn, negatif = geri) — sarma bildirimi için. */
    __publicField(this, "onSeek", null);
    /** Space/K'den önce sorulur — true dönerse işlenmiştir (ör. preroll beklemesini iptal). */
    __publicField(this, "interceptTogglePlay", null);
    /** `C`: altyazıyı aç / kapat (altyazı yoksa `false` döner, tuş serbest kalır). */
    __publicField(this, "onToggleCaptions", null);
    /** `I`: pencere içinde pencere (desteklenmiyorsa false). */
    __publicField(this, "onTogglePip", null);
    /** Home / End / rakamla konuma atlandı (sn). */
    __publicField(this, "onJump", null);
    /** Kısayollar değişti — buton ipuçları / aria-keyshortcuts yenilenir. */
    __publicField(this, "onHotkeysChange", null);
    /** `<` / `>` ile gezilen hızlar. */
    __publicField(this, "rates", [0.5, 0.75, 1, 1.25, 1.5, 2]);
    /** `options.frameRate`; verilmezse oynarken ölçülür. */
    __publicField(this, "frameRate", null);
    /** Oynarken ölçülen kare süresi (sn). */
    __publicField(this, "measuredFrame", null);
    __publicField(this, "frameSamples", []);
    __publicField(this, "lastMediaTime", -1);
    __publicField(this, "frameCb", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "markActive", () => {
      lastActive = this;
    });
    __publicField(this, "resetFrame", () => {
      this.measuredFrame = null;
      this.frameSamples = [];
      this.lastMediaTime = -1;
    });
    /** requestVideoFrameCallback ile ardışık karelerin mediaTime farkından kare süresi. */
    __publicField(this, "measure", () => {
      const v = this.video;
      if (this.frameRate || this.measuredFrame || !v.requestVideoFrameCallback || this.frameCb !== null) return;
      const step = (_now, meta) => {
        this.frameCb = null;
        const d = meta.mediaTime - this.lastMediaTime;
        this.lastMediaTime = meta.mediaTime;
        if (d > 1 / 121 && d < 1 / 7) this.frameSamples.push(d);
        if (this.frameSamples.length >= FRAME_SAMPLES) {
          const sorted = [...this.frameSamples].sort((a, b) => a - b);
          this.measuredFrame = sorted[0];
          return;
        }
        if (!v.paused && !v.ended) this.frameCb = v.requestVideoFrameCallback(step);
      };
      this.frameCb = v.requestVideoFrameCallback(step);
    });
    /** Etkin tuş eşlemesi (options.hotkeys ile değişir). */
    __publicField(this, "bindings", []);
    __publicField(this, "keyMap", { ...DEFAULT_HOTKEYS });
    __publicField(this, "onKeyDown", (e) => {
      if (e.defaultPrevented) return;
      const target = e.composedPath()[0];
      if ((e.key === " " || e.key === "Enter") && target instanceof HTMLButtonElement) return;
      const hit = this.bindings.find((b) => matchesKey(b.spec, e));
      if (hit && this.run(hit.action, e)) e.preventDefault();
    });
    this.host = host;
    this.video = video;
    this.toggleFullscreen = toggleFullscreen;
    const o = { signal: this.abort.signal };
    this.host.addEventListener("keydown", this.onKeyDown, o);
    this.host.addEventListener("pointerdown", this.markActive, o);
    this.host.addEventListener("focusin", this.markActive, o);
    video.addEventListener("playing", this.measure, o);
    video.addEventListener("loadstart", this.resetFrame, o);
    this.setHotkeys(void 0);
  }
  /** `options.globalShortcuts`: player'a dokunmadan da sayfadaki tuşlar (yazı alanları hariç) bu player'ı yönetir. */
  setGlobal(on) {
    if (on) globalControllers.add(this);
    else globalControllers.delete(this);
    if (globalControllers.size) document.addEventListener("keydown", onDocumentKeyDown);
    else document.removeEventListener("keydown", onDocumentKeyDown);
  }
  /** @internal Sayfa geneli tuş (onDocumentKeyDown). */
  handleKey(e) {
    this.onKeyDown(e);
  }
  /** Bir karenin süresi (sn). */
  get frameDuration() {
    if (this.frameRate && this.frameRate > 0) return 1 / this.frameRate;
    return this.measuredFrame ?? 1 / FALLBACK_FPS;
  }
  /** Bir kare ileri / geri; oynuyorsa önce durdurur. */
  stepFrame(direction) {
    const v = this.video;
    if (!v.paused) v.pause();
    const end = Number.isFinite(v.duration) ? v.duration : Infinity;
    v.currentTime = Math.min(end, Math.max(0, v.currentTime + direction * this.frameDuration));
  }
  /** options.hotkeys: eylem → tuş(lar); false eylemi kapatır, hotkeys: false hepsini. */
  setHotkeys(hotkeys) {
    var _a;
    const map = {};
    for (const action of Object.keys(DEFAULT_HOTKEYS)) {
      const custom = hotkeys === false ? false : hotkeys == null ? void 0 : hotkeys[action];
      map[action] = custom === false ? [] : custom === void 0 ? DEFAULT_HOTKEYS[action] : Array.isArray(custom) ? custom : [custom];
    }
    this.keyMap = map;
    this.bindings = Object.keys(map).flatMap((action) => map[action].map((raw) => ({ action, spec: parseKey(raw) }))).sort((x, y) => Number(y.spec.shift === true) - Number(x.spec.shift === true));
    (_a = this.onHotkeysChange) == null ? void 0 : _a.call(this);
  }
  /** Bir eylemin tuşları (yardım listesi, aria-keyshortcuts, tooltip). */
  keysFor(action) {
    return this.keyMap[action];
  }
  /** Eylemi çalıştırır; tuş kullanıldıysa true. */
  run(action, e) {
    var _a, _b, _c, _d, _e, _f;
    const v = this.video;
    const duration = v.duration;
    switch (action) {
      case "togglePlay":
        if ((_a = this.interceptTogglePlay) == null ? void 0 : _a.call(this)) return true;
        if (v.paused) void v.play();
        else v.pause();
        return true;
      case "seekForward":
        if (Number.isFinite(duration)) {
          v.currentTime = vodSeekTarget(v, Math.min(duration, v.currentTime + this.seekStep));
          (_b = this.onSeek) == null ? void 0 : _b.call(this, this.seekStep);
        }
        return true;
      case "seekBack":
        v.currentTime = Math.max(0, v.currentTime - this.seekStep);
        (_c = this.onSeek) == null ? void 0 : _c.call(this, -this.seekStep);
        return true;
      case "volumeUp":
        v.volume = Math.min(1, v.volume + 0.1);
        v.muted = false;
        return true;
      case "volumeDown":
        v.volume = Math.max(0, v.volume - 0.1);
        return true;
      case "toggleMute":
        v.muted = !v.muted;
        return true;
      case "toggleFullscreen":
        this.toggleFullscreen();
        return true;
      case "toggleCaptions":
        return !!((_d = this.onToggleCaptions) == null ? void 0 : _d.call(this));
      case "togglePip":
        return !!((_e = this.onTogglePip) == null ? void 0 : _e.call(this));
      case "frameForward":
      case "frameBack":
        if (v.readyState < 1) return false;
        this.stepFrame(action === "frameForward" ? 1 : -1);
        return true;
      case "seekStart":
      case "seekEnd":
      case "seekPercent": {
        if (!Number.isFinite(duration) || duration <= 0) return false;
        const digit = Number(e.key);
        const t = action === "seekStart" ? 0 : action === "seekEnd" ? duration : Number.isInteger(digit) ? duration * digit / 10 : NaN;
        if (!Number.isFinite(t)) return false;
        v.currentTime = vodSeekTarget(v, t);
        (_f = this.onJump) == null ? void 0 : _f.call(this, t);
        return true;
      }
      case "speedUp":
      case "speedDown": {
        const rates = [...this.rates].sort((x, y) => x - y);
        const r = v.playbackRate;
        const next = action === "speedUp" ? rates.find((x) => x > r + 1e-3) : [...rates].reverse().find((x) => x < r - 1e-3);
        if (next !== void 0) v.playbackRate = next;
        return true;
      }
    }
  }
  /** Sayfadan ayrılınca: sayfa geneli tuşlar bırakılır; player'ın kendi dinleyicileri kalır. */
  disconnect() {
    var _a, _b;
    this.setGlobal(false);
    if (lastActive === this) lastActive = null;
    if (this.frameCb !== null) (_b = (_a = this.video).cancelVideoFrameCallback) == null ? void 0 : _b.call(_a, this.frameCb);
    this.frameCb = null;
  }
  destroy() {
    this.disconnect();
    this.abort.abort();
  }
}
const SHOW_DELAY_MS = 350;
const MIN_VISIBLE_MS = 400;
const FADE_MS = 180;
class LoadingSpinner {
  constructor(video) {
    __publicField(this, "el");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "showTimer", null);
    __publicField(this, "hideTimer", null);
    /** Görünür olmaya başladığı an (opaklık verildiğinde) — en az görünme süresi buradan sayılır. */
    __publicField(this, "shownAt", 0);
    /** Gecikme doldu, gösterge açılıyor ya da açık. */
    __publicField(this, "showing", false);
    __publicField(this, "show", () => {
      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
        this.el.style.opacity = "1";
        return;
      }
      if (this.showTimer || this.showing) return;
      this.showTimer = setTimeout(() => {
        this.showTimer = null;
        this.showing = true;
        this.el.classList.remove("hp:hidden");
        requestAnimationFrame(() => {
          if (!this.showing) return;
          this.shownAt = performance.now();
          this.el.style.opacity = "1";
        });
      }, SHOW_DELAY_MS);
    });
    __publicField(this, "hide", () => {
      if (this.showTimer) {
        clearTimeout(this.showTimer);
        this.showTimer = null;
      }
      if (!this.showing || this.hideTimer) return;
      if (!this.shownAt) {
        this.showing = false;
        this.el.classList.add("hp:hidden");
        return;
      }
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - this.shownAt));
      this.hideTimer = setTimeout(() => {
        this.el.style.opacity = "0";
        this.hideTimer = setTimeout(() => {
          this.hideTimer = null;
          this.shownAt = 0;
          this.showing = false;
          this.el.classList.add("hp:hidden");
        }, FADE_MS);
      }, wait);
    });
    this.el = document.createElement("div");
    this.el.className = "hp-loading-spinner hp:absolute hp:inset-0 hp:flex hp:items-center hp:justify-center hp:pointer-events-none hp:hidden hp:transition-opacity hp:duration-[180ms]";
    this.el.style.opacity = "0";
    this.el.innerHTML = '<div class="hp:w-10 hp:h-10 hp:border-[3px] hp:border-on-surface/30 hp:border-t-accent hp:rounded-full hp:animate-spin"></div>';
    const o = { signal: this.abort.signal };
    video.addEventListener("waiting", this.show, o);
    video.addEventListener("playing", this.hide, o);
    video.addEventListener("canplay", this.hide, o);
    video.addEventListener("pause", this.hide, o);
  }
  /** Görünür mü (solarken de sayılır). */
  get visible() {
    return this.showing;
  }
  destroy() {
    if (this.showTimer) clearTimeout(this.showTimer);
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.abort.abort();
  }
}
const RETRY_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
class ErrorScreen {
  constructor(video, labels) {
    __publicField(this, "el");
    __publicField(this, "video");
    __publicField(this, "labels");
    __publicField(this, "messageEl");
    __publicField(this, "codeEl");
    __publicField(this, "retryBtn");
    __publicField(this, "retryText");
    __publicField(this, "onRetry", null);
    /** Ekran gerçekten açıldı (hp:error için) — kurtarılan hatalarda (yedek kaynak, native → hls.js) çağrılmaz. */
    __publicField(this, "onShown", null);
    __publicField(this, "shouldShow", () => true);
    /** showStreamError ile açılan hatanın kodu (video.error yokken). */
    __publicField(this, "streamErrorCode", 0);
    __publicField(this, "show", () => {
      if (!this.video.getAttribute("src") && !this.video.querySelector("source")) return;
      if (isAudioOutputError(this.video.error)) return;
      if (!this.shouldShow()) return;
      this.open();
    });
    this.video = video;
    this.labels = labels;
    this.el = document.createElement("div");
    this.el.setAttribute("part", "error-screen");
    this.el.setAttribute("role", "alert");
    this.el.className = "hp-error-screen";
    const card = document.createElement("div");
    card.className = "hp-error-card";
    const icon = document.createElement("div");
    icon.className = "hp-error-icon";
    icon.appendChild(createIcon("warning"));
    card.appendChild(icon);
    this.messageEl = document.createElement("p");
    this.messageEl.className = "hp-error-message";
    card.appendChild(this.messageEl);
    this.codeEl = document.createElement("p");
    this.codeEl.className = "hp-error-code";
    card.appendChild(this.codeEl);
    this.retryBtn = document.createElement("button");
    this.retryBtn.type = "button";
    this.retryBtn.className = "hp-error-retry";
    this.retryBtn.innerHTML = RETRY_ICON;
    this.retryText = document.createElement("span");
    this.retryText.textContent = labels.retry;
    this.retryBtn.appendChild(this.retryText);
    this.retryBtn.addEventListener("click", () => {
      var _a;
      this.dismiss();
      (_a = this.onRetry) == null ? void 0 : _a.call(this);
    });
    card.appendChild(this.retryBtn);
    this.el.appendChild(card);
    video.addEventListener("error", this.show);
  }
  setOnRetry(fn) {
    this.onRetry = fn;
  }
  setOnShown(fn) {
    this.onShown = fn;
  }
  open() {
    var _a, _b;
    const wasVisible = this.visible;
    this.render();
    this.el.setAttribute("data-visible", "");
    if (!wasVisible) (_b = this.onShown) == null ? void 0 : _b.call(this, { code: ((_a = this.video.error) == null ? void 0 : _a.code) ?? this.streamErrorCode, message: this.messageEl.textContent ?? "" });
  }
  /** false dönerse hata gösterilmez (ör. SourceManager native HLS'ten hls.js'e geçerken). */
  setShouldShow(fn) {
    this.shouldShow = fn;
  }
  /**
   * hls.js'in ölümcül hataları `video.error` üretmez — player donmuş görünmesin diye ekran elle açılır.
   * `code`: MediaError kodu (2 = ağ, 3 = çözümleme).
   */
  showStreamError(code) {
    if (!this.shouldShow()) return;
    this.streamErrorCode = code;
    this.open();
  }
  /** Yeni kaynak yüklenirken önceki hatayı kapat. */
  dismiss() {
    this.streamErrorCode = 0;
    this.hide();
  }
  get visible() {
    return this.el.hasAttribute("data-visible");
  }
  refreshLabels() {
    this.retryText.textContent = this.labels.retry;
    if (this.visible) this.render();
  }
  render() {
    var _a;
    const code = this.streamErrorCode === 5 ? 5 : ((_a = this.video.error) == null ? void 0 : _a.code) ?? this.streamErrorCode;
    const messages = {
      1: this.labels.errorAborted,
      2: this.labels.errorNetwork,
      3: this.labels.errorDecode,
      4: this.labels.errorSrcNotSupported,
      5: this.labels.errorDrm
    };
    this.messageEl.textContent = messages[code] ?? this.labels.errorGeneric;
    this.codeEl.textContent = code ? `${this.labels.errorCode} ${code}` : "";
    this.codeEl.style.display = code ? "" : "none";
  }
  hide() {
    this.el.removeAttribute("data-visible");
  }
  destroy() {
    this.video.removeEventListener("error", this.show);
  }
}
const memory = /* @__PURE__ */ new Map();
function storageGet(key, session = false) {
  try {
    return memory.get(key) ?? (getPrivacy().functional || privacyWaiting() ? (session ? sessionStorage : localStorage).getItem(key) : null);
  } catch {
    return null;
  }
}
function storageSet(key, value, session = false) {
  try {
    if (getPrivacy().functional) (session ? sessionStorage : localStorage).setItem(key, value);
    else memory.set(key, value);
  } catch {
  }
}
function storageRemove(key, session = false) {
  memory.delete(key);
  try {
    (session ? sessionStorage : localStorage).removeItem(key);
  } catch {
  }
}
const pools = /* @__PURE__ */ new WeakMap();
const ownTracks = /* @__PURE__ */ new WeakSet();
const generations = /* @__PURE__ */ new WeakMap();
const parsedCues = /* @__PURE__ */ new WeakMap();
const trackStyles = /* @__PURE__ */ new WeakMap();
const cueRegions = /* @__PURE__ */ new WeakMap();
function isFileTrack(track) {
  return parsedCues.has(track);
}
function trackStyleBlocks(track) {
  return trackStyles.get(track) ?? [];
}
function cueRegion(cue) {
  return cueRegions.get(cue) ?? null;
}
function trackCues(track) {
  const parsed = parsedCues.get(track);
  if (parsed) return parsed;
  const list = track.cues;
  if (!list) return null;
  return Array.from(list, (c) => ({ start: c.startTime, end: c.endTime, text: c.text ?? "" }));
}
function isPooledTrack(track) {
  return ownTracks.has(track);
}
function pooledTrack(video, scope, kind, label, lang) {
  let pool = pools.get(video);
  if (!pool) pools.set(video, pool = /* @__PURE__ */ new Map());
  const key = `${scope}\0${kind}\0${label}\0${lang}`;
  let track = pool.get(key);
  if (!track) {
    track = video.addTextTrack(kind, label, lang);
    ownTracks.add(track);
    pool.set(key, track);
  }
  return track;
}
function clearPooledTracks(video, scope) {
  for (const [key, track] of pools.get(video) ?? []) {
    if (!key.startsWith(`${scope}\0`)) continue;
    parsedCues.delete(track);
    trackStyles.delete(track);
    track.mode = "hidden";
    for (const cue of Array.from(track.cues ?? [])) track.removeCue(cue);
    track.mode = "disabled";
  }
}
function attachSubtitleTracks(video, subtitles) {
  clearSubtitleTracks(video);
  const generation = generations.get(video);
  const attached = [];
  for (const sub of subtitles) {
    const track = pooledTrack(video, "options", "subtitles", sub.label, sub.srclang);
    track.mode = sub.default ? "hidden" : "disabled";
    attached.push({ label: sub.label, track });
    void loadCues(video, track, sub.src, generation);
  }
  return attached;
}
function clearSubtitleTracks(video) {
  generations.set(video, (generations.get(video) ?? 0) + 1);
  clearPooledTracks(video, "options");
}
function selectSubtitleTrack(tracks, label) {
  let active = null;
  for (const { label: trackLabel, track } of tracks) {
    const isActive = trackLabel === label;
    track.mode = isActive ? "hidden" : "disabled";
    if (isActive) active = track;
  }
  return active;
}
async function loadCues(video, track, src, generation) {
  let text;
  const parser = import("./vtt-parse-CQDv2XcU.js");
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
  } catch (err) {
    console.warn("[HopePlayer] altyazı yüklenemedi:", src, err);
    video.dispatchEvent(new CustomEvent("hp-internal:subtitle-error", { detail: { src, message: String(err) } }));
    return;
  }
  const { parseVtt, applyCueSettings } = await parser;
  if (generations.get(video) !== generation || typeof VTTCue !== "function") return;
  const { cues, styles, regions } = parseVtt(text);
  parsedCues.set(track, cues);
  trackStyles.set(track, styles);
  for (const c of cues) {
    const cue = new VTTCue(c.start, c.end, c.text);
    if (c.id) cue.id = c.id;
    const region = applyCueSettings(cue, c.settings, regions);
    if (region) cueRegions.set(cue, region);
    track.addCue(cue);
  }
  video.dispatchEvent(new CustomEvent("hp-internal:subtitle-loaded"));
}
const STYLE_SCOPE = ".hp-caption-layer[data-cue-styles]";
const ROWS = 6;
const TOP_GAP_PX = 20;
const GAP_ABOVE_SEEKBAR_PX = 14;
const GAP_ABOVE_SEEKBAR_COMPACT_PX = 6;
const BOTTOM_GAP_MIN_PX = 10;
const DRAG_TAP_THRESHOLD_PX = 3;
const STORAGE_KEY_ROW = "hope-caption-row";
const STORAGE_KEY_SIZE = "hope-caption-font-size";
const STORAGE_KEY_BG_COLOR = "hope-caption-bg-color";
const STORAGE_KEY_TEXT_COLOR = "hope-caption-text-color";
const FONT_SIZE_MULTIPLIER = {
  small: 0.78,
  normal: 1,
  large: 1.35
};
const BG_COLOR_PRESETS = [
  "rgba(0, 0, 0, 0.75)",
  "rgba(0, 0, 0, 0)",
  "rgba(255, 255, 255, 0.85)",
  "rgba(183, 28, 28, 0.8)",
  "rgba(13, 71, 161, 0.8)",
  "rgba(27, 94, 32, 0.8)"
];
const TEXT_COLOR_PRESETS = ["#ffffff", "#000000", "#ffeb3b", "#ff5252", "#18ffff", "#69f0ae"];
function readStoredRow() {
  try {
    const raw = storageGet(STORAGE_KEY_ROW);
    const n = raw === null ? 0 : Number(raw);
    return Number.isFinite(n) && n >= 0 && n < ROWS ? n : 0;
  } catch {
    return 0;
  }
}
function readStoredFontSize() {
  try {
    const raw = storageGet(STORAGE_KEY_SIZE);
    return raw === "small" || raw === "normal" || raw === "large" ? raw : "normal";
  } catch {
    return "normal";
  }
}
function readStoredColor(key, presets) {
  const fallback = presets[0] ?? "";
  try {
    const raw = storageGet(key);
    return raw !== null && presets.includes(raw) ? raw : fallback;
  } catch {
    return fallback;
  }
}
class CaptionRenderer {
  constructor(video, videoArea, seekBarEl, labels) {
    __publicField(this, "layerEl");
    __publicField(this, "bubbleEl");
    __publicField(this, "videoArea");
    __publicField(this, "seekBarEl");
    __publicField(this, "activeTrack", null);
    __publicField(this, "fontSize", readStoredFontSize());
    __publicField(this, "bgColor", readStoredColor(STORAGE_KEY_BG_COLOR, BG_COLOR_PRESETS));
    __publicField(this, "textColor", readStoredColor(STORAGE_KEY_TEXT_COLOR, TEXT_COLOR_PRESETS));
    __publicField(this, "rowIndex", readStoredRow());
    __publicField(this, "dragging", false);
    /** Kontrol çubuğu görünür mü — görünürken altyazı seek bar'ın üstünde, değilken en altta. */
    __publicField(this, "chromeVisible", true);
    __publicField(this, "dragStartClientY", 0);
    __publicField(this, "dragStartBottomPx", 0);
    __publicField(this, "dragMoved", false);
    __publicField(this, "rafId", null);
    __publicField(this, "pendingDeltaPx", 0);
    __publicField(this, "resizeObserver");
    __publicField(this, "video");
    __publicField(this, "styleEl");
    __publicField(this, "styleSource", null);
    __publicField(this, "boxes", []);
    __publicField(this, "timed", false);
    __publicField(this, "adv", null);
    __publicField(this, "advLoading", false);
    __publicField(this, "onCueChange", () => {
      var _a;
      const cues = (_a = this.activeTrack) == null ? void 0 : _a.activeCues;
      for (const b of this.boxes) b.el.remove();
      this.boxes = [];
      this.bubbleEl.textContent = "";
      if (!this.activeTrack || !cues || cues.length === 0) {
        this.bubbleEl.classList.remove("hp-caption-visible");
        this.setTimed(false);
        return;
      }
      const own = isFileTrack(this.activeTrack);
      if (own && !this.adv) this.loadAdvanced();
      if (own && this.adv) {
        this.syncStyles(this.adv);
        const built = this.adv.buildCues(Array.from(cues), this.layerEl, this.bubbleEl);
        this.boxes = built.boxes;
        this.bubbleEl.classList.toggle("hp-caption-visible", built.inBubble > 0);
        this.fitBubble();
        this.layoutBoxes();
        this.setTimed(built.timed);
        return;
      }
      for (let i = 0; i < cues.length; i++) {
        const cue = cues[i];
        if (i > 0) this.bubbleEl.appendChild(document.createElement("br"));
        if (typeof cue.getCueAsHTML === "function") this.bubbleEl.appendChild(cue.getCueAsHTML());
        else this.bubbleEl.appendChild(document.createTextNode(cue.text ?? ""));
      }
      this.bubbleEl.classList.add("hp-caption-visible");
      this.fitBubble();
      this.setTimed(false);
    });
    __publicField(this, "onTimedTick", () => {
      var _a;
      return (_a = this.adv) == null ? void 0 : _a.markTimed(this.layerEl, this.video.currentTime);
    });
    __publicField(this, "onPointerDown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      this.dragging = true;
      this.dragMoved = false;
      this.dragStartClientY = e.clientY;
      this.dragStartBottomPx = this.pxForRow(this.rowIndex);
      this.bubbleEl.setPointerCapture(e.pointerId);
      this.bubbleEl.classList.add("hp-caption-dragging");
      this.bubbleEl.addEventListener("pointermove", this.onPointerMove);
      this.bubbleEl.addEventListener("pointerup", this.onPointerUp);
      this.bubbleEl.addEventListener("pointercancel", this.onPointerUp);
    });
    __publicField(this, "onPointerMove", (e) => {
      if (!this.dragging) return;
      this.pendingDeltaPx = e.clientY - this.dragStartClientY;
      if (Math.abs(this.pendingDeltaPx) > DRAG_TAP_THRESHOLD_PX) this.dragMoved = true;
      if (this.rafId === null) this.rafId = requestAnimationFrame(this.applyPendingDrag);
    });
    __publicField(this, "applyPendingDrag", () => {
      this.rafId = null;
      if (!this.dragging) return;
      const { min, max } = this.bounds();
      const targetBottom = Math.min(max, Math.max(min, this.dragStartBottomPx - this.pendingDeltaPx));
      const translatePx = this.dragStartBottomPx - targetBottom;
      this.bubbleEl.style.transform = `translateX(-50%) translateY(${translatePx}px)`;
    });
    __publicField(this, "onPointerUp", (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.bubbleEl.releasePointerCapture(e.pointerId);
      this.bubbleEl.removeEventListener("pointermove", this.onPointerMove);
      this.bubbleEl.removeEventListener("pointerup", this.onPointerUp);
      this.bubbleEl.removeEventListener("pointercancel", this.onPointerUp);
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.bubbleEl.classList.remove("hp-caption-dragging");
      if (!this.dragMoved) return;
      const { min, max } = this.bounds();
      const finalBottom = Math.min(max, Math.max(min, this.dragStartBottomPx - this.pendingDeltaPx));
      const ratio = max > min ? (finalBottom - min) / (max - min) : 0;
      const snappedIndex = Math.round(ratio * (ROWS - 1));
      this.setRowIndex(snappedIndex, true);
    });
    this.video = video;
    this.videoArea = videoArea;
    this.seekBarEl = seekBarEl;
    this.layerEl = document.createElement("div");
    this.layerEl.className = "hp-caption-layer";
    this.layerEl.setAttribute("part", "caption-layer");
    this.bubbleEl = document.createElement("div");
    this.bubbleEl.className = "hp-caption-bubble";
    this.bubbleEl.setAttribute("part", "caption-bubble");
    this.bubbleEl.setAttribute("role", "note");
    this.bubbleEl.setAttribute("aria-label", labels.captionDragHandle);
    this.bubbleEl.tabIndex = -1;
    this.applyFontSizeVar();
    this.styleEl = document.createElement("style");
    this.layerEl.appendChild(this.styleEl);
    this.applyColorVars();
    this.layerEl.appendChild(this.bubbleEl);
    this.bubbleEl.addEventListener("pointerdown", this.onPointerDown);
    this.resizeObserver = new ResizeObserver(() => {
      this.fitBubble();
      this.recomputePosition();
    });
    this.resizeObserver.observe(this.videoArea);
    this.recomputePosition();
  }
  /** `applyOptions()`'tan — hangi track aktif (ya da null = kapalı). */
  setActiveTrack(track) {
    if (this.activeTrack) this.activeTrack.removeEventListener("cuechange", this.onCueChange);
    this.activeTrack = track;
    if (this.activeTrack) this.activeTrack.addEventListener("cuechange", this.onCueChange);
    this.onCueChange();
  }
  getFontSize() {
    return this.fontSize;
  }
  setFontSize(size) {
    this.fontSize = size;
    this.applyFontSizeVar();
    this.recomputePosition();
    try {
      storageSet(STORAGE_KEY_SIZE, size);
    } catch {
    }
  }
  getBgColor() {
    return this.bgColor;
  }
  setBgColor(color) {
    this.bgColor = color;
    this.applyColorVars();
    try {
      storageSet(STORAGE_KEY_BG_COLOR, color);
    } catch {
    }
  }
  getTextColor() {
    return this.textColor;
  }
  setTextColor(color) {
    this.textColor = color;
    this.applyColorVars();
    try {
      storageSet(STORAGE_KEY_TEXT_COLOR, color);
    } catch {
    }
  }
  /** Ayarlar menüsündeki "Konumu sıfırla". */
  resetPosition() {
    this.setRowIndex(0, true);
  }
  /** Dil sonradan değişince aria-label'ı tazeler. */
  refreshLabels(labels) {
    this.bubbleEl.setAttribute("aria-label", labels.captionDragHandle);
  }
  applyFontSizeVar() {
    var _a;
    const v = String(FONT_SIZE_MULTIPLIER[this.fontSize]);
    this.bubbleEl.style.setProperty("--hp-caption-size-multiplier", v);
    (_a = this.layerEl) == null ? void 0 : _a.style.setProperty("--hp-caption-size-multiplier", v);
  }
  /** Renkler katmana da yazılır (konumlu kutular); kullanıcı seçtiyse yazar stilinin önüne geçer. */
  applyColorVars() {
    for (const el of [this.bubbleEl, this.layerEl]) {
      el.style.setProperty("--hp-caption-bg", this.bgColor);
      el.style.setProperty("--hp-caption-text", this.textColor);
    }
    this.layerEl.toggleAttribute("data-user-bg", this.bgColor !== BG_COLOR_PRESETS[0]);
    this.layerEl.toggleAttribute("data-user-text", this.textColor !== TEXT_COLOR_PRESETS[0]);
  }
  /** WebVTT çizim parçası: dosyadan altyazı açılınca bir kez indirilir, inince yeniden çizilir. */
  loadAdvanced() {
    if (this.advLoading) return;
    this.advLoading = true;
    void import("./advanced-930uU3U-.js").then(
      (m) => {
        this.adv = m;
        m.installCueStyles(this.layerEl);
        this.styleSource = null;
        this.onCueChange();
      },
      () => {
        this.advLoading = false;
      }
    );
  }
  /** Dosyanın STYLE blokları (değişince) güvenli CSS'e çevrilip katmana uygulanır. */
  syncStyles(adv) {
    const blocks = this.activeTrack && isFileTrack(this.activeTrack) ? trackStyleBlocks(this.activeTrack) : [];
    if (blocks === this.styleSource) return;
    this.styleSource = blocks;
    const { css, rootBackground } = adv.compileCueStyles(blocks, STYLE_SCOPE);
    this.styleEl.textContent = css;
    this.layerEl.toggleAttribute("data-cue-styles", !!css);
    this.layerEl.toggleAttribute("data-cue-bg", rootBackground);
  }
  /** text-wrap: balance satırları kısaltır ama kutu geniş kalır: kutu en uzun satıra daralır. */
  fitBubble() {
    const b = this.bubbleEl;
    b.style.width = "";
    if (!b.classList.contains("hp-caption-visible")) return;
    const range = document.createRange();
    range.selectNodeContents(b);
    let line = 0;
    for (const r of range.getClientRects()) line = Math.max(line, r.width);
    const cs = getComputedStyle(b);
    const inner = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const gap = inner - Math.ceil(line) - 1;
    if (line > 0 && gap > 0) b.style.width = `${b.offsetWidth - gap}px`;
  }
  /** Karaoke zaman damgaları: oynarken geçen / gelen parçalar işaretlenir. */
  setTimed(on) {
    if (on !== this.timed) {
      this.timed = on;
      if (on) this.video.addEventListener("timeupdate", this.onTimedTick);
      else this.video.removeEventListener("timeupdate", this.onTimedTick);
    }
    if (on) this.onTimedTick();
  }
  /** Konumlu kutular videonun görüntü alanına (letterbox hariç) yerleşir, seek bar'ın üstüne taşmaz. */
  layoutBoxes() {
    if (!this.boxes.length || !this.adv) return;
    const layer = this.layerEl.getBoundingClientRect();
    const v = this.video.getBoundingClientRect();
    let { width, height } = v;
    const vw = this.video.videoWidth;
    const vh = this.video.videoHeight;
    if (vw && vh && width && height) {
      const scale = Math.min(width / vw, height / vh);
      width = vw * scale;
      height = vh * scale;
    }
    const rect = { left: v.left - layer.left + (v.width - width) / 2, top: v.top - layer.top + (v.height - height) / 2, width, height };
    this.adv.layoutBoxes(this.boxes, rect, layer.height - this.bounds().min);
  }
  bounds() {
    const areaRect = this.videoArea.getBoundingClientRect();
    const seekRect = this.seekBarEl.getBoundingClientRect();
    const bubbleHeight = this.bubbleEl.getBoundingClientRect().height || 32;
    const topMargin = bubbleHeight + TOP_GAP_PX;
    const bottomGap = Math.max(BOTTOM_GAP_MIN_PX, Math.round(areaRect.height * 0.04));
    const min = this.chromeVisible && seekRect.height > 0 ? Math.max(0, Math.round(areaRect.bottom - seekRect.top + (this.videoArea.hasAttribute("data-compact") ? GAP_ABOVE_SEEKBAR_COMPACT_PX : GAP_ABOVE_SEEKBAR_PX))) : bottomGap;
    const max = Math.max(min, Math.round(areaRect.height - topMargin));
    return { min, max };
  }
  pxForRow(rowIndex) {
    const { min, max } = this.bounds();
    const ratio = rowIndex / (ROWS - 1);
    return Math.round(min + ratio * (max - min));
  }
  /**
   * Balonun EKRANDA şu an durduğu konum (bottom, px): yazılı `bottom` + o anki transform'un dikey kayması.
   * Sürükleme her karede bir kez çiziliyor — hızlı fırlatmada son hareket çizilmeden bırakılınca, son fare konumundan
   * başlayan animasyon balonu önce oraya ışınlıyordu (zıplama). Süren bir kayma animasyonunun ortası da böyle okunur.
   */
  visualBottomPx() {
    const bottom = parseFloat(this.bubbleEl.style.bottom || "0");
    try {
      const transform = getComputedStyle(this.bubbleEl).transform;
      if (!transform || transform === "none") return bottom;
      return bottom - new DOMMatrixReadOnly(transform).m42;
    } catch {
      return bottom;
    }
  }
  /** FLIP: bottom anında yazılır, yalnızca transform animasyonlanır — bottom'u animasyonlamak bırakınca zıplatıyordu. */
  setRowIndex(rowIndex, animate) {
    this.rowIndex = Math.min(ROWS - 1, Math.max(0, rowIndex));
    const targetPx = this.pxForRow(this.rowIndex);
    const prevPx = this.visualBottomPx();
    if (animate && Math.abs(prevPx - targetPx) > 0.5) {
      this.bubbleEl.classList.add("hp-caption-no-transition");
      this.bubbleEl.style.bottom = `${targetPx}px`;
      this.bubbleEl.style.transform = `translateX(-50%) translateY(${targetPx - prevPx}px)`;
      void this.bubbleEl.offsetHeight;
      this.bubbleEl.classList.remove("hp-caption-no-transition");
      this.bubbleEl.style.transform = "translateX(-50%)";
    } else {
      this.bubbleEl.classList.add("hp-caption-no-transition");
      this.bubbleEl.style.transform = "translateX(-50%)";
      this.bubbleEl.style.bottom = `${targetPx}px`;
      void this.bubbleEl.offsetHeight;
      this.bubbleEl.classList.remove("hp-caption-no-transition");
    }
    try {
      storageSet(STORAGE_KEY_ROW, String(this.rowIndex));
    } catch {
    }
  }
  /** Boyut değişimi (ör. fullscreen'e giriş) sonrası AYNI satıra, YENİ sınırlara göre yeniden konumlan — animasyonsuz (boyut değişimi anlık olmalı). */
  /** HopePlayerElement.setChromeOpacity'den — kontroller açılıp kapanınca balon yumuşakça yukarı/aşağı kayar (satır korunur). */
  setChromeVisible(visible) {
    if (visible === this.chromeVisible) return;
    this.chromeVisible = visible;
    if (!this.dragging) this.setRowIndex(this.rowIndex, true);
    this.layoutBoxes();
  }
  recomputePosition() {
    this.layoutBoxes();
    if (this.dragging) return;
    this.setRowIndex(this.rowIndex, false);
  }
  destroy() {
    if (this.activeTrack) this.activeTrack.removeEventListener("cuechange", this.onCueChange);
    this.setTimed(false);
    this.resizeObserver.disconnect();
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.bubbleEl.removeEventListener("pointerdown", this.onPointerDown);
  }
}
__publicField(CaptionRenderer, "BG_COLOR_PRESETS", BG_COLOR_PRESETS);
__publicField(CaptionRenderer, "TEXT_COLOR_PRESETS", TEXT_COLOR_PRESETS);
class MiniProgress {
  constructor(video) {
    __publicField(this, "el");
    __publicField(this, "bufferedEl");
    __publicField(this, "playedEl");
    __publicField(this, "visible", false);
    __publicField(this, "rafId", null);
    __publicField(this, "smooth");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "sync", () => {
      this.render();
      if (this.visible && !this.video.paused) this.start();
      else this.stop();
    });
    /** Döngü çalışırken olay çizimi gereksiz. */
    __publicField(this, "renderIdle", () => {
      if (this.rafId === null) this.render();
    });
    __publicField(this, "render", () => {
      const duration = this.video.duration;
      const hasDuration = Number.isFinite(duration) && duration > 0;
      this.el.toggleAttribute("data-disabled", !hasDuration);
      if (!this.visible || !hasDuration) return;
      this.playedEl.style.transform = `scaleX(${Math.min(1, this.smooth.get() / duration)})`;
      const { buffered } = this.video;
      let end = 0;
      for (let i = 0; i < buffered.length; i++) {
        if (buffered.start(i) <= this.video.currentTime) end = Math.max(end, buffered.end(i));
      }
      this.bufferedEl.style.transform = `scaleX(${Math.min(1, end / duration)})`;
    });
    this.video = video;
    this.smooth = new SmoothTime(video);
    this.el = document.createElement("div");
    this.el.className = "hp-mini-progress";
    this.el.setAttribute("part", "mini-progress");
    this.el.setAttribute("aria-hidden", "true");
    this.bufferedEl = document.createElement("div");
    this.bufferedEl.className = "hp-mini-progress-fill hp-mini-progress-buffered";
    this.playedEl = document.createElement("div");
    this.playedEl.className = "hp-mini-progress-fill hp-mini-progress-played";
    this.el.append(this.bufferedEl, this.playedEl);
    const o = { signal: this.abort.signal };
    video.addEventListener("play", this.sync, o);
    video.addEventListener("pause", this.sync, o);
    video.addEventListener("timeupdate", this.renderIdle, o);
    video.addEventListener("progress", this.renderIdle, o);
    video.addEventListener("durationchange", this.renderIdle, o);
  }
  setVisible(visible) {
    if (visible === this.visible) return;
    this.visible = visible;
    this.el.toggleAttribute("data-visible", visible);
    this.sync();
  }
  destroy() {
    this.stop();
    this.smooth.destroy();
    this.abort.abort();
    this.el.remove();
  }
  start() {
    if (this.rafId !== null) return;
    const tick = () => {
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }
  stop() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }
}
const ACCUMULATE_WINDOW_MS = 1e3;
const HIDE_AFTER_MS = 800;
const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 5.3a1.2 1.2 0 0 1 1.7 0l5.8 5.8a1.2 1.2 0 0 1 0 1.8l-5.8 5.8a1.2 1.2 0 0 1-1.7-1.7l4.9-5-4.9-5a1.2 1.2 0 0 1 0-1.7z"/></svg>';
class SeekFeedback {
  constructor(labels) {
    __publicField(this, "el");
    __publicField(this, "valueEl");
    __publicField(this, "unitEl");
    __publicField(this, "liveEl");
    __publicField(this, "total", 0);
    __publicField(this, "lastAt", 0);
    __publicField(this, "hideTimer", null);
    this.labels = labels;
    this.el = document.createElement("div");
    this.el.className = "hp-seek-fb";
    this.el.setAttribute("part", "seek-feedback");
    const chevrons = document.createElement("span");
    chevrons.className = "hp-seek-fb-chevrons";
    chevrons.innerHTML = CHEVRON.repeat(3);
    const value = document.createElement("span");
    value.className = "hp-seek-fb-value";
    this.valueEl = document.createElement("span");
    this.valueEl.className = "hp-seek-fb-num";
    this.unitEl = document.createElement("span");
    this.unitEl.className = "hp-seek-fb-unit";
    value.append(this.valueEl, this.unitEl);
    this.liveEl = document.createElement("span");
    this.liveEl.className = "hp-sr-only";
    this.liveEl.setAttribute("aria-live", "polite");
    this.el.append(chevrons, value, this.liveEl);
  }
  /** `delta` saniye sarıldı (negatif = geri). */
  show(delta) {
    if (!delta) return;
    const now = Date.now();
    const sameDirection = Math.sign(delta) === Math.sign(this.total);
    this.total = sameDirection && now - this.lastAt < ACCUMULATE_WINDOW_MS ? this.total + delta : delta;
    this.lastAt = now;
    const seconds = Math.round(Math.abs(this.total) * 10) / 10;
    const forward = this.total > 0;
    this.el.dataset.side = forward ? "forward" : "back";
    this.valueEl.textContent = `${forward ? "+" : "−"}${seconds}`;
    this.unitEl.textContent = this.labels.secondsShort;
    this.liveEl.textContent = (forward ? this.labels.skipForward : this.labels.skipBack)(seconds);
    this.valueEl.classList.remove("hp-seek-fb-bump");
    void this.valueEl.offsetWidth;
    this.valueEl.classList.add("hp-seek-fb-bump");
    this.el.setAttribute("data-visible", "");
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      this.el.removeAttribute("data-visible");
      this.total = 0;
    }, HIDE_AFTER_MS);
  }
  destroy() {
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.el.remove();
  }
}
class ContextMenu {
  constructor(container) {
    __publicField(this, "el");
    __publicField(this, "open", false);
    __publicField(this, "ac", null);
    __publicField(this, "close", () => {
      var _a;
      if (!this.open) return;
      this.open = false;
      this.el.removeAttribute("data-open");
      (_a = this.ac) == null ? void 0 : _a.abort();
      this.ac = null;
    });
    __publicField(this, "onOutside", (e) => {
      if (!e.composedPath().includes(this.el)) this.close();
    });
    __publicField(this, "onKeyDown", (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      this.close();
    });
    this.container = container;
    this.el = document.createElement("div");
    this.el.className = "hp-context-menu";
    this.el.setAttribute("part", "context-menu");
    this.el.setAttribute("role", "menu");
    this.el.addEventListener("contextmenu", (e) => e.preventDefault());
    container.appendChild(this.el);
  }
  get isOpen() {
    return this.open;
  }
  /** `clientX/Y` ekran koordinatı — menü player'ın içinde kalacak şekilde kaydırılır. */
  show(clientX, clientY, items) {
    var _a, _b;
    this.el.replaceChildren(
      ...items.map((item) => {
        const row = document.createElement(item.onSelect ? "button" : "div");
        row.className = "hp-context-menu-item";
        if (item.onSelect) {
          row.type = "button";
          row.setAttribute("role", "menuitem");
          row.addEventListener("click", () => {
            this.close();
            item.onSelect();
          });
        } else {
          row.setAttribute("data-info", "");
        }
        const label = document.createElement("span");
        label.textContent = item.label;
        row.appendChild(label);
        if (item.meta) {
          const meta = document.createElement("span");
          meta.className = "hp-context-menu-meta";
          meta.textContent = item.meta;
          row.appendChild(meta);
        }
        return row;
      })
    );
    this.el.setAttribute("data-open", "");
    this.open = true;
    const area = this.container.getBoundingClientRect();
    const { width, height } = this.el.getBoundingClientRect();
    const x = Math.max(4, Math.min(clientX - area.left, area.width - width - 4));
    const y = Math.max(4, Math.min(clientY - area.top, area.height - height - 4));
    this.el.style.left = `${x}px`;
    this.el.style.top = `${y}px`;
    (_a = this.el.querySelector("button")) == null ? void 0 : _a.focus({ preventScroll: true });
    const doc = this.el.ownerDocument;
    const win = doc.defaultView ?? window;
    (_b = this.ac) == null ? void 0 : _b.abort();
    const signal = (this.ac = new AbortController()).signal;
    doc.addEventListener("pointerdown", this.onOutside, { capture: true, signal });
    doc.addEventListener("keydown", this.onKeyDown, { capture: true, signal });
    win.addEventListener("blur", this.close, { signal });
    win.addEventListener("resize", this.close, { signal });
    win.addEventListener("scroll", this.close, { capture: true, signal });
  }
  destroy() {
    this.close();
    this.el.remove();
  }
}
const REPEAT_WINDOW_MS = 3e3;
const MAX_ENTRIES = 200;
class ErrorLog {
  constructor() {
    __publicField(this, "list", []);
    /** Kayıt eklenince / temizlenince (açık panel canlı güncellenir). */
    __publicField(this, "onChange", null);
  }
  get entries() {
    return this.list;
  }
  add(entry) {
    var _a, _b;
    const now = Date.now();
    const last = this.list[this.list.length - 1];
    if (last && now - last.time < REPEAT_WINDOW_MS && last.source === entry.source && last.message === entry.message && JSON.stringify(last.details ?? {}) === JSON.stringify(entry.details ?? {})) {
      last.count = (last.count ?? 1) + 1;
      last.time = now;
      (_a = this.onChange) == null ? void 0 : _a.call(this);
      return;
    }
    this.list.push({ time: now, ...entry });
    if (this.list.length > MAX_ENTRIES) this.list.splice(0, this.list.length - MAX_ENTRIES);
    (_b = this.onChange) == null ? void 0 : _b.call(this);
  }
  clear() {
    var _a;
    this.list.length = 0;
    (_a = this.onChange) == null ? void 0 : _a.call(this);
  }
  /** Destek ekibine yapıştırılabilir düz metin. */
  toText() {
    return this.list.map((e) => {
      const details = Object.entries(e.details ?? {}).filter(([, v]) => v !== void 0 && v !== "").map(([k, v]) => `${k}=${v}`).join(" ");
      const repeat = e.count && e.count > 1 ? ` (x${e.count})` : "";
      return `${new Date(e.time).toISOString()} [${e.source}]${e.fatal ? " [fatal]" : ""} ${e.message}${repeat}${details ? ` | ${details}` : ""}`;
    }).join("\n");
  }
}
const iconFontFaceCss = `/* OTOMATİK ÜRETİLDİ — elle düzenlemeyin. document.head'e enjekte edilir (bkz. injectIconFont.ts) — Shadow DOM içinde @font-face çalışmıyor (crbug.com/41085401). */
@font-face {
    font-family: "hope-icons";
    src: url("data:font/woff2;base64,d09GMgABAAAAAAw4AAsAAAAAJFwAAAvoAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACFFgq3fLAbATYCJANcCzAABCAFhC4H\\
gh8bhx8z0lFOCoxMtTjI5N5Z3L/ESmg8uxHii47BGMEq/rSs0sIVDhq6OKyN+Q2iolujx12ERXwNIoJqrf+yBhZmH4L+RB4ZDgiF\\
PvXDHzsiYfsI9G5OM+naABoQpwM+IM+7uGvL46tIPkn5wVA5e0B7taa7Ce9+1MFeCowSSB1M513R2MQmtiAsCUu649upd7PfQHaB\\
Om1IRSkJtFBBAhUjDa0zF6ieU2p3jp1oey7WE9XfJ0pVlP38nGmZhvSGasId64EzTf4/SH9zhJgepPQPUU0SSGBWwEIBoZswE/Zc\\
jfE7htu/x1nBMnAjVoG++nkuApXZ5suWLl+7VdfZQ0bDmALtHUTF4+ypEobGIUBRUDw0hBrvfuOXeFlJLI3jWOE99v+NepxMmaPH\\
tfH4suTDJA3Gh+0PzYw/LKxOANvOUCLH9I4Fxf3iiJvygJvukYoVUViLWy4EabDdJnFQtzdHyOQK5eG/8OoamiotHTp16dajV59+\\
AwYNETW0aAfECGQOkVggSCAjgZwEChIoSaBGAnUSaJBAkwQqEmiRQAcJdJJAFwl0k0APCfSSQB8J9JPAAAkMkioYAsPOPmbiaaq/\\
ab0P+QdeRKbUNPYQNmCAkB7t44NJCh3kCqt0njt1ZaqSUk4slUqOYhubgmT9SehcyBwlOAlyxtuE7e+fSxgYPrtUJ3lKpRXntBWg\\
MjCZiSIzpoTgRi7bMDkUOmMe1HmFQuuNGanYKBBw9wOL7fdV4PZ3hO7vAX8///83Gfh9rONrmPX3OMXI9ATG8hoe0mpuK/CJoltI\\
Ya++LhX4eoLaEVl90TMBQa5au6VJvGkPvjDVVoeL5GTMmJU9qwUi0ISquLyaDuTp5mkCi4tAY2TTeFIpIUNkoKHiLuCu4S7TIKte\\
vBtmYqAEhCRDB2T9JAwVcgIqDxskIXtkYKBBkOZD5dAWE+o5pQyg6RMRXBwYEBXqN6WsrjAoKtQLSR7hJNohikpiQNwIXh8egTF8\\
JmIvLWmdRGpxANDDeiypyTQQQgRKWKXwLAQhEPvmhB9O52t8Bzy83TTIEvXN5v0dj1yACV1HayVlrrqo9vWooxYaYDXl3seEzNcs\\
S3G8lH1Ym0+TKkw7dXoimPd2pTHKLXQGgZuGmjfEHK1FpnuHYazDEXh0jt2SQBBR8oUpNxClaQGnwZimAplbrSufIC3pMYJYT5Dx\\
EyTpJ35EIRrblfeKoO2xaN0r8b2CFv0QEa3/lY8zLJOC1uPix7GgHzOiIa3MaQ2maXCBZrQOtUPjUHbw0DrT/Wl/dz69bxQuUUwZ\\
HoRZsafRmJM6H9/f1zeXssUwJlPuTEbCwODgYmqKc02YMj1N06opGk1sb4/JjJJGo18u8d6DesTzVod88zFkqjZwBrRur0ZNO5ZG\\
k5eVRa1wB8GRYR48vT0e2wfPufvUeiTqPLdfOGpKzwpMiEVYRCQ1zBeOaH4MqBfemFYF6xldptr8JaQ+v0y0SIYKX5hIrRdWWYT0\\
9hw8KhXpU2a4DUOkxoY0pNQPZWijV/9KpJSHPle9i6GMSvkn2PrwJ5GU9hEQhmgbRC9gEPNx00vuIEBHxzmiM3x6OJBaeerUdaAT\\
OLHh06UArizoZjbHWmJq1fFB5+M1qSrOoqpfolZ86tO7aGTHEg3TaNA3MBpz4cCBhQMWy5cxa8yd6iWaJSGnFm3nXEdO26eLqmud\\
EtRsGoy54uzNNPV25Fy/xZnXqMdQSDI1diSycxYSIpmFszt4ew0jc7Yg2sg18Q4bZ6QhohmLzcE3WRj6+hVIcpiKEMvNSJryjtwy\\
YM2dNpvDAOdsN/+htUjGcE52PoZGUMnwmzi59KkLEc3UwcRSaJGILhE3fREkge1GD0YJSW4ZWFz1++/ALOuCMoaz8TybfUEICYZj\\
ed7GMcQf/8VUIJJ3Mnod+BkGDD2J3/6LKcMS5UC535FxkBxuP3g5oqliO0L2YopGEU0PVkf6wp1fvzBVfsNJu0n1YjRtrMZN7aCb\\
tlktjXNTR70mwx/0VaU95dUFdMABs7ZWDO93MLm6jVoxd3YauQfE1aF8oLJSjOgVfs3sDrFV7HCyHEPLkMgqQiTFcMVNDpfV5bDZ\\
OYZQIvEUARDgoQYsAuiEGD4XiZCMPhGnmNS+0v1oFBZESoLh7DZi0rR4jSkSia6NydNsFW//WnXdmq3tPBRQfdCitihqpG+k4aX3\\
NfeDeAifhp7lzTY9RUFEKQw2M88aDEQhy4zST9QzRNo22GKKgDhBFbObjtzHdx8fsHK5NgxguAcHIEzAsgaOggpLgLkLLU18sw6R\\
wwo5VI4EuW1H7sLch2wLk0spiDEWpi1HlAwm6RHEG3zsful51teAx32JS9ifl+4P3PC5wOOGwYPv8wdqOrg3p7yhddKiA+eTzx9Y\\
NKm1oTwnNvgW46UXQVylkOsmKrWT5IqIqHuJDwHXteK4Mlkudw/SOuXJgshquDklYSQONqjFIhmlZxHv8e7v76s1UjhOGWt9+3vE\\
6+ERq6dkIjF4fk4YFhmu0zk+HEiSSnfmCYWK80YCF2a96/IKcbYmSK8Vart8UgEen9EfIU8y31/glkdEoIxxQdnZDwm1+qAadow3\\
ZHdWKmE8rxDSsN1lUp64DzpduITWRlf8JwlbDkWqrNLSlhavx9XZ6fJ4W1pKS7NUIrGYtRtQVBtTYioxWkwW/75Yx8cUcEZS6nA/\\
/+Ja/xLKlOCNWgz8vX2DZKeLr2SXPW7qogZ6hvUm9xi2qto/uX+JT1sTxv0oWdD16MP1fS2S1daM1X/Xrev6UIK0R27toagNX87F\\
zGD4t3AK4qNcqoAKaa2JFSRhsiEwQi4Q2IFf/6FrXd3fqzPWrZa07Lv+4VHXgpIf4xKsp8W/3J/aVVsNe8jewy4PpLqaHpdlXyk+\\
LRvk61aTCmxBoWEZWsGxL0kLiOt2GbyXZIgVyEFzeYkkAWtjuC4cBgfqaxMCXhGvAxIkr4lX495IIlvJmwD//uNydV8ZvtJ9xUB4\\
/7EJRYjM/3qcN+A2cSvAe2ivQdFHJFQlJ3u0Kes/TJ5iNvmSwgxTAcl4VzHJZzZNmfyBT9d6kpNVQhTYn7H0H5g3PSgoLY8eMIO5\\
K2+sSA1JrZhZNFFmCCZCSCgmMM5AAPcODwTnxnMsRAPcvOrg8pEj+w+orMzTaIKoxPHKi740A/qPHLl8/a36hnl8SpRAEJXCz2uo\\
v5W5IAMA3+GEDcvhiNhkauyAIUPemDSFH2s9hnphrrw+kO4yLily0eBLAD73bCixsGYzaylp2KEsVyIcN+idLkm9xOXUG3AcZS/R\\
nkY8kuJcYhdHRbpJinOL3RwVLtFuwykFp7NBaNNxCgrUwOQnAEGH/38AgP8H9hObAIDf780DALYPy7evx9rtF2O1Cx/HRtof7Smu\\
2z+IPfZ3o97+R+zM1t7A1gHtI/YCe7cp2wvjm9w/L3mO6B3yg8Vvr5LBJOIMGn77o74YrxgRbH7k70Pf7vz/rwIzcHfC/s7NttpH\\
7Oe4Eg3PIoL/gXnE1f16c/9fgzZm1o4EhmMhQh1cZSTTHmhUj8+7Q4KJo7BM/YCBywO+F3QLw3EotUyAmspsqEyTu6+WfseciqIp\\
DPxnjwHIdHkecgPe1S0MP4DSkI+hZsDPUNnu1wdqmRjFJ7mDb5FJ35cFg6QEwYN8F21MTjdzds6tWCeQYJCc85bzXi9vZtm1XebZ\\
lV4gA0R2rsu8gWhTNeurWbOOn/7SU+R5qFgHvP4iRtS7VsUCBVJYZ7bit1ZCtduaO3Nk0HLprglxzhkYkM7+sAPniq3ijY/JnOME\\
mznL5VhIQ4j35CJ7axsgMpN+EmndSqahro2XTA3z8wpeAkr0vhmOLPIoooxa1KMRzaiiFR3RGV3RHT3RG33RHwMxGEMxHCPqh05J\\
x3B4iIfUfGQiiAbpLJ73PJ6E+HvnlNkKk0fI6Y90lhWe8jVEjQJAHshAHvdHvG92Vi63dIYXuJ/3Q4vCaT/Vz+o43Cs9Ztao6Lme\\
DALXeqZ1/xO2KDjfzLILkm7sciCN0rrdbi/gMoOvrdSbQxLy7m6bZ14M0iU/Rwr9hwEAAAA=") format("woff2");
    font-weight: normal;
    font-style: normal;
    font-display: block;
}
`;
const STYLE_ID = "hope-player-icon-font";
function injectIconFont() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = iconFontFaceCss;
  document.head.appendChild(style);
}
const cssById = /* @__PURE__ */ new Map();
const sheets = /* @__PURE__ */ new Map();
const adopted = /* @__PURE__ */ new WeakMap();
function canAdopt(root) {
  return root.ownerDocument === document && "adoptedStyleSheets" in root && typeof CSSStyleSheet === "function" && "replaceSync" in CSSStyleSheet.prototype;
}
function sharedSheet(id, css) {
  let sheet = sheets.get(id);
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    sheets.set(id, sheet);
  }
  return sheet;
}
function hasStyle(parent, id) {
  var _a;
  return !!((_a = adopted.get(parent)) == null ? void 0 : _a.has(id)) || !!parent.querySelector(`style[data-hp-style="${id}"]`);
}
function addStyle(parent, id, css) {
  cssById.set(id, css);
  if (hasStyle(parent, id)) return;
  if ("host" in parent && canAdopt(parent)) {
    try {
      const root = parent;
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sharedSheet(id, css)];
      const ids = adopted.get(root) ?? /* @__PURE__ */ new Set();
      ids.add(id);
      adopted.set(root, ids);
      return;
    } catch {
    }
  }
  const style = (parent.ownerDocument ?? document).createElement("style");
  style.setAttribute("data-hp-style", id);
  style.textContent = css;
  parent.appendChild(style);
}
function adoptRootStyle(root, css) {
  addStyle(root, "hp-root", css);
}
function adoptStyle(el, id, css) {
  const root = el.getRootNode();
  const parent = "host" in root ? root : root.head;
  if (parent) addStyle(parent, id, css);
}
function copyAdoptedStyles(from, to) {
  const ids = new Set(adopted.get(from));
  for (const style of Array.from(from.querySelectorAll("style[data-hp-style]"))) ids.add(style.getAttribute("data-hp-style"));
  ids.delete("hp-root");
  for (const id of ids) {
    const css = cssById.get(id);
    if (css !== void 0) addStyle(to, id, css);
  }
}
function createStore(init) {
  let state2 = init;
  const subs = /* @__PURE__ */ new Set();
  return {
    get: () => state2,
    set(patch) {
      let changed = false;
      for (const k in patch) {
        if (!Object.is(patch[k], state2[k])) {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      state2 = { ...state2, ...patch };
      for (const fn of Array.from(subs)) fn();
    },
    select(pick, fn, signal) {
      let last = pick(state2);
      const run = () => {
        const v = pick(state2);
        if (Object.is(v, last)) return;
        const prev = last;
        last = v;
        fn(v, prev);
      };
      subs.add(run);
      signal == null ? void 0 : signal.addEventListener("abort", () => subs.delete(run), { once: true });
    }
  };
}
function createPlayerStore() {
  return createStore({ chromeVisible: true, loading: false, pointerOverControls: false, chromeHolds: 0, chromeBlock: null, adBlocking: false });
}
function keepChromeVisible(s, f) {
  return f.audioMode || f.paused || s.loading || s.pointerOverControls || f.settingsOpen || s.chromeHolds > 0;
}
const TOUCH_AUTO_HIDE_DELAY_MS = 3e3;
function autoHideDelay(pointer, delayMs) {
  return pointer === "mouse" ? delayMs : Math.max(delayMs, TOUCH_AUTO_HIDE_DELAY_MS);
}
function blockMode(blockers) {
  let mode = null;
  for (const m of blockers) {
    if (m === "hidden") return "hidden";
    mode = "reduced";
  }
  return mode;
}
class ChromeController {
  constructor(ctx) {
    __publicField(this, "hideTimer", null);
    __publicField(this, "cursorTimer", null);
    // Değer: 'hidden' (tamamen gizle — countdown/geo) ya da 'reduced' (yalnızca oynat/duraklat + ses — ads).
    __publicField(this, "blockers", /* @__PURE__ */ new Map());
    __publicField(this, "holds", /* @__PURE__ */ new Set());
    /** Göster ve (oynuyorsa) gecikmeyle gizle. */
    __publicField(this, "scheduleAutoHide", () => {
      this.show();
      if (this.hideTimer) clearTimeout(this.hideTimer);
      const { ctx } = this;
      if (ctx.video.paused || ctx.store.get().loading) return;
      if (ctx.audioMode()) return;
      this.hideTimer = setTimeout(() => {
        if (keepChromeVisible(ctx.store.get(), { paused: ctx.video.paused, audioMode: ctx.audioMode(), settingsOpen: ctx.settingsOpen() })) return;
        this.setVisible(false);
      }, autoHideDelay(ctx.pointerType(), ctx.autoHideDelayMs()));
    });
    __publicField(this, "onPointerMove", (e) => {
      if (e.pointerType !== "mouse") {
        if (this.visible) this.scheduleAutoHide();
        return;
      }
      this.ctx.store.set({ pointerOverControls: e.composedPath().includes(this.ctx.chromeEl) });
      this.scheduleAutoHide();
      this.scheduleCursorHide();
    });
    __publicField(this, "onPointerLeave", (e) => {
      if (e.pointerType !== "mouse") return;
      this.ctx.store.set({ pointerOverControls: false });
      this.scheduleAutoHide();
      this.showCursor();
    });
    this.ctx = ctx;
    ctx.store.select(
      (s) => s.chromeVisible,
      (visible) => {
        ctx.host.dispatchEvent(new CustomEvent("hp:controls", { detail: { visible } }));
        ctx.videoArea.toggleAttribute("data-chrome-hidden", !visible);
        ctx.onVisibleChange(visible);
      }
    );
  }
  get visible() {
    return this.ctx.store.get().chromeVisible;
  }
  get blocked() {
    return this.blockers.size > 0;
  }
  get fullyHidden() {
    return this.ctx.store.get().chromeBlock === "hidden";
  }
  /** Reklam kontrolleri engelliyor (isAdPlaying). */
  get adBlocking() {
    return this.blockers.has("ads");
  }
  /** Kontrollerin görünürlüğünün tek giriş noktası. */
  setVisible(visible) {
    this.ctx.chromeEl.style.opacity = visible ? "1" : "0";
    this.ctx.store.set({ chromeVisible: visible });
    this.updateMiniProgress();
  }
  show() {
    this.setVisible(true);
  }
  cancelAutoHide() {
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = null;
  }
  /** Dar player'da boş alana dokunuş: açık ve oynuyorsa gizle, değilse göster (gizleme sayacıyla). */
  toggleFromTap() {
    if (this.visible && !this.ctx.video.paused) {
      if (this.hideTimer) clearTimeout(this.hideTimer);
      this.setVisible(false);
    } else {
      this.scheduleAutoHide();
    }
  }
  /** Açık panel (klip seçici, notlar…) varken kontroller otomatik gizlenmez. */
  hold(key, hold) {
    if (hold) {
      this.holds.add(key);
      this.ctx.store.set({ chromeHolds: this.holds.size });
      this.cancelAutoHide();
      if (!this.blocked) this.show();
    } else if (this.holds.delete(key)) {
      this.ctx.store.set({ chromeHolds: this.holds.size });
      this.scheduleAutoHide();
    }
  }
  /** Yükleme halkası açılınca kontroller görünür kalır; kapanınca normal otomatik gizleme sürer. */
  setLoading(loading2) {
    this.ctx.store.set({ loading: loading2 });
    if (loading2) {
      this.cancelAutoHide();
      if (!this.fullyHidden) this.show();
    } else if (!this.ctx.video.paused && !this.blocked) {
      this.scheduleAutoHide();
    }
  }
  /**
   * Eklenti (ads/countdown/geo) kontrolleri kendi key'iyle gizler; unblock aynı key'le açar.
   * 'reduced' (ads): yalnızca oynat/duraklat + ses kalır. Merkez buton her modda gizli.
   */
  block(key, mode = "hidden") {
    const { ctx } = this;
    const adStart = key === "ads" && !this.blockers.has("ads");
    this.blockers.set(key, mode);
    this.syncBlock();
    if (adStart) ctx.onAdPhase();
    this.updateMiniProgress();
    if (this.hideTimer) clearTimeout(this.hideTimer);
    ctx.setCenterPlay(false);
    if (this.fullyHidden) {
      this.setVisible(false);
      ctx.chromeEl.style.pointerEvents = "none";
    } else {
      this.setVisible(true);
    }
    ctx.setAdMode(this.blockers.get("ads") === "reduced");
  }
  /** Engelleyen eklenti işini bitirince çağırır — başka bir engelleyici hâlâ varsa kontroller açılmaz. */
  unblock(key) {
    const { ctx } = this;
    const adEnd = key === "ads" && this.blockers.has("ads");
    this.blockers.delete(key);
    this.syncBlock();
    if (adEnd) ctx.onAdPhase();
    this.updateMiniProgress();
    ctx.setAdMode(this.blockers.get("ads") === "reduced");
    if (this.blocked) {
      if (this.fullyHidden) {
        this.setVisible(false);
        ctx.chromeEl.style.pointerEvents = "none";
      } else {
        this.setVisible(true);
        ctx.chromeEl.style.pointerEvents = "";
      }
      return;
    }
    ctx.chromeEl.style.pointerEvents = "";
    if (ctx.video.paused) {
      ctx.setCenterPlay(true);
      this.show();
    } else {
      this.scheduleAutoHide();
    }
  }
  syncBlock() {
    this.ctx.store.set({ chromeBlock: blockMode(this.blockers.values()), adBlocking: this.blockers.has("ads") });
  }
  /** İnce ilerleme çizgisi: yalnızca kontroller gizliyken; reklam / giriş ekranı (engelli) sırasında değil. */
  updateMiniProgress() {
    this.ctx.setMiniProgress(!this.visible && !this.blocked);
  }
  /** Fare kıpırdadı: imleci göster, hareketsiz kalırsa gizlemek için sayacı yeniden kur (tailwind.css `:host([data-cursor-hidden])`). */
  scheduleCursorHide() {
    this.showCursor();
    const delay = this.ctx.cursorHideDelayMs();
    if (delay === null) return;
    this.cursorTimer = setTimeout(() => {
      this.cursorTimer = null;
      if (this.ctx.video.paused || this.ctx.store.get().pointerOverControls || this.ctx.settingsOpen()) return;
      this.ctx.host.setAttribute("data-cursor-hidden", "");
    }, delay);
  }
  showCursor() {
    if (this.cursorTimer) clearTimeout(this.cursorTimer);
    this.cursorTimer = null;
    this.ctx.host.removeAttribute("data-cursor-hidden");
  }
  /** Sayfadan çıkarken zamanlayıcılar. */
  stop() {
    this.showCursor();
    if (this.hideTimer) clearTimeout(this.hideTimer);
  }
}
class CenterPlay {
  constructor(ctx) {
    __publicField(this, "el");
    __publicField(this, "flashEl");
    __publicField(this, "observer");
    this.ctx = ctx;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("part", "center-play-button");
    btn.setAttribute("aria-label", ctx.label);
    btn.className = "hp-center-play hp:absolute hp:inset-0 hp:flex hp:items-center hp:justify-center hp:bg-transparent hp:border-0 hp:cursor-pointer hp:text-on-surface hp:transition-opacity";
    const chip = document.createElement("span");
    chip.className = "hp-chip hp:flex hp:items-center hp:justify-center hp:w-16 hp:h-16";
    chip.style.borderRadius = "9999px";
    chip.appendChild(createIcon("play", "hp:text-2xl"));
    btn.appendChild(chip);
    btn.addEventListener("click", (e) => ctx.onClick(e, e.composedPath().includes(chip)));
    ctx.videoArea.appendChild(btn);
    this.el = btn;
    this.flashEl = document.createElement("div");
    this.flashEl.className = "hp-flash";
    this.flashEl.setAttribute("part", "play-flash");
    this.flashEl.setAttribute("aria-hidden", "true");
    const flashChip = document.createElement("span");
    flashChip.className = "hp-chip";
    flashChip.appendChild(createIcon("play"));
    this.flashEl.appendChild(flashChip);
    ctx.videoArea.appendChild(this.flashEl);
    this.observer = new ResizeObserver(() => requestAnimationFrame(() => this.layout()));
    this.observer.observe(ctx.videoArea);
  }
  /** Göster / gizle; `pop` ile gelirken animasyon oynar. */
  setShown(shown, pop = false) {
    this.el.style.opacity = shown ? "1" : "0";
    this.el.style.pointerEvents = shown ? "auto" : "none";
    if (shown && pop) replayAnim(this.el);
  }
  flash() {
    replayAnim(this.flashEl);
  }
  setLabel(label) {
    this.el.setAttribute("aria-label", label);
  }
  /** Boyutu değişince yerleşimi yeniden hesaplanacak öğe. */
  observe(el) {
    this.observer.observe(el);
  }
  disconnect() {
    this.observer.disconnect();
  }
  /**
   * Dar player'da seek bar ortadaki butonun içinden geçiyordu — buton seek bar'ın üstündeki boş
   * alanın ortasına alınır, sığmazsa küçülür (en az 40px).
   */
  layout() {
    const { ctx } = this;
    const area = ctx.videoArea;
    const areaRect = area.getBoundingClientRect();
    const seekRect = ctx.seekBar().getBoundingClientRect();
    const reset = () => {
      area.removeAttribute("data-center-play-shifted");
      area.style.removeProperty("--hp-center-play-size");
      area.style.removeProperty("--hp-center-play-shift");
      area.style.removeProperty("--hp-center-play-shift-x");
    };
    if (!areaRect.height || !seekRect.height || !area.hasAttribute("data-compact")) return reset();
    const pos = centerPlayLayout(
      areaRect,
      ctx.bottomRow().getBoundingClientRect().top - areaRect.top - 8,
      ctx.topBar().getBoundingClientRect()
    );
    if (!pos) return reset();
    area.setAttribute("data-center-play-shifted", "");
    area.style.setProperty("--hp-center-play-shift-x", `${pos.shiftX}px`);
    area.style.setProperty("--hp-center-play-size", `${pos.size}px`);
    area.style.setProperty("--hp-center-play-shift", `${pos.shift}px`);
  }
}
function centerPlayLayout(area, freeBottom, top) {
  const fullSize = 64;
  if (area.height / 2 + fullSize / 2 <= freeBottom) return null;
  const size = Math.max(40, Math.min(56, freeBottom - 12));
  const centerY = Math.max(size / 2 + 6, freeBottom - size / 2);
  const shift = Math.round(centerY - area.height / 2);
  let shiftX = 0;
  if (top.width > 0 && centerY - size / 2 < top.bottom - area.top) {
    const maxCenterX = top.left - area.left - 8 - size / 2;
    if (area.width / 2 > maxCenterX) shiftX = Math.round(Math.max(size / 2 + 8, maxCenterX) - area.width / 2);
  }
  return { size, shift, shiftX };
}
const TAP_MAX_MOVE_PX = 10;
const COMPAT_MOUSE_MS = 800;
function tapTogglesPlay(tapToPlay, pointer, compact, fullscreen) {
  if (tapToPlay !== "auto") return tapToPlay;
  if (pointer === "mouse") return true;
  return !compact || fullscreen;
}
class TapController {
  constructor(ctx) {
    /** Son basılan işaretçi türü. */
    __publicField(this, "pointerType", "mouse");
    __publicField(this, "tapToPlay", "auto");
    __publicField(this, "candidate", false);
    __publicField(this, "startX", 0);
    __publicField(this, "startY", 0);
    __publicField(this, "lastTouchEndAt", 0);
    __publicField(this, "onPointerType", (e) => {
      this.pointerType = e.pointerType;
    });
    __publicField(this, "onPressStart", (e) => {
      if ("touches" in e && e.touches.length > 1) {
        this.candidate = false;
        return;
      }
      this.candidate = true;
      const point = "touches" in e ? e.touches[0] : e;
      if (!point) return;
      this.startX = point.clientX;
      this.startY = point.clientY;
    });
    __publicField(this, "onPressEnd", (e) => {
      var _a;
      const { ctx } = this;
      if (!this.candidate) return;
      this.candidate = false;
      if (ctx.chrome.blocked) return;
      if (ctx.isHolding()) return;
      const isTouch = "changedTouches" in e;
      if (!isTouch && Date.now() - this.lastTouchEndAt < COMPAT_MOUSE_MS) return;
      if (isTouch) this.lastTouchEndAt = Date.now();
      const point = isTouch ? e.changedTouches[0] : e;
      if (point && Math.hypot(point.clientX - this.startX, point.clientY - this.startY) > TAP_MAX_MOVE_PX) {
        if (isTouch && !ctx.chrome.blocked) ctx.chrome.scheduleAutoHide();
        return;
      }
      const pointer = isTouch ? "touch" : this.pointerType;
      const singleTap = () => this.backgroundTap(pointer, () => {
        if (ctx.video.paused) void ctx.video.play().catch(() => {
        });
        else ctx.video.pause();
      });
      if (point && ((_a = ctx.tapGestures()) == null ? void 0 : _a.handleTap(point.clientX, pointer, singleTap))) return;
      singleTap();
    });
    __publicField(this, "onPressCancel", () => {
      this.candidate = false;
    });
    this.ctx = ctx;
  }
  /** Videonun basış olaylarını bağlar. */
  attach(signal) {
    const v = this.ctx.video;
    v.addEventListener("mousedown", this.onPressStart, { signal });
    v.addEventListener("mouseup", this.onPressEnd, { signal });
    v.addEventListener("mouseleave", this.onPressCancel, { signal });
    v.addEventListener("touchstart", this.onPressStart, { passive: true, signal });
    v.addEventListener("touchend", this.onPressEnd, { signal });
    v.addEventListener("touchcancel", this.onPressCancel, { signal });
  }
  /** Orta butona tık: yuvarlak butonsa oynat, etrafındaki boş alansa videoya dokunuş. */
  centerClick(e, onChip) {
    var _a;
    const play = () => {
      if (this.ctx.video.paused) void this.ctx.video.play();
    };
    const pointer = this.pointerType === "pen" ? "pen" : this.pointerType === "touch" ? "touch" : null;
    const single = onChip ? play : () => this.backgroundTap(pointer ?? "mouse", play);
    if (pointer && ((_a = this.ctx.tapGestures()) == null ? void 0 : _a.handleTap(e.clientX, pointer, single))) return;
    single();
  }
  /** Videonun boş alanına tek dokunuş: ya `togglePlay` ya da (dar player'da) kontrolleri aç/kapa. */
  backgroundTap(pointer, togglePlay) {
    const { ctx } = this;
    if (tapTogglesPlay(this.tapToPlay, pointer, ctx.compact(), ctx.fullscreen())) {
      togglePlay();
      return;
    }
    ctx.chrome.toggleFromTap();
  }
}
function fullscreenMode(browser, iosDisplaying, eventType) {
  if (browser) return "browser";
  return iosDisplaying || eventType === "webkitendfullscreen" ? "ios" : "native";
}
function shouldLockLandscape(o) {
  return o.enabled && o.coarse && !o.audio && o.width > o.height;
}
class FullscreenController {
  constructor(ctx) {
    /** Sayfa içi tam ekran açıkken çıkış fonksiyonu (plugins/browser-fullscreen). */
    __publicField(this, "browserExit", null);
    __publicField(this, "last", false);
    /** Girişteki mod — çıkış olayı da aynısını bildirir (sayfa içi çıkışta işaret önceden temizleniyor). */
    __publicField(this, "lastMode", "native");
    __publicField(this, "orientationLocked", false);
    __publicField(this, "onChange", (e) => {
      const { ctx } = this;
      const active = this.active;
      ctx.onState(active);
      if (active !== this.last) {
        this.last = active;
        const mode = active ? fullscreenMode(!!this.browserExit, !!this.ios.webkitDisplayingFullscreen, e == null ? void 0 : e.type) : this.lastMode;
        this.lastMode = mode;
        ctx.host.dispatchEvent(new CustomEvent("hp:fullscreen", { detail: { state: active ? "enter" : "exit", mode } }));
        this.lockOrientation(active && mode !== "ios");
      }
      if ((e == null ? void 0 : e.type) === "webkitbeginfullscreen") ctx.onIosEnter();
      else if ((e == null ? void 0 : e.type) === "webkitendfullscreen") ctx.onIosExit();
    });
    this.ctx = ctx;
  }
  get ios() {
    return this.ctx.video;
  }
  get active() {
    const doc = document;
    const { host } = this.ctx;
    return document.fullscreenElement === host || doc.webkitFullscreenElement === host || !!this.ios.webkitDisplayingFullscreen || !!this.browserExit;
  }
  /** iPhone'un kendi video tam ekranı açık. */
  get nativeActive() {
    return !!this.ios.webkitDisplayingFullscreen;
  }
  attach(signal) {
    document.addEventListener("fullscreenchange", this.onChange, { signal });
    document.addEventListener("webkitfullscreenchange", this.onChange, { signal });
    this.ctx.video.addEventListener("webkitbeginfullscreen", this.onChange, { signal });
    this.ctx.video.addEventListener("webkitendfullscreen", this.onChange, { signal });
  }
  enter() {
    if (this.ctx.audioMode()) return;
    const el = this.ctx.host;
    const fallback = () => {
      var _a, _b;
      return this.ctx.browserFallback() ? this.enterBrowser() : (_b = (_a = this.ios).webkitEnterFullscreen) == null ? void 0 : _b.call(_a);
    };
    if (el.requestFullscreen) el.requestFullscreen().catch(fallback);
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else fallback();
  }
  exit() {
    var _a, _b;
    if (this.browserExit) {
      this.browserExit();
      return;
    }
    if (this.ios.webkitDisplayingFullscreen) {
      (_b = (_a = this.ios).webkitExitFullscreen) == null ? void 0 : _b.call(_a);
      return;
    }
    const doc = document;
    if (document.exitFullscreen) void document.exitFullscreen();
    else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
  }
  toggle() {
    if (this.active) this.exit();
    else this.enter();
  }
  /** Sayfadan çıkarken sayfa içi tam ekranı kapat. */
  destroy() {
    var _a;
    (_a = this.browserExit) == null ? void 0 : _a.call(this);
  }
  /** Fullscreen API'siz tam ekran: player pencereyi kaplar, kontroller / altyazı / reklam bizde kalır. */
  enterBrowser() {
    const { host, video } = this.ctx;
    const changed = () => host.dispatchEvent(new Event("fullscreenchange", { bubbles: true, composed: true }));
    void import("./browserFullscreen-CHVKjchc.js").then(({ enterBrowserFullscreen }) => {
      if (this.browserExit || !host.isConnected) return;
      this.browserExit = enterBrowserFullscreen(host, video, () => {
        this.browserExit = null;
        changed();
      });
      changed();
    });
  }
  /** Telefonda yatay video tam ekrana girince ekranı yatay kilitle, çıkınca bırak. */
  lockOrientation(on) {
    const o = screen.orientation;
    if (!(o == null ? void 0 : o.lock)) return;
    if (!on) {
      if (this.orientationLocked) {
        this.orientationLocked = false;
        try {
          o.unlock();
        } catch {
        }
      }
      return;
    }
    const v = this.ctx.video;
    const lock = shouldLockLandscape({
      enabled: this.ctx.orientationLock(),
      coarse: matchMedia("(pointer: coarse)").matches,
      audio: this.ctx.audioMode(),
      width: v.videoWidth,
      height: v.videoHeight
    });
    if (!lock) return;
    o.lock("landscape").then(
      () => this.orientationLocked = true,
      () => {
      }
    );
  }
}
function streamTrackLabel(name, lang, locale) {
  const generic = !name || name.toLowerCase() === lang.toLowerCase() || /^(stream|audio|track|text|sub|subtitle|und)[\s_-]*\d*$/i.test(name);
  if (!generic || !lang || lang === "und") return name || lang;
  try {
    const display = new Intl.DisplayNames([locale], { type: "language" }).of(lang);
    if (display) return display.charAt(0).toLocaleUpperCase(locale) + display.slice(1);
  } catch {
  }
  return name || lang;
}
function uniqueLabel(label, suffix, taken) {
  const unique = taken.has(label) ? `${label} (${suffix})` : label;
  taken.add(unique);
  return unique;
}
class CaptionsController {
  constructor(ctx) {
    __publicField(this, "tracks", []);
    /** Seçimin tek giriş noktası; iz yoksa null. */
    __publicField(this, "select", null);
    /** `options.subtitles` izleri. */
    __publicField(this, "optionTracks", []);
    /** Yayının izleri: hls.js'ten (havuzda, `sub:` / `cc:`) ya da native HLS in-band izleri (`native:`). */
    __publicField(this, "streamTracks", []);
    /** hls.js aynı cue'yu (seek sonrası) yeniden gönderebilir — iz başına eklenenler. */
    __publicField(this, "cueKeys", /* @__PURE__ */ new Map());
    /** Seçili altyazı — yayın izleri sonradan gelince seçim korunur. */
    __publicField(this, "active", null);
    /** CC butonu son açılanı hatırlar. */
    __publicField(this, "lastActive", null);
    /** Son bildirilen — olay yalnızca değişince. */
    __publicField(this, "lastEmitted", null);
    /** Aktif bir iz seçili (dil değişince Boyut / Konum satırlarını tazelemek için). */
    __publicField(this, "trackActive", false);
    __publicField(this, "onStreamTextTracks", (tracks) => {
      const native = this.streamTracks.filter((t) => t.id.startsWith("native:"));
      if (!tracks.length) {
        clearPooledTracks(this.ctx.video, "stream");
        this.cueKeys.clear();
        this.streamTracks = native;
      } else {
        const taken = new Set([...this.optionTracks, ...native].map((t) => t.label));
        this.streamTracks = [
          ...native,
          ...tracks.map((t) => {
            const label = uniqueLabel(this.label(t.label, t.lang) || t.id, t.kind === "captions" ? "CC" : t.lang || t.kind, taken);
            return { id: t.id, label, track: pooledTrack(this.ctx.video, "stream", t.kind, label, t.lang) };
          })
        ];
      }
      this.rebuild(this.active);
    });
    __publicField(this, "onStreamCues", (trackId, cues) => {
      var _a;
      const track = (_a = this.streamTracks.find((t) => t.id === trackId)) == null ? void 0 : _a.track;
      if (!track) return;
      let keys = this.cueKeys.get(track);
      if (!keys) this.cueKeys.set(track, keys = /* @__PURE__ */ new Set());
      for (const cue of cues) {
        const key = `${cue.startTime}|${cue.endTime}|${cue.text}`;
        if (keys.has(key)) continue;
        keys.add(key);
        track.addCue(cue);
      }
    });
    /** Tarayıcının kendi (native HLS) altyazı izleri — bizim havuz izlerimiz ve metadata izleri hariç. */
    __publicField(this, "onNativeTracksChanged", () => {
      const { ctx } = this;
      if (ctx.isDash()) return;
      const list = Array.from(ctx.video.textTracks).filter((t) => (t.kind === "subtitles" || t.kind === "captions") && !isPooledTrack(t));
      const hadNative = this.streamTracks.some((t) => t.id.startsWith("native:"));
      if (!list.length && !hadNative) return;
      const fromHls = this.streamTracks.filter((t) => !t.id.startsWith("native:"));
      const taken = new Set([...this.optionTracks, ...fromHls].map((t) => t.label));
      this.streamTracks = [
        ...fromHls,
        ...list.map((track, i) => ({
          id: `native:${i}`,
          label: uniqueLabel(track.label || track.language || `${ctx.i18n.captions} ${i + 1}`, track.language || String(i + 1), taken),
          track
        }))
      ];
      this.rebuild(this.active);
    });
    this.ctx = ctx;
  }
  get activeLabel() {
    return this.active;
  }
  /** Transkript vb. için izler. */
  list() {
    return this.tracks.map(({ label, track }) => ({ label, track }));
  }
  info() {
    return this.tracks.map(({ label, track }) => ({ label, srclang: track.language || void 0, active: label === this.active }));
  }
  /** Etiket ya da dil koduyla seç; `null` kapatır. Bulunamazsa false. */
  set(labelOrLang) {
    if (!this.select) return labelOrLang === null;
    if (labelOrLang === null) {
      this.select(null);
      return true;
    }
    const t = this.tracks.find((x) => x.label === labelOrLang) ?? this.tracks.find((x) => x.track.language === labelOrLang);
    if (!t) return false;
    this.select(t.label);
    return true;
  }
  /** CC butonu / `C`: açıksa kapatır, kapalıysa son açılanı (yoksa ilkini) açar. Altyazı yoksa false. */
  toggle() {
    if (!this.select || !this.tracks.length) return false;
    if (this.active) {
      this.select(null);
      return true;
    }
    const last = this.lastActive;
    this.select(last && this.tracks.some((t) => t.label === last) ? last : this.tracks[0].label);
    return true;
  }
  /** options.subtitles uygulanır; varsayılan iz seçilir. */
  setOptionTracks(subtitles) {
    var _a;
    if (subtitles == null ? void 0 : subtitles.length) {
      this.optionTracks = attachSubtitleTracks(this.ctx.video, subtitles);
    } else {
      clearSubtitleTracks(this.ctx.video);
      this.optionTracks = [];
    }
    this.rebuild(((_a = subtitles == null ? void 0 : subtitles.find((s) => s.default)) == null ? void 0 : _a.label) ?? null);
  }
  /** Dil değişince menüdeki "Kapalı" ve Boyut / Renk satırları yeni dilde. */
  refreshLabels() {
    if (this.select) this.rebuild(this.active);
    if (this.trackActive) this.ctx.controlBar().settingsMenu.setCaptionAppearance(this.appearance());
  }
  /** iPhone native tam ekranında bizim katmanımız görünmez — seçili izi 'showing' yapıp iOS'un çizmesine bırakırız. */
  showNatively() {
    for (const { track } of this.tracks) if (track.mode === "hidden") track.mode = "showing";
  }
  /** Native tam ekrandan dönüş: iOS menüsünde seçilen izi bizim tarafa aktar (hiçbiri showing değilse kapatılmıştır). */
  syncFromNative() {
    if (!this.select) return;
    const showing = this.tracks.find(({ track }) => track.mode === "showing");
    this.select((showing == null ? void 0 : showing.label) ?? null);
  }
  /** Altyazı menüsünü `options.subtitles` + yayın izlerinden kurar; `activeLabel` varsa onu seçer. */
  rebuild(activeLabel) {
    const { ctx } = this;
    const bar = ctx.controlBar();
    this.tracks = [...this.optionTracks, ...this.streamTracks];
    if (!this.tracks.length) {
      this.emit(null);
      this.select = null;
      this.active = null;
      bar.setCaptions([], ctx.i18n.captionsOff);
      bar.setCaptionsState(false, false);
      ctx.renderer().setActiveTrack(null);
      this.trackActive = false;
      bar.settingsMenu.setCaptionAppearance(null);
      ctx.selectStreamTrack(null);
      ctx.onTracksChanged();
      return;
    }
    const select = (label) => {
      var _a;
      const track = selectSubtitleTrack(this.tracks, label);
      this.active = track ? label : null;
      ctx.selectStreamTrack(((_a = this.streamTracks.find((t) => t.label === label)) == null ? void 0 : _a.id) ?? null);
      ctx.renderer().setActiveTrack(track);
      this.trackActive = track !== null;
      bar.settingsMenu.setActiveCaption(track ? label : ctx.i18n.captionsOff);
      bar.settingsMenu.setCaptionAppearance(track !== null ? this.appearance() : null);
      ctx.onTracksChanged();
      this.emit(track ? label : null, track == null ? void 0 : track.language);
      if (track) this.lastActive = label;
      bar.setCaptionsState(true, track !== null);
    };
    this.select = select;
    const active = activeLabel && this.tracks.some((t) => t.label === activeLabel) ? activeLabel : null;
    bar.setCaptions(
      [{ label: ctx.i18n.captionsOff, onSelect: () => select(null) }, ...this.tracks.map(({ label }) => ({ label, onSelect: () => select(label) }))],
      active ?? ctx.i18n.captionsOff
    );
    select(active);
  }
  label(name, lang) {
    return streamTrackLabel(name, lang, this.ctx.locale());
  }
  /** Seçim değişince hp:subtitlechange (aynı seçim tekrar gelirse olay yok). */
  emit(label, srclang) {
    if (label === this.lastEmitted) return;
    this.lastEmitted = label;
    this.ctx.host.dispatchEvent(new CustomEvent("hp:subtitlechange", { detail: { label, srclang: label ? srclang || void 0 : void 0 } }));
  }
  /** Ayarlar menüsünün "Altyazı" alt menüsündeki Boyut / Renk / Konum satırları — her zaman güncel i18n'i okur. */
  appearance() {
    const { i18n } = this.ctx;
    const r = () => this.ctx.renderer();
    const sizes = ["small", "normal", "large"];
    const colors = (presets, get, set, label) => presets.map((value, i) => ({ value, active: get() === value, ariaLabel: `${label} ${i + 1}`, onSelect: () => set(value) }));
    return {
      sizeLabel: i18n.captionSize,
      getSizeOptions: () => sizes.map((size) => ({
        label: size === "small" ? i18n.captionSizeSmall : size === "large" ? i18n.captionSizeLarge : i18n.captionSizeNormal,
        active: r().getFontSize() === size,
        onSelect: () => r().setFontSize(size)
      })),
      bgColorLabel: i18n.captionBgColor,
      getBgColorOptions: () => colors(CaptionRenderer.BG_COLOR_PRESETS, () => r().getBgColor(), (v) => r().setBgColor(v), i18n.captionBgColor),
      textColorLabel: i18n.captionTextColor,
      getTextColorOptions: () => colors(CaptionRenderer.TEXT_COLOR_PRESETS, () => r().getTextColor(), (v) => r().setTextColor(v), i18n.captionTextColor),
      resetPositionLabel: i18n.captionResetPosition,
      onResetPosition: () => r().resetPosition()
    };
  }
}
function hostLabel(current, own, audio, i18n) {
  if (current !== null && current !== own) return null;
  return audio ? i18n.audioPlayer : i18n.videoPlayer;
}
class A11yController {
  constructor(ctx) {
    __publicField(this, "ownLabel", null);
    __publicField(this, "announcements", null);
    __publicField(this, "announcing", null);
    __publicField(this, "abort", null);
    this.ctx = ctx;
  }
  /** Kapsayıcı rolü + adı; sayfa kendi rol / adını verdiyse dokunulmaz. */
  syncLabel() {
    const { host } = this.ctx;
    if (!host.isConnected) return;
    if (!host.hasAttribute("role")) host.setAttribute("role", "group");
    const label = hostLabel(host.getAttribute("aria-label"), this.ownLabel, this.ctx.audioMode(), this.ctx.i18n);
    if (label === null) return;
    this.ownLabel = label;
    host.setAttribute("aria-label", label);
  }
  /** Bağlanınca: duyurular player'a odaklanınca / üstüne gelinince iner (yalnızca kullanıcı eyleminde konuşur). */
  connect() {
    this.syncLabel();
    if (this.announcements || this.abort) return;
    const ac = new AbortController();
    this.abort = ac;
    const load = () => void this.load();
    for (const ev of ["focusin", "pointerover", "pointerdown", "keydown"]) this.ctx.host.addEventListener(ev, load, { capture: true, once: true, signal: ac.signal });
  }
  load() {
    var _a;
    (_a = this.abort) == null ? void 0 : _a.abort();
    this.abort = null;
    this.announcing ?? (this.announcing = import("./announce-DnIQ9VXD.js").then(({ installAnnouncements }) => {
      const c = this.ctx;
      if (!c.host.isConnected) return this.announcing = null;
      this.announcements = installAnnouncements({ host: c.host, root: c.root, video: c.video, i18n: c.i18n, mount: c.mount, isAdPlaying: () => c.isAdPlaying() });
      return this.announcements;
    }));
    return this.announcing;
  }
  /** Doğrudan duyur (ör. klavyeyle konuma atlama); parça inmediyse önce indirir. */
  say(text, delay) {
    void this.load().then((a) => a == null ? void 0 : a.say(text, delay));
  }
  disconnect() {
    var _a, _b;
    (_a = this.abort) == null ? void 0 : _a.abort();
    this.abort = null;
    (_b = this.announcements) == null ? void 0 : _b.destroy();
    this.announcements = null;
    this.announcing = null;
  }
  /** Erişilebilirlik alt menüsü — ayar değişince yeniden kurulur (izleyicinin seçimleri localStorage'dan geri gelir). */
  async apply(options) {
    const o = options.accessibility;
    const c = this.ctx;
    await c.slot.keyed(
      o ? JSON.stringify(o) : "",
      () => import("./accessibility-DA46AIXR.js"),
      ({ installAccessibility }) => installAccessibility({ hostEl: c.host, videoEl: c.video, videoAreaEl: c.mount, i18n: c.i18n, ...c.menu() }, typeof o === "object" ? o : {})
    );
  }
}
const DEFAULT_PREROLL_TIMEOUT_MS = 8e3;
function expectsPreroll(ads) {
  var _a;
  if (((_a = ads.live) == null ? void 0 : _a.scte35) && !ads.adTagPreroll && !ads.adTagVmap) return false;
  return !!(ads.adTagPreroll || ads.adTagVmap);
}
class PrerollGate {
  constructor(video) {
    /** Kapı kurulu (preroll bekleniyor) mu. */
    __publicField(this, "armed", false);
    /** Kapı kuruluyken kullanıcı / autoplay oynatmak istedi mi. */
    __publicField(this, "playIntent", false);
    /** Kapının kendi pause() çağrısının ürettiği 'pause' olayı yutulsun. */
    __publicField(this, "swallowNextPause", false);
    __publicField(this, "timeoutMs", DEFAULT_PREROLL_TIMEOUT_MS);
    __publicField(this, "timer", null);
    /** İlk oynatma isteği (reklam plugin'i bekleyen preroll'u başlatır). */
    __publicField(this, "onPlayIntent", null);
    /** Zaman aşımı — reklam plugin'i geç gelecek cevabı iptal eder. Kapı bundan sonra içeriği başlatarak açılır. */
    __publicField(this, "onTimeout", null);
    /** "Preroll bekleniyor" durumu değişti (UI: yükleme halkası, merkez buton). */
    __publicField(this, "onWaitChange", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onPlay", (e) => {
      if (!this.armed) return;
      e.stopImmediatePropagation();
      this.swallowNextPause = true;
      this.video.pause();
      this.registerIntent();
    });
    __publicField(this, "onPause", (e) => {
      if (!this.swallowNextPause) return;
      this.swallowNextPause = false;
      e.stopImmediatePropagation();
    });
    this.video = video;
    video.addEventListener("play", this.onPlay, { signal: this.abort.signal });
    video.addEventListener("pause", this.onPause, { signal: this.abort.signal });
  }
  get isArmed() {
    return this.armed;
  }
  /** Kapı kurulu ve oynatma istendi — kullanıcı preroll'u bekliyor. */
  get isWaiting() {
    return this.armed && this.playIntent;
  }
  get hasPlayIntent() {
    return this.playIntent;
  }
  arm(timeoutMs = DEFAULT_PREROLL_TIMEOUT_MS) {
    this.clearTimer();
    this.armed = true;
    this.playIntent = false;
    this.timeoutMs = timeoutMs;
  }
  /**
   * Elementin `play()`'i için: kapı kuruluysa videoya dokunmadan oynatma isteği kaydedilir (play() promise'i
   * pause() ile reddedilip konsola "interrupted by a call to pause()" düşmesin). true → istek kapıda.
   */
  interceptPlay() {
    if (!this.armed) return false;
    this.registerIntent();
    return true;
  }
  /** Bekleme sırasında kullanıcı vazgeçti (duraklat'a bastı). Kapı kurulu kalır; preroll geri döner ama başlatılmaz. */
  cancelIntent() {
    var _a;
    if (!this.isWaiting) return;
    this.playIntent = false;
    this.clearTimer();
    (_a = this.onWaitChange) == null ? void 0 : _a.call(this, false);
  }
  /** Preroll hazır, geri sayımda: zaman aşımı durur (reklam artık gelmiş). */
  hold() {
    this.clearTimer();
  }
  /** Preroll sonuçlandı. `resume`: oynatma istenmişse içerik şimdi başlasın (reklam yok / hata / zaman aşımı). */
  release(resume) {
    var _a;
    if (!this.armed) return;
    const wanted = this.playIntent;
    this.armed = false;
    this.playIntent = false;
    this.clearTimer();
    if (wanted) (_a = this.onWaitChange) == null ? void 0 : _a.call(this, false);
    if (resume && wanted) this.video.play().catch(() => {
    });
  }
  destroy() {
    this.clearTimer();
    this.abort.abort();
  }
  registerIntent() {
    var _a, _b;
    if (this.playIntent) return;
    this.playIntent = true;
    (_a = this.onWaitChange) == null ? void 0 : _a.call(this, true);
    this.timer = setTimeout(() => {
      var _a2;
      this.timer = null;
      (_a2 = this.onTimeout) == null ? void 0 : _a2.call(this);
      this.release(true);
    }, this.timeoutMs);
    (_b = this.onPlayIntent) == null ? void 0 : _b.call(this);
  }
  clearTimer() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }
}
const AD_HOSTS = [
  "https://imasdk.googleapis.com",
  "https://pubads.g.doubleclick.net",
  "https://securepubads.g.doubleclick.net",
  "https://pagead2.googlesyndication.com"
];
let done = false;
function preconnectAdHosts() {
  if (done || typeof document === "undefined") return;
  done = true;
  for (const href of AD_HOSTS) {
    if (document.head.querySelector(`link[rel="preconnect"][href="${href}"]`)) continue;
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = href;
    document.head.appendChild(link);
  }
}
const featureKey = (o) => o ? JSON.stringify(o) : "";
const featureOptions = (o) => typeof o === "object" ? o : {};
class FeatureSlot {
  constructor() {
    __publicField(this, "instance", null);
    __publicField(this, "key", "");
    __publicField(this, "wanted", false);
  }
  /** Anahtar değişince yeniden kurar, aynıysa `same` çağrılır; '' → kaldırır. */
  async keyed(key, load, create, same) {
    if (key === this.key) {
      if (this.instance) same == null ? void 0 : same(this.instance);
      return;
    }
    this.drop();
    this.key = key;
    if (!key) return;
    const m = await load();
    if (this.key !== key || this.instance) return;
    this.instance = create(m);
  }
  /** Açıkken bir kez kurar, sonra `update` ile günceller; kapanınca kaldırır. */
  async persistent(on, load, create, update) {
    if (!on) return this.destroy();
    this.wanted = true;
    if (this.instance) return update(this.instance);
    const m = await load();
    if (!this.wanted || this.instance) return;
    this.instance = create(m);
  }
  drop() {
    var _a;
    (_a = this.instance) == null ? void 0 : _a.destroy();
    this.instance = null;
  }
  /** Kaldırır; sonraki `keyed` / `persistent` baştan kurar. */
  destroy() {
    this.drop();
    this.key = "";
    this.wanted = false;
  }
}
class FeatureRegistry {
  constructor() {
    __publicField(this, "slots", []);
  }
  /** `bar`: kontrol çubuğuna bağlı — player sayfadan ayrılınca kaldırılır (çubuk yeniden çizilir). */
  slot(bar = false) {
    const s = new FeatureSlot();
    this.slots.push({ slot: s, bar });
    return s;
  }
  /** Sayfadan ayrılınca: çubuğa bağlı slotlar kalkar, yeniden bağlanınca seçeneklerle geri kurulur. */
  detachBar() {
    for (const { slot, bar } of this.slots) if (bar) slot.destroy();
  }
  refreshLabels() {
    var _a, _b;
    for (const { slot } of this.slots) (_b = (_a = slot.instance) == null ? void 0 : _a.refreshLabels) == null ? void 0 : _b.call(_a);
  }
  destroy() {
    for (const { slot } of this.slots) slot.destroy();
  }
}
function continuousPlayback(o) {
  const auto = (v) => !!v && v.autoplayNext !== false;
  return auto(o.playlist) || auto(o.story);
}
class AdsCoordinator {
  constructor(ctx) {
    /** Preroll gelene kadar oynatmayı tutan kapı. */
    __publicField(this, "gate");
    /** Kurulu IMA eklentisi (reklamsız / onaysızken null). */
    __publicField(this, "ima", null);
    __publicField(this, "installing", null);
    __publicField(this, "dai", null);
    __publicField(this, "pauseAd");
    __publicField(this, "triggers");
    __publicField(this, "sponsorship");
    __publicField(this, "scte35", null);
    __publicField(this, "scte35Queue", null);
    __publicField(this, "ssai", null);
    __publicField(this, "ssaiLoad", null);
    __publicField(this, "scte35Sink", (s) => {
      var _a;
      if (this.scte35) this.scte35.push(s);
      else (_a = this.scte35Queue) == null ? void 0 : _a.push(s);
    });
    this.ctx = ctx;
    this.gate = ctx.gate;
    this.pauseAd = ctx.features.slot();
    this.triggers = ctx.features.slot();
    this.sponsorship = ctx.features.slot();
  }
  /** Kaynak yüklenmeden önce: kapı kurulur, reklam sunucularına bağlanılır, IMA kaynakla paralel iner. */
  prepare(options) {
    if (!options.ads || this.ima) return;
    const adsOptions = options.ads === true ? {} : options.ads;
    if (expectsPreroll(adsOptions) && !this.gate.isArmed) this.gate.arm(adsOptions.prerollTimeoutMs ?? DEFAULT_PREROLL_TIMEOUT_MS);
    preconnectAdHosts();
    if (!options.countdownScreen && !options.ageGate) void this.install(options);
  }
  /** IMA eklentisini bir kez kurar; erken (paralel) başlatılan kurulum varsa onu bekler. */
  install(options) {
    if (!options.ads || this.ima) return Promise.resolve();
    if (!this.installing) {
      const adsOptions = options.ads === true ? {} : options.ads;
      this.installing = this.load(options, adsOptions).catch((err) => {
        this.gate.release(true);
        this.installing = null;
        this.ctx.host.dispatchEvent(new CustomEvent("hp:aderror", { detail: { message: String(err) } }));
      });
    }
    return this.installing;
  }
  async load(options, adsOptions) {
    const c = this.ctx;
    await privacyReady();
    if (!getPrivacy().ads) {
      this.gate.release(true);
      this.installing = null;
      return;
    }
    const { installAds } = await import("./ads-Cp-_R1m1.js");
    const audio = options.audio ? options.audio === true ? {} : options.audio : null;
    this.ima = await installAds(
      {
        videoEl: c.video,
        hostEl: c.host,
        adLayerEl: c.adLayer,
        hideChrome: () => c.blockChrome(),
        showChrome: () => c.unblockChrome(),
        // IMA'nın kendi UI'ından duraklatma / devam: kontrol çubuğu ikonu senkron kalsın.
        onAdPlayStateChange: () => c.controlBar().refreshAdPlayState(),
        locale: c.locale(),
        prerollGate: this.gate,
        log: (entry) => c.log.add({ source: "ads", ...entry }),
        onAdProgress: (info) => c.controlBar().setAdInfo(info),
        isContinuousPlayback: () => continuousPlayback(c.options()),
        audioPoster: (audio == null ? void 0 : audio.adPoster) ? new URL(audio.adPoster, document.baseURI).href : void 0,
        transformTag: (url, type) => c.transformTag(url, type),
        labels: () => c.i18n,
        isAtLiveEdge: () => c.isAtLiveEdge(),
        seekToLiveEdge: () => c.seekToLiveEdge(),
        surface: { videoEl: c.video, containerEl: c.videoArea, enterFullscreen: () => c.fullscreen.enter(), labels: () => c.i18n }
      },
      adsOptions
    );
  }
  /** Kaynak başladıktan sonra: IMA, sponsorluk ve tetikleyiciler. */
  async apply(options) {
    await this.install(options);
    await this.applySponsorship(options);
    await this.applyTriggers(options);
  }
  /** Eklentilerden sonra: duraklatma reklamı ve DAI. */
  async applyLate(options) {
    var _a;
    const c = this.ctx;
    await this.pauseAd.keyed(
      ((_a = options.pauseAd) == null ? void 0 : _a.adUnitPath) && getPrivacy().ads ? featureKey(options.pauseAd) : "",
      () => import("./pauseAd-Cbxg3BEj.js"),
      (m) => m.installPauseAd({ videoEl: c.video, hostEl: c.host, videoArea: c.videoArea, i18n: c.i18n, isBlocked: () => c.chromeBlocked() }, options.pauseAd)
    );
    if (options.dai && !this.dai) {
      const { installDai } = await import("./dai-DA1aY8et.js");
      this.dai = await installDai(
        {
          videoEl: c.video,
          hostEl: c.host,
          adUiEl: c.adLayer,
          loadStreamUrl: (url, type) => c.sources.load(url, type),
          engines: () => ({ hls: c.sources.hlsInstance, dash: c.sources.dashPlayer }),
          disableSeeking: () => c.disableSeeking(),
          enableSeeking: () => c.enableSeeking()
        },
        options.dai
      );
    }
  }
  async applyTriggers(options) {
    const c = this.ctx;
    const opts = getPrivacy().ads ? options.adTriggers : void 0;
    await this.triggers.persistent(
      !!((opts == null ? void 0 : opts.endpoint) || (opts == null ? void 0 : opts.config)),
      () => import("./adTriggers-D4aV_74r.js"),
      ({ installAdTriggers }) => installAdTriggers(
        {
          hostEl: c.host,
          videoEl: c.video,
          overlayEl: c.videoArea,
          i18n: c.i18n,
          log: (entry) => c.log.add({ source: "ads", ...entry }),
          isBlocked: () => c.chromeBlocked() || c.isAdPlaying() || c.casting(),
          isFullscreen: () => c.fullscreen.active,
          isNativeFullscreen: () => c.fullscreen.nativeActive,
          contentKey: () => c.contentKey()
        },
        opts
      ),
      (f) => f.update(opts)
    );
  }
  async applySponsorship(options) {
    const c = this.ctx;
    const opts = options.sponsorship;
    await this.sponsorship.persistent(
      !!(opts == null ? void 0 : opts.endpoint),
      () => import("./sponsorship-DlV5rBWh.js"),
      ({ installSponsorship }) => installSponsorship({ hostEl: c.host, videoEl: c.video, overlayEl: c.videoArea, i18n: c.i18n, log: (entry) => c.log.add({ source: "player", ...entry }) }, opts),
      (f) => f.update(opts)
    );
  }
  /** Reklam onayı değişti: geri çekilince sayfa içi reklamlar kalkar, verilince kurulur. */
  onPrivacy(ads, connected) {
    const o = this.ctx.options();
    if (!ads) {
      this.pauseAd.destroy();
      this.triggers.destroy();
    } else if (connected) {
      if (o.ads && !this.ima) void this.install(o);
      void this.applyTriggers(o);
    }
  }
  /** `scte35` / `ads.live.scte35`: sinyal okuma açılır; parça inene kadar gelen sinyaller sırada bekler. */
  applyScte35(on) {
    var _a;
    this.ctx.sources.setScte35(on ? this.scte35Sink : null);
    if (!on) {
      (_a = this.scte35) == null ? void 0 : _a.destroy();
      this.scte35 = null;
      this.scte35Queue = null;
      return;
    }
    if (this.scte35 || this.scte35Queue) return;
    this.scte35Queue = [];
    void import("./scte35-BRLsV_xn.js").then(({ Scte35Tracker }) => {
      if (!this.scte35Queue) return;
      const tracker = new Scte35Tracker(this.ctx.host);
      this.scte35 = tracker;
      for (const s of this.scte35Queue) tracker.push(s);
      this.scte35Queue = null;
    });
  }
  /** `ssai`: yayına gömülü reklam ve HLS Interstitials — parça hls.js ile birlikte iner. */
  applySsai(value) {
    var _a;
    const opts = value ? value === true ? {} : value : null;
    if (!opts) {
      this.ctx.sources.setSsai(null);
      this.dropSsai();
      return;
    }
    (_a = this.ssai) == null ? void 0 : _a.update(opts);
    const c = this.ctx;
    this.ssaiLoad ?? (this.ssaiLoad = import("./ssai-cb_c8Jbw.js").then(({ installSsai }) => {
      if (!this.ssaiLoad) return null;
      this.ssai = installSsai(
        {
          host: c.host,
          video: c.video,
          videoArea: c.videoArea,
          i18n: c.i18n,
          blockChrome: () => c.blockChrome(),
          unblockChrome: () => c.unblockChrome(),
          setAdInfo: (info) => c.controlBar().setAdInfo(info),
          disableSeeking: () => c.disableSeeking(),
          enableSeeking: () => c.enableSeeking(),
          log: (entry) => c.log.add({ source: "ads", ...entry })
        },
        opts
      );
      return this.ssai;
    }));
    const load = this.ssaiLoad;
    c.sources.setSsai(() => load.then((ssai) => ssai ? (hls, events) => ssai.attachHls(hls, events) : null));
  }
  /** SSAI reklamı oynuyorsa toolbar düğmelerinin hedefi. */
  ssaiPlayback() {
    var _a;
    return ((_a = this.ssai) == null ? void 0 : _a.active) ? this.ssai : null;
  }
  dropSsai() {
    var _a;
    (_a = this.ssai) == null ? void 0 : _a.destroy();
    this.ssai = null;
    this.ssaiLoad = null;
  }
  /** Yeni kaynak: önceki yayının açık reklam arası unutulur. */
  onSourceLoad() {
    var _a, _b;
    (_a = this.scte35) == null ? void 0 : _a.reset();
    (_b = this.ssai) == null ? void 0 : _b.reset();
  }
  /** Preroll bekleniyorsa oynatma isteği kapıda tutulur. */
  interceptPlay() {
    return this.gate.interceptPlay();
  }
  /** Preroll beklenirken basılan oynat / duraklat beklemeyi iptal eder. */
  cancelWait() {
    if (!this.gate.isWaiting) return false;
    this.gate.cancelIntent();
    return true;
  }
  /** İçerik TV'de: yerel reklam durur, bekleyen preroll bırakılır. */
  setRemote(remote) {
    var _a;
    (_a = this.ima) == null ? void 0 : _a.setRemote(remote);
    if (remote) this.gate.release(false);
  }
  /** Açık tetikleyici reklamını kapat. */
  closeTrigger() {
    var _a;
    (_a = this.triggers.instance) == null ? void 0 : _a.close("user");
  }
  /** Sayfadan çıkınca: IMA ve DAI kalkar, kapı açılır (geri eklenince baştan kurulur). */
  teardown() {
    var _a, _b;
    (_a = this.ima) == null ? void 0 : _a.destroy();
    this.ima = null;
    this.installing = null;
    (_b = this.dai) == null ? void 0 : _b.destroy();
    this.dai = null;
    this.dropSsai();
    this.gate.release(false);
  }
}
function sourceHeight(s) {
  if (typeof s.height === "number" && s.height > 0) return s.height;
  const m = /(\d{3,4})\s*p\b/i.exec(s.label);
  return m ? Number(m[1]) : null;
}
function limitSources(sources, max) {
  if (!max || sources.length < 2) return sources;
  const ok = sources.filter((s) => (sourceHeight(s) ?? 0) <= max);
  if (ok.length) return ok;
  return [sources.reduce((a, b) => (sourceHeight(b) ?? Infinity) < (sourceHeight(a) ?? Infinity) ? b : a)];
}
function dataSaverHeight(ds, c) {
  if (!ds) return null;
  const slow = !!c && (c.saveData === true || ["slow-2g", "2g", "3g"].includes(c.effectiveType ?? ""));
  return slow ? typeof ds === "number" && ds > 0 ? ds : 480 : null;
}
const highest = (list) => list.reduce((a, b) => (sourceHeight(b) ?? 0) > (sourceHeight(a) ?? 0) ? b : a);
function pickInitialSource(sources, locked, saver) {
  if (saver) {
    const fit = sources.filter((s) => !locked(s) && (sourceHeight(s) ?? Infinity) <= saver);
    if (fit.length) return highest(fit);
  }
  const preferred = sources.find((s) => s.selected) ?? sources[0];
  if (!preferred || !locked(preferred)) return preferred;
  const free = sources.filter((s) => !locked(s));
  return free.length ? highest(free) : preferred;
}
function hlsLevelPlan(levels, o) {
  const lowest = levels.reduce((a, b) => b.height < a.height ? b : a);
  const allowed = o.max ? levels.filter((l) => l.height <= o.max) : levels;
  if (!allowed.length) allowed.push(lowest);
  const free = allowed.filter((l) => !o.locked(l));
  let pool = o.gated ? free.length ? free : [lowest] : allowed;
  if (o.saver) {
    const under = pool.filter((l) => l.height <= o.saver);
    pool = under.length ? under : [pool.reduce((a, b) => b.height < a.height ? b : a)];
  }
  const capped = o.gated || !!o.saver || allowed.length < levels.length;
  return { allowed, maxLevel: capped ? pool.reduce((a, b) => b.height > a.height ? b : a).index : -1 };
}
class SourceController {
  constructor(ctx) {
    /** `sources` biçime göre gruplu, `sourcePriority` sırasıyla; ölümcül hatada sıradakine geçilir. */
    __publicField(this, "groups", []);
    __publicField(this, "activeGroup", 0);
    /** Çalan grubun kaynakları (kalite menüsü bunlar). */
    __publicField(this, "current", []);
    /** Sıradaki gruba geçiş başladı — aynı arızanın ikinci hata olayı hata ekranı açmasın. */
    __publicField(this, "fallbackPending", false);
    /** hls.js ölümcül hatasının MediaError karşılığı (video.error oluşmaz). */
    __publicField(this, "streamErrorCode");
    __publicField(this, "activeLabel", "");
    __publicField(this, "hlsLevels", []);
    __publicField(this, "hlsActive", -1);
    __publicField(this, "hlsShown", false);
    __publicField(this, "onHlsLevels", (levels, activeIndex) => {
      var _a;
      const { ctx } = this;
      const bar = ctx.controlBar();
      this.hlsLevels = levels;
      this.hlsActive = activeIndex;
      if (levels.length === 0 && this.hlsShown) {
        this.hlsShown = false;
        bar.setQualities([], "");
        return;
      }
      if (levels.length <= 1) return;
      this.hlsShown = true;
      const label = (l) => `${l.height}p`;
      const gate = ctx.gate();
      const locked = (l) => !!(gate == null ? void 0 : gate.isLocked(l.height));
      const { allowed, maxLevel } = hlsLevelPlan(levels, { max: (_a = ctx.options().qualityLimit) == null ? void 0 : _a.max, saver: this.saver(), locked, gated: !!gate });
      ctx.sources.setMaxLevel(maxLevel);
      bar.setQualities(
        [
          { label: ctx.i18n.autoQuality, onSelect: () => ctx.sources.setLevel(-1) },
          // Yüksekten düşüğe — l.index hls.js'teki gerçek seviye numarası, sıradan bağımsız.
          ...[...allowed].sort((x, y) => y.height - x.height).map((l) => ({ label: label(l), locked: locked(l), onSelect: locked(l) ? () => gate == null ? void 0 : gate.requestUnlock() : () => ctx.sources.setLevel(l.index) }))
        ],
        activeIndex === -1 || !levels[activeIndex] ? ctx.i18n.autoQuality : label(levels[activeIndex])
      );
      ctx.onQualitiesChanged();
    });
    this.ctx = ctx;
  }
  /** Çalan grubun kaynağı (ör. Cast için tür). */
  find(src) {
    return this.current.find((s) => s.src === src);
  }
  get format() {
    var _a;
    return (_a = this.groups[this.activeGroup]) == null ? void 0 : _a.format;
  }
  get label() {
    return this.activeLabel;
  }
  /**
   * İçerik kimliği: `sources` çalıyorsa tüm kaynaklar (kalite değişimi / yedek kaynak aynı içerik), eklentinin
   * yüklediği medya (playlist, hikâye, dublaj) çalıyorsa onun adresi.
   */
  contentKey() {
    const all = this.groups.flatMap((g) => g.sources.map((s) => s.src));
    const current = this.ctx.sources.currentSrc ?? "";
    return !current || all.includes(current) ? all.join("|") : current;
  }
  locked(s) {
    var _a;
    return !!((_a = this.ctx.gate()) == null ? void 0 : _a.isLocked(sourceHeight(s)));
  }
  saver() {
    var _a;
    const c = navigator.connection;
    return dataSaverHeight((_a = this.ctx.options().qualityLimit) == null ? void 0 : _a.dataSaver, c);
  }
  limit(sources) {
    var _a;
    return limitSources(sources, (_a = this.ctx.options().qualityLimit) == null ? void 0 : _a.max);
  }
  initial(sources) {
    return pickInitialSource(sources, (s) => this.locked(s), this.saver());
  }
  /**
   * Yeni seçenekler: grupları kur, başlangıç kaynağını yükle. O an yüklü kaynak listede varsa (ve kilitli değilse)
   * korunur — seçenekler yeniden uygulanınca kullanıcının seçtiği kalite `selected` olana dönmesin.
   */
  async start(sources, o) {
    var _a;
    const { ctx } = this;
    this.groups = groupSources(sources, o.sourcePriority);
    const isLive = (s) => ctx.sources.isLoaded(s.src, s.type) && !this.locked(s);
    const loadedGroup = this.groups.findIndex((g) => g.sources.some(isLive));
    this.activeGroup = loadedGroup !== -1 ? loadedGroup : this.firstPlayable();
    const list = this.limit(((_a = this.groups[this.activeGroup]) == null ? void 0 : _a.sources) ?? []);
    this.current = list;
    this.fallbackPending = false;
    const initial = list.find(isLive) ?? this.initial(list);
    if (initial && !ctx.sources.isLoaded(initial.src, initial.type)) {
      if (list.length <= 1) {
        ctx.controlBar().setQualities([], "");
        this.hlsShown = false;
      }
      await ctx.sources.load(initial.src, initial.type);
      if (o.autoplay) ctx.video.play().catch(() => {
      });
    }
    if (initial) this.activeLabel = initial.label;
    this.renderQualities();
  }
  /** `from`'dan itibaren oynatılabilen ilk grup (oynatılamayanlar atlanır); yoksa -1 (from 0'sa 0 — yine de dene). */
  firstPlayable(from = 0) {
    var _a;
    const { ctx } = this;
    for (let i = from; i < this.groups.length; i++) {
      const g = this.groups[i];
      if (!cannotPlay(g, ctx.video)) {
        if (i > from) {
          const skipped = this.groups[from].format;
          ctx.host.dispatchEvent(new CustomEvent("hp:sourcefallback", { detail: { from: skipped, to: g.format, code: 4, skipped: true } }));
        }
        return i;
      }
      ctx.log({ message: `Source format "${g.format}" is not playable in this browser — skipped`, details: { src: (_a = g.sources[0]) == null ? void 0 : _a.src } });
    }
    return from === 0 ? 0 : -1;
  }
  /** Ölümcül hata: sıradaki biçim grubuna geç (konum ve oynatma korunur). true = geçiliyor, hata ekranı yok. */
  tryNext() {
    var _a;
    const { ctx } = this;
    if (this.fallbackPending) return true;
    const group = this.groups[this.activeGroup];
    if (!group || this.groups.length < 2 || !group.sources.some((s) => s.src === ctx.sources.currentSrc)) return false;
    const v = ctx.video;
    const code = ((_a = v.error) == null ? void 0 : _a.code) ?? this.streamErrorCode;
    this.streamErrorCode = void 0;
    if (code === 1) return false;
    const next = this.firstPlayable(this.activeGroup + 1);
    if (next === -1) return false;
    this.fallbackPending = true;
    const resumeTime = Number.isFinite(v.duration) ? v.currentTime : 0;
    const play = !v.paused || !!ctx.options().autoplay;
    const to = this.groups[next].format;
    ctx.log({ message: `Source "${group.format}" failed — falling back to "${to}"`, details: { code, src: ctx.sources.currentSrc ?? void 0 } });
    ctx.host.dispatchEvent(new CustomEvent("hp:sourcefallback", { detail: { from: group.format, to, code } }));
    queueMicrotask(() => void this.activate(next, resumeTime, play));
    return true;
  }
  /** `preferLabel`: varsa aynı kalite etiketiyle başlar (dublaj geçişinde seçili kalite korunur). */
  async activate(index, resumeTime, play, preferLabel) {
    const { ctx } = this;
    const group = this.groups[index];
    if (!group) return;
    this.activeGroup = index;
    this.current = this.limit(group.sources);
    const initial = this.current.find((s) => s.label === preferLabel && !this.locked(s)) ?? this.initial(this.current);
    ctx.dismissError();
    ctx.controlBar().setQualities([], "");
    this.hlsShown = false;
    this.activeLabel = initial.label;
    const v = ctx.video;
    if (resumeTime > 0) {
      v.addEventListener("loadedmetadata", () => v.currentTime = resumeTime, { once: true });
      let tries = 0;
      const keep = () => {
        if (resumeTime > 0.5 && v.currentTime < 0.5 && tries++ < 2) v.currentTime = resumeTime;
        else v.removeEventListener("seeked", keep);
      };
      v.addEventListener("seeked", keep);
    }
    try {
      await ctx.sources.load(initial.src, initial.type);
    } finally {
      this.fallbackPending = false;
    }
    this.renderQualities();
    ctx.onQualitiesChanged();
    if (play) v.play().catch(() => {
    });
  }
  /** Kaynak listesi değişti (dublaj dili): aynı biçimde (yoksa ilk oynatılabilende) konum, oynatma ve kalite korunur. */
  async switchList(sources, priority) {
    const v = this.ctx.video;
    const format = this.format;
    const label = this.activeLabel;
    const resume = Number.isFinite(v.duration) ? v.currentTime : 0;
    const play = !v.paused;
    this.groups = groupSources(sources, priority);
    const same = this.groups.findIndex((g) => g.format === format && !cannotPlay(g, v));
    this.fallbackPending = true;
    await this.activate(same >= 0 ? same : this.firstPlayable(), resume, play, label);
  }
  /** Hata ekranındaki "Tekrar dene": birden fazla grup varsa en öncelikli gruptan baştan başla. */
  async retry() {
    const { ctx } = this;
    const owned = this.groups.some((g) => g.sources.some((s) => s.src === ctx.sources.currentSrc));
    if (this.groups.length < 2 || !owned) return ctx.sources.reload();
    const resumeTime = Number.isFinite(ctx.video.duration) ? ctx.video.currentTime : 0;
    this.fallbackPending = true;
    await this.activate(this.firstPlayable(), resumeTime, true);
  }
  /** MP4 kalitesi değişirken konum ve oynatma durumu korunur. */
  async switchQuality(source) {
    const { ctx } = this;
    const v = ctx.video;
    this.activeLabel = source.label;
    this.renderQualities();
    const resumeTime = v.currentTime;
    const wasPlaying = !v.paused;
    await ctx.sources.load(source.src, source.type);
    ctx.host.dispatchEvent(new CustomEvent("hp:qualitychange", { detail: { label: source.label, auto: false, height: sourceHeight(source) ?? null, bitrate: null } }));
    const play = () => void (wasPlaying && v.play().catch(() => {
    }));
    if (resumeTime <= 0.5) return play();
    let tries = 0;
    const settle = () => {
      clearTimeout(timer);
      v.removeEventListener("seeked", keep);
      play();
    };
    const keep = () => {
      if (v.currentTime < 0.5 && tries++ < 2) v.currentTime = resumeTime;
      else settle();
    };
    const timer = setTimeout(settle, 3e3);
    v.addEventListener("seeked", keep);
    if (v.readyState >= 1) v.currentTime = resumeTime;
    else v.addEventListener("loadedmetadata", () => v.currentTime = resumeTime, { once: true });
  }
  renderQualities() {
    const sources = this.current;
    if (sources.length <= 1) return;
    const gate = this.ctx.gate();
    this.ctx.controlBar().setQualities(
      sources.map((s) => {
        const locked = this.locked(s);
        return { label: s.label, locked, onSelect: locked ? () => gate == null ? void 0 : gate.requestUnlock() : () => void this.switchQuality(s) };
      }),
      this.activeLabel || sources[0].label
    );
  }
  /** Kilitli kalite var mı (ödüllü reklam butonu yalnızca o zaman görünür) ve en yükseğinin etiketi. */
  lockedLabel() {
    const gate = this.ctx.gate();
    if (!gate) return null;
    const heights = [];
    if (this.hlsLevels.length > 1) {
      for (const l of this.hlsLevels) if (gate.isLocked(l.height)) heights.push(l.height);
    } else {
      for (const s of this.current) {
        const h = sourceHeight(s);
        if (this.current.length > 1 && gate.isLocked(h)) heights.push(h ?? 0);
      }
    }
    if (!heights.length) return null;
    return `${Math.max(...heights)}p`;
  }
  /** Kilit durumu değişti: menüleri yeniden kur, HLS üst sınırını güncelle; `upgrade` ise en iyi kaliteye geç. */
  refreshGate(upgrade) {
    if (this.hlsLevels.length > 1) {
      this.onHlsLevels(this.hlsLevels, upgrade ? -1 : this.hlsActive);
      if (upgrade) this.ctx.sources.setLevel(-1);
    } else if (this.current.length > 1) {
      const free = this.current.filter((s) => !this.locked(s));
      const best = upgrade && free.length ? highest(free) : null;
      const active = this.current.find((s) => s.label === this.activeLabel);
      const target = best ?? (active && this.locked(active) ? this.initial(this.current) : null);
      if (target && target.label !== this.activeLabel) void this.switchQuality(target);
      else this.renderQualities();
    }
    this.ctx.onQualitiesChanged();
  }
  /** Dil değişince "Otomatik" satırı yeni dilde. */
  refreshLabels() {
    if (this.hlsShown) this.onHlsLevels(this.hlsLevels, this.hlsActive);
  }
}
const SEEK_MIN_SEC = 0.5;
const TIME_INTERVAL_MS = 250;
class MediaEvents {
  constructor(host, video, deps) {
    __publicField(this, "lastTime", 0);
    __publicField(this, "lastTimeAt", 0);
    __publicField(this, "seekFrom", null);
    __publicField(this, "buffering", false);
    __publicField(this, "chapter", -1);
    __publicField(this, "ac", null);
    __publicField(this, "onTime", () => {
      const v = this.video;
      if (this.seekFrom === null) this.lastTime = v.currentTime;
      if (this.buffering && !v.paused && v.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) this.setBuffering(false);
      this.updateChapter();
      if (this.deps.isAdActive()) return;
      const now = performance.now();
      if (now - this.lastTimeAt < TIME_INTERVAL_MS) return;
      this.lastTimeAt = now;
      this.emit(new CustomEvent("hp:timeupdate", { detail: { currentTime: v.currentTime, duration: v.duration, buffered: this.bufferedEnd() } }));
    });
    __publicField(this, "onVolume", () => {
      this.emit(new CustomEvent("hp:volumechange", { detail: { volume: this.video.volume, muted: this.video.muted } }));
    });
    __publicField(this, "onSeeking", () => {
      const to = this.video.currentTime;
      if (Math.abs(to - this.lastTime) < SEEK_MIN_SEC) return;
      this.seekFrom ?? (this.seekFrom = this.lastTime);
      this.emit(new CustomEvent("hp:seeking", { detail: { from: this.seekFrom, to } }));
    });
    __publicField(this, "onSeeked", () => {
      if (this.seekFrom === null) return;
      const from = this.seekFrom;
      this.seekFrom = null;
      this.lastTime = this.video.currentTime;
      this.emit(new CustomEvent("hp:seeked", { detail: { from, to: this.video.currentTime } }));
      this.updateChapter();
    });
    __publicField(this, "onWaiting", () => {
      if (!this.deps.isAdActive()) this.setBuffering(true);
    });
    __publicField(this, "onPlaying", () => this.setBuffering(false));
    __publicField(this, "onMeta", () => {
      const v = this.video;
      this.lastTime = v.currentTime;
      this.seekFrom = null;
      this.chapter = -1;
      this.emit(new CustomEvent("hp:loadedmetadata", { detail: { duration: v.duration, width: v.videoWidth, height: v.videoHeight, live: v.duration === Infinity } }));
      this.updateChapter();
    });
    __publicField(this, "onEmptied", () => {
      this.setBuffering(false);
      this.seekFrom = null;
    });
    this.host = host;
    this.video = video;
    this.deps = deps;
  }
  emit(event) {
    this.host.dispatchEvent(event);
  }
  /** Oynatma konumunu kapsayan buffer aralığının sonu. */
  bufferedEnd() {
    const { buffered, currentTime } = this.video;
    for (let i = 0; i < buffered.length; i++) {
      if (buffered.start(i) <= currentTime + 0.1 && buffered.end(i) >= currentTime) return buffered.end(i);
    }
    return currentTime;
  }
  setBuffering(on) {
    if (on === this.buffering) return;
    this.buffering = on;
    this.emit(new CustomEvent("hp:buffering", { detail: { buffering: on } }));
  }
  updateChapter() {
    const list = this.deps.segments();
    if (!(list == null ? void 0 : list.length)) return;
    const t = this.video.currentTime;
    const index = list.findIndex((s2) => t >= s2.start && t < s2.end);
    if (index === this.chapter) return;
    this.chapter = index;
    const s = list[index];
    this.emit(new CustomEvent("hp:chapterchange", { detail: s ? { index, title: s.text, start: s.start, end: s.end } : { index: -1 } }));
  }
  attach() {
    var _a;
    const v = this.video;
    (_a = this.ac) == null ? void 0 : _a.abort();
    const o = { signal: (this.ac = new AbortController()).signal };
    v.addEventListener("timeupdate", this.onTime, o);
    v.addEventListener("volumechange", this.onVolume, o);
    v.addEventListener("seeking", this.onSeeking, o);
    v.addEventListener("seeked", this.onSeeked, o);
    v.addEventListener("waiting", this.onWaiting, o);
    v.addEventListener("playing", this.onPlaying, o);
    v.addEventListener("pause", this.onPlaying, o);
    v.addEventListener("loadedmetadata", this.onMeta, o);
    v.addEventListener("emptied", this.onEmptied, o);
  }
  detach() {
    var _a;
    (_a = this.ac) == null ? void 0 : _a.abort();
    this.ac = null;
  }
}
const fromVideo = (v) => ({
  paused: v.paused,
  ended: v.ended,
  currentTime: v.currentTime,
  duration: v.duration,
  volume: v.volume,
  muted: v.muted,
  playbackRate: v.playbackRate
});
class PlayerState {
  constructor(host, video) {
    __publicField(this, "state");
    __publicField(this, "notified");
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "queued", false);
    this.state = this.notified = Object.freeze({
      ...fromVideo(video),
      src: null,
      format: null,
      buffering: false,
      seeking: false,
      bufferedEnd: 0,
      live: false,
      atLiveEdge: false,
      fullscreen: false,
      pip: false,
      casting: false,
      ad: null,
      quality: null,
      subtitle: null,
      chapter: null,
      error: null
    });
    const on = (name, patch) => host.addEventListener(name, (e) => this.set(patch(e.detail)));
    on("hp:ready", () => fromVideo(video));
    on("hp:play", () => ({ paused: false, ended: false, error: null }));
    on("hp:pause", () => ({ paused: true }));
    on("hp:ended", () => ({ paused: true, ended: true }));
    on("hp:timeupdate", (d) => ({ currentTime: d.currentTime, duration: d.duration, bufferedEnd: d.buffered }));
    on("hp:volumechange", (d) => ({ volume: d.volume, muted: d.muted }));
    on("hp:ratechange", (d) => ({ playbackRate: d.rate }));
    on("hp:seeking", (d) => ({ seeking: true, currentTime: d.to }));
    on("hp:seeked", (d) => ({ seeking: false, currentTime: d.to, ended: false }));
    on("hp:buffering", (d) => ({ buffering: d.buffering }));
    on("hp:loadedmetadata", (d) => ({ duration: d.duration, live: d.live }));
    on("hp:sourcechange", (d) => ({ src: d.src, format: d.format, ended: false, seeking: false, error: null, chapter: null, live: false, atLiveEdge: false }));
    on("hp:live", (d) => ({ atLiveEdge: d.atLiveEdge }));
    on("hp:fullscreen", (d) => ({ fullscreen: d.state === "enter" }));
    on("hp:pip", (d) => ({ pip: d.state === "enter" }));
    on("hp:cast", (d) => d.state === "connected" ? { casting: true } : d.state === "disconnected" ? { casting: false } : {});
    on("hp:adstart", (d) => ({ ad: { type: d.type, linear: d.linear !== false } }));
    on("hp:adend", () => ({ ad: null }));
    on("hp:qualitychange", (d) => ({ quality: d }));
    on("hp:subtitlechange", (d) => ({ subtitle: d.label ? d : null }));
    on("hp:chapterchange", (d) => ({ chapter: d.index < 0 ? null : d }));
    on("hp:error", (d) => ({ error: d }));
  }
  get() {
    return this.state;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  }
  set(patch) {
    const cur = this.state;
    const changed = Object.keys(patch).some((k) => !Object.is(cur[k], patch[k]));
    if (!changed) return;
    this.state = Object.freeze({ ...cur, ...patch });
    if (this.queued) return;
    this.queued = true;
    queueMicrotask(() => this.flush());
  }
  flush() {
    this.queued = false;
    const prev = this.notified;
    this.notified = this.state;
    for (const fn of [...this.listeners]) {
      try {
        fn(this.state, prev);
      } catch (err) {
        console.error(err);
      }
    }
  }
}
function definePlugin(plugin) {
  if (!plugin || typeof plugin.name !== "string" || !/^[\w.:-]+$/.test(plugin.name)) {
    throw new TypeError('definePlugin: "name" is required (letters, digits, "-", "_", ".", ":")');
  }
  if (typeof plugin.setup !== "function") throw new TypeError(`definePlugin(${plugin.name}): "setup" must be a function`);
  return plugin;
}
const globalEntries = [];
const listeners$1 = /* @__PURE__ */ new Set();
function registerPlugin(plugin, options) {
  const entry = [plugin, options];
  globalEntries.push(entry);
  notify();
  return () => {
    const i = globalEntries.indexOf(entry);
    if (i >= 0) {
      globalEntries.splice(i, 1);
      notify();
    }
  };
}
function globalPluginEntries() {
  return globalEntries.slice();
}
function onGlobalPluginsChange(listener) {
  listeners$1.add(listener);
  return () => listeners$1.delete(listener);
}
function notify() {
  for (const l of listeners$1) {
    try {
      l();
    } catch {
    }
  }
}
const tr = {
  play: "Oynat",
  pause: "Duraklat",
  mute: "Sessize al",
  unmute: "Sesi aç",
  volume: "Ses seviyesi",
  seekBar: "Video konumu",
  lang: "tr",
  videoPlayer: "Video oynatıcı",
  audioPlayer: "Ses oynatıcı",
  seekValueText: (current, duration) => `${current} / ${duration}`,
  srPlaying: "Oynatılıyor",
  srPaused: "Duraklatıldı",
  srMuted: "Ses kapatıldı",
  srUnmuted: "Ses açıldı",
  srVolume: (percent) => `Ses yüzde ${percent}`,
  srSpeed: (rate) => `Hız ${rate}x`,
  srCaptionsOn: (label) => `Altyazı açık: ${label}`,
  srCaptionsOff: "Altyazı kapalı",
  srFullscreenOn: "Tam ekran",
  srFullscreenOff: "Tam ekrandan çıkıldı",
  srPipOn: "Pencere içinde pencere açık",
  srPipOff: "Pencere içinde pencere kapalı",
  srQuality: (label) => `Kalite ${label}`,
  srSeeked: (time) => `Konum ${time}`,
  settings: "Ayarlar",
  pip: "Resim içinde resim",
  moreControls: "Diğer kontroller",
  skipBack: (seconds) => `${seconds} saniye geri`,
  skipForward: (seconds) => `${seconds} saniye ileri`,
  secondsShort: "sn",
  audioTrack: "Ses",
  statsTitle: "İstatistikler",
  statsClose: "İstatistikleri kapat",
  statsEngine: "Motor",
  statsResolution: "Video / ekran",
  statsQuality: "Kalite",
  statsCodecs: "Codec",
  statsBandwidth: "Bant genişliği",
  statsBuffer: "Buffer (ileri)",
  statsDropped: "Düşen kare",
  statsLatency: "Canlı gecikme",
  statsSpeedVolume: "Hız / ses",
  statsSource: "Kaynak",
  statsVersion: "Sürüm",
  debugTitle: "Hata ayıklama",
  debugClose: "Hata ayıklamayı kapat",
  debugCopy: "Kopyala",
  debugCopied: "Kopyalandı",
  debugClear: "Temizle",
  debugEmpty: "Kayıtlı hata yok.",
  debugFatal: "Oynatmayı durdurdu",
  debugSourceMedia: "Medya",
  debugSourceStream: "Yayın",
  debugSourceAds: "Reklam",
  debugSourceSubtitles: "Altyazı",
  debugSourcePlayer: "Player",
  adLabel: "Reklam",
  adReturnFullscreen: "Tam ekrana dön",
  adReturnPip: "Küçük pencereye dön",
  audioVinyl: "Plak — ileri / geri sarmak için çevirin",
  fullscreenEnter: "Tam ekran",
  fullscreenExit: "Tam ekrandan çık",
  playbackSpeed: "Oynatma Hızı",
  normal: "Normal",
  quality: "Kalite",
  captions: "Altyazı",
  captionsOff: "Kapalı",
  captionsTurnOn: "Altyazıyı aç",
  captionsTurnOff: "Altyazıyı kapat",
  captionSettings: "Altyazı ayarları",
  rewardedButton: "{quality} kilidini aç",
  rewardedTitle: "{quality} kalitesini aç",
  rewardedBody: "Kısa bir reklam izleyin, {quality} kalitesi {duration} açık kalsın. Vazgeçerseniz video şu anki kalitede devam eder.",
  rewardedWatch: "Reklamı izle",
  rewardedDecline: "Vazgeç",
  rewardedLoading: "Reklam hazırlanıyor…",
  rewardedNoFill: "Şu an gösterilecek reklam yok. Biraz sonra tekrar deneyin.",
  rewardedOk: "Tamam",
  rewardedUnlocked: "{quality} açıldı",
  rewardedUnlockedNoAd: "Şu an reklam yoktu — {quality} yine de açıldı",
  rewardedForVideo: "bu video boyunca",
  rewardedForSession: "bu oturum boyunca",
  rewardedForMinutes: "{n} dakika boyunca",
  sponsorPresents: "{name} sunar",
  captionSize: "Yazı Boyutu",
  captionSizeSmall: "Küçük",
  captionSizeNormal: "Normal",
  captionSizeLarge: "Büyük",
  captionResetPosition: "Konumu sıfırla",
  captionBgColor: "Arka Plan Rengi",
  captionTextColor: "Yazı Rengi",
  captionDragHandle: "Altyazı konumu — tutup sürükleyin",
  autoQuality: "Oto",
  loop: "Döngü",
  close: "Kapat",
  retry: "Tekrar Dene",
  errorAborted: "Video yüklemesi iptal edildi.",
  errorNetwork: "Ağ hatası — video yüklenemedi.",
  errorDecode: "Video kodu çözülemedi.",
  errorSrcNotSupported: "Bu video kaynağı desteklenmiyor.",
  errorDrm: "Bu korumalı video bu cihazda ya da tarayıcıda oynatılamıyor.",
  errorGeneric: "Video oynatılırken bir hata oluştu.",
  errorCode: "Hata kodu",
  countdownRemaining: "Kalan süre",
  geoDefaultWarning: "Erişim engellendi.",
  geoUnknownCountry: "Ülke bilgisi bulunamadı.",
  redirectCancel: "İptal",
  redirectPlayNow: "Şimdi Oynat",
  redirectCountdown: (seconds) => `Sıradaki video ${seconds} saniye içinde oynatılacak.`,
  redirectNowPlaying: "Video oynatılıyor...",
  redirectUpNext: "Sıradaki",
  redirectCancelCard: "Sıradakini iptal et",
  audioDescriptionTag: "sesli betimleme",
  skipIntro: "İntroyu atla",
  skipRecap: "Özeti atla",
  skipCredits: "Jeneriği atla",
  skipSegment: "Atla",
  a11yMenu: "Erişilebilirlik",
  a11yZoom: "Yakınlaştırma",
  a11yFilter: "Görüntü filtresi",
  a11yFilterNone: "Doğal",
  a11yFilterGrayscale: "Siyah-beyaz",
  a11yFilterDaylight: "Gün ışığı",
  a11yFilterNight: "Gece ışığı",
  a11yFilterContrast: "Yüksek kontrast",
  a11yFilterProtanopia: "Kırmızı körlüğü",
  a11yFilterDeuteranopia: "Yeşil körlüğü",
  a11yFilterTritanopia: "Mavi körlüğü",
  a11yMono: "Mono ses",
  a11yBoost: "Ses güçlendirme",
  a11yLargeControls: "Büyük kontroller",
  a11yShortcuts: "Klavye kısayolları",
  a11yOn: "Açık",
  a11yOff: "Kapalı",
  a11yUnavailable: "Kullanılamaz",
  a11yZoomReset: "Yakınlaştırmayı sıfırla",
  a11yClose: "Kapat",
  a11yKeyPlay: "Oynat / duraklat",
  a11yKeySeek: (seconds) => `${seconds} sn geri / ileri`,
  a11yKeyVolume: "Sesi aç / kıs",
  a11yKeyMute: "Sesi kapat / aç",
  a11yKeyCaptions: "Altyazıyı aç / kapat",
  a11yKeyFullscreen: "Tam ekran",
  a11yKeyFrame: "Bir kare geri / ileri",
  a11yKeyPip: "Pencere içinde pencere",
  a11yKeyStartEnd: "Başa / sona git",
  a11yKeyJump: "Videonun %0–90 noktasına git",
  a11yKeySpeed: "Yavaşlat / hızlandır",
  a11yKeyZoom: "Yakınlaştır / uzaklaştır, sıfırla",
  a11yKeyPan: "Yakınlaştırılmış görüntüde gezin",
  a11yKeyShortcuts: "Bu listeyi aç / kapat",
  historyResumed: (time) => `Kaldığınız yerden devam: ${time}`,
  historyRestart: "Baştan başla",
  qrResumeTitle: "Devam etmek için kodu telefonunuzla okutun",
  qrResumeDontShowAgain: "Bir daha gösterme",
  qrResumeContinue: "Devam Et",
  qrResumeMenuLabel: "QR ile Devam Et",
  qrResumeOn: "Açık",
  qrResumeOff: "Kapalı",
  pauseAdLabel: "Sponsorlu",
  pauseAdClose: "Reklamı kapat",
  adTriggerLabel: "Reklam",
  castButton: "TV'ye yayınla",
  airplayButton: "AirPlay",
  castPlayingOn: "{device} cihazında oynatılıyor",
  castDeviceFallback: "TV",
  castAdOnTv: "TV'de reklam oynatılıyor",
  airplayPlaying: "AirPlay ile oynatılıyor",
  pauseAdResume: "Videoya devam et",
  markerLearnMore: "Daha fazla bilgi",
  markerContinue: "Devam et",
  playlistTitle: "Oynatma Listesi",
  playlistPrev: "Önceki",
  playlistNext: "Sonraki",
  videoFallbackTitle: (index) => `Video ${index + 1}`,
  storyPrev: "Önceki video",
  storyNext: "Sonraki video",
  storyAllVideos: "Tüm videolar",
  dubbingTitle: "Ses / Dil",
  liveClock: "Canlı saat",
  live: "CANLI",
  goToLive: "Canlıya git"
};
const en = {
  play: "Play",
  pause: "Pause",
  mute: "Mute",
  unmute: "Unmute",
  volume: "Volume",
  seekBar: "Seek",
  lang: "en",
  videoPlayer: "Video player",
  audioPlayer: "Audio player",
  seekValueText: (current, duration) => `${current} of ${duration}`,
  srPlaying: "Playing",
  srPaused: "Paused",
  srMuted: "Muted",
  srUnmuted: "Unmuted",
  srVolume: (percent) => `Volume ${percent}%`,
  srSpeed: (rate) => `Speed ${rate}x`,
  srCaptionsOn: (label) => `Captions on: ${label}`,
  srCaptionsOff: "Captions off",
  srFullscreenOn: "Fullscreen",
  srFullscreenOff: "Exited fullscreen",
  srPipOn: "Picture-in-picture on",
  srPipOff: "Picture-in-picture off",
  srQuality: (label) => `Quality ${label}`,
  srSeeked: (time) => `Position ${time}`,
  settings: "Settings",
  pip: "Picture-in-picture",
  moreControls: "More controls",
  skipBack: (seconds) => `Back ${seconds} seconds`,
  skipForward: (seconds) => `Forward ${seconds} seconds`,
  secondsShort: "s",
  audioTrack: "Audio",
  statsTitle: "Stats",
  statsClose: "Close stats",
  statsEngine: "Engine",
  statsResolution: "Video / viewport",
  statsQuality: "Quality",
  statsCodecs: "Codecs",
  statsBandwidth: "Bandwidth",
  statsBuffer: "Buffer (ahead)",
  statsDropped: "Dropped frames",
  statsLatency: "Live latency",
  statsSpeedVolume: "Speed / volume",
  statsSource: "Source",
  statsVersion: "Version",
  debugTitle: "Debug log",
  debugClose: "Close debug log",
  debugCopy: "Copy",
  debugCopied: "Copied",
  debugClear: "Clear",
  debugEmpty: "No errors logged.",
  debugFatal: "Stopped playback",
  debugSourceMedia: "Media",
  debugSourceStream: "Stream",
  debugSourceAds: "Ads",
  debugSourceSubtitles: "Subtitles",
  debugSourcePlayer: "Player",
  adLabel: "Ad",
  adReturnFullscreen: "Back to full screen",
  adReturnPip: "Back to picture-in-picture",
  audioVinyl: "Record — turn it to scrub",
  fullscreenEnter: "Fullscreen",
  fullscreenExit: "Exit fullscreen",
  playbackSpeed: "Playback speed",
  normal: "Normal",
  quality: "Quality",
  captions: "Captions",
  captionsOff: "Off",
  captionsTurnOn: "Turn on captions",
  captionsTurnOff: "Turn off captions",
  captionSettings: "Subtitle settings",
  rewardedButton: "Unlock {quality}",
  rewardedTitle: "Unlock {quality}",
  rewardedBody: "Watch a short ad to keep {quality} unlocked {duration}. If you skip it, the video keeps playing at the current quality.",
  rewardedWatch: "Watch ad",
  rewardedDecline: "No thanks",
  rewardedLoading: "Loading ad…",
  rewardedNoFill: "No ad is available right now. Please try again in a moment.",
  rewardedOk: "OK",
  rewardedUnlocked: "{quality} unlocked",
  rewardedUnlockedNoAd: "No ad right now — {quality} unlocked anyway",
  rewardedForVideo: "for this video",
  rewardedForSession: "for this session",
  rewardedForMinutes: "for {n} minutes",
  sponsorPresents: "Presented by {name}",
  captionSize: "Font Size",
  captionSizeSmall: "Small",
  captionSizeNormal: "Normal",
  captionSizeLarge: "Large",
  captionResetPosition: "Reset position",
  captionBgColor: "Background Color",
  captionTextColor: "Text Color",
  captionDragHandle: "Caption position — drag to move",
  autoQuality: "Auto",
  loop: "Loop",
  close: "Close",
  retry: "Retry",
  errorAborted: "Video loading was aborted.",
  errorNetwork: "Network error — the video could not load.",
  errorDecode: "The video could not be decoded.",
  errorSrcNotSupported: "This video source is not supported.",
  errorDrm: "This protected video cannot be played on this device or browser.",
  errorGeneric: "An error occurred while playing the video.",
  errorCode: "Error code",
  countdownRemaining: "Time remaining",
  geoDefaultWarning: "Access denied.",
  geoUnknownCountry: "No country information found.",
  redirectCancel: "Cancel",
  redirectPlayNow: "Play now",
  redirectCountdown: (seconds) => `Next video will play in ${seconds} seconds.`,
  redirectUpNext: "Up next",
  redirectCancelCard: "Cancel up next",
  audioDescriptionTag: "audio description",
  skipIntro: "Skip intro",
  skipRecap: "Skip recap",
  skipCredits: "Skip credits",
  skipSegment: "Skip",
  a11yMenu: "Accessibility",
  a11yZoom: "Zoom",
  a11yFilter: "Picture filter",
  a11yFilterNone: "Natural",
  a11yFilterGrayscale: "Black and white",
  a11yFilterDaylight: "Daylight",
  a11yFilterNight: "Night light",
  a11yFilterContrast: "High contrast",
  a11yFilterProtanopia: "Red-blind",
  a11yFilterDeuteranopia: "Green-blind",
  a11yFilterTritanopia: "Blue-blind",
  a11yMono: "Mono audio",
  a11yBoost: "Volume boost",
  a11yLargeControls: "Large controls",
  a11yShortcuts: "Keyboard shortcuts",
  a11yOn: "On",
  a11yOff: "Off",
  a11yUnavailable: "Unavailable",
  a11yZoomReset: "Reset zoom",
  a11yClose: "Close",
  a11yKeyPlay: "Play / pause",
  a11yKeySeek: (seconds) => `Back / forward ${seconds} s`,
  a11yKeyVolume: "Volume up / down",
  a11yKeyMute: "Mute / unmute",
  a11yKeyCaptions: "Captions on / off",
  a11yKeyFullscreen: "Fullscreen",
  a11yKeyFrame: "Previous / next frame",
  a11yKeyPip: "Picture-in-picture",
  a11yKeyStartEnd: "Go to start / end",
  a11yKeyJump: "Jump to 0–90% of the video",
  a11yKeySpeed: "Slower / faster",
  a11yKeyZoom: "Zoom in / out, reset",
  a11yKeyPan: "Move around the zoomed picture",
  a11yKeyShortcuts: "Open / close this list",
  historyResumed: (time) => `Resumed at ${time}`,
  historyRestart: "Start over",
  redirectNowPlaying: "Now playing...",
  qrResumeTitle: "Scan to continue watching on your phone",
  qrResumeDontShowAgain: "Don't show again",
  qrResumeContinue: "Continue",
  qrResumeMenuLabel: "Continue via QR",
  qrResumeOn: "On",
  qrResumeOff: "Off",
  pauseAdLabel: "Sponsored",
  pauseAdClose: "Close ad",
  adTriggerLabel: "Advertisement",
  castButton: "Cast to TV",
  airplayButton: "AirPlay",
  castPlayingOn: "Playing on {device}",
  castDeviceFallback: "TV",
  castAdOnTv: "An ad is playing on the TV",
  airplayPlaying: "Playing via AirPlay",
  pauseAdResume: "Resume video",
  markerLearnMore: "Learn more",
  markerContinue: "Continue",
  playlistTitle: "Playlist",
  playlistPrev: "Previous",
  playlistNext: "Next",
  videoFallbackTitle: (index) => `Video ${index + 1}`,
  storyPrev: "Previous video",
  storyNext: "Next video",
  storyAllVideos: "All videos",
  dubbingTitle: "Audio / Language",
  liveClock: "Live clock",
  live: "LIVE",
  goToLive: "Go to live"
};
const loaded = { tr, en };
const EXTRA_LOCALES = "ar az bg bn ca cs cy da de el es et eu fa fi fr gd gl he hi hr hu hy id it ja ka ko lt lv mr ms nb ne nl nn pl pt-BR pt ro ru sk sl sq sr sv sw ta te th uk ur vi zh-CN zh-TW".split(" ");
const pluginStrings = [];
const listeners = /* @__PURE__ */ new Set();
const RTL = /* @__PURE__ */ new Set(["ar", "he", "fa", "ur", "ps", "sd", "yi", "ckb", "dv", "ug"]);
function isRtl(lang) {
  return RTL.has(lang.toLowerCase().split("-")[0]);
}
function resolveCode(locale) {
  const lower = locale.toLowerCase();
  const known = [...Object.keys(loaded), ...EXTRA_LOCALES];
  const exact = known.find((k) => k.toLowerCase() === lower);
  if (exact) return exact;
  if (/^zh-(hant|tw|hk|mo)/.test(lower) && known.includes("zh-TW")) return "zh-TW";
  if (lower.startsWith("zh") && known.includes("zh-CN")) return "zh-CN";
  const base = lower.split("-")[0];
  return known.find((k) => k.toLowerCase() === base) ?? known.find((k) => k.toLowerCase().startsWith(`${base}-`)) ?? null;
}
function registerLocaleStrings(strings) {
  if (pluginStrings.includes(strings)) return;
  pluginStrings.push(strings);
  for (const fn of listeners) fn();
}
function onLocaleStrings(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function createLocaleStrings(locale, overrides) {
  const code = locale ? resolveCode(locale) ?? locale : "tr";
  const base = loaded[code] ?? en;
  const extra = Object.assign({}, ...pluginStrings.map((p) => code === "tr" ? p.tr : p.en));
  return { ...base, ...extra, ...overrides };
}
function applyLocale(target, locale, overrides) {
  Object.assign(target, createLocaleStrings(locale, overrides));
}
const pending = /* @__PURE__ */ new Map();
function ensureLocale(locale) {
  if (!locale) return Promise.resolve(false);
  const code = resolveCode(locale);
  if (code && loaded[code]) return Promise.resolve(false);
  const key = code ?? locale;
  let p = pending.get(key);
  if (!p) {
    p = (async () => {
      const strings = code ? await (await import("./load-extra-BGi8bCtn.js")).loadExtraLocale(code) : await (await import("./load-extra-BGi8bCtn.js")).machineTranslate(locale, en);
      if (!strings) return false;
      loaded[code ?? locale] = strings;
      return true;
    })().catch(() => false);
    pending.set(key, p);
  }
  return p;
}
const DEFAULT_PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
const noop = () => {
};
const DEFAULT_AUTO_HIDE_DELAY_MS = 1200;
const DEFAULT_CURSOR_HIDE_DELAY_MS = 5e3;
const DEFAULT_SKIP_SECONDS = 10;
const DEFAULT_KEYBOARD_SEEK_STEP = 5;
const STREAM_AUDIO_SUBMENU_KEY = "stream-audio";
const HOPE_PLAYER_VERSION = "1.23.1";
const CAST_MIME = {
  hls: "application/x-mpegurl",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  ogg: "audio/ogg",
  wav: "audio/wav",
  flac: "audio/flac"
};
const TEMPLATE = (
  /* html */
  `
  <div class="video-area">
    <div class="media-layer">
      <video part="video" playsinline webkit-playsinline preload="metadata"></video>
      <div part="ad-layer" class="hp:absolute hp:inset-0 hp:z-10 hp:hidden"></div>
    </div>
  </div>
`
);
function normalizeAspectRatio(value) {
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? String(value) : null;
  if (typeof value !== "string") return null;
  const m = value.trim().match(/^(\d+(?:\.\d+)?)\s*(?:[:/]\s*(\d+(?:\.\d+)?))?$/);
  if (!m || Number(m[1]) <= 0 || m[2] !== void 0 && Number(m[2]) <= 0) return null;
  return m[2] !== void 0 ? `${m[1]} / ${m[2]}` : m[1];
}
const ElementBase = typeof HTMLElement === "undefined" ? class {
} : HTMLElement;
const _HopePlayerElement = class _HopePlayerElement extends ElementBase {
  constructor() {
    super();
    __publicField(this, "root");
    __publicField(this, "videoArea");
    __publicField(this, "videoEl");
    __publicField(this, "mediaEvents");
    /** Oynatma durumu: `get()` anlık görüntü, `subscribe()` değişimler. */
    __publicField(this, "state");
    /** Son bildirilen durumlar — olay yalnızca değişince gelir. */
    __publicField(this, "adLayerEl");
    __publicField(this, "chromeEl");
    __publicField(this, "centerPlay");
    /** Dokunuş / tık (bkz. controllers/TapController). */
    __publicField(this, "tap");
    /** Tam ekran (bkz. controllers/FullscreenController). */
    __publicField(this, "fullscreen");
    /** Altyazılar (bkz. controllers/CaptionsController). */
    __publicField(this, "captions");
    /** Kaynaklar ve kalite menüsü (bkz. controllers/SourceController). */
    __publicField(this, "source");
    __publicField(this, "lastUserInputAt", -Infinity);
    __publicField(this, "captionRenderer");
    /** options.miniProgress açıkken kurulur. */
    __publicField(this, "miniProgress", null);
    /** Paylaşılan durum (bkz. state/playerState). */
    __publicField(this, "store", createPlayerStore());
    /** Kontrollerin görünürlüğü (bkz. controllers/ChromeController). */
    __publicField(this, "chrome");
    __publicField(this, "sourceManager");
    __publicField(this, "controlBar");
    __publicField(this, "tooltip");
    __publicField(this, "keyboard");
    __publicField(this, "loadingSpinner");
    /** Reklamlar: IMA, preroll kapısı, duraklatma reklamı, tetikleyiciler, sponsorluk, DAI, SCTE-35 (bkz. controllers/AdsCoordinator). */
    __publicField(this, "ads");
    __publicField(this, "errorScreen");
    /** İleri/geri sarmada sağda/solda beliren anlık bildirim. */
    __publicField(this, "seekFeedback");
    __publicField(this, "connAbort", null);
    __publicField(this, "contextMenu");
    /** options.contextMenu çözülmüş hali — null = kapalı (tarayıcının kendi menüsü). */
    __publicField(this, "contextMenuConfig", { stats: false });
    /** İlk açılışta yüklenir (plugins/stats). */
    __publicField(this, "statsPanel", null);
    __publicField(this, "debugPanel", null);
    /** options.debug — sağ tık menüsündeki "Hata ayıklama" girişini açar. */
    __publicField(this, "debugEnabled", false);
    /** Player'ın tüm hataları (medya, yayın, reklam, altyazı) — her zaman tutulur; bkz. `errorLog`. */
    __publicField(this, "log", new ErrorLog());
    /** options.tapGestures kuruluysa (plugins/tap-gestures). */
    __publicField(this, "tapGestures", null);
    __publicField(this, "audioStage", null);
    /** Seçenekle kurulan tembel özellikler (bkz. controllers/FeatureSlot). */
    __publicField(this, "features", new FeatureRegistry());
    /** Kalite kilidi (rewardedUnlock eklentisi) — kilitliyse yüksek kaliteler menüde kilitli, HLS'te üst sınır var. */
    __publicField(this, "qualityGate", null);
    __publicField(this, "rewardedUnlock", this.features.slot());
    /** options.audio — kapak + plak sahnesi, kontroller hep görünür, tam ekran yok. */
    __publicField(this, "audioMode", false);
    __publicField(this, "gesture", this.features.slot());
    __publicField(this, "outstream", this.features.slot());
    __publicField(this, "loopSection", this.features.slot());
    __publicField(this, "inViewAutoplay", this.features.slot());
    __publicField(this, "sticky", this.features.slot());
    __publicField(this, "playlistRunner", this.features.slot());
    __publicField(this, "hopeStory", this.features.slot());
    __publicField(this, "markProgress", this.features.slot());
    __publicField(this, "segments", this.features.slot());
    __publicField(this, "spriteThumbnails", this.features.slot());
    __publicField(this, "countdownScreen", null);
    __publicField(this, "ageGate", null);
    __publicField(this, "geoChecker", null);
    __publicField(this, "redirectScreen", this.features.slot());
    __publicField(this, "transcript", this.features.slot(true));
    __publicField(this, "heatmap", this.features.slot(true));
    __publicField(this, "docPip", null);
    __publicField(this, "docPipOptions", null);
    __publicField(this, "interactive", this.features.slot(true));
    __publicField(this, "multiview", this.features.slot(true));
    __publicField(this, "share", this.features.slot(true));
    __publicField(this, "review", this.features.slot(true));
    __publicField(this, "reconnect", null);
    __publicField(this, "reconnectOpts", {});
    __publicField(this, "reconnectLoading", false);
    __publicField(this, "audioDescription", this.features.slot(true));
    __publicField(this, "privacyKey", "");
    __publicField(this, "offPrivacy", null);
    __publicField(this, "disconnectCmp", null);
    /** 1.8 eklentileri (ödeme duvarı, klip, eğitim modu…) — biri açılınca indirilir. */
    __publicField(this, "engagement", null);
    /** Eklentileri çalıştıran taraf — yalnızca bir eklenti kullanılınca indirilir (plugin-api/PluginHost). */
    __publicField(this, "pluginHost", null);
    /** Seçenekler uygulanırken eklenti senkronu bitince çözülür (reklam tag dönüşümü bekler). */
    __publicField(this, "settlePlugins", () => {
    });
    __publicField(this, "pluginsSettled", new Promise((r) => this.settlePlugins = r));
    /** `player.use()` ile çalışırken eklenenler. */
    __publicField(this, "runtimePlugins", []);
    __publicField(this, "offGlobalPlugins", null);
    __publicField(this, "localeLabels");
    /** Eklenti metinleri yüklenince sözlük tamamlanır (eklentiler ana pakete metin taşımaz). */
    __publicField(this, "offLocaleStrings", null);
    /** Kapsayıcı adı, ekran okuyucu duyuruları ve erişilebilirlik menüsü (bkz. controllers/A11yController). */
    __publicField(this, "a11y");
    __publicField(this, "playbackHistory", this.features.slot());
    __publicField(this, "qoeTracker", null);
    __publicField(this, "analyticsKey", "");
    __publicField(this, "qrResume", this.features.slot());
    __publicField(this, "castController", this.features.slot(true));
    /** İçerik Chromecast'te oynuyor (player kumanda) — yerel reklam / otomatik oynatma devre dışı. */
    __publicField(this, "casting", false);
    __publicField(this, "dubbing", this.features.slot());
    /** Kurulu dublaj menüsünün seçenekleri (değişince yeniden kurulur). */
    __publicField(this, "dubbingKey", "");
    /** Seçili dublaj dili (null = varsayılan); seçenekler yeniden uygulansa da korunur. */
    __publicField(this, "dubbingIndex", null);
    /** Son uygulanan seçenekler — dublaj geçişi kaynak listesini buradan kurar. */
    __publicField(this, "playOptions", {});
    __publicField(this, "liveWallClock", this.features.slot());
    __publicField(this, "instanceKey");
    __publicField(this, "streamAudio", { tracks: [], active: -1 });
    /** Kapı (geri sayım / yaş) açıkken ertelenen init'in en güncel options'ı — ilk tamamlanma tüketir, init bir kez koşar. */
    __publicField(this, "pendingPlaybackOptions", null);
    /**
     * countdownScreen gibi alanlar yalnızca .options ile gelir. connectedCallback'teki ilk (options'suz) geçiş chrome'u
     * bir an açıp player'ı gösteriyordu; 'boot' bloklayıcısı gerçek options gelene kadar bekletir.
     */
    __publicField(this, "bootResolved", false);
    __publicField(this, "bootGraceTimer", null);
    /**
     * Son uygulanan `.options` nesnesi + attribute'lar. `.options` element sayfaya eklenmeden önce verilince
     * connectedCallback AYNI seçenekleri yeniden uyguluyordu; değişen bir şey yoksa bu ikinci geçiş atlanır.
     */
    __publicField(this, "lastSynced", null);
    /**
     * applyOptions'ın asenkron kısmı (plugin kurulumu + kaynak yükleme) aynı anda tek kez çalışır. İki geçiş
     * üst üste binince `!this.ads.ima` gibi kontroller ikisinde de geçiyor, plugin (ör. IMA) iki kez kuruluyordu.
     * Çalışırken gelen seçenekler bekletilir; bitince yalnızca en sonuncusu uygulanır.
     */
    __publicField(this, "pluginApplyRun", null);
    __publicField(this, "pendingPluginOptions", null);
    __publicField(this, "_options", {});
    /** null = imleç hiç gizlenmez (options.cursorHideDelayMs: false). */
    __publicField(this, "cursorHideDelayMs", DEFAULT_CURSOR_HIDE_DELAY_MS);
    /** Kalite menüsünde şu an HLS seviyeleri mi var (kaynak değişince temizlemek için). */
    /** Son uygulanan options.showRemainingTime — bkz. applyOptions. */
    __publicField(this, "appliedShowRemaining");
    __publicField(this, "autoHideDelayMs", DEFAULT_AUTO_HIDE_DELAY_MS);
    /** Tüm UI'ın paylaştığı tek, mutable sözlük — dil değişince referans değil alanlar güncellenir. */
    __publicField(this, "i18n", createLocaleStrings("tr"));
    /** IMA SDK'nın kendi ad-UI dili (skip butonu/sayaç metni) de aynı dili takip etsin diye — bkz. plugins/ads/AdsController. */
    __publicField(this, "localeCode", "tr");
    __publicField(this, "onMediaError", () => {
      const err = this.videoEl.error;
      if (!err) return;
      const names = { 1: "MEDIA_ERR_ABORTED", 2: "MEDIA_ERR_NETWORK", 3: "MEDIA_ERR_DECODE", 4: "MEDIA_ERR_SRC_NOT_SUPPORTED" };
      const src = this.videoEl.currentSrc;
      this.log.add({
        source: "media",
        message: err.message || names[err.code] || `MediaError ${err.code}`,
        // Ses aygıtı yok (Firefox): video sessiz oynamaya devam ediyor — kayda düşer ama ölümcül değil.
        fatal: !isAudioOutputError(err),
        details: { code: err.code, name: names[err.code], src: src && !src.startsWith("blob:") ? src : src ? `MediaSource (${this.sourceManager.engine.engine})` : void 0 }
      });
    });
    __publicField(this, "onSubtitleError", (e) => {
      const d = e.detail;
      this.log.add({ source: "subtitles", message: `Subtitle file could not be loaded: ${d.message}`, details: { src: d.src } });
    });
    /** Sağ tık: tarayıcı menüsü yerine player adı + sürüm (options.contextMenu). */
    __publicField(this, "onContextMenu", (e) => {
      const config = this.contextMenuConfig;
      if (!config || this.tap.pointerType !== "mouse") return;
      e.preventDefault();
      this.contextMenu.show(e.clientX, e.clientY, [
        { label: "HopeCorePlayer", meta: `v${HOPE_PLAYER_VERSION}` },
        ...config.stats ? [{ label: this.i18n.statsTitle, onSelect: () => void this.toggleStats(true) }] : [],
        // Yalnızca debug açıkken ve kayıtlı bir hata varsa.
        ...this.debugEnabled && this.log.entries.length ? [{ label: this.i18n.debugTitle, meta: String(this.log.entries.length), onSelect: () => void this.showDebugLog() }] : []
      ]);
    });
    __publicField(this, "onDurationForReconnect", () => {
      if (this.videoEl.duration === Infinity && this.reconnectOpts) void this.ensureReconnect();
    });
    /** Yayında birden fazla ses izi varsa ayarlarda "Ses" alt menüsü (HLS alternatif ses / Safari audioTracks). */
    __publicField(this, "onStreamAudioTracks", (tracks, active) => {
      var _a;
      this.streamAudio = { tracks, active };
      const menu = this.controlBar.settingsMenu;
      const taken = /* @__PURE__ */ new Set();
      const named = (t) => {
        const base = streamTrackLabel(t.label, t.lang, this.localeCode);
        return t.description && !/betimleme|description|\bAD\b/i.test(base) ? `${base} (${this.i18n.audioDescriptionTag})` : base;
      };
      const labels = new Map(tracks.map((t) => [t.index, uniqueLabel(named(t), String(t.index + 1), taken)]));
      (_a = this.audioDescription.instance) == null ? void 0 : _a.onStreamTracks();
      if (tracks.length <= 1) {
        menu.unregisterSubmenu(STREAM_AUDIO_SUBMENU_KEY);
        return;
      }
      menu.registerSubmenu({
        key: STREAM_AUDIO_SUBMENU_KEY,
        title: this.i18n.audioTrack,
        getValueLabel: () => labels.get(active) ?? "",
        getItems: () => tracks.map((t) => ({ label: labels.get(t.index), active: t.index === active, onSelect: () => this.sourceManager.setAudioTrack(t.index) }))
      });
    });
    /** Playlist panelinin monte edileceği, .video-area'nın ALTINDAKİ (shadow root içi) kapsayıcı — ilk ihtiyaçta oluşturulur. */
    __publicField(this, "panelContainer", null);
    /** Çift dokunma hareketleri: options.tapGestures; verilmediyse mobil düzende ±10 sn (sarma butonları gizli). */
    __publicField(this, "tapSync", Promise.resolve());
    /** HLS yayınının bildirdiği bölüm dosyası (kaynak değişince sıfırlanır). */
    __publicField(this, "streamChapters", null);
    // ── Oynatma durumuna göre merkez buton + otomatik gizlenme ──
    __publicField(this, "onPlay", () => {
      if (this.hasAttribute("data-scrubbing")) return;
      if (this.matches(":hover")) this.chrome.scheduleCursorHide();
      if (!this.chrome.blocked) {
        this.centerPlay.setShown(false);
        this.chrome.scheduleAutoHide();
        if (this.recentUserInput()) this.centerPlay.flash();
      }
      this.dispatchEvent(new CustomEvent("hp:play"));
    });
    __publicField(this, "onPause", () => {
      if (this.hasAttribute("data-scrubbing")) return;
      this.chrome.cancelAutoHide();
      this.chrome.showCursor();
      if (!this.chrome.blocked) {
        this.centerPlay.setShown(true, this.recentUserInput());
        this.chrome.show();
      }
      this.dispatchEvent(new CustomEvent("hp:pause"));
    });
    __publicField(this, "onEnded", () => {
      this.dispatchEvent(new CustomEvent("hp:ended"));
    });
    __publicField(this, "lastRate", 1);
    __publicField(this, "onRateChange", () => {
      const v = this.videoEl;
      if (v.playbackRate === this.lastRate) return;
      this.lastRate = v.playbackRate;
      this.dispatchEvent(new CustomEvent("hp:ratechange", { detail: { rate: v.playbackRate } }));
    });
    __publicField(this, "onPointerDownFocus", () => {
      var _a;
      this.focus({ preventScroll: true });
      (_a = this.ads.ima) == null ? void 0 : _a.initializeDisplayContainerOnce();
    });
    injectIconFont();
    this.root = this.attachShadow({ mode: "open" });
    adoptRootStyle(this.root, tailwindCss);
    const wrapper = document.createElement("div");
    wrapper.className = "hp-root";
    wrapper.innerHTML = TEMPLATE;
    this.root.appendChild(wrapper);
    this.videoArea = this.root.querySelector(".video-area");
    this.videoEl = this.root.querySelector("video");
    this.adLayerEl = this.root.querySelector('[part="ad-layer"]');
    this.instanceKey = `hp-${Math.random().toString(36).slice(2, 10)}`;
    this.mediaEvents = new MediaEvents(this, this.videoEl, {
      isAdActive: () => this.isAdPlaying(),
      segments: () => this._options.segments
    });
    this.state = new PlayerState(this, this.videoEl);
    const prerollGate = new PrerollGate(this.videoEl);
    prerollGate.onWaitChange = (waiting2) => this.onPrerollWaitChange(waiting2);
    this.videoEl.addEventListener("error", this.onMediaError);
    this.videoEl.addEventListener("durationchange", this.onDurationForReconnect);
    this.videoEl.addEventListener("hp-internal:subtitle-error", this.onSubtitleError);
    for (const ev of ["enterpictureinpicture", "leavepictureinpicture"]) {
      this.videoEl.addEventListener(
        ev,
        () => this.dispatchEvent(new CustomEvent("hp:pip", { detail: { state: ev === "enterpictureinpicture" ? "enter" : "exit", mode: "native" } }))
      );
    }
    this.loadingSpinner = new LoadingSpinner(this.videoEl);
    this.root.querySelector(".media-layer").appendChild(this.loadingSpinner.el);
    this.errorScreen = new ErrorScreen(this.videoEl, this.i18n);
    this.errorScreen.setOnRetry(() => void this.source.retry());
    this.errorScreen.setOnShown(({ code, message }) => this.dispatchEvent(new CustomEvent("hp:error", { detail: { message, code } })));
    this.videoArea.appendChild(this.errorScreen.el);
    this.centerPlay = new CenterPlay({
      videoArea: this.videoArea,
      label: this.i18n.play,
      onClick: (e, onChip) => this.tap.centerClick(e, onChip),
      seekBar: () => this.controlBar.seekBar.el,
      bottomRow: () => this.controlBar.bottomRow,
      topBar: () => this.controlBar.topEl
    });
    const markInput = () => {
      this.lastUserInputAt = performance.now();
    };
    this.addEventListener("pointerdown", markInput, true);
    this.addEventListener("keydown", markInput, true);
    this.chromeEl = document.createElement("div");
    this.chromeEl.className = "hp-chrome hp:absolute hp:inset-0 hp:z-20 hp:pointer-events-none";
    this.videoArea.appendChild(this.chromeEl);
    this.chrome = new ChromeController({
      host: this,
      chromeEl: this.chromeEl,
      videoArea: this.videoArea,
      video: this.videoEl,
      setCenterPlay: (shown) => this.centerPlay.setShown(shown),
      store: this.store,
      audioMode: () => this.audioMode,
      settingsOpen: () => this.controlBar.settingsMenu.isOpen,
      pointerType: () => this.tap.pointerType,
      autoHideDelayMs: () => this.autoHideDelayMs,
      cursorHideDelayMs: () => this.cursorHideDelayMs,
      // captionRenderer / controlBar constructor'da chrome'dan SONRA kuruluyor — o ana kadarki çağrılar için güvenli.
      onVisibleChange: (visible) => {
        var _a, _b;
        (_a = this.captionRenderer) == null ? void 0 : _a.setChromeVisible(visible);
        (_b = this.controlBar) == null ? void 0 : _b.seekBar.setShown(visible);
      },
      setMiniProgress: (visible) => {
        var _a;
        return (_a = this.miniProgress) == null ? void 0 : _a.setVisible(visible);
      },
      setAdMode: (reduced) => this.controlBar.setAdMode(reduced),
      onAdPhase: () => this.onAdPhase()
    });
    this.fullscreen = new FullscreenController({
      host: this,
      video: this.videoEl,
      audioMode: () => this.audioMode,
      browserFallback: () => this._options.fullscreenMode === "browser",
      orientationLock: () => this._options.orientationLock !== false,
      onState: (active) => this.controlBar.setFullscreenState(active),
      onIosEnter: () => this.captions.showNatively(),
      onIosExit: () => this.captions.syncFromNative()
    });
    this.captions = new CaptionsController({
      host: this,
      video: this.videoEl,
      i18n: this.i18n,
      locale: () => this.localeCode,
      controlBar: () => this.controlBar,
      renderer: () => this.captionRenderer,
      selectStreamTrack: (id) => this.sourceManager.selectTextTrack(id),
      isDash: () => this.sourceManager.engine.engine === "dash.js",
      onTracksChanged: () => {
        var _a;
        return (_a = this.transcript.instance) == null ? void 0 : _a.onTracksChanged();
      }
    });
    this.tap = new TapController({
      video: this.videoEl,
      chrome: this.chrome,
      tapGestures: () => this.tapGestures,
      isHolding: () => {
        var _a;
        return !!((_a = this.gesture.instance) == null ? void 0 : _a.isCurrentlyHolding());
      },
      compact: () => this.videoArea.hasAttribute("data-compact"),
      fullscreen: () => this.fullscreen.active
    });
    this.sourceManager = new SourceManager(this.videoEl, {
      onChaptersUrl: (url) => {
        this.streamChapters = url;
        void this.syncSegments();
      },
      onLevelsChanged: (levels, active) => this.source.onHlsLevels(levels, active),
      // Çözünürlüğü bildirilmeyen (RESOLUTION'sız) seviyede "0p" gibi anlamsız bir kalite bildirilmez.
      onRendition: ({ height, bitrate }, auto) => {
        if (height > 0) this.dispatchEvent(new CustomEvent("hp:qualitychange", { detail: { label: `${height}p`, auto, height, bitrate } }));
      },
      onSourceLoad: (src, format) => {
        this.ads.onSourceLoad();
        if (this.streamChapters) {
          this.streamChapters = null;
          void this.syncSegments();
        }
        this.dispatchEvent(new CustomEvent("hp:sourcechange", { detail: { src, format } }));
      },
      onAudioTracksChanged: this.onStreamAudioTracks,
      onTextTracksFound: this.captions.onStreamTextTracks,
      onCues: this.captions.onStreamCues,
      onFatalError: (kind) => {
        const code = kind === "drm" ? 5 : kind === "unsupported" ? 4 : kind === "network" ? 2 : 3;
        this.source.streamErrorCode = code;
        this.errorScreen.showStreamError(code);
      },
      onStreamError: (e) => this.log.add({
        source: "stream",
        message: `${e.type}: ${e.details}`,
        fatal: e.fatal,
        details: { url: e.url, httpStatus: e.httpStatus, reason: e.reason, engine: e.engine ?? "hls.js" }
      })
    });
    this.ads = new AdsCoordinator({
      host: this,
      video: this.videoEl,
      videoArea: this.videoArea,
      adLayer: this.adLayerEl,
      gate: prerollGate,
      i18n: this.i18n,
      sources: this.sourceManager,
      fullscreen: this.fullscreen,
      features: this.features,
      log: this.log,
      options: () => this._options,
      locale: () => this.localeCode,
      controlBar: () => this.controlBar,
      chromeBlocked: () => this.chrome.blocked,
      blockChrome: () => this.blockChrome("ads", "reduced"),
      unblockChrome: () => this.unblockChrome("ads"),
      isAdPlaying: () => this.isAdPlaying(),
      casting: () => this.casting,
      contentKey: () => this.source.contentKey(),
      transformTag: (url, type) => this.adTagTransform(url, type),
      isAtLiveEdge: () => this.isAtLiveEdge(),
      seekToLiveEdge: () => this.seekToLiveEdge(),
      disableSeeking: () => this.disableSeeking(),
      enableSeeking: () => this.enableSeeking()
    });
    this.a11y = new A11yController({
      host: this,
      root: this.root,
      video: this.videoEl,
      i18n: this.i18n,
      mount: this.videoArea,
      isAdPlaying: () => this.isAdPlaying(),
      audioMode: () => this.audioMode,
      slot: this.features.slot(true),
      menu: () => ({
        registerSubmenu: (def) => this.controlBar.settingsMenu.registerSubmenu(def),
        unregisterSubmenu: (key) => this.controlBar.settingsMenu.unregisterSubmenu(key),
        addQuickButton: (btn, getDef, getParents) => this.controlBar.settingsMenu.addQuickButton(btn, getDef, getParents),
        seekStep: () => this.keyboard.seekStep,
        keysFor: (action) => this.keyboard.keysFor(action),
        extraShortcuts: () => {
          var _a;
          return ((_a = this.pluginHost) == null ? void 0 : _a.shortcuts()) ?? [];
        }
      })
    });
    this.source = new SourceController({
      host: this,
      video: this.videoEl,
      sources: this.sourceManager,
      i18n: this.i18n,
      controlBar: () => this.controlBar,
      options: () => this._options,
      gate: () => this.qualityGate,
      log: (entry) => this.log.add({ source: "player", ...entry }),
      dismissError: () => this.errorScreen.dismiss(),
      onQualitiesChanged: () => {
        var _a;
        return (_a = this.rewardedUnlock.instance) == null ? void 0 : _a.onQualitiesChanged();
      }
    });
    this.errorScreen.setShouldShow(() => !this.sourceManager.isRecovering() && !this.reconnectHandles() && !this.source.tryNext());
    this.controlBar = new ControlBar(
      this.videoEl,
      DEFAULT_PLAYBACK_RATES,
      {
        onRequestFullscreen: () => this.fullscreen.enter(),
        liveSyncPosition: () => {
          var _a;
          return ((_a = this.sourceManager.hlsInstance) == null ? void 0 : _a.liveSyncPosition) ?? null;
        },
        onLiveState: (atLiveEdge, behind) => this.dispatchEvent(new CustomEvent("hp:live", { detail: { atLiveEdge, behind } })),
        onExitFullscreen: () => this.fullscreen.exit(),
        isFullscreen: () => this.fullscreen.active,
        // IMA sonradan kurulur — closure'lar her çağrıda güncel this.ads.ima'yı okur.
        isAdActive: () => this.isAdPlaying(),
        interceptTogglePlay: () => this.ads.cancelWait(),
        onLoadingChange: (loading2) => this.chrome.setLoading(loading2),
        onTogglePip: () => this.toggleDocPip(),
        adTogglePlay: () => {
          var _a;
          return (_a = this.adPlayback()) == null ? void 0 : _a.toggleAdPlayPause();
        },
        adIsPaused: () => {
          var _a;
          return ((_a = this.adPlayback()) == null ? void 0 : _a.isAdPaused()) ?? true;
        },
        adVolume: {
          isAdActive: () => this.isAdPlaying(),
          getVolume: () => {
            var _a;
            return ((_a = this.adPlayback()) == null ? void 0 : _a.getAdVolume()) ?? 1;
          },
          setVolume: (v) => {
            var _a;
            return (_a = this.adPlayback()) == null ? void 0 : _a.setAdVolume(v);
          },
          toggleMute: () => {
            var _a;
            return (_a = this.adPlayback()) == null ? void 0 : _a.toggleAdMute();
          }
        }
      },
      this.i18n
    );
    this.chromeEl.appendChild(this.controlBar.el);
    this.controlBar.seekBar.onScrubChange = (on) => {
      this.toggleAttribute("data-scrubbing", on);
      if (on) this.chrome.cancelAutoHide();
      else if (!on && !this.videoEl.paused && !this.chrome.blocked) this.chrome.scheduleAutoHide();
    };
    this.chromeEl.appendChild(this.controlBar.topEl);
    this.videoArea.appendChild(this.controlBar.volumePanel.unmuteBadge);
    this.captionRenderer = new CaptionRenderer(this.videoEl, this.videoArea, this.controlBar.seekBar.el, this.i18n);
    this.videoArea.appendChild(this.captionRenderer.layerEl);
    this.keyboard = new KeyboardController(
      this,
      this.videoEl,
      () => this.fullscreen.toggle()
    );
    this.tooltip = new TooltipController(this.videoArea);
    this.contextMenu = new ContextMenu(this.videoArea);
    this.seekFeedback = new SeekFeedback(this.i18n);
    this.videoArea.appendChild(this.seekFeedback.el);
    this.controlBar.onSkip = (delta) => this.seekFeedback.show(delta);
    this.keyboard.onSeek = (delta) => this.seekFeedback.show(delta);
    this.keyboard.interceptTogglePlay = () => this.ads.cancelWait();
    this.keyboard.onToggleCaptions = () => this.captions.toggle();
    this.keyboard.onTogglePip = () => {
      if (!document.pictureInPictureEnabled && !this.docPipOptions) return false;
      this.togglePip();
      return true;
    };
    this.keyboard.onJump = (time) => this.a11y.say(this.i18n.srSeeked(durationText(time, this.i18n.lang)), 200);
    this.keyboard.onHotkeysChange = () => this.syncShortcuts();
    this.controlBar.onMobileChange = () => void this.syncTapGestures();
    this.syncShortcuts();
    this.controlBar.onCaptionsToggle = () => void this.captions.toggle();
    this.centerPlay.observe(this.controlBar.topEl);
    this.centerPlay.observe(this.controlBar.bottomRow);
    this.controlBar.seekBar.onKeyboardSeek = (delta) => this.seekFeedback.show(delta);
    this.blockChrome("boot");
  }
  static get observedAttributes() {
    return ["src", "poster", "autoplay", "muted", "loop", "theme", "locale", "outstream"];
  }
  /** Son 1 sn içinde izleyici bir şeye bastı mı (bildirim animasyonları otomatik oynatmada çıkmasın). */
  recentUserInput() {
    return performance.now() - this.lastUserInputAt < 1e3;
  }
  connectedCallback() {
    var _a;
    this.offGlobalPlugins ?? (this.offGlobalPlugins = onGlobalPluginsChange(() => void this.syncPlugins()));
    this.offLocaleStrings ?? (this.offLocaleStrings = onLocaleStrings(() => applyLocale(this.i18n, this.localeCode, this.localeLabels)));
    if (!this.hasAttribute("tabindex")) this.tabIndex = 0;
    this.controlBar.connect();
    this.syncFromAttributes();
    this.a11y.connect();
    if (!this.bootResolved) {
      this.bootGraceTimer = setTimeout(() => {
        this.bootGraceTimer = null;
        if (!this.bootResolved) {
          this.bootResolved = true;
          this.syncFromAttributes();
        }
      }, 80);
    }
    (_a = this.connAbort) == null ? void 0 : _a.abort();
    const { signal } = this.connAbort = new AbortController();
    this.videoEl.addEventListener("play", this.onPlay, { signal });
    this.videoEl.addEventListener("pause", this.onPause, { signal });
    this.videoEl.addEventListener("ended", this.onEnded, { signal });
    this.videoEl.addEventListener("ratechange", this.onRateChange, { signal });
    this.mediaEvents.attach();
    this.addEventListener("pointermove", this.chrome.onPointerMove, { signal });
    this.addEventListener("pointerleave", this.chrome.onPointerLeave, { signal });
    this.addEventListener("pointerdown", this.onPointerDownFocus, { signal });
    this.fullscreen.attach(signal);
    this.addEventListener("contextmenu", this.onContextMenu, { signal });
    this.addEventListener("pointerdown", this.tap.onPointerType, { capture: true, signal });
    this.videoEl.textTracks.addEventListener("addtrack", this.captions.onNativeTracksChanged, { signal });
    this.videoEl.textTracks.addEventListener("removetrack", this.captions.onNativeTracksChanged, { signal });
    this.controlBar.settingsMenu.onOpenChange = (open) => {
      if (open) this.chrome.cancelAutoHide();
      if (!open) this.chrome.scheduleAutoHide();
      this.tooltip.recheckOcclusion();
    };
    this.tooltip.setOcclusionCheck((r) => {
      const p = this.controlBar.settingsMenu.panelRect;
      return !!p && r.left < p.right && r.right > p.left && r.top < p.bottom && r.bottom > p.top;
    });
    this.tap.attach(signal);
    keepScreenAwake(this, this.videoEl, signal, () => this.options.wakeLock !== false);
    this.videoArea.addEventListener("touchstart", noop, { passive: true });
    queueMicrotask(() => {
      if (this.isConnected) this.dispatchEvent(new CustomEvent("hp:ready"));
    });
  }
  /** `moveBefore()` ile taşıma: hiçbir şey yıkılmaz, oynatma sürer. */
  connectedMoveCallback() {
  }
  disconnectedCallback() {
    queueMicrotask(() => {
      if (!this.isConnected) this.teardown();
    });
  }
  /** Sayfadan gerçekten çıkınca: medya, eklentiler ve sayfa dinleyicileri kalkar; geri eklenince baştan kurulur. */
  teardown() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
    this.a11y.disconnect();
    this.centerPlay.disconnect();
    this.chrome.showCursor();
    (_a = this.miniProgress) == null ? void 0 : _a.destroy();
    this.miniProgress = null;
    (_b = this.connAbort) == null ? void 0 : _b.abort();
    this.connAbort = null;
    this.mediaEvents.detach();
    this.controlBar.settingsMenu.onOpenChange = null;
    this.fullscreen.destroy();
    this.controlBar.disconnect();
    this.keyboard.disconnect();
    this.contextMenu.close();
    (_c = this.statsPanel) == null ? void 0 : _c.destroy();
    this.statsPanel = null;
    (_d = this.debugPanel) == null ? void 0 : _d.destroy();
    this.debugPanel = null;
    this.videoEl.removeEventListener("error", this.onMediaError);
    this.videoEl.removeEventListener("durationchange", this.onDurationForReconnect);
    this.videoEl.removeEventListener("hp-internal:subtitle-error", this.onSubtitleError);
    (_e = this.tapGestures) == null ? void 0 : _e.destroy();
    this.sourceManager.destroy();
    this.ads.teardown();
    (_f = this.audioStage) == null ? void 0 : _f.destroy();
    this.audioStage = null;
    this.features.destroy();
    (_g = this.countdownScreen) == null ? void 0 : _g.destroy();
    this.countdownScreen = null;
    (_h = this.ageGate) == null ? void 0 : _h.destroy();
    this.ageGate = null;
    (_i = this.geoChecker) == null ? void 0 : _i.destroy();
    this.geoChecker = null;
    (_j = this.docPip) == null ? void 0 : _j.destroy();
    this.docPip = null;
    (_k = this.reconnect) == null ? void 0 : _k.destroy();
    this.reconnect = null;
    (_l = this.engagement) == null ? void 0 : _l.destroy();
    this.engagement = null;
    (_m = this.offPrivacy) == null ? void 0 : _m.call(this);
    this.offPrivacy = null;
    (_n = this.disconnectCmp) == null ? void 0 : _n.call(this);
    this.disconnectCmp = null;
    this.privacyKey = "";
    (_o = this.pluginHost) == null ? void 0 : _o.destroy();
    this.pluginHost = null;
    (_p = this.offGlobalPlugins) == null ? void 0 : _p.call(this);
    this.offGlobalPlugins = null;
    (_q = this.offLocaleStrings) == null ? void 0 : _q.call(this);
    this.offLocaleStrings = null;
    (_r = this.qoeTracker) == null ? void 0 : _r.destroy();
    this.qoeTracker = null;
    this.analyticsKey = "";
    this.dubbingKey = "";
    this.chrome.cancelAutoHide();
    if (this.bootGraceTimer) clearTimeout(this.bootGraceTimer);
    this.features.detachBar();
    this.lastSynced = null;
  }
  /** Toolbar'ın reklam düğmelerinin hedefi: SSAI, IMA reklamı ya da outstream. */
  adPlayback() {
    return this.ads.ssaiPlayback() ?? this.ads.ima ?? this.outstream.instance;
  }
  /** Reklam/consent-farkında plugin'lerin (gesture/sticky/in-view-autoplay) ortak sorgusu. */
  isAdPlaying() {
    return this.chrome.adBlocking;
  }
  attributeChangedCallback() {
    this.syncFromAttributes();
  }
  get options() {
    return this._options;
  }
  set options(value) {
    this._options = value ?? {};
    if (this.bootGraceTimer) {
      clearTimeout(this.bootGraceTimer);
      this.bootGraceTimer = null;
    }
    this.bootResolved = true;
    this.lastSynced = null;
    this.syncFromAttributes();
  }
  play() {
    if (this.ads.interceptPlay()) return Promise.resolve();
    return this.videoEl.play();
  }
  pause() {
    this.videoEl.pause();
  }
  // ── Okuma / kontrol API'si (içerik videosu) ──
  /** Oynatma konumu (sn); atanırsa o saniyeye sarar. */
  get currentTime() {
    return this.videoEl.currentTime;
  }
  set currentTime(value) {
    if (Number.isFinite(value)) this.videoEl.currentTime = Math.max(0, value);
  }
  /** Süre (sn); canlıda Infinity, yüklenmeden NaN. */
  get duration() {
    return this.videoEl.duration;
  }
  get paused() {
    return this.videoEl.paused;
  }
  get ended() {
    return this.videoEl.ended;
  }
  get buffered() {
    return this.videoEl.buffered;
  }
  /** Ses 0–1; kendi ses çubuğu da güncellenir. */
  get volume() {
    return this.videoEl.volume;
  }
  set volume(value) {
    if (Number.isFinite(value)) this.videoEl.volume = Math.min(1, Math.max(0, value));
  }
  get muted() {
    return this.videoEl.muted;
  }
  set muted(value) {
    this.videoEl.muted = !!value;
  }
  get playbackRate() {
    return this.videoEl.playbackRate;
  }
  set playbackRate(value) {
    if (Number.isFinite(value) && value > 0) this.videoEl.playbackRate = value;
  }
  /** Kalite menüsündeki seçenekler (`auto`: "Otomatik" satırı). */
  getQualities() {
    const { options, active } = this.controlBar.settingsMenu.qualityState;
    return options.map((q) => ({ label: q.label, active: q.label === active, locked: !!q.locked, auto: q.label === this.i18n.autoQuality }));
  }
  /** Kaliteyi seç: menüdeki etiket ("720p") ya da 'auto'. Bulunamaz ya da kilitliyse false. */
  setQuality(label) {
    const { options } = this.controlBar.settingsMenu.qualityState;
    const q = options.find((o) => label === "auto" ? o.label === this.i18n.autoQuality : o.label === label);
    if (!q || q.locked) return false;
    q.onSelect();
    return true;
  }
  /** Altyazı izleri (`options.subtitles` + yayın izleri). */
  getSubtitles() {
    return this.captions.info();
  }
  /** Altyazıyı seç: etiket ya da dil kodu; null kapatır. Bulunamazsa false. */
  setSubtitle(labelOrLang) {
    return this.captions.set(labelOrLang);
  }
  /** Dublaj dilini seç: sıra numarası ya da `srclang`. Bulunamazsa false. */
  setDubbing(indexOrLang) {
    var _a;
    const tracks = (_a = this.playOptions.dubbing) == null ? void 0 : _a.tracks;
    if (!(tracks == null ? void 0 : tracks.length)) return false;
    const index = typeof indexOrLang === "number" ? indexOrLang : tracks.findIndex((t) => t.srclang === indexOrLang);
    if (!tracks[index] || !this.dubbing.instance) return false;
    this.dubbing.instance.select(index);
    return true;
  }
  /** Tam ekran (iPhone'da `fullscreenMode`'a göre). Not: öğenin kendi requestFullscreen()'i değil. */
  enterFullscreen() {
    if (!this.fullscreen.active) this.fullscreen.enter();
  }
  exitFullscreen() {
    if (this.fullscreen.active) this.fullscreen.exit();
  }
  toggleFullscreen() {
    this.fullscreen.toggle();
  }
  get isFullscreen() {
    return this.fullscreen.active;
  }
  /** Kaynak yüklenmeden önce kurulur — ilk oynatma ölçülsün. */
  async applyAnalytics(options) {
    var _a;
    const key = options.analytics ? JSON.stringify(options.analytics) : "";
    if (key === this.analyticsKey) return;
    this.analyticsKey = key;
    (_a = this.qoeTracker) == null ? void 0 : _a.destroy();
    this.qoeTracker = null;
    if (!options.analytics) return;
    const { installAnalytics } = await import("./analytics-CAjYficb.js");
    if (this.analyticsKey !== key) return;
    this.qoeTracker = installAnalytics(
      {
        hostEl: this,
        videoEl: this.videoEl,
        currentSrc: () => this.sourceManager.currentSrc,
        isAdActive: () => this.isAdPlaying(),
        currentLevel: () => this.sourceManager.currentLevel(),
        engine: () => this.sourceManager.engine.engine,
        isFullscreen: () => this.fullscreen.active,
        playerId: () => this._options.id,
        sessionId: () => this.sourceManager.sessionId
      },
      options.analytics === true ? {} : options.analytics
    );
  }
  /** Oturumun deneyim (QoE) ölçümleri — `options.analytics` kapalıysa null. */
  get qoe() {
    var _a;
    return ((_a = this.qoeTracker) == null ? void 0 : _a.metrics) ?? null;
  }
  /** Şu anki oynatma yolu: `native` (MP4/WebM), `native-hls` (tarayıcının HLS'i), `hls.js` ya da `dash.js` — teşhis için. */
  get playbackEngine() {
    return this.sourceManager.engine;
  }
  /** Player'ın hata kaydı (medya, yayın, reklam, altyazı) — `options.debug` kapalıyken de tutulur. */
  get errorLog() {
    return this.log;
  }
  /** Hata ayıklama penceresini aç (sağ tık menüsündeki "Hata ayıklama" ile aynı). */
  async showDebugLog() {
    if (!this.debugPanel) {
      const { installDebugPanel } = await import("./debugPanel-B-TLoDmu.js");
      this.debugPanel ?? (this.debugPanel = installDebugPanel({ containerEl: this.videoArea, i18n: this.i18n, log: this.log, version: HOPE_PLAYER_VERSION }));
    }
    this.debugPanel.show();
  }
  /**
   * Açık reklam tetikleyici reklamını kapat (adTriggers). `layout: 'none'` kreatifleri kendi kodlarından çağırabilir:
   * `window.top.document.querySelector('hope-player').closeAdTrigger()`.
   */
  closeAdTrigger() {
    this.ads.closeTrigger();
  }
  /** Teknik istatistik panelini aç/kapat (`force`: true = aç, false = kapat). Sağ tık menüsündeki "İstatistikler" ile aynı. */
  async toggleStats(force) {
    if (!this.statsPanel) {
      if (force === false) return;
      const { installStats } = await import("./statsPanel-z-1EnSxt.js");
      this.statsPanel ?? (this.statsPanel = installStats({
        videoEl: this.videoEl,
        containerEl: this.videoArea,
        i18n: this.i18n,
        version: HOPE_PLAYER_VERSION,
        getEngine: () => this.sourceManager.engine,
        getHls: () => this.sourceManager.hlsInstance
      }));
    }
    this.statsPanel.toggle(force);
  }
  /** hls.js ile oynatılıyorsa hls.js instance'ı (olaylar, `bandwidthEstimate`, `levels`...); değilse `null`. */
  get hls() {
    return this.sourceManager.hlsInstance;
  }
  /** Eklenti ekler (sayfa yenilenene ya da `remove()` çağrılana kadar). */
  use(plugin, options) {
    const entry = [plugin, options];
    this.runtimePlugins.push(entry);
    void this.syncPlugins();
    return {
      name: typeof plugin === "function" ? "" : plugin.name,
      remove: () => {
        const i = this.runtimePlugins.indexOf(entry);
        if (i < 0) return;
        this.runtimePlugins.splice(i, 1);
        void this.syncPlugins();
      }
    };
  }
  /** Eklentiyi sayfadaki tüm player'lara ekler. */
  static use(plugin, options) {
    return registerPlugin(plugin, options);
  }
  async syncPlugins() {
    try {
      await this.doSyncPlugins();
    } finally {
      this.settlePlugins();
    }
  }
  markPluginsPending() {
    const prev = this.settlePlugins;
    this.pluginsSettled = new Promise((r) => this.settlePlugins = r);
    prev();
  }
  async adTagTransform(url, type) {
    var _a, _b;
    const anyPlugins = !!((_a = this._options.plugins) == null ? void 0 : _a.length) || this.runtimePlugins.length > 0 || globalPluginEntries().length > 0;
    if (anyPlugins) await Promise.race([this.pluginsSettled, new Promise((r) => setTimeout(r, 2e3))]);
    return ((_b = this.pluginHost) == null ? void 0 : _b.transformAdTag(url, type)) ?? url;
  }
  async doSyncPlugins() {
    var _a;
    const o = this._options;
    const builtin = ((_a = o.skipSegments) == null ? void 0 : _a.length) ? [[() => import("./skipSegments-Bt9bfcsK.js").then((m) => m.skipSegmentsPlugin), o.skipSegments]] : [];
    const user = [...globalPluginEntries(), ...o.plugins ?? [], ...this.runtimePlugins];
    if (!builtin.length && !user.length && !this.pluginHost) return;
    if (!this.pluginHost) {
      const { PluginHost } = await import("./pluginHost-DvjBhEny.js");
      this.pluginHost ?? (this.pluginHost = new PluginHost({
        element: this,
        state: this.state,
        video: this.videoEl,
        videoArea: this.videoArea,
        chromeEl: this.chromeEl,
        labels: this.i18n,
        locale: () => this._options.locale ?? "tr",
        currentSrc: () => this.sourceManager.currentSrc,
        isAdPlaying: () => this.isAdPlaying(),
        blockAds: () => this.blockChrome("ads", "hidden"),
        unblockAds: () => this.unblockChrome("ads"),
        isFullscreen: () => this.fullscreen.active,
        addControlButton: (btn, position, place) => this.controlBar.addPluginButton(btn, position, place),
        settings: {
          registerToggle: (row) => this.controlBar.settingsMenu.registerToggle(row.key, row),
          unregisterToggle: (key) => this.controlBar.settingsMenu.unregisterToggle(key),
          registerSubmenu: (def) => this.controlBar.settingsMenu.registerSubmenu(def),
          unregisterSubmenu: (key) => this.controlBar.settingsMenu.unregisterSubmenu(key)
        },
        log: (message, details) => this.log.add({ source: "player", message, details })
      }));
    }
    await this.pluginHost.sync(builtin, user);
  }
  /** `options.qrResume` kuruluysa "telefonundan devam et" QR ekranını manuel göster (ör. entegratörün kendi "telefona gönder" butonu) — otomatik gösterim kuralları (minElapsed/minRemaining) burada uygulanmaz. */
  showQrResume() {
    var _a;
    (_a = this.qrResume.instance) == null ? void 0 : _a.show();
  }
  get showRemainingTime() {
    return this.controlBar.getShowRemaining();
  }
  set showRemainingTime(value) {
    this.controlBar.setShowRemaining(value);
  }
  toggleTimeDisplay() {
    this.controlBar.toggleTimeMode();
  }
  syncFromAttributes() {
    var _a;
    const attrOptions = {
      src: this.getAttribute("src") ?? void 0,
      poster: this.getAttribute("poster") ?? void 0,
      autoplay: this.hasAttribute("autoplay"),
      muted: this.hasAttribute("muted"),
      loop: this.hasAttribute("loop"),
      theme: this.getAttribute("theme") ?? void 0,
      locale: this.getAttribute("locale") ?? void 0,
      outstream: this.getAttribute("outstream") ? { adTag: this.getAttribute("outstream") } : void 0
    };
    const attrs = JSON.stringify(attrOptions);
    if (this.bootResolved) {
      if (((_a = this.lastSynced) == null ? void 0 : _a.options) === this._options && this.lastSynced.attrs === attrs) return;
      this.lastSynced = { options: this._options, attrs };
    }
    this.setupPrivacy(this._options.privacy);
    void this.applyOptions({ ...attrOptions, ...this._options });
  }
  /** `privacy` değişince: başlangıç değerleri, CMP bağlantısı ve ilk yanıt beklemesi (reklam isteği bunu bekler). */
  setupPrivacy(o) {
    var _a;
    const key = o ? JSON.stringify(o, (_k, v) => typeof v === "function" ? "fn" : v) : "";
    if (key === this.privacyKey) return;
    this.privacyKey = key;
    (_a = this.disconnectCmp) == null ? void 0 : _a.call(this);
    this.disconnectCmp = null;
    if (!o) return;
    this.listenPrivacy();
    setPrivacyPending(
      import("./privacy-5QraS5pG.js").then((m) => m.startPrivacy(o, (off) => this.privacyKey === key ? this.disconnectCmp = off : off())).catch(() => void 0)
    );
  }
  listenPrivacy() {
    this.offPrivacy ?? (this.offPrivacy = onPrivacyChange((state2, source) => this.onPrivacyChanged(state2, source)));
  }
  /** Onay değişti: olay yayılır; reklam onayı geri çekilirse sayfa içi reklamlar kalkar, verilirse kurulur. */
  onPrivacyChanged(state2, source) {
    this.dispatchEvent(new CustomEvent("hp:privacy", { detail: { consent: { ...state2 }, source } }));
    this.ads.onPrivacy(state2.ads, this.isConnected);
  }
  /** Gizlilik onayını değiştir (kendi onay sisteminiz) — yalnızca verilen alanlar; sayfadaki tüm player'lar etkilenir. */
  setPrivacy(consent) {
    this.listenPrivacy();
    updatePrivacy(consent ?? {}, "api");
  }
  /** Geçerli gizlilik onayı. */
  getPrivacy() {
    return { ...getPrivacy() };
  }
  queuePluginApply(options) {
    this.pendingPluginOptions = options;
    if (!this.pluginApplyRun) {
      this.pluginApplyRun = (async () => {
        while (this.pendingPluginOptions) {
          const next = this.pendingPluginOptions;
          this.pendingPluginOptions = null;
          try {
            await this.applyPluginsAndPlayback(next);
          } catch (err) {
            console.error("[hope-player] options could not be applied:", err);
          }
        }
      })().finally(() => {
        this.pluginApplyRun = null;
      });
    }
    return this.pluginApplyRun;
  }
  async applyOptions(options) {
    var _a, _b;
    this.markPluginsPending();
    if (options.poster) this.videoEl.poster = options.poster;
    if (!this.casting) this.videoEl.autoplay = !!options.autoplay;
    this.videoEl.muted = !!options.muted;
    this.videoEl.loop = !!options.loop;
    this.videoEl.preload = options.preload ?? "metadata";
    this.videoEl.playsInline = true;
    this.videoEl.setAttribute("webkit-playsinline", "");
    this.autoHideDelayMs = options.autoHideDelayMs ?? DEFAULT_AUTO_HIDE_DELAY_MS;
    this.tap.tapToPlay = options.tapToPlay ?? "auto";
    this.cursorHideDelayMs = options.cursorHideDelayMs === false ? null : options.cursorHideDelayMs ?? DEFAULT_CURSOR_HIDE_DELAY_MS;
    if (this.cursorHideDelayMs === null) this.chrome.showCursor();
    this.controlBar.settingsMenu.setQualityBadgeEnabled(options.qualityBadge !== false);
    this.controlBar.settingsMenu.setPlaybackRates(options.playbackRates ?? DEFAULT_PLAYBACK_RATES);
    this.controlBar.setLiveSeekBar(options.liveSeekBar !== false);
    this.controlBar.setOrder(options.controlsOrder ?? null);
    this.controlBar.setMobileLayout(options.mobileLayout ?? "always");
    this.controlBar.setButtonsVisible({ pip: options.pipButton !== false, fullscreen: options.fullscreenButton !== false });
    this.controlBar.volumePanel.setOrientation(options.volumeSlider === "vertical" ? "vertical" : "horizontal");
    this.controlBar.volumePanel.setPercentVisible(options.volumePercent !== false);
    this.controlBar.setCaptionsButtonEnabled(options.captionsButton !== false);
    this.docPipOptions = options.documentPip && "documentPictureInPicture" in window ? options.documentPip === true ? {} : options.documentPip : null;
    this.controlBar.setDocPip(this.docPipOptions !== null, ((_a = this.docPip) == null ? void 0 : _a.active) ?? false);
    if (options.miniProgress && !this.miniProgress) {
      this.miniProgress = new MiniProgress(this.videoEl);
      this.videoArea.appendChild(this.miniProgress.el);
      this.chrome.updateMiniProgress();
    } else if (!options.miniProgress && this.miniProgress) {
      this.miniProgress.destroy();
      this.miniProgress = null;
    }
    this.debugEnabled = !!options.debug;
    if (!this.debugEnabled) (_b = this.debugPanel) == null ? void 0 : _b.hide();
    this.contextMenuConfig = options.contextMenu === false ? null : { stats: typeof options.contextMenu === "object" && options.contextMenu.stats === true };
    if (!this.contextMenuConfig) this.contextMenu.close();
    const seekStep = options.keyboardSeekStep && options.keyboardSeekStep > 0 ? options.keyboardSeekStep : DEFAULT_KEYBOARD_SEEK_STEP;
    this.keyboard.seekStep = seekStep;
    this.keyboard.setGlobal(options.globalShortcuts === true);
    this.keyboard.frameRate = options.frameRate && options.frameRate > 0 ? options.frameRate : null;
    this.keyboard.rates = options.playbackRates ?? DEFAULT_PLAYBACK_RATES;
    this.keyboard.setHotkeys(options.hotkeys);
    this.controlBar.seekBar.keyboardStep = seekStep;
    const skip = options.skipButtons === true ? {} : options.skipButtons || null;
    this.controlBar.setSkipButtons(
      skip && skip.back !== false ? skip.back ?? DEFAULT_SKIP_SECONDS : null,
      skip && skip.forward !== false ? skip.forward ?? DEFAULT_SKIP_SECONDS : null
    );
    if (options.showRemainingTime !== void 0 && options.showRemainingTime !== this.appliedShowRemaining) {
      this.appliedShowRemaining = options.showRemainingTime;
      this.controlBar.setShowRemaining(options.showRemainingTime);
    }
    const ratio = normalizeAspectRatio(options.aspectRatio);
    if (ratio) this.style.setProperty("--hp-aspect-ratio", ratio);
    else this.style.removeProperty("--hp-aspect-ratio");
    if (options.theme) this.setAttribute("data-theme", options.theme);
    else this.removeAttribute("data-theme");
    this.localeCode = options.locale ?? "tr";
    this.localeLabels = options.labels;
    applyLocale(this.i18n, options.locale, options.labels);
    this.refreshAllLabels();
    const wanted = this.localeCode;
    void ensureLocale(wanted).then((fresh) => {
      if (!fresh || this.localeCode !== wanted) return;
      applyLocale(this.i18n, wanted, this.localeLabels);
      this.refreshAllLabels();
    });
    if (!this.bootResolved) {
      return;
    }
    await this.queuePluginApply(options);
  }
  /** applyOptions'ın asenkron kısmı — yalnızca queuePluginApply üzerinden, sırayla çalışır. */
  async applyPluginsAndPlayback(options) {
    var _a;
    await this.outstream.keyed(
      featureKey(options.outstream),
      () => import("./outstream-DCrP8Urh.js"),
      (m) => m.installOutstream(
        {
          hostEl: this,
          videoArea: this.videoArea,
          videoEl: this.videoEl,
          adLayerEl: this.adLayerEl,
          locale: this.localeCode,
          labels: () => this.i18n,
          setAdMode: (on) => {
            if (on) {
              this.blockChrome("ads", "reduced");
              this.unblockChrome("outstream");
            } else {
              this.blockChrome("outstream");
              this.unblockChrome("ads");
            }
          },
          onAdProgress: (info) => this.controlBar.setAdInfo(info),
          onAdPlayStateChange: () => this.controlBar.refreshAdPlayState(),
          log: (entry) => this.log.add({ source: "ads", ...entry })
        },
        options.outstream
      )
    );
    if (options.outstream) {
      this.blockChrome("outstream");
      this.unblockChrome("boot");
      return;
    }
    this.unblockChrome("outstream");
    this.ads.prepare(options);
    await this.applyAudioMode(options);
    const gateCtx = (key = "countdown-geo") => ({
      videoEl: this.videoEl,
      overlayContainerEl: this.videoArea,
      blockChrome: () => this.blockChrome(key),
      unblockChrome: () => this.unblockChrome(key),
      i18n: this.i18n
    });
    if (options.countdownScreen && !this.countdownScreen) {
      const { installCountdownScreen } = await import("./countdownScreen-HzEBwcAZ.js");
      this.countdownScreen = installCountdownScreen(gateCtx(), options.countdownScreen);
    }
    if (options.geoChecker && !this.geoChecker) {
      const { installGeoChecker } = await import("./geoChecker-DEYvkgkA.js");
      this.geoChecker = installGeoChecker(gateCtx(), options.geoChecker);
    }
    if (options.ageGate && !this.ageGate) {
      const { installAgeGate } = await import("./ageGate-CB3FWeWr.js");
      this.ageGate = installAgeGate({ ...gateCtx("age"), hostEl: this }, options.ageGate);
    } else (_a = this.ageGate) == null ? void 0 : _a.setOptions(options.ageGate);
    this.unblockChrome("boot");
    await this.playAfterGates(options);
  }
  /** Eklentinin yüklediği yeni öğe (story, playlist, kamera): önceki öğenin hata ekranı kalmasın. */
  loadItem(src, type) {
    var _a;
    this.errorScreen.dismiss();
    this.source.streamErrorCode = void 0;
    (_a = this.reconnect) == null ? void 0 : _a.reset();
    return this.sourceManager.load(src, type);
  }
  /** Kapılar (geri sayım, yaş) geçilene kadar kaynak / reklam / autoplay ertelenir. */
  async playAfterGates(options) {
    const gate = [this.countdownScreen, this.ageGate].find((g) => g && !g.isComplete());
    if (!gate) return this.initPlayback(options);
    this.pendingPlaybackOptions = options;
    gate.onComplete(() => {
      const pending2 = this.pendingPlaybackOptions;
      this.pendingPlaybackOptions = null;
      if (pending2) void this.playAfterGates(pending2);
    });
  }
  async initPlayback(options) {
    var _a, _b, _c, _d;
    const cmcd = options.cmcd ? { ...options.cmcd === true ? {} : options.cmcd } : null;
    if (cmcd && !cmcd.contentId && options.id) cmcd.contentId = options.id;
    this.sourceManager.configure(options.hls, { dash: options.dash, drm: options.drm, qualityLimit: options.qualityLimit, cmcd });
    const ssai = options.ssai;
    this.ads.applyScte35(!!(options.scte35 || typeof options.ads === "object" && ((_a = options.ads.live) == null ? void 0 : _a.scte35) || typeof ssai === "object" && ssai.scte35Breaks));
    this.ads.applySsai(ssai);
    await this.applyAnalytics(options);
    this.errorScreen.dismiss();
    (_b = this.reconnect) == null ? void 0 : _b.reset();
    await this.applyRewardedUnlock(options);
    const dubKey = options.dubbing ? JSON.stringify(options.dubbing) : "";
    if (dubKey !== this.dubbingKey) this.dubbingIndex = null;
    this.playOptions = options;
    await this.source.start(this.playbackSources(options), options);
    await this.ads.apply(options);
    await this.applyCast(options);
    await this.gesture.keyed(
      featureKey(options.gesture),
      () => import("./gesture-BRLCgzKQ.js"),
      (m) => m.installGesture({ videoEl: this.videoEl, overlayContainerEl: this.videoArea, isAdActive: () => this.isAdPlaying() }, featureOptions(options.gesture))
    );
    await this.loopSection.keyed(
      featureKey(options.loopSection),
      () => import("./loopSection-B6ZFIniq.js"),
      (m) => m.installLoopSection(
        {
          videoEl: this.videoEl,
          seekBarEl: this.controlBar.seekBar.el,
          markers: this.controlBar.seekBar,
          addControlButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "loop"),
          i18n: this.i18n
        },
        featureOptions(options.loopSection)
      )
    );
    await this.inViewAutoplay.keyed(
      featureKey(options.inViewAutoplay),
      () => import("./inViewAutoplay-fIslprF9.js"),
      (m) => m.installInViewAutoplay(
        // Video TV'deyken ya da Document PiP penceresindeyken sayfa kaydırılınca duraklatma.
        { videoEl: this.videoEl, observeEl: this, isAdActive: () => {
          var _a2;
          return this.isAdPlaying() || this.casting || !!((_a2 = this.docPip) == null ? void 0 : _a2.active);
        } },
        featureOptions(options.inViewAutoplay)
      )
    );
    await this.sticky.keyed(
      featureKey(options.sticky),
      () => import("./sticky-BhVScDI6.js"),
      (m) => {
        const off = m.installSticky(
          {
            key: this.instanceKey,
            videoEl: this.videoEl,
            hostEl: this,
            wrapperEl: this,
            closeButtonMountEl: this.videoArea,
            isAdActive: () => this.isAdPlaying(),
            isSuspended: () => {
              var _a2;
              return !!((_a2 = this.docPip) == null ? void 0 : _a2.active);
            },
            i18n: this.i18n
          },
          featureOptions(options.sticky)
        );
        return { destroy: off, refreshLabels: () => {
          var _a2;
          return (_a2 = off.refreshLabels) == null ? void 0 : _a2.call(off);
        } };
      }
    );
    await this.playlistRunner.keyed(
      featureKey(options.playlist),
      () => import("./playlist-CyXy9hY3.js"),
      (m) => m.installPlaylist(
        {
          videoEl: this.videoEl,
          hostEl: this,
          panelEl: this.getOrCreatePanelContainer(),
          loadSource: (src, type) => this.loadItem(src, type),
          setPoster: (url) => {
            this.videoEl.poster = url;
          },
          requestFreshAd: (tag) => {
            var _a2;
            return (_a2 = this.ads.ima) == null ? void 0 : _a2.resetForNewItem(tag);
          },
          isAdActive: () => this.isAdPlaying(),
          i18n: this.i18n
        },
        options.playlist
      )
    );
    await this.hopeStory.keyed(
      featureKey(options.story),
      () => import("./story-BKYURmir.js"),
      (m) => m.installStory(
        {
          videoEl: this.videoEl,
          hostEl: this,
          videoAreaEl: this.videoArea,
          playerBodyEls: [this.root.querySelector(".media-layer"), this.chromeEl, this.centerPlay.el],
          loadSource: (src, type) => this.loadItem(src, type),
          setPoster: (url) => {
            this.videoEl.poster = url;
          },
          requestFreshAd: (tag) => {
            var _a2;
            return (_a2 = this.ads.ima) == null ? void 0 : _a2.resetForNewItem(tag);
          },
          i18n: this.i18n
        },
        options.story
      )
    );
    await this.markProgress.keyed(
      featureKey(options.markers),
      () => import("./markers-DJeRoY82.js"),
      (m) => m.installMarkers(
        {
          videoEl: this.videoEl,
          overlayContainerEl: this.videoArea,
          addSeekBarMarker: (ratio, extraClass, label) => this.controlBar.seekBar.addMarker(ratio, extraClass, label),
          i18n: this.i18n
        },
        options.markers
      )
    );
    await this.syncSegments();
    await this.spriteThumbnails.keyed(
      featureKey(options.spriteThumbnails),
      () => import("./spriteThumbnails-N5OZZk-p.js"),
      (m) => m.installSpriteThumbnails({ videoEl: this.videoEl, seekBar: this.controlBar.seekBar, playerWidth: () => this.videoArea.clientWidth }, options.spriteThumbnails)
    );
    await this.applyTranscript(options);
    await this.applyHeatmap(options);
    await this.applyInteractive(options);
    await this.applyMultiview(options);
    await this.applyShare(options);
    await this.applyReview(options);
    this.applyReconnect(options);
    await this.applyAudioDescription(options);
    await this.applyEngagementPlugins(options);
    if (this.docPipOptions && !this.docPip) {
      const { installDocumentPip } = await import("./docPip-DhyF6ov5.js");
      this.docPip ?? (this.docPip = installDocumentPip({
        hostEl: this,
        videoArea: this.videoArea,
        rootEl: this.root.querySelector(".hp-root"),
        css: tailwindCss,
        i18n: this.i18n,
        onChange: (active, win) => this.onDocPipChange(active, win),
        forwardKey: (e) => this.forwardPipKey(e)
      }));
    }
    await this.redirectScreen.keyed(
      featureKey(options.redirectScreen),
      () => import("./redirectScreen-DSWMAJVH.js"),
      (m) => m.installRedirectScreen(
        { hostEl: this, videoEl: this.videoEl, overlayContainerEl: this.videoArea, isAdActive: () => this.isAdPlaying(), i18n: this.i18n },
        options.redirectScreen
      )
    );
    await this.a11y.apply(options);
    await this.syncPlugins();
    await this.playbackHistory.keyed(
      featureKey(options.history),
      async () => {
        const qrParam = options.qrResume ? options.qrResume.paramName ?? "vtime" : null;
        const linkTimePresent = !!qrParam && new URL(location.href).searchParams.has(qrParam);
        return { m: await import("./history-DzvfsqRu.js"), linkTimePresent };
      },
      ({ m, linkTimePresent }) => m.installHistory(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayContainerEl: this.videoArea,
          i18n: this.i18n,
          currentSrc: () => this.sourceManager.currentSrc,
          isAdActive: () => this.isAdPlaying(),
          mutedRequested: () => !!this._options.muted,
          linkTimePresent
        },
        featureOptions(options.history)
      )
    );
    await this.qrResume.keyed(
      featureKey(options.qrResume),
      () => import("./qrResume-DJHvq4fX.js"),
      (m) => m.installQrResume({ videoEl: this.videoEl, overlayContainerEl: this.videoArea, i18n: this.i18n }, options.qrResume)
    );
    const qr = this.qrResume.instance;
    this.controlBar.settingsMenu.setQrResumeToggle(
      qr && {
        label: this.i18n.qrResumeMenuLabel,
        getValueLabel: () => qr.isEnabled() ? this.i18n.qrResumeOn : this.i18n.qrResumeOff,
        onToggle: () => qr.setEnabled(!qr.isEnabled())
      }
    );
    await this.syncTapGestures();
    await this.ads.applyLate(options);
    this.dubbingKey = dubKey;
    await this.dubbing.keyed(
      ((_d = (_c = options.dubbing) == null ? void 0 : _c.tracks) == null ? void 0 : _d.length) ? dubKey : "",
      () => import("./dubbing-C2MSVD8H.js"),
      (m) => m.installDubbing(
        {
          selectTrack: (index) => this.selectDubbing(index),
          registerSubmenu: (def) => this.controlBar.settingsMenu.registerSubmenu(def),
          unregisterSubmenu: (key) => this.controlBar.settingsMenu.unregisterSubmenu(key),
          i18n: this.i18n
        },
        options.dubbing
      )
    );
    await this.liveWallClock.keyed(
      featureKey(options.liveWallClock),
      () => import("./liveWallClock-vA3FPDdN.js"),
      (m) => m.installLiveWallClock(
        {
          videoEl: this.videoEl,
          seekBarEl: this.controlBar.seekBar.el,
          addControlElement: (el) => this.controlBar.addElement(el, "liveClock"),
          i18n: this.i18n,
          getPlayingDate: () => {
            var _a2, _b2, _c2;
            const playing = (_a2 = this.sourceManager.hlsInstance) == null ? void 0 : _a2.playingDate;
            if (playing) return playing;
            const start = (_c2 = (_b2 = this.videoEl).getStartDate) == null ? void 0 : _c2.call(_b2);
            const ms = (start == null ? void 0 : start.getTime()) ?? NaN;
            return Number.isFinite(ms) && ms > 0 ? new Date(ms + this.videoEl.currentTime * 1e3) : null;
          }
        },
        featureOptions(options.liveWallClock)
      )
    );
    this.controlBar.seekBar.liveHoverHandled = !!this.liveWallClock.instance;
    this.captions.setOptionTracks(options.subtitles);
  }
  /** Transkript paneli — ayar değişince yeniden kurulur. */
  async applyTranscript(options) {
    const o = options.transcript;
    await this.transcript.keyed(
      o ? JSON.stringify(o) : "",
      () => import("./transcript-V3r-0ZDI.js"),
      ({ installTranscript }) => installTranscript(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          getTracks: () => this.captions.list(),
          activeLabel: () => this.captions.activeLabel,
          addButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "transcript")
        },
        typeof o === "object" ? o : {}
      )
    );
  }
  /** Paylaşım — ayar değişince yeniden kurulur. */
  async applyShare(options) {
    const o = options.share;
    await this.share.keyed(
      o ? JSON.stringify(o) : "",
      () => import("./share-BqIfE4xz.js"),
      ({ installShare }) => installShare(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          addButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "share"),
          isLive: () => this.videoEl.duration === Infinity
        },
        typeof o === "object" ? o : {}
      )
    );
  }
  /** Reklam başladı / bitti — 1.8 eklentilerine haber ver. */
  onAdPhase() {
    var _a;
    (_a = this.engagement) == null ? void 0 : _a.onAdPhase();
  }
  /** 1.8 eklentileri: ödeme duvarı, filigran, klip, birlikte izle, tepkiler, eğitim modu, podcast, işaret dili. */
  async applyEngagementPlugins(options) {
    const o = options;
    if (!(o.paywall || o.watermark || o.clips || o.watchParty || o.reactions || o.course || o.podcast || o.signLanguage || o.ambient || o.stableVolume || o.snapshot || o.touchLock) && !this.engagement) return;
    if (!this.engagement) {
      const { EngagementController } = await import("./engagement-NdlRJ8BM.js");
      this.engagement ?? (this.engagement = new EngagementController({
        hostEl: this,
        videoEl: this.videoEl,
        videoArea: this.videoArea,
        i18n: this.i18n,
        controlBar: this.controlBar,
        isAdPlaying: () => this.isAdPlaying(),
        blockChrome: (key) => this.blockChrome(key),
        unblockChrome: (key) => this.unblockChrome(key),
        holdChrome: (key, hold) => this.chrome.hold(key, hold),
        log: (message) => this.log.add({ source: "player", message })
      }));
    }
    await this.engagement.apply(options);
  }
  /** İnceleme modu — yalnızca şekil değişince yeniden kurulur, fonksiyonlar yerinde güncellenir. */
  async applyReview(options) {
    const o = options.review;
    await this.review.keyed(
      o ? JSON.stringify({ ...o, submit: !!o.submit }) : "",
      () => import("./review-CE3QYOxL.js"),
      ({ installReview }) => installReview(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          addButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "review"),
          isLive: () => this.videoEl.duration === Infinity,
          playerId: () => this._options.id,
          locale: () => this.localeCode,
          quality: () => {
            const q = this.getQualities().find((x) => x.active);
            const label = (q == null ? void 0 : q.label) ?? (this.videoEl.videoHeight ? `${this.videoEl.videoHeight}p` : null);
            return { label, height: this.videoEl.videoHeight || null };
          },
          captions: () => this.captions.activeLabel,
          isFullscreen: () => this.isFullscreen,
          frameDuration: () => this.keyboard.frameDuration,
          version: HOPE_PLAYER_VERSION
        },
        o
      ),
      (r) => r.setOptions(o)
    );
  }
  /** Bağlantı koptu ekranı: canlıda varsayılan açık, parça yayın canlı anlaşılınca (çevrimiçiyken) yüklenir. */
  applyReconnect(options) {
    var _a, _b;
    const r = options.reconnect;
    this.reconnectOpts = r === false ? null : r === true || r === void 0 ? {} : r;
    if (!this.reconnectOpts) {
      (_a = this.reconnect) == null ? void 0 : _a.destroy();
      this.reconnect = null;
      return;
    }
    (_b = this.reconnect) == null ? void 0 : _b.setOptions(this.reconnectOpts);
    if (this.reconnectOpts.vod || this.videoEl.duration === Infinity) void this.ensureReconnect();
  }
  async ensureReconnect() {
    if (this.reconnect || this.reconnectLoading || !this.reconnectOpts) return;
    this.reconnectLoading = true;
    try {
      const { installReconnect } = await import("./reconnect-CYOlqxJI.js");
      if (this.reconnect || !this.reconnectOpts || !this.isConnected) return;
      this.reconnect = installReconnect(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          isLive: () => this.videoEl.duration === Infinity,
          adActive: () => this.isAdPlaying(),
          reload: (resumeAt) => {
            this.errorScreen.dismiss();
            const v = this.videoEl;
            if (resumeAt > 0) v.addEventListener("loadedmetadata", () => v.currentTime = resumeAt, { once: true });
            return this.sourceManager.reload();
          },
          showError: () => this.errorScreen.showStreamError(2)
        },
        this.reconnectOpts
      );
    } catch {
    } finally {
      this.reconnectLoading = false;
    }
  }
  /** Ağ hatasını bağlantı koptu ekranı üstlenirse true. */
  reconnectHandles() {
    var _a;
    if (!this.reconnect) return false;
    return this.reconnect.handle(((_a = this.videoEl.error) == null ? void 0 : _a.code) ?? this.source.streamErrorCode ?? 0);
  }
  /** İnceleme panelini aç / kapat (`options.review` gerekir). */
  openReview() {
    var _a;
    (_a = this.review.instance) == null ? void 0 : _a.open();
  }
  closeReview() {
    var _a;
    (_a = this.review.instance) == null ? void 0 : _a.close();
  }
  /** İzleyicinin bu videoda gönderdiği inceleme sayısı. */
  get reviewCount() {
    var _a;
    return ((_a = this.review.instance) == null ? void 0 : _a.getCount()) ?? 0;
  }
  /** Paylaşım panelini aç (`options.share` gerekir). */
  openShare() {
    var _a;
    (_a = this.share.instance) == null ? void 0 : _a.open();
  }
  /** Sesli betimleme — ayar değişince yeniden kurulur. */
  async applyAudioDescription(options) {
    const o = options.audioDescription;
    await this.audioDescription.keyed(
      o ? JSON.stringify(o) : "",
      () => import("./audioDescription-D-9K2hXC.js"),
      ({ installAudioDescription }) => installAudioDescription(
        {
          hostEl: this,
          videoEl: this.videoEl,
          i18n: this.i18n,
          registerSubmenu: (def) => this.controlBar.settingsMenu.registerSubmenu(def),
          unregisterSubmenu: (k) => this.controlBar.settingsMenu.unregisterSubmenu(k),
          streamAudio: () => this.streamAudio,
          setAudioTrack: (i) => this.sourceManager.setAudioTrack(i)
        },
        typeof o === "object" ? o : {}
      )
    );
  }
  /** Sesli betimlemeyi aç / kapat (`options.audioDescription` gerekir). */
  setAudioDescription(enabled) {
    var _a;
    (_a = this.audioDescription.instance) == null ? void 0 : _a.setEnabled(enabled);
  }
  /** Çoklu kamera — kamera listesi / ayar değişince yeniden kurulur. */
  async applyMultiview(options) {
    var _a;
    const o = options.multiview;
    await this.multiview.keyed(
      ((_a = o == null ? void 0 : o.sources) == null ? void 0 : _a.length) ? JSON.stringify(o) : "",
      () => import("./multiview-CnBcQpnC.js"),
      ({ installMultiview }) => installMultiview(
        {
          hostEl: this,
          videoEl: this.videoEl,
          videoAreaEl: this.videoArea,
          i18n: this.i18n,
          isAdActive: () => this.isAdPlaying(),
          loadSource: (src, type) => this.loadItem(src, type),
          mainHls: () => this.sourceManager.hlsInstance,
          addButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "multiview")
        },
        o
      )
    );
  }
  /** Çoklu kamerada kamerayı değiştir (`options.multiview` gerekir). */
  switchCamera(id) {
    var _a;
    void ((_a = this.multiview.instance) == null ? void 0 : _a.switchTo(id));
  }
  /** Çoklu kamera görünümü: 'focus' (tek + küçükler) ya da 'grid' (bölünmüş). */
  setMultiviewLayout(layout) {
    var _a;
    (_a = this.multiview.instance) == null ? void 0 : _a.setLayout(layout);
  }
  /** Etkileşimli içerik — öğeler değişince yeniden kurulur (`onAnswer` fonksiyonu anahtara girmez). */
  async applyInteractive(options) {
    var _a;
    const o = options.interactive;
    await this.interactive.keyed(
      ((_a = o == null ? void 0 : o.items) == null ? void 0 : _a.length) ? JSON.stringify({ ...o, onAnswer: void 0 }) : "",
      () => import("./interactive-DzhywnAS.js"),
      ({ installInteractive }) => installInteractive(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          isAdActive: () => this.isAdPlaying(),
          addSeekBarMarker: (ratio, extraClass, label) => this.controlBar.seekBar.addMarker(ratio, extraClass, label)
        },
        o
      ),
      (i) => i.setOptions(o)
    );
  }
  /** Isı haritası — veri değişince yeniden çizilir. */
  async applyHeatmap(options) {
    var _a;
    const h = options.heatmap;
    const o = Array.isArray(h) ? { data: h } : h;
    await this.heatmap.keyed(
      o && (((_a = o.data) == null ? void 0 : _a.length) || o.src) ? JSON.stringify(o) : "",
      () => import("./heatmap-CZdboV1F.js"),
      ({ installHeatmap }) => installHeatmap(
        {
          videoEl: this.videoEl,
          seekBar: this.controlBar.seekBar,
          i18n: this.i18n,
          log: (entry) => this.log.add({ source: "player", ...entry })
        },
        o
      )
    );
  }
  /** PiP butonu: Document PiP açıksa kapatır, kullanılabiliyorsa açar; işlemediyse false (normal PiP). */
  toggleDocPip() {
    const pip = this.docPip;
    if (pip == null ? void 0 : pip.active) {
      pip.close();
      return true;
    }
    if (!pip || !this.docPipOptions || this.isAdPlaying()) return false;
    if (document.pictureInPictureElement) void document.exitPictureInPicture().catch(() => {
    });
    void pip.open(this.docPipOptions).catch((err) => {
      var _a, _b;
      this.log.add({ source: "player", message: `Document Picture-in-Picture could not open: ${String(err)}` });
      void ((_b = (_a = this.videoEl).requestPictureInPicture) == null ? void 0 : _b.call(_a).catch(() => {
      }));
    });
    return true;
  }
  /** Document PiP açıldı / kapandı. */
  onDocPipChange(active, win) {
    this.toggleAttribute("data-doc-pip", active);
    this.controlBar.setDocPip(this.docPipOptions !== null, active);
    win == null ? void 0 : win.document.addEventListener("click", this.controlBar.settingsMenu.onDocumentClick, true);
    this.dispatchEvent(new CustomEvent("hp:pip", { detail: { state: active ? "enter" : "exit", mode: "document" } }));
  }
  /** PiP penceresindeki kısayol tuşları player'a gider (tam ekran hariç). */
  forwardPipKey(e) {
    if (e.key === "f" || e.key === "F") return false;
    const copy = new KeyboardEvent("keydown", {
      key: e.key,
      code: e.code,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
      metaKey: e.metaKey,
      bubbles: true,
      cancelable: true,
      composed: true
    });
    this.dispatchEvent(copy);
    return copy.defaultPrevented;
  }
  /** Picture-in-Picture'ı aç / kapat — `documentPip` açıksa ve destekleniyorsa Document PiP, değilse normal PiP. */
  togglePip() {
    var _a, _b;
    if (this.toggleDocPip()) return;
    if (document.pictureInPictureElement) void document.exitPictureInPicture().catch(() => {
    });
    else void ((_b = (_a = this.videoEl).requestPictureInPicture) == null ? void 0 : _b.call(_a).catch(() => {
    }));
  }
  /** Transkript panelini aç / kapat (`force` verilmezse tersine çevirir). `options.transcript` gerekir. */
  toggleTranscript(force) {
    var _a;
    (_a = this.transcript.instance) == null ? void 0 : _a.setOpen(force ?? !this.transcript.instance.isOpen);
  }
  getOrCreatePanelContainer() {
    if (!this.panelContainer) {
      this.panelContainer = document.createElement("div");
      this.root.appendChild(this.panelContainer);
    }
    return this.panelContainer;
  }
  // ── Kalite kilidi (ödüllü reklam) ─────────────────────────────────────
  /** Kilitli kalite var mı (ödüllü reklam butonu yalnızca o zaman görünür) ve en yükseğinin etiketi. */
  lockedQualityLabel() {
    return this.source.lockedLabel();
  }
  async applyRewardedUnlock(options) {
    const opts = options.rewardedUnlock;
    if (!opts && this.rewardedUnlock.instance) {
      this.rewardedUnlock.destroy();
      this.qualityGate = null;
      this.source.refreshGate(false);
      return;
    }
    await this.rewardedUnlock.persistent(
      !!opts,
      () => import("./rewardedUnlock-COmGGOID.js"),
      ({ installRewardedUnlock }) => installRewardedUnlock(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          chromeEl: this.chromeEl,
          i18n: this.i18n,
          log: (entry) => this.log.add({ source: "ads", ...entry }),
          play: () => void this.play().catch(() => {
          }),
          exitFullscreen: () => {
            if (this.fullscreen.active) this.fullscreen.exit();
          },
          lockedQualityLabel: () => this.lockedQualityLabel(),
          // Kalite dosyası değil içerik: aynı videonun 240p ↔ 720p geçişi (ya da HLS → MP4 yedeği) kilidi kapatmasın.
          contentKey: () => this.source.contentKey(),
          onLockChange: (upgrade) => this.source.refreshGate(upgrade)
        },
        opts
      ),
      (f) => f.update(opts)
    );
    this.qualityGate = this.rewardedUnlock.instance;
  }
  async applyCast(options) {
    const opts = options.cast;
    await this.castController.persistent(
      !!((opts == null ? void 0 : opts.chromecast) || (opts == null ? void 0 : opts.airplay) || (opts == null ? void 0 : opts.remotePlayback)),
      () => import("./cast-UpigXGrJ.js"),
      ({ installCast }) => installCast(
        {
          hostEl: this,
          videoEl: this.videoEl,
          overlayEl: this.videoArea,
          i18n: this.i18n,
          log: (entry) => this.log.add({ source: "player", ...entry }),
          addButton: (label, icon, onClick) => this.controlBar.addButton(label, icon, onClick, "cast"),
          getMedia: () => this.castMedia(),
          isAdPlaying: () => this.isAdPlaying(),
          isMse: () => this.sourceManager.engine.engine === "hls.js" || this.sourceManager.engine.engine === "dash.js",
          contentKey: () => this.source.contentKey(),
          onRemoteChange: (remote) => {
            this.casting = remote;
            this.ads.setRemote(remote);
          }
        },
        opts
      ),
      (f) => f.update(opts)
    );
  }
  /** TV'ye gönderilecek içerik: o an çalan kaynak (ya da `cast.source`), başlık / kapak, altyazılar, reklam tag'leri. */
  castMedia() {
    var _a, _b, _c, _d;
    const o = this._options;
    const c = o.cast ?? {};
    const currentSrc = this.sourceManager.currentSrc;
    if (!currentSrc) return null;
    const currentType = (_a = this.source.find(currentSrc)) == null ? void 0 : _a.type;
    const picked = typeof c.source === "function" ? c.source({ src: currentSrc, type: currentType }) : c.source ?? { src: currentSrc, type: currentType };
    const source = typeof picked === "string" ? { src: picked, type: void 0 } : picked;
    const abs = (u) => new URL(u, document.baseURI).href;
    const format = sourceFormat({ src: source.src, type: source.type });
    const audio = typeof o.audio === "object" ? o.audio : null;
    const image = ((_b = c.metadata) == null ? void 0 : _b.image) ?? (audio == null ? void 0 : audio.cover) ?? o.poster;
    return {
      src: abs(source.src),
      contentType: source.type || CAST_MIME[format] || "video/mp4",
      live: this.videoEl.duration === Infinity,
      title: ((_c = c.metadata) == null ? void 0 : _c.title) ?? (audio == null ? void 0 : audio.title),
      subtitle: ((_d = c.metadata) == null ? void 0 : _d.subtitle) ?? (audio == null ? void 0 : audio.artist),
      image: image ? abs(image) : void 0,
      music: !!o.audio,
      subtitles: (o.subtitles ?? []).map((s) => ({ src: abs(s.src), label: s.label, lang: s.srclang, default: s.default })),
      // Tag'ler Cast parçasında üretilir (castAds.ts) — VAST yardımcıları ana pakete girmesin.
      ads: { cast: c.ads, options: typeof o.ads === "object" ? o.ads : null }
    };
  }
  /** Canlı yayında hedef uç: hls.js'in canlı konumu ya da seekable sonu. */
  liveEdgeTarget() {
    var _a;
    const sync = (_a = this.sourceManager.hlsInstance) == null ? void 0 : _a.liveSyncPosition;
    if (sync != null && Number.isFinite(sync)) return sync;
    const { seekable, buffered } = this.videoEl;
    if (seekable.length) return Math.max(0, seekable.end(seekable.length - 1) - 1);
    if (buffered.length) return Math.max(0, buffered.end(buffered.length - 1) - 1);
    return null;
  }
  /** Canlı yayında izleyici canlı uçta mı (CANLI rozetinin kırmızı olduğu durum). */
  isAtLiveEdge() {
    if (this.videoEl.duration !== Infinity) return false;
    const target = this.liveEdgeTarget();
    return target !== null && target - this.videoEl.currentTime <= LIVE_EDGE_TOLERANCE_SEC;
  }
  seekToLiveEdge() {
    const target = this.liveEdgeTarget();
    if (target !== null && this.videoEl.duration === Infinity) this.videoEl.currentTime = target;
  }
  /**
   * Çalınacak kaynak listesi: seçili dublaj dilinin `sources` / `src`'si; dil kendi kaynağını vermiyorsa (eski kullanımda
   * varsayılan dil) `sources` / `src`; o da yoksa çoklu kameranın başlangıç kamerası.
   */
  playbackSources(o) {
    var _a, _b, _c, _d, _e;
    const auto = this.i18n.autoQuality;
    const mv = ((_b = (_a = o.multiview) == null ? void 0 : _a.sources) == null ? void 0 : _b.length) ? o.multiview.sources.find((c) => c.id === o.multiview.start) ?? o.multiview.sources[0] : null;
    const own = ((_c = o.sources) == null ? void 0 : _c.length) ? o.sources : o.src ? [{ src: o.src, label: auto }] : mv ? [{ src: mv.src, type: mv.type, label: auto }] : [];
    const tracks = (_d = o.dubbing) == null ? void 0 : _d.tracks;
    if (!(tracks == null ? void 0 : tracks.length)) return own;
    const def = Math.max(0, tracks.findIndex((t2) => t2.default));
    const index = this.dubbingIndex ?? def;
    const t = tracks[index];
    if ((_e = t == null ? void 0 : t.sources) == null ? void 0 : _e.length) return t.sources;
    if (!(t == null ? void 0 : t.src) || index === def && own.length) return own;
    return [{ src: t.src, type: t.type, label: auto }];
  }
  /** Dublaj dili seçildi: o dilin kaynakları yüklenir; konum, oynatma, biçim (MP4'e düşüldüyse MP4) ve kalite korunur. */
  async selectDubbing(index) {
    var _a;
    this.dubbingIndex = index;
    await this.source.switchList(this.playbackSources(this.playOptions), this.playOptions.sourcePriority);
    const t = (_a = this.playOptions.dubbing) == null ? void 0 : _a.tracks[index];
    this.dispatchEvent(new CustomEvent("hp:dubbing", { detail: { index, label: t == null ? void 0 : t.label, srclang: t == null ? void 0 : t.srclang } }));
  }
  /** Dil değişince (ya da dil dosyası inince) tüm görünür metinler + yazı yönü. */
  refreshAllLabels() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    (_a = this.root.querySelector(".hp-root")) == null ? void 0 : _a.setAttribute("dir", isRtl(this.i18n.lang) ? "rtl" : "ltr");
    this.centerPlay.setLabel(this.i18n.play);
    this.a11y.syncLabel();
    this.controlBar.refreshLabels();
    this.captions.refreshLabels();
    this.source.refreshLabels();
    this.captionRenderer.refreshLabels(this.i18n);
    this.errorScreen.refreshLabels();
    (_b = this.countdownScreen) == null ? void 0 : _b.refreshLabels();
    (_c = this.ageGate) == null ? void 0 : _c.refreshLabels();
    (_d = this.geoChecker) == null ? void 0 : _d.refreshLabels();
    (_e = this.reconnect) == null ? void 0 : _e.refreshLabels();
    (_f = this.engagement) == null ? void 0 : _f.refreshLabels();
    (_g = this.pluginHost) == null ? void 0 : _g.refreshLabels();
    this.onStreamAudioTracks(this.streamAudio.tracks, this.streamAudio.active);
    (_h = this.statsPanel) == null ? void 0 : _h.refreshLabels();
    (_i = this.debugPanel) == null ? void 0 : _i.refreshLabels();
    (_j = this.audioStage) == null ? void 0 : _j.refreshLabels();
    this.features.refreshLabels();
  }
  syncTapGestures() {
    this.tapSync = this.tapSync.then(() => this.applyTapGestures()).catch(() => {
    });
    return this.tapSync;
  }
  async applyTapGestures() {
    var _a;
    const o = this._options;
    const want = o.tapGestures ?? this.controlBar.isMobileLayout;
    const gestures = want === true ? (await import("./tapGestures-CUEGY_tm.js")).DEFAULT_TAP_GESTURES : want || [];
    if (gestures.length && !this.tapGestures) {
      const { installTapGestures } = await import("./tapGestures-CUEGY_tm.js");
      this.tapGestures = installTapGestures(
        {
          areaEl: this.videoArea,
          seekBy: (delta) => {
            if (this.controlBar.seekBar.el.style.pointerEvents === "none") return;
            seekBy(this.videoEl, delta);
            this.seekFeedback.show(delta);
            haptic();
          },
          togglePlay: () => this.videoEl.paused ? void this.videoEl.play().catch(() => {
          }) : this.videoEl.pause(),
          toggleFullscreen: () => this.fullscreen.toggle(),
          toggleMute: () => {
            this.videoEl.muted = !this.videoEl.muted;
          }
        },
        []
      );
    }
    (_a = this.tapGestures) == null ? void 0 : _a.setGestures(gestures);
    if (this.tapGestures) this.tapGestures.immediateSingle = o.tapGestures === void 0 && o.tapToPlay !== true;
  }
  syncShortcuts() {
    const k = (a) => this.keyboard.keysFor(a);
    this.controlBar.setShortcuts({ play: k("togglePlay"), captions: k("toggleCaptions"), pip: k("togglePip"), fullscreen: k("toggleFullscreen"), mute: k("toggleMute") });
  }
  /** Seek bar bölümleri: options.segments; yoksa options.chapters ya da yayının bölüm dosyası. */
  async syncSegments() {
    const o = this._options;
    const ctx = { videoEl: this.videoEl, seekBar: this.controlBar.seekBar };
    const items = o.segments;
    if (items == null ? void 0 : items.length) return this.segments.keyed(`o${JSON.stringify(items)}`, () => import("./segments-VSN4ZrMl.js"), (m) => m.installSegments(ctx, items));
    const src = o.chapters === false ? null : o.chapters ?? this.streamChapters;
    const lang = this.i18n.lang;
    this.segments.keyed(
      src ? `c${src}` : "",
      async () => {
        const m = await import("./segments-VSN4ZrMl.js");
        return { m, list: await m.loadChapters(src, lang) };
      },
      // Boş dosya: bölüm yok (ama aynı dosya tekrar indirilmesin).
      ({ m, list }) => list.length ? m.installSegments(ctx, list) : { destroy() {
      } }
    ).catch((e) => this.log.add({ source: "player", message: `Chapters could not be loaded: ${e.message}`, details: { src: src ?? void 0 } }));
  }
  /**
   * Plugin (ads/countdown/geo) chrome'u kendi key'iyle gizler; unblockChrome aynı key'le açar.
   * 'reduced' (ads): yalnızca oynat/duraklat + ses kalır. Merkez buton her modda gizli.
   */
  blockChrome(key, mode = "hidden") {
    this.chrome.block(key, mode);
  }
  /** Bloklayan plugin işini bitirince çağırır — başka bir blocker hâlâ aktifse chrome açılmaz. */
  unblockChrome(key) {
    this.chrome.unblock(key);
  }
  /** DAI reklam arası boyunca kullanıcı reklamın İÇİNE seek edemesin diye (sunucu taraflı eklenen reklamlar seekable aralığın parçası). */
  disableSeeking() {
    this.controlBar.setSeekingEnabled(false);
    this.controlBar.seekBar.el.style.pointerEvents = "none";
    this.controlBar.seekBar.el.style.opacity = "0.5";
  }
  enableSeeking() {
    this.controlBar.setSeekingEnabled(true);
    this.controlBar.seekBar.el.style.pointerEvents = "";
    this.controlBar.seekBar.el.style.opacity = "";
  }
  /** options.audio: sahneyi kurar, günceller (konum / boyut / devir canlı değişebilir) ya da kaldırır. */
  async applyAudioMode(options) {
    var _a;
    const audio = options.audio ? options.audio === true ? {} : options.audio : null;
    this.audioMode = !!audio;
    this.toggleAttribute("data-audio", !!audio);
    this.a11y.syncLabel();
    this.controlBar.setAudioMode(!!audio);
    this.toggleAttribute("data-audio-compact", (audio == null ? void 0 : audio.layout) === "compact");
    if (!audio) {
      this.controlBar.setAudioBar(null);
      (_a = this.audioStage) == null ? void 0 : _a.destroy();
      this.audioStage = null;
      return;
    }
    this.chrome.cancelAutoHide();
    if (!this.chrome.blocked) this.chrome.show();
    if (!this.audioStage) {
      const { installAudioStage } = await import("./audio-BCheSRjf.js");
      if (!this.audioMode) return;
      this.audioStage ?? (this.audioStage = installAudioStage(
        {
          videoEl: this.videoEl,
          layerEl: this.root.querySelector(".media-layer"),
          poster: () => this._options.poster ?? this.getAttribute("poster") ?? void 0,
          togglePlay: () => this.videoEl.paused ? void this.play().catch(() => {
          }) : this.videoEl.pause(),
          play: () => void this.play().catch(() => {
          }),
          i18n: this.i18n,
          setBarMeta: (meta) => this.controlBar.setAudioBar(meta)
        },
        audio
      ));
    } else {
      this.audioStage.update(audio);
    }
  }
  /** Preroll beklemesi başladı / bitti: halka döner, toolbar görünür kalır, oynat butonu "duraklat" görünür. */
  onPrerollWaitChange(waiting2) {
    this.controlBar.setPendingPlay(waiting2);
    this.controlBar.setLoading("preroll", waiting2);
    if (this.chrome.blocked) return;
    const showCenter = !waiting2 && this.videoEl.paused;
    this.centerPlay.setShown(showCenter);
  }
};
/** Paket sürümü (ör. "1.0.4"). */
__publicField(_HopePlayerElement, "version", HOPE_PLAYER_VERSION);
(() => {
  for (const row of "unlockPaywall paywall unlock,openClip clips open,receiveWatchParty watchParty receive,sendWatchPartySync watchParty sendSync,addReaction reactions addReaction,addComment reactions addComment,getCourseProgress course getProgress,toggleCourseNotes course toggleNotes,setSleepTimer podcast setSleep,toggleSignLanguage signLanguage toggle".split(",")) {
    const [m, plugin, fn] = row.split(" ");
    Object.defineProperty(_HopePlayerElement.prototype, m, {
      value(...args) {
        var _a;
        const target = (_a = this.engagement) == null ? void 0 : _a[plugin];
        return target ? target[fn](...args) : null;
      },
      writable: true,
      configurable: true
    });
  }
})();
let HopePlayerElement = _HopePlayerElement;
const PLUGIN_API_VERSION = 1;
if (typeof window !== "undefined" && !customElements.get("hope-player")) {
  customElements.define("hope-player", HopePlayerElement);
}
export {
  DEFAULT_HOTKEYS as D,
  HOPE_PLAYER_VERSION as H,
  LOCK_SVG as L,
  PLUGIN_API_VERSION as P,
  adoptStyle as a,
  storageSet as b,
  createIcon as c,
  definePlugin as d,
  storageGet as e,
  privacyReady as f,
  getPrivacy as g,
  formatTime as h,
  isAudioOutputError as i,
  copyAdoptedStyles as j,
  replayAnim as k,
  setIconName as l,
  matchesKey as m,
  cueRegion as n,
  onPrivacyChange as o,
  parseKey as p,
  keyLabel as q,
  registerLocaleStrings as r,
  storageRemove as s,
  trackCues as t,
  updatePrivacy as u,
  vodSeekTarget as v,
  HopePlayerElement as w,
  registerPlugin as x
};

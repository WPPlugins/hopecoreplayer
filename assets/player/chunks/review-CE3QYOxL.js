/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, b as storageSet, k as replayAnim, h as formatTime, c as createIcon, s as storageRemove, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    review: "İnceleme",
    reviewTitle: "İnceleme yaz",
    reviewMoment: (t) => `${t} anı`,
    reviewPlaceholder: "Bu an hakkında ne düşünüyorsun? Açıkça yazabilirsin.",
    reviewCategory: "Konu",
    reviewCatGeneral: "Genel",
    reviewCatIssue: "Hata",
    reviewCatIdea: "Öneri",
    reviewCatQuestion: "Soru",
    reviewRating: "Puan",
    reviewStars: (n) => `${n} / 5`,
    reviewPin: "Karede işaretle",
    reviewPinHint: "İşaretlemek istediğin yere dokun · Esc vazgeçer",
    reviewPinRemove: "İşareti kaldır",
    reviewPinShot: "Görüntüde bir yere dokunarak işaretle",
    reviewMomentPick: "An seç",
    reviewFrameBack: "Bir kare geri",
    reviewFrameNext: "Bir kare ileri",
    reviewSecBack: "1 saniye geri",
    reviewSecNext: "1 saniye ileri",
    reviewSnapshot: "Bu kareyi ekle",
    reviewAnonymous: "İsmimi gösterme",
    reviewAs: (name) => `${name} olarak gönderilecek`,
    reviewAnon: "İsimsiz gönderilecek",
    reviewDetails: "Gönderilecek bilgiler",
    reviewInfoVideo: "Video ve bu anın zaman kodu",
    reviewInfoPlayback: "Oynatma: kalite, hız, ses, altyazı",
    reviewInfoDevice: "Tarayıcı, dil ve ekran boyutu",
    reviewInfoPage: "Sayfa adresi (sorgu olmadan)",
    reviewInfoFrame: "Bu karenin görüntüsü",
    reviewInfoPin: "Karede işaretlediğin nokta",
    reviewSecure: (host, enc) => `Yalnızca ${host} adresine${enc ? ", şifreli bağlantıyla" : ""} gönderilir.`,
    reviewSend: "Gönder",
    reviewSending: "Gönderiliyor…",
    reviewSent: "Teşekkürler!",
    reviewSentText: "İncelemen ulaştı.",
    reviewFailed: "Gönderilemedi. Yazdıkların duruyor, tekrar deneyebilirsin.",
    reviewRetry: "Tekrar dene",
    reviewTooShort: (n) => `En az ${n} karakter yaz`,
    reviewCount: (n) => n ? `Bu videoda ${n} inceleme gönderdin` : "Bu videoda henüz incelemen yok",
    reviewHistory: "Gönderdiklerin",
    reviewEmpty: "Henüz inceleme yok.",
    reviewNew: "Yeni inceleme",
    reviewBack: "Videoya dön",
    reviewClose: "İncelemeyi kapat",
    reviewShortcut: "Ctrl + Enter ile gönder"
  },
  en: {
    review: "Review",
    reviewTitle: "Write a review",
    reviewMoment: (t) => `At ${t}`,
    reviewPlaceholder: "What do you think about this moment? Feel free to be honest.",
    reviewCategory: "Topic",
    reviewCatGeneral: "General",
    reviewCatIssue: "Issue",
    reviewCatIdea: "Idea",
    reviewCatQuestion: "Question",
    reviewRating: "Rating",
    reviewStars: (n) => `${n} / 5`,
    reviewPin: "Mark on frame",
    reviewPinHint: "Tap where you want to mark · Esc cancels",
    reviewPinRemove: "Remove mark",
    reviewPinShot: "Tap the picture to mark a spot",
    reviewMomentPick: "Pick the moment",
    reviewFrameBack: "One frame back",
    reviewFrameNext: "One frame forward",
    reviewSecBack: "1 second back",
    reviewSecNext: "1 second forward",
    reviewSnapshot: "Attach this frame",
    reviewAnonymous: "Hide my name",
    reviewAs: (name) => `Sending as ${name}`,
    reviewAnon: "Sending without a name",
    reviewDetails: "What will be sent",
    reviewInfoVideo: "The video and the timecode of this moment",
    reviewInfoPlayback: "Playback: quality, speed, volume, captions",
    reviewInfoDevice: "Browser, language and screen size",
    reviewInfoPage: "Page address (without the query)",
    reviewInfoFrame: "An image of this frame",
    reviewInfoPin: "The point you marked on the frame",
    reviewSecure: (host, enc) => `Sent only to ${host}${enc ? ", over an encrypted connection" : ""}.`,
    reviewSend: "Send",
    reviewSending: "Sending…",
    reviewSent: "Thank you!",
    reviewSentText: "Your review has arrived.",
    reviewFailed: "Could not send. Your text is kept, you can try again.",
    reviewRetry: "Try again",
    reviewTooShort: (n) => `Write at least ${n} characters`,
    reviewCount: (n) => n ? `You sent ${n} review${n === 1 ? "" : "s"} on this video` : "No reviews from you on this video yet",
    reviewHistory: "Your reviews",
    reviewEmpty: "No reviews yet.",
    reviewNew: "New review",
    reviewBack: "Back to video",
    reviewClose: "Close review",
    reviewShortcut: "Ctrl + Enter to send"
  }
};
const css = `/* ── İnceleme modu (options.review) ── */
.hp-review {
    position: absolute;
    top: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 27;
    display: flex;
    flex-direction: column;
    width: min(360px, calc(100% - 24px));
    box-sizing: border-box;
    overflow: hidden;
    border: 1px solid var(--hp-panel-border);
    border-radius: 14px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 18px 44px -14px rgba(0, 0, 0, 0.65));
    font: 13px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    animation: hp-review-in 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hp-review[data-compact] {
    inset: 0;
    width: auto;
    border-radius: 0;
    border: 0;
    animation-name: hp-review-up;
}
.hp-review[data-sheet] {
    position: fixed;
    inset: auto 0 0;
    z-index: 2147483000;
    width: auto;
    max-height: min(82dvh, 620px);
    border-width: 1px 0 0;
    border-radius: 18px 18px 0 0;
    padding-bottom: env(safe-area-inset-bottom);
    animation-name: hp-review-sheet;
    animation-duration: 0.28s;
}
.hp-review[data-sheet]::before {
    content: '';
    align-self: center;
    width: 36px;
    height: 4px;
    margin-top: 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-panel-text) 25%, transparent);
}
.hp-review-scrim {
    display: none;
}
.hp-review-scrim[data-on] {
    position: fixed;
    inset: 0;
    z-index: 2147482999;
    display: block;
    background: var(--hp-screen-scrim, rgba(0, 0, 0, 0.45));
    animation: hp-review-fade 0.2s ease-out;
}
@keyframes hp-review-sheet {
    from {
        translate: 0 100%;
    }
}
@keyframes hp-review-fade {
    from {
        opacity: 0;
    }
}
.hp-review[data-hidden],
.hp-review[data-hidden] ~ .hp-review-scrim,
.hp-review-scrim:has(+ .hp-review[data-hidden]) {
    visibility: hidden;
}
@keyframes hp-review-in {
    from {
        opacity: 0;
        translate: 16px 0;
    }
}
@keyframes hp-review-up {
    from {
        opacity: 0;
        translate: 0 12px;
    }
}
.hp-review-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 12px 10px 14px;
    border-bottom: 1px solid var(--hp-panel-border);
}
.hp-review-title {
    flex: 1;
    min-width: 0;
    font-weight: 650;
    font-size: 15px;
}
.hp-review-moment {
    padding: 3px 9px;
    border: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-color-accent, #fff) 20%, transparent);
    color: inherit;
    font: 600 12px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
    cursor: pointer;
}
.hp-review-close {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    cursor: pointer;
}
.hp-review-body {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
    min-height: 0;
    padding: 12px 14px 14px;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, var(--hp-panel-text) 30%, transparent) transparent;
}
.hp-review-count {
    align-self: flex-start;
    padding: 0;
    border: 0;
    background: none;
    color: color-mix(in srgb, var(--hp-panel-text) 72%, transparent);
    font: inherit;
    font-size: 12.5px;
    text-align: left;
}
.hp-review-count[data-link] {
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: color-mix(in srgb, var(--hp-panel-text) 35%, transparent);
}
.hp-review-count:disabled {
    cursor: default;
}
.hp-review-cats,
.hp-review-tools,
.hp-review-stars {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.hp-review-cat,
.hp-review-tool {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 11px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: 600 12.5px/1.1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
    transition:
        background-color 0.15s,
        border-color 0.15s;
}
.hp-review-cat[aria-checked='true'],
.hp-review-tool[data-on] {
    border-color: currentColor;
    box-shadow: inset 0 0 0 0.5px currentColor;
    background: color-mix(in srgb, var(--hp-panel-text) 16%, transparent);
}
.hp-review-cat[aria-checked='true']::before {
    content: '';
    width: 8px;
    height: 4px;
    margin: -3px 1px 0 -1px;
    border: solid currentColor;
    border-width: 0 0 2px 2px;
    rotate: -45deg;
}
.hp-review-star {
    padding: 0 2px;
    border: 0;
    background: none;
    color: color-mix(in srgb, var(--hp-panel-text) 30%, transparent);
    font-size: 22px;
    line-height: 1;
    cursor: pointer;
    transition:
        color 0.15s,
        transform 0.15s;
}
.hp-review-star[data-on] {
    color: #ffc83d;
}
.hp-review-text {
    position: relative;
}
.hp-review-text textarea {
    display: block;
    width: 100%;
    min-height: 76px;
    box-sizing: border-box;
    padding: 10px 12px 22px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 10px;
    background: color-mix(in srgb, var(--hp-panel-text) 7%, transparent);
    color: inherit;
    font: 14px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    resize: vertical;
}
.hp-review-text textarea::placeholder {
    color: color-mix(in srgb, var(--hp-panel-text) 50%, transparent);
}
.hp-review-counter {
    position: absolute;
    right: 10px;
    bottom: 6px;
    color: color-mix(in srgb, var(--hp-panel-text) 50%, transparent);
    font: 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    pointer-events: none;
}
.hp-review-counter[data-near] {
    color: #ffb340;
}
.hp-review-check {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
}
.hp-review-check input {
    accent-color: var(--hp-color-accent, #fff);
    margin: 0;
}
.hp-review-ico {
    display: inline-grid;
    width: 15px;
    height: 15px;
}
.hp-review-ico svg {
    width: 100%;
    height: 100%;
}
.hp-review-thumb {
    width: 100%;
    max-height: 120px;
    object-fit: contain;
    border-radius: 8px;
    background: #000;
}
.hp-review-who {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 12px;
    font-size: 12.5px;
}
.hp-review-details {
    border-radius: 10px;
    background: color-mix(in srgb, var(--hp-panel-text) 6%, transparent);
    font-size: 12.5px;
}
.hp-review-details summary {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 10px;
    cursor: pointer;
    list-style: none;
}
.hp-review-details summary::-webkit-details-marker {
    display: none;
}
.hp-review-details summary::after {
    content: '';
    width: 6px;
    height: 6px;
    margin-left: auto;
    border: solid currentColor;
    border-width: 0 1.5px 1.5px 0;
    rotate: 45deg;
    transition: rotate 0.2s;
}
.hp-review-details[open] summary::after {
    rotate: 225deg;
}
.hp-review-details ul {
    margin: 0;
    padding: 0 12px 4px 30px;
}
.hp-review-secure {
    margin: 0;
    padding: 4px 10px 9px;
    color: color-mix(in srgb, var(--hp-panel-text) 65%, transparent);
}
.hp-review-status {
    min-height: 0;
    margin: 0;
    font-size: 12.5px;
}
.hp-review-status:empty {
    display: none;
}
.hp-review-status[data-error] {
    color: #ff8a80;
}
.hp-review-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 8px 10px;
}
.hp-review-bar {
    flex-shrink: 0;
    padding: 10px 14px 12px;
    border-top: 1px solid var(--hp-panel-border);
}
.hp-review-bar .hp-review-status {
    flex-basis: 100%;
}
.hp-review-hint {
    margin-right: auto;
    color: color-mix(in srgb, var(--hp-panel-text) 50%, transparent);
    font-size: 11.5px;
}
.hp-review-send {
    padding: 8px 18px;
    border: 0;
    border-radius: 999px;
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #111);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    font: 700 13px/1.1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
    transition:
        opacity 0.15s,
        transform 0.15s;
}
.hp-review-send:disabled {
    opacity: 0.45;
    cursor: default;
}
.hp-review-send[data-busy] {
    opacity: 0.8;
}
.hp-review-done {
    align-items: center;
    justify-content: center;
    text-align: center;
}
.hp-review-done p {
    margin: 0;
}
.hp-review-done .hp-review-count {
    align-self: center;
}
.hp-review-done .hp-review-foot {
    margin-top: 6px;
}
.hp-review-done-title {
    font-size: 17px;
}
.hp-review-ok {
    width: 52px;
    height: 52px;
    color: var(--hp-color-success, #2fbf71);
}
.hp-review-ok-ring {
    stroke-dasharray: 126;
    stroke-dashoffset: 126;
    animation: hp-review-draw 0.5s ease-out forwards;
}
.hp-review-ok-tick {
    stroke-dasharray: 30;
    stroke-dashoffset: 30;
    animation: hp-review-draw 0.3s 0.35s ease-out forwards;
}
@keyframes hp-review-draw {
    to {
        stroke-dashoffset: 0;
    }
}
.hp-review-list {
    display: grid;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
}
.hp-review-item {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    width: 100%;
    padding: 8px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 10px;
    background: color-mix(in srgb, var(--hp-panel-text) 6%, transparent);
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
}
.hp-review-item-time {
    font: 600 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.hp-review-item-cat,
.hp-review-item-status {
    padding: 2px 7px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-panel-text) 12%, transparent);
    font-size: 11px;
}
.hp-review-item-status {
    background: color-mix(in srgb, var(--hp-color-success, #2fbf71) 30%, transparent);
}
.hp-review-item-text {
    flex-basis: 100%;
    overflow: hidden;
    color: color-mix(in srgb, var(--hp-panel-text) 75%, transparent);
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hp-review-empty {
    color: color-mix(in srgb, var(--hp-panel-text) 60%, transparent);
}
.hp-review :is(button, textarea, input, summary):focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
/* An seçici: kare önizlemesi, adım düğmeleri, kaydırıcı */
.hp-review-frame {
    display: grid;
    gap: 8px;
}
.hp-review-shot {
    position: relative;
    justify-self: center;
    width: fit-content;
    max-width: 100%;
    overflow: hidden;
    border-radius: 10px;
    background: #000;
    line-height: 0;
}
/* Kutu görüntüyle aynı boyutta: işaret konumu doğrudan görüntüye göre */
.hp-review-shot img {
    display: block;
    width: auto;
    max-width: 100%;
    height: auto;
    max-height: 170px;
    user-select: none;
}
.hp-review[data-compact] .hp-review-shot img {
    max-height: 120px;
}
.hp-review-shot[data-pinnable] {
    cursor: crosshair;
}
.hp-review-shot-pin {
    position: absolute;
    width: 26px;
    height: 26px;
    color: var(--hp-color-accent, #fff);
    filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.8));
    translate: -50% -88%;
    pointer-events: none;
}
.hp-review-shot-pin[hidden] {
    display: none;
}
.hp-review-shot-pin svg {
    width: 100%;
    height: 100%;
}
.hp-review-steps {
    display: flex;
    align-items: center;
    gap: 4px;
}
.hp-review-step {
    min-width: 34px;
    height: 28px;
    padding: 0 8px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: 600 12.5px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-review-step:active {
    transform: scale(0.94);
}
.hp-review-time {
    flex: 1;
    text-align: center;
    font: 600 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    font-variant-numeric: tabular-nums;
}
.hp-review-range {
    width: 100%;
    margin: 0;
    accent-color: var(--hp-color-accent, #fff);
    cursor: pointer;
}
.hp-review-tip {
    align-self: center;
    color: color-mix(in srgb, var(--hp-panel-text) 60%, transparent);
    font-size: 12px;
}
/* Sayaç rozeti butonun köşesinde */
[part='review-button'] {
    position: relative;
}
/* Karede işaret */
.hp-review-pinlayer {
    position: absolute;
    inset: 0;
    z-index: 28;
    cursor: crosshair;
    background: rgba(0, 0, 0, 0.18);
    outline: none;
}
.hp-review-pinhint {
    position: absolute;
    top: 14px;
    left: 50%;
    padding: 7px 14px;
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.88));
    color: var(--hp-card-text, #fff);
    font: 500 13px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    white-space: nowrap;
    translate: -50% 0;
    pointer-events: none;
}
.hp-review-pin {
    position: absolute;
    z-index: 26;
    width: 30px;
    height: 30px;
    color: var(--hp-color-accent, #fff);
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.7));
    translate: -50% -88%;
    pointer-events: none;
    animation: hp-review-drop 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.hp-review-pin svg {
    width: 100%;
    height: 100%;
}
@keyframes hp-review-drop {
    from {
        opacity: 0;
        transform: translateY(-10px) scale(0.6);
    }
}
/* Butondaki sayaç */
.hp-review-badge {
    position: absolute;
    top: 2px;
    right: 0;
    min-width: 15px;
    height: 15px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 999px;
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #111);
    font: 700 9.5px/15px var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-align: center;
    pointer-events: none;
}
.hp-review-badge[data-anim='a'] {
    animation: hp-review-bump-a 0.4s ease-out;
}
.hp-review-badge[data-anim='b'] {
    animation: hp-review-bump-b 0.4s ease-out;
}
@keyframes hp-review-bump-a {
    40% {
        transform: scale(1.35);
    }
}
@keyframes hp-review-bump-b {
    40% {
        transform: scale(1.35);
    }
}
@media (hover: none) {
    .hp-review-hint {
        display: none;
    }
}
@media (hover: hover) {
    .hp-review-close:hover,
    .hp-review-cat:hover,
    .hp-review-tool:hover,
    .hp-review-item:hover,
    .hp-review-step:hover {
        background: color-mix(in srgb, var(--hp-panel-text) 15%, transparent);
    }
    .hp-review-star:hover {
        transform: scale(1.15);
    }
    .hp-review-send:not(:disabled):hover {
        transform: translateY(-1px);
    }
}
@media (prefers-reduced-motion: reduce) {
    .hp-review-scrim,
    .hp-review,
    .hp-review-pin,
    .hp-review-badge,
    .hp-review-ok-ring,
    .hp-review-ok-tick {
        animation: none;
    }
    .hp-review-ok-ring,
    .hp-review-ok-tick {
        stroke-dashoffset: 0;
    }
}
`;
const REVIEW_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 5h16v11H9l-5 4z"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8 9h8M8 12.5h5"/></svg>';
const PIN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>';
const LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
const CHECK_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="hp-review-ok-ring" cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="3"/><path class="hp-review-ok-tick" d="M15 24.5l6 6 12-13" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];
const MAX_LOCAL = 50;
function safeEndpoint(raw) {
  try {
    const u = new URL(raw, location.href);
    if (u.protocol === "https:" || u.origin === location.origin || LOCAL_HOSTS.includes(u.hostname)) return u;
  } catch {
  }
  return null;
}
function cleanText(s) {
  return s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f​-‏‪-‮⁦-⁩]/g, "").replace(/\n{3,}/g, "\n\n").trim();
}
function timecode(t) {
  const ms = Math.round(Math.max(0, t) * 1e3);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 36e5))}:${p(Math.floor(ms / 6e4) % 60)}:${p(Math.floor(ms / 1e3) % 60)}.${p(ms % 1e3, 3)}`;
}
function plainUrl(src) {
  if (!src) return "";
  if (/^(blob|data):/i.test(src)) return src.slice(0, src.indexOf(":") + 1);
  try {
    const u = new URL(src, location.href);
    return u.origin + u.pathname;
  } catch {
    return src.split(/[?#]/)[0] ?? "";
  }
}
function uuid() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = b[6] & 15 | 64;
  b[8] = b[8] & 63 | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
class ReviewError extends Error {
  constructor(message, status = 0, retryable = true) {
    super(message);
    this.status = status;
    this.retryable = retryable;
  }
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== void 0) e.textContent = text;
  return e;
}
function svg(markup, cls) {
  const s = el("span", cls);
  s.innerHTML = markup;
  return s;
}
class Review {
  constructor(ctx, options) {
    __publicField(this, "button", null);
    __publicField(this, "badge", null);
    __publicField(this, "endpoint");
    __publicField(this, "panel", null);
    __publicField(this, "scrim", null);
    __publicField(this, "pinLayer", null);
    __publicField(this, "pinMark", null);
    __publicField(this, "resizeObs", null);
    __publicField(this, "abort", null);
    __publicField(this, "wasPlaying", false);
    __publicField(this, "view", "form");
    __publicField(this, "count", 0);
    __publicField(this, "items", []);
    __publicField(this, "destroyed", false);
    // Açık panelin durumu
    __publicField(this, "time", 0);
    __publicField(this, "point", null);
    __publicField(this, "frame", null);
    __publicField(this, "frameUrl", null);
    __publicField(this, "attachFrame", false);
    __publicField(this, "anonymous", false);
    __publicField(this, "category", null);
    __publicField(this, "rating", null);
    __publicField(this, "pendingId", null);
    __publicField(this, "busy", false);
    // An seçici (önizleme, zaman, kaydırıcı)
    __publicField(this, "momentChip", null);
    __publicField(this, "momentLabel", null);
    __publicField(this, "momentRange", null);
    __publicField(this, "shotImg", null);
    __publicField(this, "shotPin", null);
    __publicField(this, "seeking", false);
    __publicField(this, "nextSeek", null);
    // ── Klavye ──────────────────────────────────────────────────────
    __publicField(this, "onKey", (e) => {
      var _a, _b, _c, _d;
      e.stopPropagation();
      if (e.key === "Escape") {
        e.preventDefault();
        if (this.pinLayer) {
          this.stopPin();
          (_b = (_a = this.panel) == null ? void 0 : _a.querySelector("textarea")) == null ? void 0 : _b.focus({ preventScroll: true });
        } else this.close();
        return;
      }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        (_d = (_c = this.panel) == null ? void 0 : _c.querySelector(".hp-review-send:not(:disabled)")) == null ? void 0 : _d.click();
        return;
      }
      if (e.key === "Tab" && this.panel && !this.pinLayer) this.trapFocus(e);
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "review", css);
    this.endpoint = options.endpoint ? safeEndpoint(options.endpoint) : null;
    if (options.endpoint && !this.endpoint && !options.submit) {
      console.warn("[hopecoreplayer] review.endpoint must be https or same-origin — reviews are disabled.");
      return;
    }
    if (!options.endpoint && !options.submit) console.warn("[hopecoreplayer] review needs `endpoint` or `submit`.");
    if (options.button !== false) {
      const { btn } = ctx.addButton(ctx.i18n.review, REVIEW_ICON, () => this.panel ? this.close() : this.open());
      btn.setAttribute("part", "review-button");
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-expanded", "false");
      const badge = el("span", "hp-review-badge");
      badge.setAttribute("aria-hidden", "true");
      badge.hidden = true;
      btn.appendChild(badge);
      this.button = btn;
      this.badge = badge;
    }
    this.loadLocal();
    void this.loadRemote();
  }
  get enabled() {
    return !!(this.options.submit || this.endpoint);
  }
  setOptions(o) {
    this.options = o;
  }
  getCount() {
    return this.count;
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.review);
    if (this.panel) this.render();
  }
  destroy() {
    var _a;
    this.destroyed = true;
    this.close(false);
    (_a = this.button) == null ? void 0 : _a.remove();
  }
  // ── Kimlikler ve kayıt ──────────────────────────────────────────
  get i18n() {
    return this.ctx.i18n;
  }
  videoId() {
    return this.options.videoId || this.ctx.playerId() || plainUrl(this.ctx.videoEl.currentSrc) || "video";
  }
  reviewer() {
    const r = this.options.reviewer;
    const v = typeof r === "function" ? r() : r;
    return v && (v.id || v.name || v.email) ? v : null;
  }
  storeKey() {
    var _a;
    return `hp-review:${this.videoId()}:${((_a = this.reviewer()) == null ? void 0 : _a.id) ?? "me"}`;
  }
  draftKey() {
    return `hp-review-draft:${this.videoId()}`;
  }
  loadLocal() {
    try {
      const list = JSON.parse(storageGet(this.storeKey()) ?? "[]");
      this.items = Array.isArray(list) ? list.filter((i) => i && typeof i.id === "string").slice(0, MAX_LOCAL) : [];
    } catch {
      this.items = [];
    }
    this.setCount(this.items.length);
  }
  saveLocal() {
    storageSet(this.storeKey(), JSON.stringify(this.items.slice(0, MAX_LOCAL)));
  }
  async loadRemote() {
    var _a;
    const h = this.options.history;
    if (!h) return;
    try {
      const query = { videoId: this.videoId(), reviewer: this.reviewer() };
      let data;
      if (typeof h === "function") data = await h(query);
      else {
        const u = safeEndpoint(h);
        if (!u) return;
        u.searchParams.set("videoId", query.videoId);
        if ((_a = query.reviewer) == null ? void 0 : _a.id) u.searchParams.set("reviewerId", query.reviewer.id);
        const res = await fetch(u, { headers: { Accept: "application/json", ...await this.headers() }, credentials: this.options.credentials ?? "same-origin" });
        if (!res.ok) return;
        data = await res.json();
      }
      if (this.destroyed) return;
      const items = Array.isArray(data) ? data : data == null ? void 0 : data.items;
      const count = Array.isArray(data) ? data.length : data == null ? void 0 : data.count;
      if (Array.isArray(items)) this.items = items.filter((i) => i && typeof i.id === "string").slice(0, MAX_LOCAL);
      this.setCount(typeof count === "number" && count >= 0 ? Math.floor(count) : this.items.length);
      if (this.panel) this.render();
    } catch {
    }
  }
  setCount(n, bump = false) {
    this.count = n;
    if (!this.badge) return;
    this.badge.textContent = n > 99 ? "99+" : String(n);
    this.badge.hidden = n === 0;
    if (bump) replayAnim(this.badge);
  }
  async headers() {
    const h = this.options.headers;
    return (typeof h === "function" ? await h() : h) ?? {};
  }
  emit(state, extra = {}) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:review", { detail: { state, time: this.time, ...extra } }));
  }
  // ── Panel ───────────────────────────────────────────────────────
  open() {
    var _a, _b;
    if (this.panel || !this.enabled || this.destroyed) return;
    const v = this.ctx.videoEl;
    this.time = v.currentTime || 0;
    this.view = "form";
    this.point = null;
    this.attachFrame = false;
    this.frameUrl = null;
    this.frame = this.options.snapshot === false ? null : this.captureFrame();
    this.rating = null;
    this.pendingId = null;
    const cats = this.categories();
    this.category = ((_a = cats[0]) == null ? void 0 : _a.id) ?? null;
    this.wasPlaying = false;
    if (this.options.pauseOnOpen !== false && !v.paused) {
      this.wasPlaying = true;
      v.pause();
    }
    const panel = el("div", "hp-review");
    panel.setAttribute("part", "review");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    for (const ev of ["pointerdown", "pointerup", "click", "dblclick", "wheel", "touchstart"]) panel.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
    panel.addEventListener("keydown", this.onKey);
    this.panel = panel;
    const scrim = el("div", "hp-review-scrim");
    scrim.addEventListener("click", (e) => {
      e.stopPropagation();
      this.close();
    });
    scrim.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.scrim = scrim;
    this.ctx.overlayEl.append(scrim, panel);
    this.resizeObs = new ResizeObserver(() => this.layout());
    this.resizeObs.observe(this.ctx.overlayEl);
    this.layout();
    this.render();
    (_b = this.button) == null ? void 0 : _b.setAttribute("aria-expanded", "true");
    this.emit("open");
  }
  close(resume = true) {
    var _a, _b, _c, _d, _e, _f;
    if (!this.panel) return;
    (_a = this.abort) == null ? void 0 : _a.abort();
    this.abort = null;
    this.busy = false;
    this.stopPin();
    (_b = this.pinMark) == null ? void 0 : _b.remove();
    this.pinMark = null;
    (_c = this.resizeObs) == null ? void 0 : _c.disconnect();
    this.resizeObs = null;
    this.panel.remove();
    this.panel = null;
    (_d = this.scrim) == null ? void 0 : _d.remove();
    this.scrim = null;
    this.frame = null;
    this.frameUrl = null;
    (_e = this.button) == null ? void 0 : _e.setAttribute("aria-expanded", "false");
    if (resume && this.wasPlaying) void this.ctx.videoEl.play().catch(() => {
    });
    this.wasPlaying = false;
    if (resume) (_f = this.button) == null ? void 0 : _f.focus({ preventScroll: true });
    this.emit("close");
  }
  layout() {
    var _a, _b, _c;
    const o = this.ctx.overlayEl;
    const sheet = o.clientHeight < 300;
    (_a = this.panel) == null ? void 0 : _a.toggleAttribute("data-compact", !sheet && (o.clientWidth < 720 || o.clientHeight < 400));
    (_b = this.panel) == null ? void 0 : _b.toggleAttribute("data-sheet", sheet);
    (_c = this.scrim) == null ? void 0 : _c.toggleAttribute("data-on", sheet);
    this.placePin();
  }
  categories() {
    const c = this.options.categories;
    if (c === false) return [];
    if (!(c == null ? void 0 : c.length)) {
      const t = this.i18n;
      return [
        { id: "general", label: t.reviewCatGeneral },
        { id: "issue", label: t.reviewCatIssue },
        { id: "idea", label: t.reviewCatIdea },
        { id: "question", label: t.reviewCatQuestion }
      ];
    }
    return c.map((x) => typeof x === "string" ? { id: x, label: x } : x).filter((x) => x == null ? void 0 : x.id);
  }
  get min() {
    return Math.max(1, this.options.minLength ?? 3);
  }
  get max() {
    return Math.max(this.min, this.options.maxLength ?? 2e3);
  }
  render() {
    var _a, _b, _c;
    const panel = this.panel;
    if (!panel) return;
    const focusText = this.view === "form";
    const draft = (_a = panel.querySelector("textarea")) == null ? void 0 : _a.value;
    panel.replaceChildren();
    panel.dataset.view = this.view;
    panel.setAttribute("aria-label", this.i18n.reviewTitle);
    panel.append(this.renderHead());
    if (this.view === "sent") panel.append(this.renderSent());
    else if (this.view === "history") panel.append(this.renderHistory());
    else panel.append(...this.renderForm(draft));
    if (focusText) (_b = panel.querySelector("textarea")) == null ? void 0 : _b.focus({ preventScroll: true });
    else (_c = panel.querySelector("[data-autofocus]")) == null ? void 0 : _c.focus({ preventScroll: true });
  }
  renderHead() {
    const t = this.i18n;
    const head = el("div", "hp-review-head");
    const title = el("span", "hp-review-title", this.view === "history" ? t.reviewHistory : t.reviewTitle);
    const moment = el("button", "hp-review-moment", this.ctx.isLive() ? "● LIVE" : t.reviewMoment(formatTime(this.time)));
    this.momentChip = moment;
    moment.type = "button";
    moment.title = timecode(this.time);
    moment.addEventListener("click", () => {
      if (!this.ctx.isLive()) this.ctx.videoEl.currentTime = this.time;
    });
    const close = el("button", "hp-review-close");
    close.type = "button";
    close.setAttribute("aria-label", t.reviewClose);
    close.appendChild(createIcon("close"));
    close.addEventListener("click", () => this.close());
    head.append(title, moment, close);
    return head;
  }
  /** Kare önizlemesi (dokununca işaret), ±1 kare / ±1 sn ve kaydırıcıyla an seçimi. */
  renderMoment() {
    const t = this.i18n;
    const box = el("div", "hp-review-frame");
    this.shotImg = this.shotPin = null;
    this.momentLabel = this.momentRange = null;
    const pinOn = this.options.pin !== false;
    if (this.frame) {
      const shot = el("div", "hp-review-shot");
      shot.setAttribute("part", "review-shot");
      const img = el("img");
      img.alt = t.reviewInfoFrame;
      img.draggable = false;
      img.src = this.frameDataUrl() ?? "";
      shot.append(img);
      if (pinOn) {
        shot.setAttribute("data-pinnable", "");
        shot.title = t.reviewPinHint;
        const dot = svg(PIN_ICON, "hp-review-shot-pin");
        shot.append(dot);
        this.shotPin = dot;
        shot.addEventListener("click", (e) => {
          const r = img.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          if (x < 0 || x > 1 || y < 0 || y > 1) return;
          const first = !this.point;
          this.point = { x: Math.round(x * 1e3) / 1e3, y: Math.round(y * 1e3) / 1e3 };
          this.placePin();
          if (first) this.refreshAfterPin();
          else this.paintShotPin();
        });
      }
      this.shotImg = img;
      box.append(shot);
    }
    const v = this.ctx.videoEl;
    if (!this.ctx.isLive() && Number.isFinite(v.duration) && v.duration > 0) {
      const row = el("div", "hp-review-steps");
      const step = (label2, text, delta) => {
        const b = el("button", "hp-review-step", text);
        b.type = "button";
        b.setAttribute("aria-label", label2);
        b.title = label2;
        b.addEventListener("click", () => this.seekMoment(this.time + delta()));
        return b;
      };
      const fd = () => this.ctx.frameDuration();
      const label = el("span", "hp-review-time");
      label.setAttribute("aria-live", "polite");
      row.append(step(t.reviewSecBack, "−1s", () => -1), step(t.reviewFrameBack, "‹", () => -fd()), label, step(t.reviewFrameNext, "›", fd), step(t.reviewSecNext, "+1s", () => 1));
      const range = el("input", "hp-review-range");
      range.type = "range";
      range.min = "0";
      range.max = String(v.duration);
      range.step = "any";
      range.setAttribute("aria-label", t.reviewMomentPick);
      range.addEventListener("input", () => this.seekMoment(Number(range.value), false));
      this.momentLabel = label;
      this.momentRange = range;
      box.append(row, range);
    }
    const tools = el("div", "hp-review-tools");
    if (this.frame) {
      const lab = el("label", "hp-review-tool hp-review-check");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = this.attachFrame;
      cb.addEventListener("change", () => {
        this.attachFrame = cb.checked;
        this.refreshDetails();
      });
      lab.append(cb, document.createTextNode(t.reviewSnapshot));
      tools.append(lab);
    }
    if (pinOn && (this.point || !this.frame)) {
      const pin = el("button", "hp-review-tool");
      pin.type = "button";
      pin.append(svg(PIN_ICON, "hp-review-ico"), document.createTextNode(this.point ? t.reviewPinRemove : t.reviewPin));
      pin.toggleAttribute("data-on", !!this.point);
      pin.addEventListener("click", () => {
        if (this.point) {
          this.point = null;
          this.placePin();
          this.refreshAfterPin();
        } else this.startPin();
      });
      tools.append(pin);
    } else if (pinOn && this.frame) tools.append(el("span", "hp-review-tip", t.reviewPinShot));
    if (tools.childElementCount) box.append(tools);
    this.updateMoment();
    this.paintShotPin();
    return box;
  }
  /** İşaret eklendi / kaldırıldı — an bölümü ve bilgi listesi yenilenir, metin korunur. */
  refreshAfterPin() {
    var _a, _b;
    (_b = (_a = this.panel) == null ? void 0 : _a.querySelector(".hp-review-frame")) == null ? void 0 : _b.replaceWith(this.renderMoment());
    this.refreshDetails();
  }
  refreshDetails() {
    var _a, _b;
    (_b = (_a = this.panel) == null ? void 0 : _a.querySelector(".hp-review-details")) == null ? void 0 : _b.replaceWith(this.renderDetails());
  }
  paintShotPin() {
    if (!this.shotPin) return;
    this.shotPin.hidden = !this.point;
    if (this.point) {
      this.shotPin.style.left = `${this.point.x * 100}%`;
      this.shotPin.style.top = `${this.point.y * 100}%`;
    }
  }
  updateMoment() {
    const t = this.time;
    if (this.momentChip && !this.ctx.isLive()) {
      this.momentChip.textContent = this.i18n.reviewMoment(formatTime(t));
      this.momentChip.title = timecode(t);
    }
    if (this.momentLabel) this.momentLabel.textContent = `${formatTime(t)}.${String(Math.floor(t % 1 * 100)).padStart(2, "0")}`;
    const r = this.momentRange;
    if (r && r.getRootNode().activeElement !== r) r.value = String(t);
  }
  /** Panel açıkken anı değiştir: video o kareye gider, önizleme yenilenir (art arda istekler birleştirilir). */
  seekMoment(target, syncRange = true) {
    const v = this.ctx.videoEl;
    const end = Number.isFinite(v.duration) ? Math.max(0, v.duration - 1e-3) : target;
    const t = Math.round(Math.min(end, Math.max(0, target)) * 1e3) / 1e3;
    this.time = t;
    if (syncRange && this.momentRange) this.momentRange.value = String(t);
    this.updateMoment();
    if (this.seeking) {
      this.nextSeek = t;
      return;
    }
    this.seeking = true;
    const done = () => {
      this.seeking = false;
      if (!this.panel) return;
      const n = this.nextSeek;
      this.nextSeek = null;
      if (n !== null && Math.abs(n - v.currentTime) > 5e-4) return this.seekMoment(n, false);
      if (this.options.snapshot !== false) {
        this.frame = this.captureFrame() ?? this.frame;
        this.frameUrl = null;
        if (this.shotImg) this.shotImg.src = this.frameDataUrl() ?? "";
      }
    };
    v.addEventListener("seeked", done, { once: true });
    v.currentTime = t;
  }
  countLine() {
    const b = el("button", "hp-review-count", this.i18n.reviewCount(this.count));
    b.type = "button";
    b.setAttribute("part", "review-count");
    if (this.count > 0 || this.items.length) {
      b.setAttribute("data-link", "");
      b.addEventListener("click", () => {
        this.view = this.view === "history" ? "form" : "history";
        this.render();
      });
    } else b.disabled = true;
    return b;
  }
  renderForm(draft) {
    const t = this.i18n;
    const form = el("div", "hp-review-body");
    form.append(this.countLine(), this.renderMoment());
    const cats = this.categories();
    if (cats.length) {
      const group = el("div", "hp-review-cats");
      group.setAttribute("role", "radiogroup");
      group.setAttribute("aria-label", t.reviewCategory);
      for (const c of cats) {
        const b = el("button", "hp-review-cat", c.label);
        b.type = "button";
        b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", String(c.id === this.category));
        b.addEventListener("click", () => {
          this.category = c.id;
          for (const x of group.children) x.setAttribute("aria-checked", String(x === b));
        });
        group.appendChild(b);
      }
      form.append(group);
    }
    if (this.options.rating) {
      const stars = el("div", "hp-review-stars");
      stars.setAttribute("role", "radiogroup");
      stars.setAttribute("aria-label", t.reviewRating);
      for (let n = 1; n <= 5; n++) {
        const s = el("button", "hp-review-star", "★");
        s.type = "button";
        s.setAttribute("role", "radio");
        s.setAttribute("aria-label", t.reviewStars(n));
        const paint = () => {
          [...stars.children].forEach((x, i) => {
            x.toggleAttribute("data-on", this.rating !== null && i < this.rating);
            x.setAttribute("aria-checked", String(this.rating === i + 1));
          });
        };
        s.addEventListener("click", () => {
          this.rating = this.rating === n ? null : n;
          paint();
        });
        stars.appendChild(s);
        if (n === 5) paint();
      }
      form.append(stars);
    }
    const box = el("div", "hp-review-text");
    const ta = el("textarea");
    ta.setAttribute("part", "review-text");
    ta.rows = 3;
    ta.maxLength = this.max;
    ta.placeholder = t.reviewPlaceholder;
    ta.setAttribute("aria-label", t.reviewPlaceholder);
    ta.value = draft ?? storageGet(this.draftKey(), true) ?? "";
    const counter = el("span", "hp-review-counter");
    counter.setAttribute("aria-hidden", "true");
    const sync = () => {
      const n = cleanText(ta.value).length;
      counter.textContent = `${ta.value.length} / ${this.max}`;
      counter.toggleAttribute("data-near", ta.value.length > this.max * 0.9);
      sendBtn.disabled = this.busy || n < this.min;
      sendBtn.title = n < this.min ? t.reviewTooShort(this.min) : "";
    };
    ta.addEventListener("input", () => {
      sync();
      storageSet(this.draftKey(), ta.value, true);
    });
    box.append(ta, counter);
    form.append(box);
    const who = this.reviewer();
    if (who || this.options.allowAnonymous) {
      const row = el("div", "hp-review-who");
      const name = (who == null ? void 0 : who.name) || (who == null ? void 0 : who.email);
      row.append(el("span", "", this.anonymous || !name ? t.reviewAnon : t.reviewAs(name)));
      if (this.options.allowAnonymous && name) {
        const lab = el("label", "hp-review-check");
        const cb = el("input");
        cb.type = "checkbox";
        cb.checked = this.anonymous;
        cb.addEventListener("change", () => {
          this.anonymous = cb.checked;
          this.render();
        });
        lab.append(cb, document.createTextNode(t.reviewAnonymous));
        row.append(lab);
      }
      form.append(row);
    }
    form.append(this.renderDetails());
    const status = el("p", "hp-review-status");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const foot = el("div", "hp-review-foot hp-review-bar");
    const hint = el("span", "hp-review-hint", t.reviewShortcut);
    const sendBtn = el("button", "hp-review-send", this.busy ? t.reviewSending : this.pendingId ? t.reviewRetry : t.reviewSend);
    sendBtn.type = "button";
    sendBtn.setAttribute("part", "review-send");
    sendBtn.toggleAttribute("data-busy", this.busy);
    sendBtn.addEventListener("click", () => void this.send(ta, sendBtn, status));
    foot.append(status, hint, sendBtn);
    sync();
    return [form, foot];
  }
  renderDetails() {
    var _a;
    const t = this.i18n;
    const c = this.options.collect ?? {};
    const d = el("details", "hp-review-details");
    const sum = el("summary");
    sum.append(svg(LOCK_ICON, "hp-review-ico"), document.createTextNode(t.reviewDetails));
    const ul = el("ul");
    const rows = [t.reviewInfoVideo];
    if (c.playback !== false) rows.push(t.reviewInfoPlayback);
    if (c.device !== false) rows.push(t.reviewInfoDevice);
    if (c.page !== false) rows.push(t.reviewInfoPage);
    if (this.point) rows.push(t.reviewInfoPin);
    if (this.attachFrame && this.frame) rows.push(t.reviewInfoFrame);
    for (const r of rows) ul.append(el("li", "", r));
    const host = ((_a = this.endpoint) == null ? void 0 : _a.host) ?? location.host;
    const enc = (this.endpoint ?? location).protocol === "https:";
    d.append(sum, ul, el("p", "hp-review-secure", t.reviewSecure(host, enc)));
    return d;
  }
  renderSent() {
    const t = this.i18n;
    const body = el("div", "hp-review-body hp-review-done");
    body.append(svg(CHECK_ICON, "hp-review-ok"), el("strong", "hp-review-done-title", t.reviewSent), el("p", "", t.reviewSentText), this.countLine());
    const row = el("div", "hp-review-foot");
    const again = el("button", "hp-review-tool", t.reviewNew);
    again.type = "button";
    again.addEventListener("click", () => {
      this.time = this.ctx.videoEl.currentTime || this.time;
      this.point = null;
      this.attachFrame = false;
      this.frame = this.options.snapshot === false ? null : this.captureFrame();
      this.frameUrl = null;
      this.rating = null;
      this.view = "form";
      this.placePin();
      this.render();
    });
    const back = el("button", "hp-review-send", t.reviewBack);
    back.type = "button";
    back.setAttribute("data-autofocus", "");
    back.addEventListener("click", () => this.close());
    row.append(again, back);
    body.append(row);
    return body;
  }
  renderHistory() {
    const t = this.i18n;
    const body = el("div", "hp-review-body");
    body.append(this.countLine());
    const ul = el("ul", "hp-review-list");
    if (!this.items.length) ul.append(el("li", "hp-review-empty", t.reviewEmpty));
    const cats = new Map(this.categories().map((c) => [c.id, c.label]));
    for (const it of this.items) {
      const li = el("li");
      const b = el("button", "hp-review-item");
      b.type = "button";
      b.append(el("span", "hp-review-item-time", formatTime(it.time)));
      if (it.category) b.append(el("span", "hp-review-item-cat", cats.get(it.category) ?? it.category));
      if (it.status) b.append(el("span", "hp-review-item-status", it.status));
      if (it.excerpt) b.append(el("span", "hp-review-item-text", it.excerpt));
      b.addEventListener("click", () => {
        if (!this.ctx.isLive() && Number.isFinite(it.time)) this.ctx.videoEl.currentTime = it.time;
      });
      li.append(b);
      ul.append(li);
    }
    const back = el("button", "hp-review-tool", t.reviewNew);
    back.type = "button";
    back.setAttribute("data-autofocus", "");
    back.addEventListener("click", () => {
      this.view = "form";
      this.render();
    });
    body.append(ul, back);
    return body;
  }
  // ── Kare ve işaret ──────────────────────────────────────────────
  captureFrame() {
    const v = this.ctx.videoEl;
    try {
      if (v.mediaKeys || !v.videoWidth || v.readyState < 2) return null;
      const scale = Math.min(1, 1280 / v.videoWidth);
      const c = document.createElement("canvas");
      c.width = Math.round(v.videoWidth * scale);
      c.height = Math.round(v.videoHeight * scale);
      const g = c.getContext("2d");
      if (!g) return null;
      g.drawImage(v, 0, 0, c.width, c.height);
      g.getImageData(0, 0, 1, 1);
      return c;
    } catch {
      return null;
    }
  }
  frameDataUrl() {
    if (!this.frame) return null;
    try {
      this.frameUrl ?? (this.frameUrl = this.frame.toDataURL("image/jpeg", 0.82));
    } catch {
      this.frame = null;
    }
    return this.frameUrl;
  }
  /** Videonun görüntü alanı (object-fit: contain siyah bantları hariç), overlay'e göre. */
  contentRect() {
    const v = this.ctx.videoEl;
    const vr = v.getBoundingClientRect();
    const or = this.ctx.overlayEl.getBoundingClientRect();
    let w = vr.width;
    let h = vr.height;
    if (v.videoWidth && v.videoHeight) {
      const s = Math.min(vr.width / v.videoWidth, vr.height / v.videoHeight);
      w = v.videoWidth * s;
      h = v.videoHeight * s;
    }
    return { x: vr.left - or.left + (vr.width - w) / 2, y: vr.top - or.top + (vr.height - h) / 2, w, h };
  }
  startPin() {
    if (!this.panel || this.pinLayer) return;
    const layer = el("div", "hp-review-pinlayer");
    layer.setAttribute("part", "review-pin-layer");
    layer.append(el("span", "hp-review-pinhint", this.i18n.reviewPinHint));
    layer.tabIndex = -1;
    layer.addEventListener("keydown", this.onKey);
    for (const ev of ["pointerdown", "dblclick"]) layer.addEventListener(ev, (e) => e.stopPropagation());
    layer.addEventListener("click", (e) => {
      e.stopPropagation();
      const r = this.contentRect();
      const or = this.ctx.overlayEl.getBoundingClientRect();
      const x = (e.clientX - or.left - r.x) / r.w;
      const y = (e.clientY - or.top - r.y) / r.h;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      this.point = { x: Math.round(x * 1e3) / 1e3, y: Math.round(y * 1e3) / 1e3 };
      this.stopPin();
      this.placePin();
      this.render();
    });
    this.ctx.overlayEl.appendChild(layer);
    this.pinLayer = layer;
    this.panel.setAttribute("data-hidden", "");
    layer.focus({ preventScroll: true });
  }
  stopPin() {
    var _a;
    if (!this.pinLayer) return;
    this.pinLayer.remove();
    this.pinLayer = null;
    (_a = this.panel) == null ? void 0 : _a.removeAttribute("data-hidden");
  }
  placePin() {
    var _a;
    if (!this.point || !this.panel) {
      (_a = this.pinMark) == null ? void 0 : _a.remove();
      this.pinMark = null;
      return;
    }
    if (!this.pinMark) {
      this.pinMark = svg(PIN_ICON, "hp-review-pin");
      this.pinMark.setAttribute("part", "review-pin");
      this.ctx.overlayEl.appendChild(this.pinMark);
    }
    const r = this.contentRect();
    this.pinMark.style.left = `${r.x + this.point.x * r.w}px`;
    this.pinMark.style.top = `${r.y + this.point.y * r.h}px`;
  }
  trapFocus(e) {
    const list = [...this.panel.querySelectorAll("button:not(:disabled), textarea, input, summary")].filter((x) => x.offsetParent !== null);
    if (!list.length) return;
    const root = this.panel.getRootNode();
    const active = root.activeElement;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }
  // ── Gönderim ────────────────────────────────────────────────────
  buildPayload(text) {
    const v = this.ctx.videoEl;
    const c = this.options.collect ?? {};
    const live = this.ctx.isLive();
    const who = this.anonymous ? null : this.reviewer();
    const q = this.ctx.quality();
    const host = this.ctx.overlayEl.getBoundingClientRect();
    const meta = this.options.metadata;
    const frame = this.attachFrame ? this.frameDataUrl() : null;
    let tz = null;
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
    } catch {
    }
    return {
      schema: "hopecoreplayer.review/1",
      id: this.pendingId ?? (this.pendingId = uuid()),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      video: {
        id: this.videoId(),
        src: plainUrl(v.currentSrc),
        title: this.options.title ?? (document.title || null),
        duration: live || !Number.isFinite(v.duration) ? null : Math.round(v.duration * 1e3) / 1e3,
        live
      },
      moment: {
        time: Math.round(this.time * 1e3) / 1e3,
        timecode: timecode(this.time),
        point: this.point,
        snapshot: frame && this.frame ? { type: "image/jpeg", width: this.frame.width, height: this.frame.height, dataUrl: frame } : null
      },
      review: { text, category: this.category, rating: this.options.rating ? this.rating : null },
      reviewer: who ? { ...who.id ? { id: who.id } : {}, ...who.name ? { name: who.name } : {}, ...who.email ? { email: who.email } : {} } : null,
      anonymous: this.anonymous,
      playback: c.playback === false ? null : {
        quality: q.label,
        height: q.height,
        rate: v.playbackRate,
        volume: Math.round(v.volume * 100) / 100,
        muted: v.muted,
        captions: this.ctx.captions(),
        fullscreen: this.ctx.isFullscreen(),
        paused: !this.wasPlaying
      },
      client: c.device === false ? null : {
        language: navigator.language,
        locale: this.ctx.locale(),
        timezone: tz,
        userAgent: navigator.userAgent,
        viewport: { width: innerWidth, height: innerHeight },
        screen: { width: screen.width, height: screen.height, dpr: Math.round((devicePixelRatio || 1) * 100) / 100 },
        player: { width: Math.round(host.width), height: Math.round(host.height) },
        page: c.page === false ? null : location.origin + location.pathname,
        playerVersion: this.ctx.version
      },
      metadata: (typeof meta === "function" ? meta() : meta) ?? null
    };
  }
  async transport(payload, signal) {
    var _a;
    if (this.options.submit) {
      try {
        return await this.options.submit(payload, { signal }) ?? {};
      } catch (e) {
        throw new ReviewError(e instanceof Error ? e.message : String(e), 0, false);
      }
    }
    let res;
    try {
      res = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", "Idempotency-Key": payload.id, ...await this.headers() },
        body: JSON.stringify(payload),
        credentials: this.options.credentials ?? "same-origin",
        referrerPolicy: "strict-origin-when-cross-origin",
        signal
      });
    } catch (e) {
      if (signal.aborted) throw e;
      throw new ReviewError("network", 0, true);
    }
    let body = null;
    try {
      body = await res.json();
    } catch {
    }
    if (!res.ok) {
      const m = (_a = body == null ? void 0 : body.error) == null ? void 0 : _a.message;
      throw new ReviewError(typeof m === "string" ? m.slice(0, 200) : `HTTP ${res.status}`, res.status, res.status >= 500 || res.status === 429);
    }
    return body && typeof body === "object" ? body : {};
  }
  async send(ta, btn, status) {
    if (this.busy) return;
    const t = this.i18n;
    const text = cleanText(ta.value).slice(0, this.max);
    if (text.length < this.min) {
      status.textContent = t.reviewTooShort(this.min);
      ta.focus();
      return;
    }
    let payload = this.buildPayload(text);
    if (this.options.beforeSend) {
      payload = await this.options.beforeSend(payload);
      if (!payload) return;
    }
    this.busy = true;
    btn.disabled = true;
    btn.setAttribute("data-busy", "");
    btn.textContent = t.reviewSending;
    status.textContent = "";
    status.removeAttribute("data-error");
    const ctrl = new AbortController();
    this.abort = ctrl;
    const timer = setTimeout(() => ctrl.abort(), Math.max(3e3, this.options.timeoutMs ?? 15e3));
    let result = null;
    let error = null;
    for (let attempt = 0; attempt < 2 && !result; attempt++) {
      try {
        result = await this.transport(payload, ctrl.signal);
        error = null;
      } catch (e) {
        if (ctrl.signal.aborted && this.abort !== ctrl) return;
        error = e instanceof ReviewError ? e : new ReviewError("timeout", 0, false);
        if (!error.retryable || attempt) break;
        await new Promise((r) => setTimeout(r, 1200));
      }
    }
    clearTimeout(timer);
    if (this.abort !== ctrl || !this.panel) return;
    this.abort = null;
    this.busy = false;
    if (!result) {
      const msg = (error == null ? void 0 : error.message) ?? "error";
      status.textContent = t.reviewFailed;
      status.setAttribute("data-error", "");
      btn.removeAttribute("data-busy");
      btn.disabled = false;
      btn.textContent = t.reviewRetry;
      this.emit("error", { id: payload.id, message: msg, status: (error == null ? void 0 : error.status) ?? 0 });
      return;
    }
    const item = { id: result.id ?? payload.id, time: payload.moment.time, category: payload.review.category, excerpt: text.slice(0, 90), createdAt: payload.createdAt, ...result.status ? { status: result.status } : {} };
    this.items = [item, ...this.items.filter((i) => i.id !== item.id)].slice(0, MAX_LOCAL);
    this.saveLocal();
    this.setCount(typeof result.count === "number" && result.count >= 0 ? Math.floor(result.count) : this.count + 1, true);
    storageRemove(this.draftKey(), true);
    this.pendingId = null;
    this.point = null;
    this.placePin();
    this.view = "sent";
    this.render();
    this.emit("sent", { id: item.id, count: this.count });
  }
}
registerLocaleStrings(strings);
function installReview(ctx, options) {
  return new Review(ctx, options);
}
export {
  Review,
  installReview
};

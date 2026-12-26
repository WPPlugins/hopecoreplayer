/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const NETWORK_NAMES = {
  x: "X",
  whatsapp: "WhatsApp",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  telegram: "Telegram",
  reddit: "Reddit",
  email: "Email"
};
function networkUrl(network, url, title) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  switch (network) {
    case "x":
      return `https://x.com/intent/post?url=${u}&text=${t}`;
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(title ? `${title} ${url}` : url)}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case "telegram":
      return `https://t.me/share/url?url=${u}&text=${t}`;
    case "reddit":
      return `https://www.reddit.com/submit?url=${u}&title=${t}`;
    case "email":
      return `mailto:?subject=${t}&body=${u}`;
  }
}
function shareBaseUrl(given, drop) {
  var _a;
  const canonical = (_a = document.querySelector('link[rel="canonical"]')) == null ? void 0 : _a.href;
  const u = new URL(given || canonical || location.href, location.href);
  for (const p of drop) u.searchParams.delete(p);
  u.hash = "";
  return u.toString();
}
function copyText(text, input) {
  var _a;
  return (((_a = navigator.clipboard) == null ? void 0 : _a.writeText(text)) ?? Promise.reject()).catch(() => {
    input == null ? void 0 : input.select();
    document.execCommand("copy");
  });
}
export {
  NETWORK_NAMES as N,
  copyText as c,
  networkUrl as n,
  shareBaseUrl as s
};

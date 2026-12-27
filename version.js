// Which version of the site a visitor sees. THE SWITCH: on 1.1's launch day change "1.0" to "1.1".
var PIRATE_SITE = "1.0";

// Until then the pages at the top are for PiRate 1.0, and the ones in 1.1/ are only for people who come
// from PiRate 1.1, which adds ?look=light or ?look=dark to every page it opens. After the switch,
// everyone gets 1.1/. The section after # is kept, so a "?" still opens its own part of the guide.
(function () {
  var fromApp = /[?&]look=(light|dark)(&|$)/.test(location.search);
  var want = fromApp ? "1.1" : PIRATE_SITE;
  var folder = location.pathname.replace(/[^\/]*$/, "");
  var page = location.pathname.slice(folder.length);
  var here = /\/1\.1\/$/.test(folder) ? "1.1" : "1.0";
  if (want === here) return;
  location.replace((want === "1.1" ? folder + "1.1/" : folder.replace(/1\.1\/$/, "")) + page + location.search + location.hash);
})();

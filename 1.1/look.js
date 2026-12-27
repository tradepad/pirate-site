// PiRate opens these pages in the look it's in: ?look=light or ?look=dark. Without it they follow the phone.
// Runs before the page is drawn, so the wrong colours never flash.
(function () {
  var look = new URLSearchParams(location.search).get("look");
  if (look !== "light" && look !== "dark") return;
  document.documentElement.dataset.look = look;
  // Keep it when going from one page to another.
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var m = a.getAttribute("href").match(/^(\.\/|(?:index|guide|help|support|privacy)\.html)(#.*)?$/);
      if (m) a.setAttribute("href", m[1] + "?look=" + look + (m[2] || ""));
    });
  });
})();

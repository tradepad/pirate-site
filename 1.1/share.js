// The Share PiRate buttons. Each card's data-text is its message, and its Download link is the video.
(function () {
  // The end of every message. When the iPhone app is out, its line becomes
  // "🍎 iPhone: https://apps.apple.com/app/id6835813121".
  var GET = "\n\n📲 *Get PiRate FREE* 👇\n🍎 iPhone: coming soon to the App Store\n🤖 Android: https://play.google.com/store/apps/details?id=com.piratecurrency.app\n🌐 piratecurrency.com";

  // Can this phone share a video itself, or only words?
  function sharesFiles() {
    try {
      return navigator.canShare({ files: [new File([""], "x.mp4", { type: "video/mp4" })] });
    } catch (e) {
      return false;
    }
  }

  document.querySelectorAll(".share").forEach(function (card) {
    var text = card.dataset.text + GET;
    var video = card.querySelector("[data-download]");
    var ready; // the video, fetched once, so a second tap can share it straight away
    function say(words) { card.querySelector(".said").textContent = words; }
    function file() {
      ready = ready || fetch(video.href)
        .then(function (r) { if (!r.ok) throw new Error("no video"); return r.blob(); })
        .then(function (b) { return new File([b], video.download, { type: "video/mp4" }); });
      ready.catch(function () { ready = null; });
      return ready;
    }
    function copy(done) {
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
        function () { say(done); },
        function () { say(text); } // it can still be copied by hand
      );
    }

    card.querySelector("[data-whatsapp]").href = "https://wa.me/?text=" + encodeURIComponent(text);
    card.querySelector("[data-copy]").addEventListener("click", function () { copy("Message copied."); });
    card.querySelector("[data-share]").addEventListener("click", function () {
      if (!sharesFiles()) return copy("This browser can’t share videos. The message is copied: tap Download for the video.");
      say("Getting the video ready…");
      file().then(function (f) { return navigator.share({ files: [f], text: text }); }).then(
        function () { say("Thank you for sharing!"); },
        function (e) {
          if (e.name === "AbortError") say(""); // closed the share sheet
          else if (e.name === "NotAllowedError") say("Ready. Tap Share video again to send it.");
          else say("Couldn’t share the video here. Try Download instead.");
        }
      );
    });
  });
})();

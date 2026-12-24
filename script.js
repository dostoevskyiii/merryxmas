(function () {
  function initGate() {
    const gate = document.getElementById("gate");
    const zine = document.getElementById("zine");
    const arena = document.getElementById("arena");
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const gateSub = document.getElementById("gateSub");

    if (!gate || !zine) {
      console.error("Missing #gate or #zine in index.html");
      return;
    }

    const lines = [
      "Nice try, bawal mag-No ngayong Pasko.",
      "Oops, button slipped. Press Yes na!",
      "Walang No sa listahan ko.",
      "Sige na, open mo na yung zine."
    ];
    let dodgeCount = 0;
    let yesScale = 1;

    function unlockZine() {
      gate.style.setProperty("display", "none", "important");
      zine.style.setProperty("display", "block", "important");
      window.scrollTo(0, 0);
    }

    function lockGate() {
      zine.style.setProperty("display", "none", "important");
      gate.style.setProperty("display", "flex", "important");
      if (noBtn) {
        noBtn.style.position = "relative";
        noBtn.style.left = "";
        noBtn.style.top = "";
      }
      yesScale = 1;
      if (yesBtn) yesBtn.style.transform = "scale(1)";
      if (gateSub) gateSub.textContent = "Choose wisely to unlock your Christmas zine.";
    }

    function dodgeNo(e) {
      if (!arena || !noBtn) return;
      if (e) e.preventDefault();
      const pad = 8;
      const maxX = Math.max(pad, arena.clientWidth - noBtn.offsetWidth - pad);
      const maxY = Math.max(pad, arena.clientHeight - noBtn.offsetHeight - pad);

      noBtn.style.position = "absolute";
      noBtn.style.left = Math.floor(Math.random() * maxX) + "px";
      noBtn.style.top = Math.floor(Math.random() * maxY) + "px";

      if (gateSub) gateSub.textContent = lines[dodgeCount % lines.length];
      dodgeCount++;

      yesScale = Math.min(1.28, yesScale + 0.05);
      if (yesBtn) yesBtn.style.transform = "scale(" + yesScale + ")";
    }

    document.addEventListener("click", function (e) {
      const target = e.target;
      if (!target) return;

      if (target.id === "yesBtn" || (target.closest && target.closest("#yesBtn"))) {
        e.preventDefault();
        unlockZine();
        return;
      }

      if (target.id === "questionBtn" || (target.closest && target.closest("#questionBtn"))) {
        e.preventDefault();
        lockGate();
        return;
      }

      const env = target.closest && target.closest(".envelope");
      if (env) {
        env.classList.toggle("open");
      }
    });

    if (noBtn) {
      noBtn.addEventListener("pointerenter", dodgeNo);
      noBtn.addEventListener("touchstart", dodgeNo, { passive: false });
    }

    if (!document.querySelector(".flake")) {
      for (let i = 0; i < 16; i++) {
        const f = document.createElement("div");
        f.className = "flake";
        f.textContent = i % 2 === 0 ? "✦" : "❄";
        f.style.left = Math.random() * 100 + "vw";
        f.style.fontSize = (Math.random() * 8 + 8) + "px";
        f.style.animationDuration = (Math.random() * 7 + 7) + "s";
        f.style.animationDelay = (Math.random() * 5) + "s";
        document.body.appendChild(f);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGate);
  } else {
    initGate();
  }
})();


// ===========================
// Knitwear Showcase Slider
// ===========================
(() => {
    const track = document.getElementById("knitwear-track");
    if (!track) return; // Guard clause in case element is missing

    const wrap = track.parentElement;
    const cards = Array.from(track.children);
    const prev = document.getElementById("knitwear-prev");
    const next = document.getElementById("knitwear-next");
    const dotsBox = document.getElementById("knitwear-dots");

    const isMobile = () => matchMedia("(max-width:767px)").matches;

    // Create dots
    if (dotsBox) {
        cards.forEach((_, i) => {
            const dot = document.createElement("span");
            dot.className = "knitwear-dot";
            dot.onclick = () => activate(i, true);
            dotsBox.appendChild(dot);
        });
    }

    const dots = dotsBox ? Array.from(dotsBox.children) : [];

    let current = 0;

    function center(i) {
        const card = cards[i];
        if (!card) return;

        const axis = isMobile() ? "top" : "left";
        const size = isMobile() ? "clientHeight" : "clientWidth";
        const start = isMobile() ? card.offsetTop : card.offsetLeft;

        // Adjust scroll position to center the card
        // For vertical (mobile), we might need to adjust based on the container's offset
        if (isMobile()) {
            // Simple scroll for mobile vertical snap
            card.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
            wrap.scrollTo({
                left: start - (wrap.clientWidth / 2 - card.clientWidth / 2),
                behavior: "smooth"
            });
        }
    }

    function toggleUI(i) {
        cards.forEach((c, k) => c.toggleAttribute("active", k === i));
        dots.forEach((d, k) => d.classList.toggle("active", k === i));
        if (prev) prev.disabled = i === 0;
        if (next) next.disabled = i === cards.length - 1;
    }

    function activate(i, scroll) {
        if (i < 0 || i >= cards.length) return;
        current = i;
        toggleUI(i);
        if (scroll) center(i);
    }

    function go(step) {
        activate(Math.min(Math.max(current + step, 0), cards.length - 1), true);
    }

    if (prev) prev.onclick = () => go(-1);
    if (next) next.onclick = () => go(1);

    // Keyboard navigation (scoped to when the section is in view could be better, but global is fine for now)
    /* 
    addEventListener(
      "keydown",
      (e) => {
        if (["ArrowRight", "ArrowDown"].includes(e.key)) go(1);
        if (["ArrowLeft", "ArrowUp"].includes(e.key)) go(-1);
      },
      { passive: true }
    );
    */

    cards.forEach((card, i) => {
        card.addEventListener(
            "mouseenter",
            () => matchMedia("(hover:hover)").matches && activate(i, true)
        );
        card.addEventListener("click", () => activate(i, true));
    });

    let sx = 0,
        sy = 0;

    track.addEventListener(
        "touchstart",
        (e) => {
            sx = e.touches[0].clientX;
            sy = e.touches[0].clientY;
        },
        { passive: true }
    );

    track.addEventListener(
        "touchend",
        (e) => {
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (isMobile() ? Math.abs(dy) > 60 : Math.abs(dx) > 60)
                go((isMobile() ? dy : dx) > 0 ? -1 : 1);
        },
        { passive: true }
    );

    if (dotsBox && window.matchMedia("(max-width:767px)").matches) dotsBox.hidden = true;

    addEventListener("resize", () => center(current));

    // Initialize
    toggleUI(0);
    // Small delay to ensure layout is ready
    setTimeout(() => center(0), 100);
})();

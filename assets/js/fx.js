/* FX: shared interactive effects. Add data attributes in HTML, no extra JS needed.
   data-reveal            fade + rise when scrolled into view (data-reveal="left|right|zoom" for variants)
   data-stagger           children with data-reveal inside animate one after another
   data-split             headline words rise one by one
   data-tilt              3D tilt toward the pointer with a moving light (cards, photos)
   data-magnetic          element leans toward the pointer (buttons)
   data-parallax="0.15"   moves slower than the page while scrolling (images)
   data-count="1130"      counts up when visible (data-suffix=" m", data-decimals="1")
   data-marquee           endless horizontal scroll of its first child
   A thin scroll progress bar is added on every page.
   Everything respects prefers-reduced-motion and the "Stop animations" setting of the accessibility panel
   (class a11y-still on <html>). Only transform and opacity are animated. */
window.FX = (() => {
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const isReduced = () => mq.matches || document.documentElement.classList.contains("a11y-still");
  const locale = () => (document.documentElement.lang === "it" ? "it-IT" : "en-US");
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function split(el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map((w, i) => `<span class="fx-w" aria-hidden="true"><span style="transition-delay:${i * 55}ms">${w}</span></span>`).join(" ");
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("fx-in");
      if (el.dataset.count !== undefined) countUp(el);
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }) : null;

  function countUp(el) {
    const to = parseFloat(el.dataset.count); const dec = +(el.dataset.decimals || 0); const suf = el.dataset.suffix || ""; const pre = el.dataset.prefix || "";
    const fmt = (v) => pre + v.toLocaleString(locale(), { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (isReduced()) { el.textContent = fmt(to); return; }
    const dur = 1400, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  function tilt(el) {
    if (!fine || isReduced() || el.dataset.tiltDone) return;
    el.dataset.tiltDone = "1";
    const max = parseFloat(el.dataset.tilt) || 7;
    const glare = document.createElement("span"); glare.className = "fx-glare"; glare.setAttribute("aria-hidden", "true");
    el.appendChild(glare);
    let raf = 0;
    el.addEventListener("pointermove", (e) => {
      if (isReduced()) return;
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) translateZ(0)`;
        glare.style.transform = `translate(${(x - 0.5) * r.width}px, ${(y - 0.5) * r.height}px)`;
        glare.style.opacity = "1";
      });
    });
    el.addEventListener("pointerleave", () => { cancelAnimationFrame(raf); el.style.transform = ""; glare.style.opacity = "0"; });
  }

  function magnetic(el) {
    if (!fine || isReduced() || el.dataset.magDone) return;
    el.dataset.magDone = "1";
    const pull = parseFloat(el.dataset.magnetic) || 0.25;
    el.addEventListener("pointermove", (e) => {
      if (isReduced()) return;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * pull}px, ${(e.clientY - r.top - r.height / 2) * pull}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  }

  let parallaxEls = [];
  function onScroll() {
    const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    if (isReduced()) { parallaxEls.forEach((el) => { el.style.transform = ""; }); return; }
    const vh = innerHeight;
    parallaxEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const k = parseFloat(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${((r.top + r.height / 2) - vh / 2) * -k}px, 0) scale(${1 + k * 0.6})`;
    });
  }
  let ticking = false;
  const scrollTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } };

  let bar = null;
  function scan(root = document) {
    root.querySelectorAll("[data-split]").forEach(split);
    root.querySelectorAll("[data-stagger]").forEach((g) => {
      [...g.querySelectorAll("[data-reveal]")].forEach((c, i) => { c.style.transitionDelay = `${Math.min(i, 12) * 70}ms`; });
    });
    root.querySelectorAll("[data-reveal],[data-split],[data-count]").forEach((el) => {
      if (isReduced() || !io) { el.classList.add("fx-in"); if (el.dataset.count !== undefined) countUp(el); return; }
      io.observe(el);
    });
    root.querySelectorAll("[data-tilt]").forEach(tilt);
    root.querySelectorAll("[data-magnetic]").forEach(magnetic);
    parallaxEls = [...document.querySelectorAll("[data-parallax]")];
    root.querySelectorAll("[data-marquee]").forEach((m) => {
      if (m.dataset.mqDone) return; m.dataset.mqDone = "1";
      const inner = m.firstElementChild; if (inner) m.appendChild(inner.cloneNode(true)).setAttribute("aria-hidden", "true");
    });
    onScroll();
  }

  function ripple(e) {
    const b = e.target.closest(".btn,.chat-fab,.menu-btn");
    if (!b || isReduced()) return;
    const r = b.getBoundingClientRect(); const s = document.createElement("span");
    s.className = "fx-ripple"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
    b.appendChild(s); setTimeout(() => s.remove(), 650);
  }

  function init() {
    document.documentElement.classList.add("fx-ready");
    bar = document.createElement("div"); bar.className = "fx-progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    scan();
    addEventListener("scroll", scrollTick, { passive: true });
    addEventListener("resize", scrollTick);
    document.addEventListener("pointerdown", ripple);
  }
  document.addEventListener("DOMContentLoaded", init);

  return { scan, countUp, get reduce() { return isReduced(); } };
})();

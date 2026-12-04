window.CAM = (() => {
  const LABELS = {
    assoc: { name: "Association text", tip: "From the festival association's text (Storia). Not checked against older documents by us." },
    seen: { name: "Seen in the photo", tip: "Described from what is visible in a photo and checked by a person." },
    pack: { name: "Photo pack", tip: "From the festival photo collection: file name, date and camera." },
    unk: { name: "Not known yet", tip: "Our sources do not tell us. Help us find out." },
    rule: { name: "Team rule", tip: "A rule we follow when we use AI and sources." },
    ask: { name: "History or re-enactment?", tip: "Belongs to today's re-enactment. Do not read it as proof of the past." },
    ai: { name: "AI draft", tip: "Written by AI and not checked by a person yet." },
    witness: { name: "Testimony", tip: "A personal memory shared with consent." },
    team: { name: "Checked by the team", tip: "Checked by our team against a named source." },
    ref: { name: "Public reference", tip: "From Wikipedia or another public reference, with a link. Not checked against archive documents by us." }
  };
  const PAGES = [
    { id: "home", href: "index.html", title: "Corsa alla Spada e Palio", sub: "Interactive 3D reconstruction" },
    { ch: "02", id: "walk", href: "walk.html", title: "Run the race in 3D", sub: "The people, the festival and the buildings along the route" }
  ];
  const CHALLENGES = {
    "02": { name: "Explore the festival" }
  };
  const PAGE_ICON = {
    home: '<path d="M4 11.5 12 5l8 6.5V20h-5v-5h-6v5H4z"/>',
    walk: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>'
  };
  const pageIcon = (id) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PAGE_ICON[id] || PAGE_ICON.home}</svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chip = (label) => {
    const l = LABELS[label] || LABELS.unk;
    return `<span class="chip c-${LABELS[label] ? label : "unk"}" title="${esc(l.tip)}">${esc(l.name)}</span>`;
  };
  const legend = (keys = Object.keys(LABELS)) => `<div class="legend">${keys.map(chip).join("")}</div>`;
  const icon = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  function openMenu(btn, active) {
    const groups = Object.keys(CHALLENGES).map((ch) => `
      <div class="group"><h3>${esc(CHALLENGES[ch].name)}</h3>
        ${PAGES.filter((p) => p.ch === ch).map((p) => `<a href="${p.href}" ${p.id === active ? 'aria-current="page"' : ""}><span class="num">${pageIcon(p.id)}</span><span><b>${esc(p.title)}</b><span>${esc(p.sub)}</span></span></a>`).join("")}
      </div>`).join("");
    const extra = PAGES.filter((p) => !p.ch).map((p) => `<a href="${p.href}" ${p.id === active ? 'aria-current="page"' : ""}><span class="num">${pageIcon(p.id)}</span><span><b>${esc(p.title)}</b><span>${esc(p.sub)}</span></span></a>`).join("");
    const wrap = document.createElement("div");
    wrap.className = "megamenu"; wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.setAttribute("aria-label", "Menu");
    wrap.innerHTML = `<div class="sheet"><div class="sheet-head"><h2>Menu</h2><button class="iconbtn" type="button" aria-label="Close menu">${icon.close}</button></div>${groups}<div class="group"><h3>More</h3>${extra}</div></div>`;
    const close = () => { wrap.remove(); btn.setAttribute("aria-expanded", "false"); btn.focus(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
    wrap.querySelector(".iconbtn").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap); btn.setAttribute("aria-expanded", "true");
    wrap.querySelector(".iconbtn").focus();
  }

  function chrome() {
    if (!document.getElementById("font-playball")) {
      const l = document.createElement("link"); l.id = "font-playball"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Playball&display=swap"; document.head.appendChild(l);
    }
    const active = document.body.dataset.page || "home";
    const head = document.getElementById("site-header");
    if (head) {
      head.innerHTML = `
        <a class="skip" href="#main">Skip to content</a>
        <header class="topbar"><div class="wrap">
          <a class="brandline" href="index.html"><img src="img/brand/logo-casp-96.webp" srcset="img/brand/logo-casp-96.webp 1x, img/brand/logo-casp-192.webp 2x" width="40" height="40" alt=""><span><span class="script">Corsa alla Spada e Palio</span><small>History, evidence and re-enactment</small></span></a>
          <nav class="topnav" aria-label="Main"><a href="walk.html" aria-current="page">3D race</a></nav>
          <button class="menu-btn" type="button" aria-haspopup="dialog" aria-expanded="false" id="menuBtn">${icon.menu}<span>Menu</span></button>
        </div><div class="ribbons" aria-hidden="true"><i></i><i></i><i></i></div></header>`;
      const btn = head.querySelector("#menuBtn");
      btn.addEventListener("click", () => openMenu(btn, active));
    }
    const foot = document.getElementById("site-footer");
    if (foot) {
      foot.innerHTML = `
        <div class="vair" aria-hidden="true"></div>
        <footer class="site-footer"><div class="wrap">
          <div><h3>The Corsa alla Spada e Palio, with its sources</h3>
            <p>A guide to the festival of Camerino. Every statement shows where it comes from, and what we do not know stays visible. Today's re-enactment is not, by itself, evidence of the past.</p>
            <div class="logos"><img src="img/brand/logo-casp-192.webp" width="46" height="46" loading="lazy" alt="Corsa alla Spada e Palio"></div></div>
          <div><h3>Explore</h3><ul><li><a href="walk.html">Run the race in 3D</a></li></ul></div>
          <div><h3>How we label things</h3>${legend(["assoc", "seen", "pack", "unk", "ask", "ai", "witness", "rule"])}
            <p class="small" style="margin-top:12px">Photos and video: the festival photo collection shared with us by the organisers. Map data: OpenStreetMap contributors.</p>
          </div>
        </div></footer>`;
    }
  }

  document.addEventListener("DOMContentLoaded", chrome);
  return { LABELS, esc, chip, legend, icon };
})();

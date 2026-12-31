(() => {
  const { LV, SRC, P, STORIES, PLACES, QUESTIONS, HOMONYMS } = window.FAMILY_DATA;

  const state = {
    tab: "tree",
    treeMode: "fan", // "fan" | "pedigree"
    maxGen: 6, // includes root (6 = root + 5 ancestor rings)
    proofFilter: new Set(["proven", "strong", "probable", "family"]),
    selectedPerson: null,
    personTab: "story",
    artifactsMode: "gallery", // "gallery" | "index"
    artifactZoom: 1,
    timelineMode: "stories", // "stories" | "events"
    timelineZoom: 1,
    placeYearFilter: "all", // "all" | "1800s" | "1900_1945" | "1946_plus"
    selectedPlace: null,
    // Pan/zoom state for fan chart & map
    fan: { scale: 1, tx: 0, ty: 0 },
    map: { scale: 1, tx: 0, ty: 0 },
    // Lightbox
    lbList: [],
    lbIndex: 0,
    lbZoom: 1,
    lbInfoOpen: false
  };

  const BRANCH_COLORS = {
    [-1]: ["#EFECE4", "#EFECE4", "#EFECE4", "#EFECE4", "#EFECE4"],
    0: ["#D9CDBD", "#E3D9CC", "#ECE5DB", "#F2EDE6", "#F7F4EF"],
    1: ["#BFD7C1", "#CEE1CF", "#DCEBDD", "#E7F2E8", "#F0F7F1"],
    2: ["#B8C9D8", "#C8D6E2", "#D8E2EB", "#E5ECF2", "#EFF4F8"],
    3: ["#D8BAB7", "#E2CAC7", "#ECDAD8", "#F3E7E6", "#F8F1F0"]
  };

  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const initials = name => {
    const parts = (name || "?").replace(/\(.*?\)/g, "").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };
  const branchBg = (branch, gen = 1) => {
    const arr = BRANCH_COLORS[branch] || BRANCH_COLORS[-1];
    return arr[Math.min(Math.max(gen - 1, 0), arr.length - 1)];
  };

  // Reverse child map for Family tab
  const CHILDREN_MAP = {};
  Object.entries(P).forEach(([id, p]) => {
    (p.parents || []).forEach(pid => {
      if (!CHILDREN_MAP[pid]) CHILDREN_MAP[pid] = [];
      CHILDREN_MAP[pid].push(id);
    });
  });

  // Primary archival artifacts list (deeds + newspapers)
  const ARTIFACT_IDS = Object.entries(SRC)
    .filter(([, s]) => s.k === "deed" || s.k === "newspaper")
    .sort((a, b) => (a[1].year || 9999) - (b[1].year || 9999))
    .map(([id]) => id);

  // Reverse map: srcId -> [personIds]
  const SRC_PEOPLE = {};
  Object.entries(P).forEach(([pid, person]) => {
    (person.f || []).forEach(([, srcs]) => {
      srcs.forEach(sid => {
        if (!SRC_PEOPLE[sid]) SRC_PEOPLE[sid] = new Set();
        SRC_PEOPLE[sid].add(pid);
      });
    });
  });

  // -------------------- NAVIGATION & CHROME --------------------
  function closePopovers() {
    $$(".popover.open").forEach(el => el.classList.remove("open"));
  }

  function switchTab(tab) {
    state.tab = tab;
    closePopovers();
    closePersonDrawer();
    closePlaceDrawer();

    $$(".dock-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + tab));

    renderTopCenter();
    renderBottomRight();

    if (tab === "tree") {
      if (state.treeMode === "fan") {
        renderFanChart();
        fitFanChart();
      } else {
        renderPedigree();
      }
    } else if (tab === "artifacts") {
      renderArtifacts();
    } else if (tab === "timeline") {
      renderTimeline();
    } else if (tab === "places") {
      renderPlacesMap();
      fitPlacesMap();
    } else if (tab === "summary") {
      renderSummary();
    }
  }

  function renderTopCenter() {
    const tc = $("#top-center");
    if (state.tab === "artifacts") {
      tc.classList.remove("hidden");
      tc.innerHTML =
        `<button class="seg-btn ${state.artifactsMode === "gallery" ? "active" : ""}" data-amode="gallery">Gallery</button>` +
        `<button class="seg-btn ${state.artifactsMode === "index" ? "active" : ""}" data-amode="index">Index</button>`;
      tc.querySelectorAll("[data-amode]").forEach(btn => {
        btn.onclick = () => {
          state.artifactsMode = btn.dataset.amode;
          renderTopCenter();
          renderArtifacts();
        };
      });
    } else if (state.tab === "timeline") {
      tc.classList.remove("hidden");
      tc.innerHTML =
        `<button class="seg-btn ${state.timelineMode === "stories" ? "active" : ""}" data-tmode="stories">Stories</button>` +
        `<button class="seg-btn ${state.timelineMode === "events" ? "active" : ""}" data-tmode="events">All events</button>`;
      tc.querySelectorAll("[data-tmode]").forEach(btn => {
        btn.onclick = () => {
          state.timelineMode = btn.dataset.tmode;
          renderTopCenter();
          renderTimeline();
        };
      });
    } else {
      tc.classList.add("hidden");
      tc.innerHTML = "";
    }
  }

  function renderBottomRight() {
    const br = $("#bottom-right");
    if (state.tab === "tree") {
      const pct = Math.round(state.fan.scale * 100);
      br.innerHTML = `
        <button class="chrome-pill ctrl-btn" id="btn-gen">${state.maxGen} generations <span style="opacity:.55">▾</span></button>
        <button class="chrome-pill ctrl-btn" id="btn-tmode">${state.treeMode === "fan" ? "Fan chart" : "Pedigree"} <span style="opacity:.55">▾</span></button>
        <div class="chrome-pill zoom-pill" ${state.treeMode === "pedigree" ? 'style="display:none"' : ""}>
          <button id="fan-zout" aria-label="Zoom out">−</button>
          <span class="zoom-val" id="fan-zval">${pct}%</span>
          <button id="fan-zin" aria-label="Zoom in">+</button>
        </div>
        <button class="chrome-pill circle-btn" id="fan-fit" title="Fit to screen" ${state.treeMode === "pedigree" ? 'style="display:none"' : ""}>⛶</button>
      `;
      $("#btn-gen").onclick = e => toggleMenu(e, "pop-gen");
      $("#btn-tmode").onclick = e => toggleMenu(e, "pop-tmode");
      $("#fan-zout")?.addEventListener("click", () => zoomFan(1 / 1.2));
      $("#fan-zin")?.addEventListener("click", () => zoomFan(1.2));
      $("#fan-fit")?.addEventListener("click", fitFanChart);
    } else if (state.tab === "artifacts") {
      const pct = Math.round(state.artifactZoom * 100);
      br.innerHTML = `
        <div class="chrome-pill zoom-pill">
          <button id="art-zout">−</button>
          <span class="zoom-val">${pct}%</span>
          <button id="art-zin">+</button>
        </div>
        <button class="chrome-pill circle-btn" id="art-fit" title="Reset zoom">⛶</button>
      `;
      $("#art-zout").onclick = () => { state.artifactZoom = Math.max(0.75, state.artifactZoom - 0.15); renderArtifacts(); renderBottomRight(); };
      $("#art-zin").onclick = () => { state.artifactZoom = Math.min(1.45, state.artifactZoom + 0.15); renderArtifacts(); renderBottomRight(); };
      $("#art-fit").onclick = () => { state.artifactZoom = 1; renderArtifacts(); renderBottomRight(); };
    } else if (state.tab === "timeline") {
      const pct = Math.round(state.timelineZoom * 100);
      br.innerHTML = `
        <div class="chrome-pill zoom-pill">
          <button id="tl-zout">−</button>
          <span class="zoom-val">${pct}%</span>
          <button id="tl-zin">+</button>
        </div>
        <button class="chrome-pill circle-btn" id="tl-fit" title="Reset zoom">⛶</button>
      `;
      $("#tl-zout").onclick = () => { state.timelineZoom = Math.max(0.85, state.timelineZoom - 0.1); renderTimeline(); renderBottomRight(); };
      $("#tl-zin").onclick = () => { state.timelineZoom = Math.min(1.25, state.timelineZoom + 0.1); renderTimeline(); renderBottomRight(); };
      $("#tl-fit").onclick = () => { state.timelineZoom = 1; renderTimeline(); renderBottomRight(); };
    } else if (state.tab === "places") {
      const eraLabel = { all: "All years", "1800s": "1833–1899", "1900_1945": "1900–1945", "1946_plus": "1946–1991" }[state.placeYearFilter];
      const pct = Math.round(state.map.scale * 100);
      br.innerHTML = `
        <button class="chrome-pill ctrl-btn" id="btn-era">${eraLabel} <span style="opacity:.55">▾</span></button>
        <div class="chrome-pill zoom-pill">
          <button id="map-zout">−</button>
          <span class="zoom-val" id="map-zval">${pct}%</span>
          <button id="map-zin">+</button>
        </div>
        <button class="chrome-pill circle-btn" id="map-fit" title="Fit map">⛶</button>
      `;
      $("#btn-era").onclick = e => toggleMenu(e, "pop-era");
      $("#map-zout").onclick = () => zoomMap(1 / 1.25);
      $("#map-zin").onclick = () => zoomMap(1.25);
      $("#map-fit").onclick = fitPlacesMap;
    } else if (state.tab === "summary") {
      br.innerHTML = `<button class="chrome-pill ctrl-btn" id="btn-dl">↓ Download <span style="opacity:.55">▾</span></button>`;
      $("#btn-dl").onclick = e => toggleMenu(e, "pop-dl");
    }
  }

  function toggleMenu(e, id) {
    e.stopPropagation();
    const pop = $("#" + id);
    const wasOpen = pop.classList.contains("open");
    closePopovers();
    if (!wasOpen) {
      const r = e.currentTarget.getBoundingClientRect();
      pop.classList.add("open");
      const pw = pop.offsetWidth || 220;
      const ph = pop.offsetHeight || 180;
      const openUp = r.top > window.innerHeight / 2;
      pop.style.left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left)) + "px";
      pop.style.top = openUp ? Math.max(12, r.top - ph - 8) + "px" : (r.bottom + 8) + "px";
    }
  }

  // -------------------- VIEW 1: RADIAL FAN CHART --------------------
  function polar(r, deg) {
    const rad = (deg * Math.PI) / 180;
    return [r * Math.cos(rad), r * Math.sin(rad)];
  }

  function wedgePath(rIn, rOut, a0, a1) {
    const [x0, y0] = polar(rIn, a0);
    const [x1, y1] = polar(rOut, a0);
    const [x2, y2] = polar(rOut, a1);
    const [x3, y3] = polar(rIn, a1);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOut} ${rOut} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rIn} ${rIn} 0 ${large} 0 ${x0.toFixed(2)} ${y0.toFixed(2)} Z`;
  }

  // Build ancestor slot tree: gen 1..5, index 0..(2^gen - 1)
  function collectFanSlots(id, gen, slotIdx, out) {
    if (gen >= state.maxGen) return;
    const p = P[id];
    if (!p || !p.parents || !p.parents.length) return;
    p.parents.forEach((pid, side) => {
      const nextGen = gen + 1;
      const nextIdx = slotIdx * 2 + side;
      out.push({ id: pid, gen: nextGen, idx: nextIdx });
      collectFanSlots(pid, nextGen, nextIdx, out);
    });
  }

  function renderFanChart() {
    $("#tree-canvas").style.display = state.treeMode === "fan" ? "block" : "none";
    $("#pedigree-wrap").classList.toggle("active", state.treeMode === "pedigree");
    if (state.treeMode !== "fan") return;

    const g = $("#fan-group");
    g.innerHTML = "";

    const startAngle = -194;
    const endAngle = 14;
    const totalSpan = endAngle - startAngle; // 208 degrees, matches video silhouette
    const radii = [66, 138, 214, 294, 382, 476];

    const slots = [];
    collectFanSlots("veerle", 0, 0, slots);

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs = {}) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    slots.forEach(slot => {
      const p = P[slot.id];
      if (!p) return;
      const totalInGen = Math.pow(2, slot.gen);
      const step = totalSpan / totalInGen;
      const a0 = startAngle + slot.idx * step;
      const a1 = a0 + step;
      const aMid = (a0 + a1) / 2;
      const rIn = radii[slot.gen - 1];
      const rOut = radii[slot.gen];
      const rMid = (rIn + rOut) / 2;

      // Determine pastel quadrant color (0..3)
      let quad = p.branch;
      if (quad === undefined || quad < 0) quad = Math.floor((slot.idx / totalInGen) * 4);
      const fill = p.unknown ? "#F5F3EE" : branchBg(quad, slot.gen);

      const isDim = !p.unknown && !state.proofFilter.has(p.p);
      const path = mk("path", {
        d: wedgePath(rIn, rOut, a0, a1),
        fill,
        stroke: p.unknown ? "#CFCAC0" : "#FAF9F5",
        "stroke-width": p.unknown ? "1" : "1.4",
        "stroke-dasharray": p.unknown ? "3 3" : (p.lp === "probable" ? "4 2" : ""),
        class: `wedge ${p.unknown ? "unknown-wedge" : ""} ${isDim ? "dimmed" : ""}`,
        "data-id": slot.id
      });

      if (!p.unknown) {
        path.addEventListener("mouseenter", ev => {
          showFanTooltip(ev, p);
          highlightWedge(wedgePath(rIn, rOut, a0, a1));
        });
        path.addEventListener("mousemove", ev => moveFanTooltip(ev));
        path.addEventListener("mouseleave", () => {
          hideFanTooltip();
          highlightWedge(null);
        });
        path.addEventListener("click", ev => {
          ev.stopPropagation();
          openPersonDrawer(slot.id);
        });
      }
      g.appendChild(path);

      // Text label inside wedge
      const [tx, ty] = polar(rMid, aMid);
      const arcLen = (step * Math.PI / 180) * rMid;
      const useRadial = slot.gen >= 4 || arcLen < 66;
      let rot = useRadial ? aMid : aMid + 90;
      // Keep text upright and readable
      if (rot > 90) rot -= 180;
      if (rot < -90) rot += 180;

      const labelGroup = mk("g", {
        transform: `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) rotate(${rot.toFixed(2)})`,
        opacity: isDim ? "0.22" : (p.unknown ? "0.45" : "1")
      });

      const fontSize = slot.gen === 1 ? 15 : slot.gen === 2 ? 13.5 : slot.gen === 3 ? 11.5 : slot.gen === 4 ? 10 : 9;
      const labelText = slot.gen <= 2 ? p.short : (p.n.length > 21 && slot.gen === 5 ? p.short : p.n);
      const t1 = mk("text", {
        class: "wedge-text",
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-size": fontSize,
        "font-style": slot.gen <= 2 ? "italic" : "normal",
        y: slot.gen <= 4 && p.years && !p.unknown ? -5 : 0
      });
      t1.textContent = p.unknown ? "Unknown" : labelText;
      labelGroup.appendChild(t1);

      if (slot.gen <= 4 && p.years && !p.unknown) {
        const t2 = mk("text", {
          class: "wedge-sub",
          "text-anchor": "middle",
          "dominant-baseline": "central",
          "font-size": Math.max(7.5, fontSize - 3),
          y: fontSize * 0.65
        });
        t2.textContent = p.years;
        labelGroup.appendChild(t2);
      }

      g.appendChild(labelGroup);
    });

    // Hover outline overlay layer
    const hoverPath = mk("path", { id: "fan-hover-outline", class: "wedge-outline" });
    g.appendChild(hoverPath);

    // Center Root Medallion (Veerle)
    const rootG = mk("g", { class: "root-medallion", style: "cursor:pointer" });
    rootG.appendChild(mk("circle", { cx: 0, cy: 0, r: 64, class: "root-circle" }));
    rootG.appendChild(mk("circle", { cx: 0, cy: -14, r: 22, class: "root-avatar-bg" }));
    const initTxt = mk("text", {
      x: 0, y: -13, "text-anchor": "middle", "dominant-baseline": "central",
      "font-family": "var(--serif)", "font-style": "italic", "font-size": 15, fill: "#4B4842"
    });
    initTxt.textContent = "VV";
    rootG.appendChild(initTxt);

    const nameTxt = mk("text", {
      x: 0, y: 20, "text-anchor": "middle", "font-family": "var(--serif)",
      "font-size": 12.5, "font-weight": 500, fill: "#1D1C19"
    });
    nameTxt.textContent = "Veerle de Vries";
    rootG.appendChild(nameTxt);

    const subTxt = mk("text", {
      x: 0, y: 34, "text-anchor": "middle", "font-family": "var(--sans)",
      "font-size": 10, fill: "#78746B"
    });
    subTxt.textContent = "You · b. 1991";
    rootG.appendChild(subTxt);

    rootG.addEventListener("click", ev => {
      ev.stopPropagation();
      openPersonDrawer("veerle");
    });
    g.appendChild(rootG);

    applyFanTransform();
  }

  function highlightWedge(d) {
    const el = $("#fan-hover-outline");
    if (!el) return;
    el.setAttribute("d", d || "");
  }

  function showFanTooltip(ev, p) {
    const tt = $("#fan-tooltip");
    tt.innerHTML = `${p.n}<span class="tt-sub">${p.years || ""} · ${LV[p.p] || ""}</span>`;
    tt.classList.add("show");
    moveFanTooltip(ev);
  }
  function moveFanTooltip(ev) {
    const tt = $("#fan-tooltip");
    tt.style.left = ev.clientX + "px";
    tt.style.top = ev.clientY + "px";
  }
  function hideFanTooltip() {
    $("#fan-tooltip").classList.remove("show");
  }

  function applyFanTransform() {
    const g = $("#fan-group");
    if (g) g.setAttribute("transform", `translate(${state.fan.tx.toFixed(1)}, ${state.fan.ty.toFixed(1)}) scale(${state.fan.scale.toFixed(3)})`);
    const zv = $("#fan-zval");
    if (zv) zv.textContent = Math.round(state.fan.scale * 100) + "%";
  }

  function fitFanChart() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rMax = [66, 138, 214, 294, 382, 476][state.maxGen - 1] || 476;
    const scaleX = (w - 90) / (rMax * 2.08);
    const scaleY = (h - 160) / (rMax * 1.24);
    state.fan.scale = Math.max(0.45, Math.min(1.35, Math.min(scaleX, scaleY)));
    state.fan.tx = w / 2;
    state.fan.ty = h * 0.78;
    applyFanTransform();
  }

  function zoomFan(factor, cx = window.innerWidth / 2, cy = window.innerHeight / 2) {
    const next = Math.max(0.35, Math.min(4.2, state.fan.scale * factor));
    const ratio = next / state.fan.scale;
    state.fan.tx = cx - (cx - state.fan.tx) * ratio;
    state.fan.ty = cy - (cy - state.fan.ty) * ratio;
    state.fan.scale = next;
    applyFanTransform();
  }

  // Pedigree alternate view inside Tree tab
  function renderPedigree() {
    const wrap = $("#pedigree-wrap");
    wrap.innerHTML = "";
    function buildNode(id, depth) {
      const p = P[id];
      const w = document.createElement("div");
      w.className = "ped-node";
      const card = document.createElement("div");
      const isDim = !p.unknown && !state.proofFilter.has(p.p);
      card.className = `ped-card ${p.unknown ? "unknown" : ""} ${isDim ? "dimmed" : ""} ${state.selectedPerson === id ? "sel" : ""}`;
      if (!p.unknown) card.style.borderLeftColor = `var(--${p.p})`;
      card.innerHTML = `<div class="pn">${p.n}</div><div class="pd">${p.d}</div>`;
      if (!p.unknown) card.onclick = () => openPersonDrawer(id);
      w.appendChild(card);

      if (depth + 1 < state.maxGen && (p.parents || []).length) {
        const ps = document.createElement("div");
        ps.className = "ped-parents";
        p.parents.forEach(pid => ps.appendChild(buildNode(pid, depth + 1)));
        w.appendChild(ps);
      }
      return w;
    }
    wrap.appendChild(buildNode("veerle", 0));
  }

  // -------------------- SLIDE-OVER PERSON DRAWER --------------------
  function openPersonDrawer(id) {
    const p = P[id];
    if (!p || p.unknown) return;
    state.selectedPerson = id;
    state.personTab = "story";
    closePlaceDrawer();
    renderPersonDrawer();
    $("#person-drawer").classList.add("open");
  }

  function closePersonDrawer() {
    state.selectedPerson = null;
    $("#person-drawer").classList.remove("open");
  }

  function renderPersonDrawer() {
    const id = state.selectedPerson;
    const p = P[id];
    if (!p) return;

    const av = $("#pd-avatar");
    av.textContent = initials(p.n);
    av.style.background = branchBg(p.branch, 2);

    $("#pd-name").textContent = p.n;
    const lpHtml = p.lp ? `<span class="proof-tag p-${p.lp}">Link: ${LV[p.lp]}</span>` : "";
    $("#pd-sub").innerHTML = `<span>${p.rel || ""}</span><span class="proof-tag p-${p.p}">${LV[p.p]}</span>${lpHtml}`;

    $$("#pd-tabs button").forEach(b => b.classList.toggle("active", b.dataset.ptab === state.personTab));

    const body = $("#pd-body");
    if (state.personTab === "story") {
      const evs = p.events && p.events.length ? p.events : (p.f || []).map(([txt, srcs]) => ({ date: p.years || "", place: "", title: "", text: txt, srcs }));
      body.innerHTML = (p.living ? `<div class="note-box">Living person: details kept to the minimum.</div>` : "") +
        `<div class="story-rail">` +
        evs.map(ev => {
          const chips = (ev.srcs || []).filter(sid => SRC[sid]).map(sid =>
            `<button class="doc-chip" data-open-src="${sid}">📄 ${SRC[sid].t}</button>`
          ).join("");
          return `
            <div class="story-ev">
              <div class="story-ev-meta">${[ev.date, ev.place].filter(Boolean).join(" · ")}</div>
              ${ev.title ? `<div class="story-ev-title">${ev.title}</div>` : ""}
              <p class="story-ev-text">${ev.text}</p>
              ${chips ? `<div>${chips}</div>` : ""}
            </div>`;
        }).join("") +
        `</div>`;
      body.querySelectorAll("[data-open-src]").forEach(b => {
        b.onclick = () => openLightboxById(b.dataset.openSrc);
      });
    } else if (state.personTab === "family") {
      const parents = (p.parents || []).map(pid => ({ id: pid, p: P[pid] })).filter(x => x.p);
      const children = (CHILDREN_MAP[id] || []).map(cid => ({ id: cid, p: P[cid] })).filter(x => x.p);
      const relRow = x => {
        if (x.p.unknown) return `<div class="rel-row" style="opacity:.55;cursor:default"><span class="avatar" style="background:#EFECE4">?</span><div><div class="rn">${x.p.n}</div><div class="rd">Unknown</div></div></div>`;
        return `<button class="rel-row" data-jump="${x.id}"><span class="avatar" style="background:${branchBg(x.p.branch, 2)}">${initials(x.p.n)}</span><div><div class="rn">${x.p.n}</div><div class="rd">${x.p.d}</div></div></button>`;
      };
      body.innerHTML =
        (parents.length ? `<div class="rel-group"><h4>Parents</h4>${parents.map(relRow).join("")}</div>` : "") +
        (children.length ? `<div class="rel-group"><h4>Children in tree</h4>${children.map(relRow).join("")}</div>` : "") +
        (p.sib ? `<div class="rel-group"><h4>Siblings & extended family</h4><div class="note-box">${p.sib}</div></div>` : "");
      body.querySelectorAll("[data-jump]").forEach(b => {
        b.onclick = () => openPersonDrawer(b.dataset.jump);
      });
    } else if (state.personTab === "sources") {
      const used = [...new Set((p.f || []).flatMap(x => x[1]))].filter(sid => SRC[sid]);
      if (!used.length) {
        body.innerHTML = `<div class="note-box">No public civil deeds indexed yet (provided from family knowledge or closed by Dutch privacy law).</div>`;
      } else {
        body.innerHTML = used.map(sid => {
          const s = SRC[sid];
          return `
            <div class="src-card">
              <div class="src-card-head">
                <div class="src-card-title">${s.t}</div>
                <button class="doc-chip" data-open-src="${sid}">Inspect</button>
              </div>
              <div style="font-size:11.5px;color:var(--muted);margin-top:2px">${[s.archive, s.date].filter(Boolean).join(" · ")}</div>
              ${s.q ? `<div class="src-card-quote">${s.q}</div>` : ""}
              <a href="${s.u}" target="_blank" rel="noopener" style="font-size:12px">Open original archive record ↗</a>
            </div>`;
        }).join("");
        body.querySelectorAll("[data-open-src]").forEach(b => {
          b.onclick = () => openLightboxById(b.dataset.openSrc);
        });
      }
    } else if (state.personTab === "notes") {
      // Find matching branch historical context if any
      const relStory = STORIES.find(st => (st.people || []).includes(id));
      const ctxHtml = relStory && relStory.ctx.length
        ? `<div class="context-box"><div class="context-label">Historical context (time & place only)</div>${relStory.ctx.map(([t]) => `<p style="margin:0 0 8px">${t}</p>`).join("")}</div>`
        : "";
      body.innerHTML =
        (p.why ? `<div class="note-box"><strong>Proof assessment.</strong> ${p.why}</div>` : "") +
        `<div class="note-box"><strong>Documentary facts:</strong><ul style="margin:6px 0 0;padding-left:18px">${(p.f || []).map(([t]) => `<li style="margin:4px 0">${t}</li>`).join("")}</ul></div>` +
        ctxHtml;
    }
  }

  // -------------------- VIEW 2: ARTIFACTS GALLERY & DARK LIGHTBOX --------------------
  function renderArtifacts() {
    const stage = $("#artifacts-stage");
    if (state.artifactsMode === "gallery") {
      const minW = Math.round(220 * state.artifactZoom);
      stage.innerHTML = `<div class="gallery-grid" style="grid-template-columns:repeat(auto-fill,minmax(${minW}px,1fr))">` +
        ARTIFACT_IDS.map((id, idx) => {
          const s = SRC[id];
          if (s.img) {
            const tilt = (((idx * 37) % 9) - 4) * 0.35;
            return `
            <figure class="artifact-photo" data-lb-idx="${idx}" style="--tilt:${tilt}deg">
              <div class="photo-mat"><img src="${s.thumb || s.img}" alt="Scan: ${s.t.replace(/"/g, "&quot;")}" loading="lazy" decoding="async"></div>
              <figcaption><span class="photo-date">${s.date || ""}</span><span class="photo-title">${s.t}</span></figcaption>
            </figure>`;
          }
          return `
            <article class="artifact-specimen kind-${s.k}" data-lb-idx="${idx}">
              <div class="spec-kicker"><span>${s.archive || s.k}</span><span>${s.date || ""}</span></div>
              <p class="spec-quote">${s.q || s.t}</p>
              <div class="spec-title">${s.t}</div>
            </article>`;
        }).join("") +
        `</div>`;
      stage.querySelectorAll("[data-lb-idx]").forEach(el => {
        el.onclick = () => openLightbox(Number(el.dataset.lbIdx));
      });
    } else {
      const allIds = Object.keys(SRC);
      stage.innerHTML = `
        <div class="index-table-wrap">
          <table class="index-table">
            <thead><tr><th>Year</th><th>Record / Source</th><th>Type</th><th>Archive</th><th>Link</th></tr></thead>
            <tbody>
              ${allIds.map(id => {
                const s = SRC[id];
                const isArt = ARTIFACT_IDS.includes(id);
                return `<tr>
                  <td style="white-space:nowrap;color:var(--muted)">${s.year || "n.d."}</td>
                  <td>
                    <div style="font-weight:500">${s.t}</div>
                    ${s.q ? `<div style="font-family:var(--serif);color:var(--muted);margin-top:3px">${s.q}</div>` : ""}
                  </td>
                  <td style="text-transform:capitalize;color:var(--muted)">${s.k}</td>
                  <td style="color:var(--muted)">${s.archive || ""}</td>
                  <td style="white-space:nowrap">
                    ${isArt ? `<button class="doc-chip" data-open-id="${id}">Inspect</button>` : ""}
                    <a href="${s.u}" target="_blank" rel="noopener">Open ↗</a>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>`;
      stage.querySelectorAll("[data-open-id]").forEach(b => {
        b.onclick = () => openLightboxById(b.dataset.openId);
      });
    }
  }

  function openLightboxById(srcId) {
    const idx = ARTIFACT_IDS.indexOf(srcId);
    if (idx >= 0) openLightbox(idx);
    else if (SRC[srcId]) window.open(SRC[srcId].u, "_blank", "noopener");
  }

  function openLightbox(idx) {
    state.lbList = ARTIFACT_IDS;
    state.lbIndex = (idx + state.lbList.length) % state.lbList.length;
    state.lbZoom = 1;
    $("#lightbox").classList.add("open");
    renderLightbox();
  }

  function closeLightbox() {
    $("#lightbox").classList.remove("open");
  }

  function renderLightbox() {
    const id = state.lbList[state.lbIndex];
    const s = SRC[id];
    if (!s) return;

    $("#lb-counter").textContent = `${String(state.lbIndex + 1).padStart(4, "0")} / ${String(state.lbList.length).padStart(4, "0")}`;
    $("#lb-ext").href = s.u;
    $("#lb-sheet-arch").textContent = s.archive || "Dutch Public Archive";
    $("#lb-sheet-date").textContent = [s.date, s.place].filter(Boolean).join(" · ");
    $("#lb-sheet-body").textContent = s.q || s.t;
    $("#lb-sheet-id").textContent = `Record key: [${id}]`;
    $("#lb-sheet-kind").textContent = s.k === "newspaper" ? "Contemporary newspaper column (Delpher)" : "Civil / Archival register record";
    const hasImg = !!s.img;
    const wrap = $("#lb-photo-wrap"), photo = $("#lb-photo");
    wrap.hidden = !hasImg;
    $("#lb-sheet").hidden = hasImg;
    if (hasImg) {
      if (photo.getAttribute("src") !== s.img) {
        photo.src = s.img;
        wrap.scrollTop = 0; wrap.scrollLeft = 0;
      }
      photo.alt = "Scan of " + s.t;
      photo.style.height = `calc(${state.lbZoom * 100}% - 0px)`;
      wrap.classList.toggle("zoomed", state.lbZoom > 1);
    }
    $("#lb-sheet").style.transform = `scale(${state.lbZoom})`;
    $("#lb-zval").textContent = Math.round(state.lbZoom * 100) + "%";

    $("#lb-cap-title").textContent = s.t;
    $("#lb-cap-meta").textContent = [s.date, s.place, s.archive].filter(Boolean).join(" · ");

    $("#lightbox").classList.toggle("info-open", state.lbInfoOpen);

    // Info side drawer
    const linked = [...(SRC_PEOPLE[id] || [])].filter(pid => P[pid]);
    $("#lb-info").innerHTML = `
      <div class="lb-info-meta">${s.k === "newspaper" ? "Newspaper" : "Civil record"} · ${s.date || "Undated"}</div>
      <h3>${s.t}</h3>
      <p>Verified directly from ${s.archive || "public archive"}. Click any linked person below to jump straight to their profile in the tree.</p>
      ${linked.map(pid => `<button class="lb-pill-btn" data-lb-person="${pid}"><span>⌖</span><span>${P[pid].n} (${P[pid].years || ""})</span></button>`).join("")}
      <a class="lb-pill-btn" href="${s.u}" target="_blank" rel="noopener" style="text-decoration:none"><span>↗</span><span>View scan / index at ${s.archive || "archive"}</span></a>
      <div class="lb-parsed-label">Parsed text / diplomatic transcription</div>
      <div class="lb-parsed-text">${s.q || "No verbatim excerpt recorded yet; open the archive link above to inspect the full index and scan."}</div>
    `;
    $("#lb-info").querySelectorAll("[data-lb-person]").forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.lbPerson;
        closeLightbox();
        switchTab("tree");
        openPersonDrawer(pid);
      };
    });
  }

  // -------------------- VIEW 3: EDITORIAL TIMELINE --------------------
  function renderTimeline() {
    const stage = $("#timeline-stage");
    stage.style.fontSize = Math.round(14 * state.timelineZoom) + "px";

    if (state.timelineMode === "stories") {
      stage.innerHTML = STORIES.map(st => {
        const lead = SRC[st.leadSrc];
        const peopleHtml = (st.people || []).filter(pid => P[pid]).map(pid => {
          const person = P[pid];
          return { pid, person };
        });
        const stack = peopleHtml.slice(0, 4).map(({ person }) =>
          `<span class="mini-av" style="background:${branchBg(person.branch, 2)}">${initials(person.n)}</span>`
        ).join("");
        const links = peopleHtml.map(({ pid, person }) =>
          `<button class="tl-person-link" data-tl-person="${pid}">${person.n}</button>`
        ).join(", ");
        const factText = st.fact.slice(0, 2).map(([t]) => t).join(" ");
        const ctxText = st.ctx && st.ctx.length ? st.ctx[0][0] : "";

        return `
          <div class="tl-row">
            <div class="tl-year">${st.year}</div>
            <div class="tl-axis"><div class="tl-dot"></div></div>
            <div class="tl-thumb-col">
              ${lead && lead.img ? `<div class="tl-thumb tl-thumb-photo" data-tl-src="${st.leadSrc}"><img src="${lead.thumb || lead.img}" alt="Scan: ${lead.t.replace(/"/g, "&quot;")}" loading="lazy"><div class="tl-thumb-k">${lead.date || ""}</div></div>` : lead ? `<div class="tl-thumb" data-tl-src="${st.leadSrc}"><div class="tl-thumb-k">${lead.archive || ""} · ${lead.date || ""}</div><div class="tl-thumb-q">${lead.q || lead.t}</div></div>` : ""}
            </div>
            <div class="tl-content">
              <h3>${st.h}</h3>
              <p>${factText}</p>
              ${ctxText ? `<div class="tl-ctx"><b>Context</b>${ctxText}</div>` : ""}
              <div class="tl-people">
                <span class="avatar-stack">${stack}</span>
                <span>${links}</span>
              </div>
            </div>
          </div>`;
      }).join("");
    } else {
      // Chronological ledger of all dated events across all people
      const allEvs = [];
      Object.entries(P).forEach(([pid, person]) => {
        if (person.unknown) return;
        (person.events || []).forEach(ev => {
          const m = (ev.date || "").match(/\b(18\d\d|19\d\d|20\d\d)\b/);
          const year = m ? Number(m[1]) : 9999;
          allEvs.push({ year, pid, person, ev });
        });
      });
      allEvs.sort((a, b) => a.year - b.year);
      stage.innerHTML = allEvs.map(({ year, pid, person, ev }) => {
        const firstSrc = (ev.srcs || [])[0];
        const s = firstSrc ? SRC[firstSrc] : null;
        return `
          <div class="tl-row" style="padding-bottom:32px">
            <div class="tl-year" style="font-size:28px">${year === 9999 ? "" : year}</div>
            <div class="tl-axis"><div class="tl-dot"></div></div>
            <div class="tl-thumb-col">
              ${s ? `<div class="tl-thumb" data-tl-src="${firstSrc}"><div class="tl-thumb-k">${s.archive || ""}</div><div class="tl-thumb-q">${s.q || s.t}</div></div>` : ""}
            </div>
            <div class="tl-content">
              <div style="font-size:12px;color:var(--muted)">${[ev.date, ev.place].filter(Boolean).join(" · ")}</div>
              <h3 style="font-size:21px;margin:2px 0 6px">${ev.title}</h3>
              <p style="margin-bottom:8px">${ev.text}</p>
              <div class="tl-people">
                <span class="avatar-stack"><span class="mini-av" style="background:${branchBg(person.branch, 2)}">${initials(person.n)}</span></span>
                <button class="tl-person-link" data-tl-person="${pid}">${person.n}</button>
              </div>
            </div>
          </div>`;
      }).join("");
    }

    stage.querySelectorAll("[data-tl-src]").forEach(el => {
      el.onclick = () => openLightboxById(el.dataset.tlSrc);
    });
    stage.querySelectorAll("[data-tl-person]").forEach(el => {
      el.onclick = () => openPersonDrawer(el.dataset.tlPerson);
    });
  }

  // -------------------- VIEW 4: PLACES CARTOGRAPHIC MAP --------------------
  // Clean Equirectangular projection tuned for Netherlands + NW Germany (lat 50.7..53.8, lon 3.1..8.0)
  const MAP_BOUNDS = { lonMin: 2.9, lonMax: 8.1, latMin: 50.65, latMax: 53.75, width: 1000, height: 920 };
  function project(lon, lat) {
    const x = ((lon - MAP_BOUNDS.lonMin) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin)) * MAP_BOUNDS.width;
    const y = ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * MAP_BOUNDS.height;
    return [x, y];
  }
  function polyPoints(coords) {
    return coords.map(([lon, lat]) => project(lon, lat).map(v => v.toFixed(1)).join(",")).join(" ");
  }

  // Accurate simplified geographic polygons (lon, lat) for Netherlands, Wadden Islands, IJsselmeer, NW Germany & Belgium
  const NL_MAINLAND = [
    [3.38, 51.37], [3.55, 51.45], [3.80, 51.50], [4.08, 51.82], [4.13, 51.98], [4.38, 52.18],
    [4.55, 52.46], [4.62, 52.66], [4.75, 52.96], [4.95, 52.92], [5.15, 53.05], [5.42, 53.18],
    [5.66, 53.30], [6.15, 53.38], [6.65, 53.44], [6.92, 53.33], [7.06, 53.24], [7.21, 53.23],
    [7.21, 53.05], [7.09, 52.88], [7.05, 52.63], [6.70, 52.63], [6.70, 52.48], [7.05, 52.38],
    [7.05, 52.23], [6.75, 52.00], [6.40, 51.84], [6.10, 51.85], [5.98, 51.72], [6.18, 51.40],
    [6.06, 51.16], [5.85, 51.02], [6.02, 50.76], [5.70, 50.76], [5.68, 50.92], [5.82, 51.15],
    [5.50, 51.28], [5.15, 51.38], [4.95, 51.45], [4.50, 51.48], [4.30, 51.37], [3.95, 51.25], [3.40, 51.26]
  ];
  const IJSSELMEER = [
    [4.96, 52.91], [5.38, 53.07], [5.48, 52.84], [5.76, 52.79], [5.85, 52.58],
    [5.48, 52.26], [5.12, 52.31], [5.00, 52.48], [5.08, 52.69], [5.18, 52.76], [4.94, 52.84]
  ];
  const FLEVOLAND = [
    [5.18, 52.37], [5.52, 52.32], [5.82, 52.54], [5.72, 52.67], [5.46, 52.58], [5.30, 52.48]
  ];
  const WADDEN = [
    [[4.72, 53.01], [4.88, 53.16], [4.91, 53.10], [4.80, 52.99]], // Texel
    [[4.95, 53.24], [5.10, 53.31], [5.08, 53.28], [4.93, 53.22]], // Vlieland
    [[5.18, 53.36], [5.50, 53.44], [5.49, 53.40], [5.19, 53.34]], // Terschelling
    [[5.61, 53.44], [5.92, 53.47], [5.91, 53.43], [5.62, 53.42]], // Ameland
    [[6.12, 53.47], [6.30, 53.50], [6.28, 53.46], [6.12, 53.45]]  // Schiermonnikoog
  ];
  const GERMANY_NW = [
    [7.05, 53.35], [7.22, 53.55], [7.65, 53.68], [8.15, 53.68], [8.15, 50.65],
    [6.02, 50.65], [6.02, 50.76], [5.85, 51.02], [6.06, 51.16], [6.18, 51.40],
    [5.98, 51.72], [6.10, 51.85], [6.40, 51.84], [6.75, 52.00], [7.05, 52.23],
    [7.05, 52.38], [6.70, 52.48], [6.70, 52.63], [7.05, 52.63], [7.09, 52.88],
    [7.21, 53.05], [7.21, 53.23], [7.28, 53.25], [7.18, 53.33]
  ];
  const BELGIUM_N = [
    [2.85, 51.15], [3.38, 51.37], [3.40, 51.26], [3.95, 51.25], [4.30, 51.37],
    [4.50, 51.48], [4.95, 51.45], [5.15, 51.38], [5.50, 51.28], [5.82, 51.15],
    [5.68, 50.92], [5.70, 50.76], [6.02, 50.76], [6.02, 50.65], [2.85, 50.65]
  ];
  const RIVERS = [
    [[6.12, 51.86], [5.88, 51.96], [5.40, 51.95], [4.95, 51.92], [4.48, 51.91], [4.13, 51.98]], // Rhine
    [[5.98, 51.97], [6.15, 52.25], [6.08, 52.52], [5.88, 52.58]], // IJssel
    [[5.70, 50.85], [6.15, 51.37], [5.86, 51.76], [5.30, 51.74], [4.75, 51.80], [4.16, 51.86]], // Meuse
    [[7.32, 52.70], [7.34, 53.06], [7.44, 53.22], [7.22, 53.32]] // Ems (Papenburg -> Leer -> Dollard)
  ];

  function matchesEra(span) {
    if (state.placeYearFilter === "all") return true;
    const years = (span || "").match(/\d{4}/g)?.map(Number) || [];
    if (!years.length) return true;
    if (state.placeYearFilter === "1800s") return years.some(y => y < 1900);
    if (state.placeYearFilter === "1900_1945") return years.some(y => y >= 1900 && y <= 1945);
    if (state.placeYearFilter === "1946_plus") return years.some(y => y >= 1946);
    return true;
  }

  function renderPlacesMap() {
    const g = $("#map-group");
    g.innerHTML = "";
    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs = {}) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    // Neighbor landmasses, NL mainland, IJsselmeer, Flevoland, Wadden Islands, Rivers
    g.appendChild(mk("polygon", { points: polyPoints(BELGIUM_N), class: "map-neighbor" }));
    g.appendChild(mk("polygon", { points: polyPoints(GERMANY_NW), class: "map-neighbor" }));
    g.appendChild(mk("polygon", { points: polyPoints(NL_MAINLAND), class: "map-land" }));
    g.appendChild(mk("polygon", { points: polyPoints(IJSSELMEER), class: "map-water" }));
    g.appendChild(mk("polygon", { points: polyPoints(FLEVOLAND), class: "map-land" }));
    WADDEN.forEach(w => g.appendChild(mk("polygon", { points: polyPoints(w), class: "map-land" })));
    RIVERS.forEach(r => g.appendChild(mk("polyline", { points: polyPoints(r), class: "map-river" })));

    // Subtle regional labels
    [
      { t: "NORTH SEA", lon: 3.85, lat: 53.15 },
      { t: "DRENTHE", lon: 6.52, lat: 52.84 },
      { t: "GRONINGEN", lon: 6.72, lat: 53.30 },
      { t: "EAST FRISIA", lon: 7.58, lat: 53.40 },
      { t: "HOLLAND", lon: 4.82, lat: 52.20 },
      { t: "ZEELAND", lon: 3.78, lat: 51.60 }
    ].forEach(lbl => {
      const [x, y] = project(lbl.lon, lbl.lat);
      const t = mk("text", { x, y, class: "map-region-lbl", "text-anchor": "middle" });
      t.textContent = lbl.t;
      g.appendChild(t);
    });

    // Place cluster pins
    PLACES.filter(pl => matchesEra(pl.span)).forEach(pl => {
      const [x, y] = project(pl.lon, pl.lat);
      const count = pl.people.length;
      const r = count >= 8 ? 16 : count >= 4 ? 13.5 : count >= 2 ? 11.5 : 8.5;
      const pg = mk("g", {
        class: `map-pin ${state.selectedPlace === pl.id ? "selected" : ""}`,
        transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
      });
      pg.appendChild(mk("circle", { r }));
      if (count >= 2) {
        const cTxt = mk("text", { class: "pin-count", y: 0.5 });
        cTxt.textContent = String(count);
        pg.appendChild(cTxt);
      }
      const lTxt = mk("text", { class: "pin-lbl", y: r + 13 });
      lTxt.textContent = pl.name;
      pg.appendChild(lTxt);

      pg.addEventListener("click", ev => {
        ev.stopPropagation();
        openPlaceDrawer(pl.id);
      });
      g.appendChild(pg);
    });

    applyMapTransform();
  }

  function applyMapTransform() {
    const g = $("#map-group");
    if (g) g.setAttribute("transform", `translate(${state.map.tx.toFixed(1)}, ${state.map.ty.toFixed(1)}) scale(${state.map.scale.toFixed(3)})`);
    const zv = $("#map-zval");
    if (zv) zv.textContent = Math.round(state.map.scale * 100) + "%";
  }

  function fitPlacesMap() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sx = (w - 80) / MAP_BOUNDS.width;
    const sy = (h - 90) / MAP_BOUNDS.height;
    state.map.scale = Math.max(0.55, Math.min(1.5, Math.min(sx, sy)));
    state.map.tx = (w - MAP_BOUNDS.width * state.map.scale) / 2;
    state.map.ty = (h - MAP_BOUNDS.height * state.map.scale) / 2;
    applyMapTransform();
  }

  function zoomMap(factor, cx = window.innerWidth / 2, cy = window.innerHeight / 2) {
    const next = Math.max(0.5, Math.min(5, state.map.scale * factor));
    const ratio = next / state.map.scale;
    state.map.tx = cx - (cx - state.map.tx) * ratio;
    state.map.ty = cy - (cy - state.map.ty) * ratio;
    state.map.scale = next;
    applyMapTransform();
  }

  function openPlaceDrawer(placeId) {
    state.selectedPlace = placeId;
    closePersonDrawer();
    renderPlacesMap();
    renderPlaceDrawer("");
    $("#place-drawer").classList.add("open");
  }

  function closePlaceDrawer() {
    state.selectedPlace = null;
    $("#place-drawer").classList.remove("open");
  }

  function renderPlaceDrawer(filter = "") {
    const pl = PLACES.find(x => x.id === state.selectedPlace);
    if (!pl) return;
    $("#pl-title").textContent = pl.name;
    $("#pl-sub").textContent = `${pl.region} · ${pl.span}`;
    $("#pl-count").textContent = `${pl.people.length} people connected`;

    const q = filter.trim().toLowerCase();
    const list = pl.people.map(pid => ({ pid, p: P[pid] })).filter(x => x.p && (!q || (x.p.n + " " + x.p.d + " " + (x.p.rel || "")).toLowerCase().includes(q)));

    $("#pl-list").innerHTML = list.map(({ pid, p }) => `
      <button class="rel-row" data-pl-person="${pid}" style="border-bottom:1px solid var(--hairline);border-radius:0;padding:12px 6px">
        <span class="avatar" style="background:${branchBg(p.branch, 2)}">${initials(p.n)}</span>
        <div style="flex:1">
          <div class="rn">${p.n}</div>
          <div class="rd">${p.rel || ""} · ${p.d}</div>
        </div>
        <span style="color:var(--muted)">›</span>
      </button>`).join("") || `<div class="note-box">No matches for "${filter}".</div>`;

    $("#pl-list").querySelectorAll("[data-pl-person]").forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.plPerson;
        closePlaceDrawer();
        openPersonDrawer(pid);
      };
    });
  }

  // -------------------- VIEW 5: BOOK-STYLE SUMMARY ESSAY --------------------
  function renderSummary() {
    const art = $("#summary-article");
    const ticks = $("#summary-ticks");
    let fnCount = 0;
    const fnHtml = ids => (ids || []).filter(sid => SRC[sid]).map(sid => {
      fnCount += 1;
      return `<button class="fn-ref" data-sum-src="${sid}" title="${SRC[sid].t}">${fnCount}</button>`;
    }).join("");

    art.innerHTML = `
      <div class="summary-kicker">Sourced Family Chronicle · Research state 27 December 2026</div>
      <h1>The Ancestors of Veerle Sophie Aysinghe de Vries</h1>
      <p>Every documentary claim in this chronicle rests on a Dutch civil deed, population register, contemporary newspaper column, or clearly marked family account. Where an archive stops, the tree stops too. Historical background sits in separate lavender-bordered blocks so it is never confused with personal fact.</p>
    ` + STORIES.map((st, idx) => {
      const lead = SRC[st.leadSrc];
      const figHtml = lead && lead.q ? `
        <figure class="essay-figure">
          <div class="essay-specimen" data-sum-src="${st.leadSrc}">${lead.q}</div>
          <figcaption class="essay-caption">${lead.t} (${lead.archive || ""})</figcaption>
        </figure>` : "";
      const ctxHtml = st.ctx && st.ctx.length ? `
        <aside class="essay-context">
          <div class="essay-context-lbl">Historical context · time &amp; place</div>
          ${st.ctx.map(([t, srcs]) => `<p>${t}${fnHtml(srcs)}</p>`).join("")}
        </aside>` : "";
      return `
        <section class="sum-chapter" data-ch="${idx}">
          <h2>${st.h}</h2>
          ${st.fact.map(([t, srcs]) => `<p>${t}${fnHtml(srcs)}</p>`).join("")}
          ${figHtml}
          ${ctxHtml}
        </section>`;
    }).join("") + `
      <section class="sum-chapter" data-ch="${STORIES.length}">
        <h2>Open Questions &amp; Excluded Look-Alikes</h2>
        <p>Your mother answered two family questions on 27 December 2026: Tante Diewer's husband was confirmed as bank director Hessel Jacob Schuth (author of the poetry booklet), and the Haarlem Koningstein cousins connect through Jan Koningstein's marriage to Marie, sister of oma Neeltje Johanna van Leeuwen. On 29 December 2026 your father gave his parents: J. de Vries, born 19 February 1918 in Smilde, and S.J.A. Lokhorst, born July 1923 in Amsterdam. That identified grandfather Jacob (Jaap) and his parents in the Smilde deeds. On 31 December he wrote out his mother's full name, Sophia Johanna Agnieta, and her parents, Willem Lokhorst and Boukje (Bougina) Tekelenburg. Their 1921 Amsterdam marriage deed opened two more generations in Zuidlaren and Groningen, and showed that Sophia Jakoba Lokhorst of Annen, first mistaken for your grandmother, is her first cousin.</p>
        <p>Nine questions remain open, led by whether your grandmother was born on 21 or 22 July 1923 and whether she had an older brother Willem. Twelve look-alike individuals and families found during research were checked and deliberately kept out of the tree so no homonym enters it.</p>
      </section>
    `;

    art.querySelectorAll("[data-sum-src]").forEach(el => {
      el.onclick = () => openLightboxById(el.dataset.sumSrc);
    });

    const chapters = $$(".sum-chapter");
    ticks.innerHTML = chapters.map((_, i) => `<button class="summary-tick ${i === 0 ? "active" : ""}" data-tick="${i}" aria-label="Jump to section ${i + 1}"></button>`).join("");
    ticks.querySelectorAll("[data-tick]").forEach(b => {
      b.onclick = () => chapters[Number(b.dataset.tick)].scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const scrollBox = $("#view-summary");
    scrollBox.onscroll = () => {
      let activeIdx = 0;
      chapters.forEach((ch, i) => {
        if (ch.getBoundingClientRect().top <= 180) activeIdx = i;
      });
      ticks.querySelectorAll(".summary-tick").forEach((t, i) => t.classList.toggle("active", i === activeIdx));
    };
  }

  // -------------------- COMMAND SEARCH (⌘K) & INFO MODALS --------------------
  function openSearch() {
    $("#search-modal").classList.add("open");
    const inp = $("#search-input");
    inp.value = "";
    renderSearchResults("");
    setTimeout(() => inp.focus(), 20);
  }
  function closeSearch() { $("#search-modal").classList.remove("open"); }

  function renderSearchResults(qRaw) {
    const q = qRaw.trim().toLowerCase();
    const res = [];
    Object.entries(P).forEach(([id, p]) => {
      if (p.unknown) return;
      if (!q || (p.n + " " + p.d + " " + (p.why || "") + " " + (p.sib || "")).toLowerCase().includes(q)) {
        res.push({ type: "person", id, title: p.n, sub: `${p.rel || ""} · ${p.d}`, av: initials(p.n), bg: branchBg(p.branch, 2) });
      }
    });
    PLACES.forEach(pl => {
      if (q && (pl.name + " " + pl.region).toLowerCase().includes(q)) {
        res.push({ type: "place", id: pl.id, title: pl.name, sub: `Place · ${pl.region} (${pl.span})`, av: "◎", bg: "#DCE6EA" });
      }
    });
    ARTIFACT_IDS.forEach(sid => {
      const s = SRC[sid];
      if (q && (s.t + " " + (s.q || "") + " " + (s.place || "")).toLowerCase().includes(q)) {
        res.push({ type: "src", id: sid, title: s.t, sub: `${s.archive || ""} · ${s.date || ""}`, av: "📄", bg: "#F5F1E6" });
      }
    });

    const host = $("#search-results");
    host.innerHTML = res.slice(0, 24).map(r => `
      <button class="search-res-item" data-rtype="${r.type}" data-rid="${r.id}">
        <span class="avatar" style="background:${r.bg};width:32px;height:32px;font-size:12px">${r.av}</span>
        <div>
          <div style="font-weight:500;font-size:13.5px">${r.title}</div>
          <div style="font-size:12px;color:var(--muted)">${r.sub}</div>
        </div>
      </button>`).join("") || `<div class="note-box" style="margin:8px">No matching people, places, or records.</div>`;

    host.querySelectorAll(".search-res-item").forEach(btn => {
      btn.onclick = () => {
        const { rtype, rid } = btn.dataset;
        closeSearch();
        if (rtype === "person") {
          switchTab("tree");
          openPersonDrawer(rid);
        } else if (rtype === "place") {
          switchTab("places");
          openPlaceDrawer(rid);
        } else if (rtype === "src") {
          openLightboxById(rid);
        }
      };
    });
  }

  function openInfoModal(mode) {
    closePopovers();
    const title = $("#info-modal-title");
    const body = $("#info-modal-body");
    if (mode === "questions") {
      title.textContent = "Questions for the Family & Updates";
      body.innerHTML = `<div class="note-box">Two questions were answered by Margriet on 27 December 2026. Records for living people and births after 1925 stay closed under Dutch privacy rules, so family knowledge and photos are the quickest way to confirm the remaining links.</div>` +
        QUESTIONS.map(item => `
          <div class="q-item ${item.status === "answered" ? "answered" : ""}">
            <div class="q-head"><span>#${item.num} · ${item.q}</span><span class="proof-tag ${item.status === "answered" ? "p-proven" : "p-probable"}">${item.status === "answered" ? "Answered" : "Open"}</span></div>
            <div class="q-why">${item.why}</div>
          </div>`).join("");
    } else if (mode === "homonyms") {
      title.textContent = "Excluded Look-Alikes (Homonyms)";
      body.innerHTML = `<div class="note-box">People with identical or similar names who were checked and intentionally kept out of the tree so no false branch ever slips in.</div>` +
        HOMONYMS.map(h => `<div class="q-item"><div class="q-head">${h.name}</div><div class="q-why">${h.reason}</div></div>`).join("");
    } else if (mode === "rules") {
      title.textContent = "Proof Levels & Archival Rules";
      body.innerHTML = `
        <div class="q-item"><div class="q-head"><span class="proof-tag p-proven">Proven</span></div><div class="q-why">A civil record (birth, marriage, death, or population register) opened and read directly states it.</div></div>
        <div class="q-item"><div class="q-head"><span class="proof-tag p-strong">Strong</span></div><div class="q-why">A contemporary printed source (newspaper civil-register column) states it while the deed itself remains closed under Dutch privacy law.</div></div>
        <div class="q-item"><div class="q-head"><span class="proof-tag p-probable">Probable</span></div><div class="q-why">Multiple independent clues match (name, age, region, timing) with no contradiction, pending one linking record or family confirmation.</div></div>
        <div class="q-item"><div class="q-head"><span class="proof-tag p-family">Family</span></div><div class="q-why">Provided directly by living family members and marked clearly as such.</div></div>
        <div class="note-box"><strong>Strict separation:</strong> Documentary facts and historical context are never blended. Unknown parents stay empty (never invented).</div>`;
    }
    $("#info-modal").classList.add("open");
  }

  // -------------------- PAN / ZOOM DRAG HANDLERS --------------------
  function bindPanZoom(svgSel, obj, applyFn, zoomFn) {
    const svg = $(svgSel);
    let dragging = false, lx = 0, ly = 0;
    svg.addEventListener("pointerdown", e => {
      if (e.target.closest(".wedge") || e.target.closest(".root-medallion") || e.target.closest(".map-pin")) return;
      dragging = true;
      lx = e.clientX; ly = e.clientY;
      svg.classList.add("dragging");
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener("pointermove", e => {
      if (!dragging) return;
      obj.tx += e.clientX - lx;
      obj.ty += e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      applyFn();
    });
    const endDrag = () => { dragging = false; svg.classList.remove("dragging"); };
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("wheel", e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoomFn(factor, e.clientX, e.clientY);
    }, { passive: false });
  }

  // -------------------- BOOT & EVENT WIRING --------------------
  function init() {
    // Bottom dock tabs
    $$(".dock-tab").forEach(b => b.onclick = () => switchTab(b.dataset.tab));

    // Top-left menu
    $("#btn-brand").onclick = e => toggleMenu(e, "pop-brand");
    $$("#pop-brand input[data-pf]").forEach(cb => {
      cb.onchange = () => {
        if (cb.checked) state.proofFilter.add(cb.dataset.pf);
        else state.proofFilter.delete(cb.dataset.pf);
        if (state.tab === "tree") {
          if (state.treeMode === "fan") renderFanChart();
          else renderPedigree();
        }
      };
    });
    $("#mi-questions").onclick = () => openInfoModal("questions");
    $("#mi-homonyms").onclick = () => openInfoModal("homonyms");
    $("#mi-rules").onclick = () => openInfoModal("rules");

    // Generations menu
    $$("#pop-gen [data-gen]").forEach(b => {
      b.onclick = () => {
        state.maxGen = Number(b.dataset.gen);
        closePopovers();
        renderBottomRight();
        if (state.treeMode === "fan") { renderFanChart(); fitFanChart(); }
        else renderPedigree();
      };
    });

    // Tree mode menu
    $$("#pop-tmode [data-tm]").forEach(b => {
      b.onclick = () => {
        state.treeMode = b.dataset.tm;
        closePopovers();
        renderBottomRight();
        if (state.treeMode === "fan") { renderFanChart(); fitFanChart(); }
        else { $("#tree-canvas").style.display = "none"; $("#pedigree-wrap").classList.add("active"); renderPedigree(); }
      };
    });

    // Places era menu
    $$("#pop-era [data-era]").forEach(b => {
      b.onclick = () => {
        state.placeYearFilter = b.dataset.era;
        closePopovers();
        renderBottomRight();
        renderPlacesMap();
      };
    });

    // Summary Download menu
    $("#dl-print").onclick = () => { closePopovers(); window.print(); };
    $("#dl-json").onclick = () => {
      closePopovers();
      const blob = new Blob([JSON.stringify(window.FAMILY_DATA, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "veerle-family-tree-data.json";
      a.click();
    };

    // Person drawer controls
    $("#pd-close").onclick = closePersonDrawer;
    $$("#pd-tabs button").forEach(b => {
      b.onclick = () => { state.personTab = b.dataset.ptab; renderPersonDrawer(); };
    });

    // Place drawer controls
    $("#pl-close").onclick = closePlaceDrawer;
    $("#pl-filter").oninput = e => renderPlaceDrawer(e.target.value);

    // Search & + button
    $("#btn-search").onclick = openSearch;
    $("#search-input").oninput = e => renderSearchResults(e.target.value);
    $("#search-modal").onclick = e => { if (e.target.id === "search-modal") closeSearch(); };
    $("#btn-plus").onclick = () => openInfoModal("questions");
    $("#info-modal").onclick = e => { if (e.target.id === "info-modal") $("#info-modal").classList.remove("open"); };
    $("#info-modal-close").onclick = () => $("#info-modal").classList.remove("open");

    // Lightbox controls
    $("#lb-close").onclick = closeLightbox;
    $("#lb-prev").onclick = () => { state.lbIndex = (state.lbIndex - 1 + state.lbList.length) % state.lbList.length; state.lbZoom = 1; renderLightbox(); };
    $("#lb-next").onclick = () => { state.lbIndex = (state.lbIndex + 1) % state.lbList.length; state.lbZoom = 1; renderLightbox(); };
    $("#lb-info-btn").onclick = () => { state.lbInfoOpen = !state.lbInfoOpen; renderLightbox(); };
    $("#lb-zout").onclick = () => { state.lbZoom = Math.max(0.6, state.lbZoom - 0.2); renderLightbox(); };
    $("#lb-zin").onclick = () => { state.lbZoom = Math.min(3.4, state.lbZoom + 0.3); renderLightbox(); };
    // Drag to pan a zoomed scan
    (() => {
      const wrap = $("#lb-photo-wrap");
      let drag = null;
      wrap.addEventListener("pointerdown", e => {
        if (state.lbZoom <= 1) return;
        drag = { x: e.clientX, y: e.clientY, l: wrap.scrollLeft, t: wrap.scrollTop };
        wrap.setPointerCapture(e.pointerId);
        wrap.classList.add("dragging");
      });
      wrap.addEventListener("pointermove", e => {
        if (!drag) return;
        wrap.scrollLeft = drag.l - (e.clientX - drag.x);
        wrap.scrollTop = drag.t - (e.clientY - drag.y);
      });
      const end = () => { drag = null; wrap.classList.remove("dragging"); };
      wrap.addEventListener("pointerup", end);
      wrap.addEventListener("pointercancel", end);
      wrap.addEventListener("dblclick", () => { state.lbZoom = state.lbZoom > 1 ? 1 : 2; renderLightbox(); });
    })();

    // Pan/zoom bindings
    bindPanZoom("#tree-canvas", state.fan, applyFanTransform, zoomFan);
    bindPanZoom("#places-canvas", state.map, applyMapTransform, zoomMap);

    // Global click & keyboard shortcuts
    document.addEventListener("click", () => closePopovers());
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") {
        closePopovers();
        closeSearch();
        closeLightbox();
        closePersonDrawer();
        closePlaceDrawer();
        $("#info-modal").classList.remove("open");
      }
      if ($("#lightbox").classList.contains("open")) {
        if (e.key === "ArrowLeft") $("#lb-prev").click();
        if (e.key === "ArrowRight") $("#lb-next").click();
      }
    });
    window.addEventListener("resize", () => {
      if (state.tab === "tree" && state.treeMode === "fan") fitFanChart();
      if (state.tab === "places") fitPlacesMap();
    });

    switchTab("tree");
  }

  init();
})();

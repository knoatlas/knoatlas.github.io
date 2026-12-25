(() => {
  "use strict";
  const requestedSubject = new URLSearchParams(location.search).get("subject");
  const subject = window.ATLAS.subjects.find(s => s.id === requestedSubject && window.ATLAS_DATA[s.dataKey]) || window.ATLAS.subjects[0];
  const data = window.ATLAS_DATA[subject.dataKey];
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const styles = data.groups.flatMap(group => group.styles.map(([id,name,en,description,region,flavor]) => ({
    id, name, en, description, region, flavor, group,
    family: data.familyOverrides?.[id] || group.family,
    ingredients: data.ingredientTags?.[id] || group.ingredients || []
  })));
  if (window.ATLAS.subjects.length > 1) {
    const picker = document.getElementById("subject-picker");
    const select = document.getElementById("subject-select");
    picker.hidden = false;
    document.querySelector(".header-label").hidden = true;
    window.ATLAS.subjects.forEach(s => {
      const option = document.createElement("option");
      option.value = s.id; option.textContent = s.title; option.selected = s.id === subject.id;
      select.append(option);
    });
    select.addEventListener("change", () => {
      const url = new URL(location.href);
      url.searchParams.set("subject", select.value); url.hash = "atlas";
      location.href = url.href;
    });
  }
  const familyById = Object.fromEntries(data.families.map(f => [f.id, f]));
  const styleById = Object.fromEntries(styles.map(s => [s.id, s]));
  const search = $("search"), filter = $("family-filter"), results = $("results"), detail = $("detail");
  const routeId = () => {
    if (!location.hash.startsWith("#style/")) return null;
    try { return decodeURIComponent(location.hash.slice(7)); } catch { return null; }
  };
  let selected = styleById[routeId()]?.id || styles[0].id;
  let view = "tree";
  let selectedRegion = "";
  let groupSelection = null;
  let drawerOpen = false;
  const openKeys = new Set(["family:" + styleById[selected].family, "group:" + styleById[selected].group.id + ":" + styleById[selected].family]);
  $("atlas-title").textContent = subject.title;
  $("atlas-description").textContent = subject.description;
  $("hero-image").src = subject.illustration;
  document.querySelector(".art-caption").innerHTML = 'FIG. ' + esc(subject.number) + ' <i></i> ' + esc(subject.illustrationCaption);
  data.families.forEach(f => {
    const option = document.createElement("option");
    option.value = f.id; option.textContent = f.label; filter.append(option);
  });
  const normalize = s => s.toLocaleLowerCase().normalize("NFKC").trim();
  const visibleStyles = () => {
    const q = normalize(search.value);
    return styles.filter(s => (!filter.value || s.family === filter.value) &&
      (!q || normalize([s.name,s.en,s.description,s.region,s.flavor,s.group.name,familyById[s.family]?.label,...s.ingredients].join(" ")).includes(q)));
  };
  function glass(color) {
    return '<svg viewBox="0 0 90 110" aria-hidden="true"><path d="M17 18 Q45 12 73 18 L65 91 Q45 100 25 91Z" fill="' + esc(color) + '" stroke="#705226" stroke-width="1.8"/>' +
      '<path d="M18 18 Q21 9 30 13 Q36 6 45 11 Q55 6 62 12 Q72 11 73 18 L72 30 Q62 34 54 30 Q43 35 33 30 Q23 34 19 29Z" fill="#fff2d0" stroke="#705226" stroke-width="1.5"/>' +
      '<path d="M24 37l7 48" stroke="#fff1ba" stroke-width="3" opacity=".7"/><g fill="#ffe7a7" stroke="#8a5a25" stroke-width=".7"><circle cx="41" cy="76" r="2.5"/><circle cx="49" cy="59" r="2"/><circle cx="39" cy="46" r="1.8"/><circle cx="56" cy="80" r="1.5"/></g></svg>';
  }
  function row(s) {
    return '<button type="button" class="style-row" data-style="' + esc(s.id) + '" aria-pressed="' + (selected === s.id) + '"><span>' + esc(s.name) + '</span><small>' + esc(s.en) + '</small></button>';
  }
  function details(key, label, contents, cls, icon = "") {
    return '<details class="' + cls + '" data-key="' + esc(key) + '"' + (openKeys.has(key) ? ' open' : '') + '><summary>' + icon + label + '</summary>' + contents + '</details>';
  }
  function renderResults() {
    const previousScroll = results.querySelector(".graph-scroll");
    const scrollX = previousScroll?.scrollLeft || 0, scrollY = previousScroll?.scrollTop || 0;
    const natural = previousScroll?.classList.contains("graph-natural");
    document.body.classList.toggle("tree-mode", view === "tree");
    document.body.classList.toggle("detail-open", view === "tree" && drawerOpen);
    const list = visibleStyles();
    $("result-count").textContent = list.length + " styles";
    if (!list.length) {
      results.innerHTML = '<p class="empty">검색 결과가 없습니다. 검색어나 발효 계열을 바꿔 보세요.</p>';
      return;
    }
    if (view === "cards") {
      results.innerHTML = '<div class="cards-grid">' + list.map(s =>
        '<button type="button" class="style-card" data-style="' + esc(s.id) + '" aria-pressed="' + (selected === s.id) + '">' +
        '<span class="swatch" style="--swatch:' + familyById[s.family].bg + '"></span><strong>' + esc(s.name) + '</strong><small>' + esc(s.en) + '</small></button>'
      ).join("") + '</div>';
      return;
    }
    if (view === "directory") {
    results.innerHTML = data.families.map(f => {
      const members = list.filter(s => s.family === f.id);
      if (!members.length) return "";
      const groups = data.groups.map(g => {
        const membersOfGroup = members.filter(s => s.group.id === g.id);
        if (!membersOfGroup.length) return "";
        const key = "group:" + g.id + ":" + f.id;
        return details(key, '<span>' + esc(g.name) + '</span><small class="group-count">' + membersOfGroup.length + '</small>',
          '<div class="group-rows">' + membersOfGroup.map(row).join("") + '</div>', "style-group");
      }).join("");
      const icon = '<span class="family-icon" style="--family-bg:' + f.bg + ';--family-ink:' + f.ink + '">' + esc(f.symbol) + '</span>';
      return details("family:" + f.id, '<span class="family-title">' + esc(f.label) + '<small>' + esc(f.en) + ' · ' + members.length + '</small></span>',
        '<div class="tree-children">' + groups + '</div>', "family-group", icon);
    }).join("");
    results.querySelectorAll("details").forEach(el => el.addEventListener("toggle", () => {
      if (!el.isConnected) return;
      if (el.open) openKeys.add(el.dataset.key); else openKeys.delete(el.dataset.key);
    }));
      return;
    }
    results.replaceChildren(view === "map"
      ? AtlasViews.map(list, selected, selectedRegion)
      : AtlasViews.graph(list, data.families, data.groups, selected, openKeys, Boolean(search.value.trim() || filter.value)));
    const graphScroll = results.querySelector(".graph-scroll");
    if (graphScroll) {
      if (natural) {
        graphScroll.classList.add("graph-natural");
        const button = results.querySelector(".graph-tools button");
        if (button) { button.textContent = "화면에 맞추기"; button.setAttribute("aria-pressed", "true"); }
      }
      graphScroll.scrollLeft = scrollX; graphScroll.scrollTop = scrollY;
    }
  }
  function renderDetail() {
    if (groupSelection) {
      const members = styles.filter(s => groupSelection === "root" ||
        groupSelection === "family:" + s.family ||
        groupSelection === "group:" + s.group.id + ":" + s.family);
      const group = members[0];
      const title = groupSelection === "root" ? subject.title :
        groupSelection.startsWith("family:") ? familyById[group?.family]?.label : group?.group.name;
      detail.innerHTML = '<div class="detail-body"><h3>' + esc(title) + '</h3><p class="detail-description">' +
        esc(groupSelection.startsWith("group:") ? group?.group.note : "이 묶음의 스타일을 선택해 상세 정보를 살펴보세요.") +
        '</p>' + members.map(s => '<button type="button" class="style-row" data-style="' + esc(s.id) + '">' + esc(s.name) + '</button>').join("") +
        (members.length ? '<div class="style-timeline"><h4>관련 역사</h4>' + historyLinks(group, members) + '</div>' : '') + '</div>';
      addDrawerClose();
      return;
    }
    if (!visibleStyles().length) {
      detail.innerHTML = '<p class="empty">검색 조건에 맞는 스타일을 선택해 주세요.</p>';
      return;
    }
    const s = styleById[selected], f = familyById[s.family];
    const reference = data.bjcpReferences?.[s.id];
    detail.innerHTML = '<div class="detail-visual" style="--detail-bg:' + f.bg + '"><span class="visual-label">STYLE / ' +
      String(styles.indexOf(s) + 1).padStart(3,"0") + '</span>' + glass(s.family === "lager" ? "#d6a44b" : s.group.id === "dark-ale" ? "#755039" : "#d59735") +
      '</div><div class="detail-body"><span class="pill">' + esc(f.label) + '</span><span class="pill">' + esc(s.group.name) +
      '</span><h3>' + esc(s.name) + '</h3><div class="english-name">' + esc(s.en) +
      '</div><p class="detail-description">' + esc(s.description) + '</p><dl class="detail-facts">' +
      '<div><dt>전통 지역</dt><dd>' + esc(s.region) + '</dd></div><div><dt>풍미 경향</dt><dd>' + esc(s.flavor) +
      '</dd></div><div><dt>스타일 계열</dt><dd>' + esc(s.group.name) + '</dd></div>' +
      (s.ingredients.length ? '<div><dt>주요 원료</dt><dd>' + esc(s.ingredients.join(", ")) + '</dd></div>' : '') + '</dl>' +
      '<div class="detail-tags">' + s.flavor.split(",").map(t => '<span class="pill">' + esc(t.trim()) + '</span>').join("") + '</div>' +
      '<p class="detail-description">' + esc(s.group.note) + '</p>' +
      '<a class="detail-source" href="' + esc(reference?.url || "https://styles.bjcp.org/bjcp-2021-beer") + '" target="_blank" rel="noopener noreferrer">BJCP 2021 ' + esc(reference?.code || "전체 지침") + ' ↗</a></div>';
    renderStyleContext(s);
    addDrawerClose();
  }
  function relatedTo(s, relation) {
    return Boolean(relation.all || relation.families?.includes(s.family) ||
      relation.groups?.includes(s.group.id) || relation.styles?.includes(s.id));
  }
  function historyForStyle(s) {
    const relations = data.historyRelations || [];
    return (data.guide?.history || []).flatMap(event => {
      const relation = relations.find(r => r.id === event.id);
      return relation && relatedTo(s, relation) ? [{event, relation}] : [];
    });
  }
  function historyLinks(s, members = [s]) {
    const related = members.flatMap(historyForStyle);
    const unique = related.filter((item, index) => related.findIndex(x => x.event.id === item.event.id) === index);
    return unique.map(({event, relation}) => {
      const source = window.ATLAS.sources[event.source];
      const link = source ? '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">출처 ↗</a>' : '';
      return '<article class="style-event"><small>' + esc(event.date) + ' · ' + esc(relation.relation) +
        '</small><h5>' + esc(event.title) + '</h5><p>' + esc(event.text) +
        '</p><div class="context-sources">' + link + '</div></article>';
    }).join("");
  }
  function renderStyleContext(s) {
    const context = data.context;
    if (!context) return;
    const override = context.overrides?.[s.id];
    const family = override?.family || s.family;
    const fermentation = context.fermentation[family] || context.fermentation.mixed;
    const body = detail.querySelector(".detail-body");
    const section = document.createElement("section");
    section.className = "style-context";
    function links(ids) {
      return (ids || []).map(id => window.ATLAS.sources[id]).filter(Boolean).map(source =>
        '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.name) + ' ↗</a>'
      ).join(" · ");
    }
    section.innerHTML = '<h4>발효와 숙성</h4><strong>' + esc(fermentation.title) + '</strong><p>' +
      esc(fermentation.text) + '</p>' +
      (override?.extra ? '<p>' + esc(override.extra) + '</p>' : '') +
      '<div class="context-sources">' + links([...fermentation.sources, ...(override?.sources || [])].filter((v,i,a)=>a.indexOf(v)===i)) + '</div>' +
      '<h4>홉과 양조의 역사</h4><p>' + esc(context.hops.text) + '</p>' +
      '<div class="context-sources">' + links(context.hops.sources) + '</div>';
    const history = context.groups?.[s.group.id];
    if (history) {
      const block = document.createElement("div");
      block.innerHTML = '<h4>이 스타일 계열의 배경</h4><p>' + esc(history.text) +
        '</p><div class="context-sources">' + links(history.sources) + '</div>';
      section.prepend(block);
    }
    const events = historyLinks(s);
    if (events) {
      const timeline = document.createElement("div");
      timeline.className = "style-timeline";
      timeline.innerHTML = '<h4>이 스타일과 연결된 역사</h4>' +
        '<p class="timeline-note">관련 기술과 양조 전통의 역사입니다. 모든 사건이 이 스타일의 직접 기원을 뜻하지는 않습니다.</p>' + events;
      section.append(timeline);
    }
    body.insertBefore(section, body.querySelector(".detail-source"));
  }
  function addDrawerClose() {
    if (view !== "tree") return;
    const close = document.createElement("button");
    close.type = "button"; close.className = "drawer-close"; close.textContent = "닫기 ×";
    close.onclick = () => { drawerOpen = false; document.body.classList.remove("detail-open"); };
    detail.prepend(close);
  }
  function selectStyle(id, updateRoute = true) {
    if (!styleById[id]) return;
    selected = id; groupSelection = null;
    if (view === "tree") { drawerOpen = true; document.body.classList.add("detail-open"); }
    results.querySelectorAll("[data-style]").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.style === id)));
    if (view === "tree") renderResults();
    renderDetail();
    if (updateRoute) history.replaceState(null, "", "#style/" + encodeURIComponent(id));
  }
  function refresh() {
    groupSelection = null;
    const list = visibleStyles();
    if (list.length && !list.some(s => s.id === selected)) selected = list[0].id;
    if (search.value.trim() || filter.value) {
      list.forEach(s => {openKeys.add("family:" + s.family); openKeys.add("group:" + s.group.id + ":" + s.family);});
    }
    renderResults(); renderDetail();
  }
  results.addEventListener("click", e => {
    const group = e.target.closest("[data-group]");
    if (group) {
      groupSelection = group.dataset.group; drawerOpen = true;
      document.body.classList.add("detail-open"); renderDetail(); return;
    }
    const toggle = e.target.closest("[data-toggle]");
    if (toggle) {
      const key = toggle.dataset.toggle;
      if (key !== "root") {
        openKeys.has(key) ? openKeys.delete(key) : openKeys.add(key);
        renderResults();
      }
      return;
    }
    const region = e.target.closest("[data-region]");
    if (region) {
      selectedRegion = selectedRegion === region.dataset.region ? "" : region.dataset.region;
      renderResults(); return;
    }
    const button = e.target.closest("[data-style]");
    if (!button) return;
    selectStyle(button.dataset.style);
    if (matchMedia("(max-width:760px)").matches) detail.scrollIntoView({behavior:"smooth",block:"start"});
  });
  detail.addEventListener("click", e => {
    const button = e.target.closest("[data-style]");
    if (button) selectStyle(button.dataset.style);
  });
  results.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest("svg [role=button]")) {
      e.preventDefault(); e.target.closest("[role=button]").dispatchEvent(new MouseEvent("click", {bubbles:true}));
    }
  });
  search.addEventListener("input", () => { selectedRegion = ""; refresh(); });
  filter.addEventListener("change", () => { selectedRegion = ""; refresh(); });
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
    view = button.dataset.view;
    selectedRegion = ""; groupSelection = null; drawerOpen = false;
    document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    renderResults(); renderDetail();
  }));
  window.addEventListener("hashchange", () => {
    const id = routeId();
    if (!styleById[id]) return;
    search.value = ""; filter.value = "";
    const s = styleById[id];
    openKeys.add("family:" + s.family); openKeys.add("group:" + s.group.id + ":" + s.family);
    selected = id; refresh();
    $("explore").scrollIntoView({block:"start"});
  });
  $("source-list").innerHTML = data.sources.map(id => {
    const source = window.ATLAS.sources[id];
    return source ? '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.name) + ' ↗</a>' : "";
  }).join("");
  function renderGuide() {
    const guide = data.guide;
    if (!guide) { $("guide").hidden = true; return; }
    function entries(items, timeline) {
      return items.map((item, index) => {
        const source = window.ATLAS.sources[item.source];
        const link = source ? '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">출처 ↗</a>' : "";
        const relation = timeline && data.historyRelations?.find(r => r.id === item.id);
        const related = relation ? styles.filter(s => relatedTo(s, relation)) : [];
        const styleLinks = related.length ? '<details class="history-styles"><summary>관련 스타일 ' + related.length +
          '개 보기</summary><div>' + related.map(s => '<button type="button" data-history-style="' + esc(s.id) +
          '">' + esc(s.name) + '</button>').join("") + '</div></details>' : '';
        return '<div class="guide-entry"><span class="guide-marker">' + (timeline ? "•" : String(index + 1).padStart(2,"0")) +
          '</span><div>' + (item.date ? '<small>' + esc(item.date) + '</small>' : "") +
          '<h4>' + esc(item.title) + '</h4><p>' + esc(item.text) + ' ' + link + '</p>' + styleLinks + '</div></div>';
      }).join("");
    }
    $("process-guide").innerHTML = entries(guide.process || [], false);
    $("history-guide").innerHTML = entries(guide.history || [], true);
  }
  $("history-guide").addEventListener("click", e => {
    const button = e.target.closest("[data-history-style]");
    if (!button || !styleById[button.dataset.historyStyle]) return;
    search.value = ""; filter.value = "";
    view = "tree"; selectedRegion = ""; groupSelection = null; drawerOpen = false;
    document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    renderResults();
    selectStyle(button.dataset.historyStyle);
    $("explore").scrollIntoView({block:"start"});
  });
  renderGuide();
  refresh();
  if (routeId() && styleById[routeId()]) $("explore").scrollIntoView({block:"start"});
})();

/* Shared graphical views for the atlas. Navigation groups are editorial. */
window.AtlasViews = (() => {
  const ns = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    if (text) node.textContent = text;
    return node;
  };
  const escape = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function graph(styles, families, groups, selected, openKeys, searching) {
    const root = { id: "root", label: "맥주", color: "#e6ba69", children: [] };
    styles.forEach(s => {
      let f = root.children.find(n => n.id === "family:" + s.family);
      if (!f) {
        const info = families.find(x => x.id === s.family);
        f = {id:"family:" + s.family, label:info.label, sub:info.en, color:info.bg, children:[]};
        root.children.push(f);
      }
      const key = "group:" + s.group.id + ":" + s.family;
      let g = f.children.find(n => n.id === key);
      if (!g) {
        g = {id:key, label:s.group.name, sub:"스타일 묶음", color:f.color, children:[]};
        f.children.push(g);
      }
      g.children.push({id:s.id, label:s.name, sub:s.flavor, color:f.color, style:true, children:[]});
    });
    const nodes = [], edges = [];
    let row = 0, depth = 0;
    function layout(n, level, parent) {
      depth = Math.max(depth, level);
      n.x = 14 + level * 192;
      const expanded = n.id === "root" || searching || openKeys.has(n.id);
      const kids = expanded ? n.children : [];
      kids.forEach(child => layout(child, level + 1, n));
      n.y = kids.length ? (kids[0].y + kids[kids.length - 1].y) / 2 : 15 + row++ * 65;
      nodes.push(n);
      if (parent) edges.push([parent, n]);
    }
    layout(root, 0, null);
    const width = 14 + depth * 192 + 174, height = Math.max(220, row * 65 + 15);
    const svg = svgEl("svg", {viewBox:"0 0 " + width + " " + height, width, height, role:"group", "aria-label":"맥주 분류 연결 트리"});
    edges.forEach(([a,b]) => {
      const x = a.x + 174, y = a.y + 23, xx = b.x, yy = b.y + 23, mid = (x + xx) / 2;
      svg.append(svgEl("path", {d:"M "+x+" "+y+" C "+mid+" "+y+" "+mid+" "+yy+" "+xx+" "+yy, class:"graph-edge"}));
    });
    nodes.forEach(n => {
      const active = n.style && n.id === selected;
      const key = n.style ? "data-style" : "data-toggle";
      const attrs = {transform:"translate("+n.x+" "+n.y+")", class:"graph-node"+(active?" is-selected":""), tabindex:0, role:"button", "aria-label":n.label};
      attrs[key] = n.id;
      if (!n.style) attrs["aria-expanded"] = String(n.id === "root" || searching || openKeys.has(n.id));
      if (n.style) attrs["aria-pressed"] = String(active);
      const g = svgEl("g",attrs);
      g.append(svgEl("rect",{width:174,height:46,rx:9,fill:active?"#214c3e":n.color,stroke:active?"#214c3e":"#a8b5a3"}));
      const textColor = active ? "#fffdf7" : "#20382f";
      const label = n.label.length > 17 ? n.label.slice(0,16)+"…" : n.label;
      g.append(svgEl("text",{x:10,y:19,fill:textColor,"font-size":13,"font-weight":700},label));
      const sub = n.style ? n.sub : n.children.length+"개 · "+(n.id==="root" || searching || openKeys.has(n.id)?"펼침":"펼치기 +");
      g.append(svgEl("text",{x:10,y:35,fill:active?"#dce9d9":"#506153","font-size":10.5},sub.length>23?sub.slice(0,22)+"…":sub));
      svg.append(g);
    });
    const scroll = document.createElement("div"); scroll.className="graph-scroll"; scroll.append(svg);
    return scroll;
  }
  const locations = {
    "독일":[10,51],"체코":[15,49.8],"오스트리아":[14,47.5],"미국":[-100,39],
    "영국":[-2,54],"아일랜드":[-8,53],"벨기에":[4.5,50.8],"프랑스":[2,46],
    "발트 지역":[21,57],"발트해 연안":[21,57],"벨기에 계열":[4.5,50.8],"영국 계열":[-2,54]
  };
  function map(styles, selected, region) {
    const wrap = document.createElement("div"); wrap.className="map-view";
    const svg = svgEl("svg",{viewBox:"0 0 900 410",role:"group","aria-label":"스타일 전통 지역 지도"});
    svg.append(svgEl("rect",{width:900,height:410,fill:"#e2ebeb"}));
    WORLD.forEach(c => {
      const d = c.rings.map(r => r.map(([x,y],i)=>(i?"L":"M")+x+" "+y).join(" ")+" Z").join(" ");
      svg.append(svgEl("path",{d,fill:"#cbd6c2",stroke:"#edf2e9","stroke-width":.7,"fill-rule":"evenodd"}));
    });
    const buckets = new Map();
    styles.forEach(s => {const r = s.region; if(locations[r]) {if(!buckets.has(r)) buckets.set(r,[]); buckets.get(r).push(s);}});
    buckets.forEach((items,r) => {
      const [lon,lat] = locations[r], x=(lon+180)*2.5, y=(85-lat)*2.5;
      const dot = svgEl("circle",{cx:x,cy:y,r:region===r?8:6,fill:region===r?"#214c3e":"#a76d24",stroke:"#fffdf7","stroke-width":2,tabindex:0,role:"button","data-region":r,"aria-label":r+" "+items.length+"개 스타일"});
      dot.append(svgEl("title",{},r));svg.append(dot);
    });
    wrap.append(svg);
    const caption = document.createElement("p"); caption.className="map-caption";
    caption.textContent = "대표 전통 지역을 선택하세요. 실제 생산지는 다를 수 있습니다."; wrap.append(caption);
    const buttons = document.createElement("div"); buttons.className="region-buttons";
    buckets.forEach((items,r) => {const b=document.createElement("button"); b.type="button"; b.dataset.region=r; b.setAttribute("aria-pressed",String(r===region)); b.textContent=r+" · "+items.length; buttons.append(b);});
    wrap.append(buttons);
    const list = document.createElement("div");list.className="cards-grid";
    const visible = region ? styles.filter(s=>s.region===region) : styles;
    list.innerHTML=visible.map(s=>'<button type="button" class="style-card" data-style="'+escape(s.id)+'" aria-pressed="'+(s.id===selected)+'"><strong>'+escape(s.name)+'</strong><small>'+escape(s.en)+'</small></button>').join("");
    wrap.append(list);return wrap;
  }
  return {graph,map};
})();

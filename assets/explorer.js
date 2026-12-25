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
    // Each group occupies a column. Lines run from the root down through
    // families and groups, then along a branch beside the style boxes.
    const columns = [], familySpans = [];
    families.forEach(f => {
      const members = styles.filter(s => s.family === f.id);
      if (!members.length) return;
      const start = columns.length;
      groups.forEach(g => {
        const items = members.filter(s => s.group.id === g.id);
        if (items.length) columns.push({family:f, group:g, items});
      });
      familySpans.push({family:f, start, end:columns.length-1});
    });
    const pitch=174, box=156, margin=16, width=Math.max(220,columns.length*pitch+margin*2);
    const height=260+Math.max(0,...columns.map(c=>c.items.length))*51;
    const svg=svgEl("svg",{viewBox:"0 0 "+width+" "+height,width,height,role:"group","aria-label":"위에서 아래로 연결된 맥주 분류 트리"});
    const edges=svgEl("g"), nodes=svgEl("g");svg.append(edges,nodes);
    function line(d){edges.append(svgEl("path",{d,class:"graph-edge"}));}
    function node(x,y,w,h,label,sub,color,id,style=false){
      const active=style && id===selected;
      const attrs={transform:"translate("+x+" "+y+")",class:"graph-node"+(active?" is-selected":""),tabindex:0,role:"button","aria-label":label};
      if(style){attrs["data-style"]=id;attrs["aria-pressed"]=String(active);}
      else {attrs["data-group"]=id;}
      const g=svgEl("g",attrs);
      g.append(svgEl("rect",{width:w,height:h,rx:8,fill:active?"#214c3e":color,stroke:active?"#214c3e":"#a8b5a3"}));
      const fg=active?"#fffdf7":"#20382f";
      const shorten=(v,n)=>v.length>n?v.slice(0,n-1)+"…":v;
      g.append(svgEl("text",{x:9,y:19,fill:fg,"font-size":13,"font-weight":700},shorten(label,19)));
      g.append(svgEl("text",{x:9,y:34,fill:active?"#dce9d9":"#506153","font-size":10},shorten(sub,23)));
      nodes.append(g);
    }
    const center=i=>margin+i*pitch+box/2;
    const rootX=width/2, rootY=14, familyY=87, groupY=160, styleY=225;
    node(rootX-78,rootY,156,46,"맥주","Beer","#e6ba69","root");
    familySpans.forEach(span=>{
      const fx=(center(span.start)+center(span.end))/2;
      line("M "+rootX+" 60 V 73 H "+fx+" V "+familyY);
      node(fx-78,familyY,156,46,span.family.label,span.family.en,span.family.bg,"family:"+span.family.id);
      for(let i=span.start;i<=span.end;i++){
        const c=columns[i], cx=center(i), x=margin+i*pitch;
        line("M "+fx+" "+(familyY+46)+" V 143 H "+cx+" V "+groupY);
        node(x,groupY,box,46,c.group.name,c.items.length+" styles",c.family.bg,"group:"+c.group.id+":"+c.family.id);
        const bus=x-6;
        line("M "+cx+" "+(groupY+46)+" V 215 H "+bus+" V "+(styleY+(c.items.length-1)*51+20));
        c.items.forEach((s,j)=>{
          const y=styleY+j*51;
          line("M "+bus+" "+(y+20)+" H "+x);
          node(x,y,box,41,s.name,s.flavor,c.family.bg,s.id,true);
        });
      }
    });
    const outer=document.createElement("div");outer.className="graph-view";
    const bar=document.createElement("div");bar.className="graph-tools";
    const hint=document.createElement("span");hint.textContent="위에서 아래로 탐색 · 스타일 선택";
    const size=document.createElement("button");size.type="button";size.textContent="원래 크기";size.setAttribute("aria-pressed","false");
    const scroll=document.createElement("div");scroll.className="graph-scroll graph-fit";scroll.append(svg);
    size.onclick=()=>{const natural=scroll.classList.toggle("graph-natural");size.textContent=natural?"화면에 맞추기":"원래 크기";size.setAttribute("aria-pressed",String(natural));};
    bar.append(hint,size);outer.append(bar,scroll);return outer;
  }
  const locations = {
    "독일":[10,51],"체코":[15,49.8],"오스트리아":[14,47.5],"미국":[-100,39],
    "영국":[-2,54],"아일랜드":[-8,53],"벨기에":[4.5,50.8],"프랑스":[2,46],
    "발트 지역":[21,57],"발트해 연안":[21,57],"벨기에 계열":[4.5,50.8],"영국 계열":[-2,54]
  };
  let mapFrame = null, mapSignature = "";
  const worldWidth = 900, worldHeight = 410;
  function boundedFrame(x, y, width) {
    const w = Math.max(150, Math.min(worldWidth, width));
    const h = w * worldHeight / worldWidth;
    return {x:Math.max(0, Math.min(worldWidth-w, x)), y:Math.max(0, Math.min(worldHeight-h, y)), w, h};
  }
  function fitRegions(names) {
    const points = names.map(r => locations[r]).filter(Boolean)
      .map(([lon,lat]) => [(lon+180)*2.5, (85-lat)*2.5]);
    if (!points.length) return boundedFrame(0,0,worldWidth);
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    const left=Math.min(...xs), right=Math.max(...xs), top=Math.min(...ys), bottom=Math.max(...ys);
    const w=Math.min(worldWidth, Math.max(360, right-left+100, (bottom-top+90)*worldWidth/worldHeight));
    return boundedFrame((left+right-w)/2, (top+bottom-w*worldHeight/worldWidth)/2, w);
  }
  function map(styles, selected, region) {
    const wrap = document.createElement("div"); wrap.className="map-view";
    const svg = svgEl("svg",{viewBox:"0 0 900 410",role:"group","aria-label":"스타일 전통 지역 지도",class:"interactive-map"});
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
    const signature = [...buckets.keys()].sort().join("|");
    if (!mapFrame || signature !== mapSignature) {
      mapSignature = signature; mapFrame = fitRegions([...buckets.keys()]);
    }
    const tools=document.createElement("div");tools.className="map-tools";
    const scale=document.createElement("span");scale.className="map-scale";scale.setAttribute("aria-live","polite");
    function update() {
      svg.setAttribute("viewBox",[mapFrame.x,mapFrame.y,mapFrame.w,mapFrame.h].join(" "));
      scale.textContent=Math.round(worldWidth/mapFrame.w*100)+"%";
    }
    function zoom(factor, anchorX=.5, anchorY=.5) {
      const old=mapFrame, width=Math.max(150,Math.min(worldWidth,old.w/factor));
      const height=width*worldHeight/worldWidth;
      mapFrame=boundedFrame(old.x+old.w*anchorX-width*anchorX,old.y+old.h*anchorY-height*anchorY,width);
      update();
    }
    function control(label, description, action) {
      const button=document.createElement("button");button.type="button";button.textContent=label;
      button.setAttribute("aria-label",description);button.onclick=action;tools.append(button);
    }
    control("−","지도 축소",()=>zoom(1/1.5));
    control("+","지도 확대",()=>zoom(1.5));
    control("지역 맞춤","표시된 지역을 한 화면에 맞추기",()=>{mapFrame=fitRegions([...buckets.keys()]);update();});
    control("세계 전체","세계지도 전체 보기",()=>{mapFrame=boundedFrame(0,0,worldWidth);update();});
    tools.append(scale);wrap.append(tools,svg);update();
    svg.addEventListener("wheel",e=>{
      e.preventDefault();
      const rect=svg.getBoundingClientRect();
      zoom(e.deltaY<0?1.2:1/1.2,(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
    },{passive:false});
    let drag=null, moved=false;
    svg.addEventListener("pointerdown",e=>{
      if (e.button!==0) return;
      drag={x:e.clientX,y:e.clientY,frame:{...mapFrame},pointer:e.pointerId};moved=false;
    });
    svg.addEventListener("pointermove",e=>{
      if (!drag) return;
      const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if (!moved && Math.hypot(dx,dy)<4) return;
      if (!moved) {moved=true;svg.setPointerCapture(e.pointerId);}
      const rect=svg.getBoundingClientRect();
      mapFrame=boundedFrame(drag.frame.x-dx/rect.width*drag.frame.w,drag.frame.y-dy/rect.height*drag.frame.h,drag.frame.w);
      update();
    });
    function endDrag(){drag=null;}
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
    svg.addEventListener("click",e=>{if(moved){e.stopPropagation();moved=false;}},true);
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

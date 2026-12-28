/* Beer-specific interactive diagrams; use the same canonical style data as the explorer. */
window.BeerInsights = (() => {
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const sourceLink = (id, label) => {
    const source = window.ATLAS.sources[id];
    if (!source) return "";
    return '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' +
      esc(label || source.name) + ' ↗</a>';
  };
  const sources = ids => [...new Set(ids || [])].map(id => sourceLink(id)).filter(Boolean).join(" · ");
  const styleRef = (data,id) => {
    const ref=data.bjcpReferences?.[id];
    const guideline=data.measurements?.[id]?.guideline;
    const links=[];
    if(guideline)links.push('<a href="'+esc(guideline.url)+'" target="_blank" rel="noopener noreferrer">'+esc(guideline.name+" · "+guideline.section)+' ↗</a>');
    if(ref)links.push('<a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">BJCP 2021 '+esc(ref.code)+(ref.scope==="related"?" (관련 범주)":"")+' ↗</a>');
    return links.length?links.join(" · "):sources(data.styleSources?.[id]);
  };
  const rangeLabel=m=>[m.guideline?.name||"BJCP 2021","스타일 범위",m.scope].filter(Boolean).join(" · ");
  const range = (value, suffix="") => value ? value.join("–")+suffix : "미확인";
  const styleButton = (id, name) => '<button type="button" class="insight-chip" data-jump-style="'+esc(id)+'">'+esc(name)+'</button>';
  function metrics(data,s) {
    const m=data.measurements?.[s.id];
    return '<div class="metric-summary">'+
      [["ABV",m?.abv,"%"],["IBU",m?.ibu,""],["SRM",m?.srm,""]].map(([label,value,suffix])=>'<div><small>'+label+'</small><strong>'+esc(range(value,suffix))+'</strong></div>').join("")+
      '</div><p class="metric-note">'+(m?esc(rangeLabel(m)+' · '+(m.checked||data.measurementsReviewed||"")):'별도 검증된 수치 범위 없음 · 제품 수치로 대체하지 않음')+'</p>';
  }
  function productCards(data,id) {
    const products=(data.products||[]).filter(p=>p.style===id);
    if (!products.length) return '<p class="metric-note">제품 자료 미등록</p>';
    const domestic=products.filter(p=>p.domestic);
    const visible=[...domestic.slice(0,3),...products.filter(p=>!p.domestic)];
    return visible.map(p=>'<article class="product-example">'+(p.domestic?'<a class="product-example-link" href="products.html#'+esc(p.id)+'">'+esc(p.ko)+' ↗</a><span class="product-example-en">'+esc(p.name)+'</span>':'<strong>'+esc(p.name)+'</strong>')+'<small>'+esc(p.region)+' · '+esc(p.domestic?(p.domestic.status==="ending"?"기존 공급 종료 예정":"국내 유통 자료 확인"):"국내 유통 미확인")+(p.styleScope==="related"?" · 관련 분류":"")+'</small>'+
      '<dl><div><dt>ABV</dt><dd>'+esc(p.abv==null?"미확인":p.abv+"%")+'</dd></div><div><dt>IBU</dt><dd>'+esc(p.ibu??"미확인")+'</dd></div><div><dt>SRM</dt><dd>'+esc(p.srm??"미확인")+'</dd></div>'+
      (p.ebc==null?"":'<div><dt>EBC</dt><dd>'+esc(p.ebc)+'</dd></div>')+(p.ebu==null?"":'<div><dt>EBU</dt><dd>'+esc(p.ebu)+'</dd></div>')+
      '</dl>'+(p.flavor?'<p>'+esc(p.flavor)+'</p>':'')+'<small>'+sourceLink(p.source,"수치·특성 출처")+' · '+esc(p.checked)+'</small></article>').join("")+
      (domestic.length?'<a class="product-list-link" href="products.html?style='+esc(id)+'">국내 유통 제품 '+domestic.length+'개 보기 ↗</a>':'');
  }
  function relations(data,s,byId,explore=false) {
    const edges=(data.styleRelations||[]).filter(r=>r.from===s.id||r.to===s.id);
    return edges.length?edges.map(r=>{
      const a=byId[r.from], b=byId[r.to], other=r.from===s.id?b:a;
      const historical=["historical_adaptation","historical_influence"].includes(r.type);
      const neutral=["similarity","shared_tradition"].includes(r.type);
      return '<article class="relation-card"><small>'+esc(historical?"역사적 관계 · ":neutral?"비계보 관계 · ":"특성 변형 · ")+esc(r.label)+'</small><div class="relation-line"><span>'+esc(a.name)+'</span><span aria-hidden="true">'+(neutral?'↔':'→')+'</span><span>'+esc(b.name)+'</span></div><p>'+esc(r.text)+'</p>'+
        (explore?'<button type="button" class="insight-chip" data-relation-style="'+esc(other.id)+'">'+esc(other.name)+' 관계 탐색</button>':styleButton(other.id,other.name+' 보기'))+
        '<div class="context-sources">'+r.refs.map(id=>styleRef(data,id)).filter(Boolean).join(" · ")+'</div></article>';
    }).join(""):'<p class="metric-note">직접 확인한 스타일 관계가 아직 없습니다.</p>';
  }
  function detail(data,s,byId) {
    const paths=(data.flavorPaths||[]).filter(p=>p.styles.includes(s.id));
    return '<section class="style-context beer-insights-detail">'+
      '<h4>스타일 지침 수치</h4>'+metrics(data,s)+'<div class="context-sources">'+styleRef(data,s.id)+'</div>'+
      '<button type="button" class="insight-chip compare-add" data-compare-style="'+esc(s.id)+'">비교에 추가</button>'+
      '<h4>스타일 관계</h4>'+
      relations(data,s,byId)+
      '<h4>원료·공정·풍미 연결</h4>'+(paths.length?'<div class="insight-actions">'+paths.map(p=>'<button type="button" class="insight-chip" data-path-jump="'+esc(p.id)+'">'+esc(p.title)+'</button>').join("")+'</div>':'<p class="metric-note">별도 검증된 연결 미등록</p>')+
      '<h4>대표 제품 · 공개값</h4>'+productCards(data,s.id)+'</section>';
  }
  function relationGraph(data,id) {
    const all=data.styleRelations||[], nodes=new Set([id]);
    let changed=true;
    while(changed){changed=false;for(const e of all)if(nodes.has(e.from)||nodes.has(e.to))for(const n of [e.from,e.to])if(!nodes.has(n)){nodes.add(n);changed=true;}}
    const edges=all.filter(e=>nodes.has(e.from)&&nodes.has(e.to));
    const ranks=Object.fromEntries([...nodes].map(n=>[n,0]));
    const directed=edges.filter(e=>!["similarity","shared_tradition"].includes(e.type));
    // Bound the relaxation even if a future editorial edge introduces a cycle.
    for(let i=0;i<nodes.size-1;i++)for(const e of directed)ranks[e.to]=Math.min(nodes.size-1,Math.max(ranks[e.to],ranks[e.from]+1));
    const levels=new Map(),positions={};
    for(const n of data.groups.flatMap(g=>g.styles.map(row=>row[0])).filter(n=>nodes.has(n))){const rank=ranks[n];if(!levels.has(rank))levels.set(rank,[]);levels.get(rank).push(n);}
    const rows=Math.max(...[...levels.values()].map(v=>v.length)), columns=Math.max(...levels.keys())+1;
    for(const [rank,list] of levels)list.forEach((n,i)=>positions[n]={x:20+rank*222,y:18+(rows-list.length)*46+i*92});
    return {nodes:[...nodes],edges,positions,width:columns*222+18,height:rows*92+18};
  }
  function mount({data,styles,byId,openStyle,relatedTo,closeDrawer}) {
    const $=id=>document.getElementById(id);
    const paths=data.flavorPaths || [];
    const process=data.guide?.process || [];
    const events=data.guide?.history || [];
    const compareIds=["czech-premium-lager","american-ipa","dry-stout"].map(id=>byId[id]?.id).filter(Boolean);
    let pathId=paths[0]?.id, pathNode=0, step=0, eventId=events[0]?.id, eventType="";
    const relationIds=new Set((data.styleRelations||[]).flatMap(r=>[r.from,r.to]));
    let relationId=relationIds.has("american-ipa")?"american-ipa":[...relationIds][0];
    // Build a small connected graph from the canonical relation records.
    function renderRelations() {
      const holder=$("style-relations-guide");if(!holder||!relationId)return;
      const s=byId[relationId], graph=relationGraph(data,relationId);
      const previous=holder.querySelector(".genealogy-scroll"),offset=previous?[previous.scrollLeft,previous.scrollTop]:null;
      const neutral=r=>["similarity","shared_tradition"].includes(r.type);
      const historic=r=>["historical_adaptation","historical_influence"].includes(r.type);
      const diagram=graph.edges.map(r=>{
        const a=graph.positions[r.from],b=graph.positions[r.to],same=a.x===b.x;
        const x1=same?a.x+160:a.x+160,y1=a.y+32,x2=same?b.x+160:b.x,y2=b.y+32;
        const d=same?'M '+x1+' '+y1+' C '+(x1+30)+' '+y1+', '+(x2+30)+' '+y2+', '+x2+' '+y2:'M '+x1+' '+y1+' C '+((x1+x2)/2)+' '+y1+', '+((x1+x2)/2)+' '+y2+', '+x2+' '+y2;
        return '<path d="'+d+'" fill="none" class="genealogy-edge '+(historic(r)?'historical':neutral(r)?'neutral':'variant')+'" '+(neutral(r)?'':'marker-end="url(#genealogy-arrow)"')+'/>';
      }).join("");
      holder.innerHTML='<label class="insight-label">기준 스타일<select>'+styles.filter(x=>relationIds.has(x.id)).map(x=>'<option value="'+esc(x.id)+'"'+(x.id===relationId?' selected':'')+'>'+esc(x.name)+'</option>').join("")+'</select></label>'+
        '<div class="genealogy-legend"><span><i></i> 역사적 발전·영향</span><span><i class="variant"></i> 특성 변형</span><span><i class="neutral"></i> 공통점 · 전통 공유</span></div>'+
        '<div class="genealogy-scroll" tabindex="0" aria-label="스타일 관계도 가로 스크롤"><div class="genealogy-canvas" style="width:'+graph.width+'px;height:'+graph.height+'px">'+
        '<svg aria-hidden="true" width="'+graph.width+'" height="'+graph.height+'"><defs><marker id="genealogy-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#687c69"/></marker></defs>'+diagram+'</svg>'+
        graph.nodes.map(id=>{const pos=graph.positions[id];return '<button type="button" class="genealogy-node" style="left:'+pos.x+'px;top:'+pos.y+'px" aria-pressed="'+(id===relationId)+'" data-relation-style="'+esc(id)+'"><strong>'+esc(byId[id].name)+'</strong><small>'+esc(byId[id].en)+'</small></button>';}).join("")+'</div></div>'+
        '<p class="metric-note">배치는 관계 탐색용이며 연대 간격을 의미하지 않습니다. '+graph.nodes.length+'개 스타일 · '+graph.edges.length+'개 연결</p>'+
        '<div class="relation-heading"><strong>'+esc(s.name)+'</strong>'+styleButton(s.id,"스타일 상세")+'</div><div class="relation-grid">'+relations(data,s,byId,true)+'</div>';
      holder.querySelector("select").onchange=e=>{relationId=e.target.value;renderRelations();};
      const scroller=holder.querySelector(".genealogy-scroll");if(scroller&&offset){scroller.scrollLeft=offset[0];scroller.scrollTop=offset[1];}
    }
    const ingredients=data.ingredients||[];
    const ingredientCategories={malt:"맥아·곡물",hop:"홉",yeast:"효모·미생물",water:"양조수"};
    let ingredientCategory="hop",ingredientId=ingredients.find(i=>i.category===ingredientCategory)?.id;
    function renderIngredients() {
      const holder=$("ingredient-guide");if(!holder||!ingredients.length)return;
      const available=ingredients.filter(i=>i.category===ingredientCategory);
      if(!available.some(i=>i.id===ingredientId))ingredientId=available[0]?.id;
      const item=available.find(i=>i.id===ingredientId);
      holder.innerHTML='<h3>원료 도감</h3><p class="note">품종·종류별 특성과 적용 가능한 스타일을 살펴봅니다. 실제 제품의 사용 원료를 뜻하지 않습니다.</p>'+
        '<div class="ingredient-tabs" aria-label="원료 종류">'+Object.entries(ingredientCategories).map(([id,label])=>'<button type="button" data-ingredient-category="'+id+'" aria-pressed="'+(id===ingredientCategory)+'">'+label+' <small>'+ingredients.filter(x=>x.category===id).length+'</small></button>').join("")+'</div>'+
        '<div class="ingredient-layout"><div class="ingredient-list">'+available.map(i=>'<button type="button" class="ingredient-item" data-ingredient="'+esc(i.id)+'" aria-pressed="'+(i.id===ingredientId)+'"><strong>'+esc(i.name)+'</strong><small>'+esc(i.en)+'</small><span>'+esc(i.flavors.join(" · "))+'</span></button>').join("")+'</div>'+
        '<article class="ingredient-detail"><small>'+esc(item.origin)+'</small><h4>'+esc(item.name)+'</h4><span class="product-example-en">'+esc(item.en)+'</span><p>'+esc(item.text)+'</p>'+
        '<h5>풍미·공정 특성</h5><div class="insight-actions">'+item.flavors.map(f=>'<span class="ingredient-flavor">'+esc(f)+'</span>').join("")+'</div>'+
        '<h5>관련 스타일 예시</h5><div class="insight-actions">'+item.styles.map(id=>styleButton(id,byId[id].name)).join("")+'</div>'+
        '<h5>형성 원리</h5><div class="insight-actions">'+item.paths.map(id=>'<button class="insight-chip" type="button" data-path-jump="'+esc(id)+'">'+esc(paths.find(p=>p.id===id)?.title||id)+'</button>').join("")+'</div>'+
        '<div class="context-sources">'+sources(item.sources)+'</div><p class="metric-note">확인일 '+esc(item.checked)+'</p></article></div>';
      holder.querySelectorAll("[data-ingredient-category]").forEach(btn=>btn.onclick=()=>{ingredientCategory=btn.dataset.ingredientCategory;renderIngredients();holder.querySelector('[data-ingredient-category="'+ingredientCategory+'"]')?.focus();});
      holder.querySelectorAll("[data-ingredient]").forEach(btn=>btn.onclick=()=>{ingredientId=btn.dataset.ingredient;renderIngredients();holder.querySelector('[data-ingredient="'+ingredientId+'"]')?.focus();});
    }
    function renderPath() {
      const holder=$("flavor-guide"), p=paths.find(x=>x.id===pathId);
      if (!holder || !p) return;
      holder.innerHTML='<label class="insight-label">관계 선택<select id="path-selector">'+paths.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===pathId?' selected':'')+'>'+esc(x.title)+'</option>').join("")+'</select></label>'+
        '<div class="flow-diagram flavor-flow">'+p.nodes.map((n,i)=>'<button type="button" data-path-node="'+i+'" aria-pressed="'+(i===pathNode)+'" class="flow-node"><small>'+esc(n[0])+'</small><strong>'+esc(n[1])+'</strong></button>').join("")+
        '<div class="flow-node flow-outcome"><small>관련 스타일</small><strong>'+p.styles.length+'개</strong></div></div>'+
        '<div class="insight-detail"><strong>'+esc(p.nodes[pathNode][1])+'</strong><p>'+esc(p.nodes[pathNode][2])+'</p><div class="context-sources">'+sources(p.sources)+'</div>'+
        '<div class="insight-actions">'+p.styles.map(id=>styleButton(id,byId[id].name)).join("")+'</div></div>';
      holder.querySelector("select").onchange=e=>{pathId=e.target.value;pathNode=0;renderPath();};
      holder.querySelectorAll("[data-path-node]").forEach(button=>button.onclick=()=>{pathNode=Number(button.dataset.pathNode);renderPath();holder.querySelector('[data-path-node="'+pathNode+'"]')?.focus();});
    }
    function showPath(id) {
      if (!paths.some(p=>p.id===id)) return;
      pathId=id;pathNode=0;renderPath();closeDrawer();$("relationships").scrollIntoView({block:"start"});
    }
    function renderProcess() {
      const holder=$("process-guide"), p=process[step];
      if(!holder||!p)return;
      holder.innerHTML='<div class="flow-diagram process-flow">'+process.map((item,i)=>'<button type="button" class="flow-node" data-process-step="'+i+'" aria-pressed="'+(i===step)+'"><small>'+String(i+1).padStart(2,"0")+'</small><strong>'+esc(item.title)+'</strong><span>'+esc(item.short||"")+'</span></button>').join("")+'</div>'+
        '<div class="insight-detail"><strong>'+esc(p.title)+'</strong><p>'+esc(p.text)+'</p><div class="context-sources">'+sourceLink(p.source)+'</div><div class="insight-actions">'+(p.paths||[]).map(id=>'<button type="button" class="insight-chip" data-path-jump="'+esc(id)+'">'+esc(paths.find(x=>x.id===id)?.title||id)+'</button>').join("")+'</div></div>';
      holder.querySelectorAll("[data-process-step]").forEach(button=>button.onclick=()=>{step=Number(button.dataset.processStep);renderProcess();holder.querySelector('[data-process-step="'+step+'"]')?.focus();});
    }
    function renderTimeline() {
      const holder=$("history-guide");if(!holder)return;
      const filtered=events.filter(e=>!eventType||e.type===eventType);
      if(!filtered.some(e=>e.id===eventId))eventId=filtered[0]?.id;
      const event=filtered.find(e=>e.id===eventId);
      const relation=data.historyRelations?.find(r=>r.id===eventId);
      const related=relation?styles.filter(s=>relatedTo(s,relation)):[];
      holder.innerHTML='<label class="insight-label">사건 유형<select id="history-filter"><option value="">전체</option>'+[...new Set(events.map(e=>e.type).filter(Boolean))].map(t=>'<option'+(t===eventType?' selected':'')+'>'+esc(t)+'</option>').join("")+'</select></label>'+
        '<div class="timeline-layout"><div class="timeline-list">'+filtered.map(e=>'<button type="button" class="timeline-item" data-event-id="'+esc(e.id)+'" aria-pressed="'+(e.id===eventId)+'"><small>'+esc(e.date)+'</small><strong>'+esc(e.title)+'</strong></button>').join("")+'</div>'+
        (event?'<article class="insight-detail event-detail"><span class="pill">'+esc(event.type)+'</span><span class="pill">'+esc(event.certainty)+'</span><h4>'+esc(event.title)+'</h4><p>'+esc(event.text)+'</p>'+(event.note?'<p class="metric-note">'+esc(event.note)+'</p>':'')+
        '<div class="context-sources">'+sourceLink(event.source)+'</div>'+
        (relation?.all?'<p class="metric-note">전체 스타일의 배경 사건이며 직접 기원을 입증하지 않습니다.</p>':related.length?'<h5>'+esc(relation.relation)+'</h5><div class="insight-actions">'+related.map(s=>styleButton(s.id,s.name)).join("")+'</div>':'')+'</article>':'<p class="empty">사건이 없습니다.</p>')+'</div>';
      holder.querySelector("select").onchange=e=>{eventType=e.target.value;renderTimeline();};
      holder.querySelectorAll("[data-event-id]").forEach(button=>button.onclick=()=>{
        const top=holder.querySelector(".timeline-list").scrollTop;eventId=button.dataset.eventId;renderTimeline();
        const list=holder.querySelector(".timeline-list");list.scrollTop=top;[...list.querySelectorAll("[data-event-id]")].find(b=>b.dataset.eventId===eventId)?.focus({preventScroll:true});
      });
    }
    const dimensions=[["abv","알코올 도수","%"],["ibu","쓴맛 지표"," IBU"],["srm","색도"," SRM"]];
    const maxima=Object.fromEntries(dimensions.map(([key])=>[key,Math.max(1,...Object.values(data.measurements||{}).map(m=>m[key]?.[1]||0))]));
    function renderComparison() {
      const holder=$("comparison-guide");if(!holder)return;
      holder.innerHTML='<div class="compare-selects">'+compareIds.map((id,i)=>'<label class="insight-label">스타일 '+(i+1)+'<select data-compare-slot="'+i+'" aria-label="비교 스타일 '+(i+1)+'">'+data.groups.map(group=>'<optgroup label="'+esc(group.name)+'">'+styles.filter(s=>s.group.id===group.id).map(s=>'<option value="'+esc(s.id)+'"'+(s.id===id?' selected':'')+(compareIds.includes(s.id)&&id!==s.id?' disabled':'')+'>'+esc(s.name)+'</option>').join("")+'</optgroup>').join("")+'</select></label>').join("")+'</div>'+
        '<div class="comparison-charts">'+dimensions.map(([key,label,unit])=>'<section class="compare-metric"><div class="compare-metric-title"><strong>'+label+'</strong><small>0 – '+maxima[key]+unit+'</small></div>'+compareIds.map((id,i)=>{
          const values=data.measurements?.[id]?.[key],s=byId[id];
          return '<div class="comparison-row"><span>'+esc(s.name)+'</span><div class="range-track" aria-hidden="true">'+(values?'<i class="range-segment range-'+i+'" style="left:'+(values[0]/maxima[key]*100)+'%;width:'+((values[1]-values[0])/maxima[key]*100)+'%"></i>':'')+'</div><b>'+esc(range(values,unit))+'</b></div>';
        }).join("")+'</section>').join("")+'</div>'+
        '<p class="metric-note">막대는 최소~최대 범위이며 평균이나 실측값이 아닙니다. IBU 수치와 감각적 쓴맛은 동일하지 않으며 SRM은 광학 색도입니다.</p>'+
        '<div class="compare-cards">'+compareIds.map(id=>{const s=byId[id],m=data.measurements?.[id];return '<article class="compare-card"><h4>'+esc(s.name)+'</h4><small>'+esc(s.en)+'</small><p>'+esc(s.flavor)+'</p><p class="metric-note">'+esc(m?rangeLabel(m):"별도 검증 범위 없음")+'</p><div class="context-sources">'+styleRef(data,id)+'</div>'+styleButton(id,"상세 보기")+
          '<h5>대표 제품 공개값</h5>'+productCards(data,id)+'</article>';}).join("")+'</div>';
      holder.querySelectorAll("[data-compare-slot]").forEach(select=>select.onchange=()=>{compareIds[Number(select.dataset.compareSlot)]=select.value;renderComparison();});
    }
    function addCompare(id) {
      if(!byId[id])return;
      if(!compareIds.includes(id))compareIds[compareIds.length-1]=id;
      renderComparison();closeDrawer();$("compare").scrollIntoView({block:"start"});
    }
    // Delegate jumps so detail drawers and re-rendered visualizations share navigation.
    document.addEventListener("click",e=>{
      const target=e.target.closest("[data-jump-style],[data-path-jump],[data-compare-style],[data-relation-style]");
      if(!target)return;
      if(target.dataset.jumpStyle)openStyle(target.dataset.jumpStyle);
      else if(target.dataset.pathJump)showPath(target.dataset.pathJump);
      else if(target.dataset.compareStyle)addCompare(target.dataset.compareStyle);
      else if(relationIds.has(target.dataset.relationStyle)){relationId=target.dataset.relationStyle;renderRelations();const holder=$("style-relations-guide");const node=holder.querySelector('[data-relation-style="'+relationId+'"]');(node||holder.querySelector("select"))?.focus();}
    });
    $("quality-guide").innerHTML=(data.quality||[]).map(q=>'<details class="quality-card"><summary>'+esc(q.title)+'</summary><p>'+esc(q.text)+'</p><div class="context-sources">'+sources(q.sources)+'</div></details>').join("");
    renderProcess();renderTimeline();renderPath();renderIngredients();renderRelations();renderComparison();
  }
  return {mount,detail,sourceLink,sources,styleRef,relationGraph};
})();

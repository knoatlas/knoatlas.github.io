/* Product catalogue: one canonical registry, no separate style taxonomy. */
window.BeerProducts = (() => {
  const data=window.ATLAS_DATA.beer;
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const styles=Object.fromEntries(data.groups.flatMap(g=>g.styles.map(([id,name,en])=>[id,{id,name,en,group:g.id,groupName:g.name,family:data.familyOverrides?.[id]||g.family}])));
  const families=Object.fromEntries(data.families.map(f=>[f.id,f.label]));
  const products=data.products.filter(p=>p.domestic).map(p=>({...p,classification:styles[p.style]}));
  const normalize=v=>String(v??"").normalize("NFKC").toLowerCase().replace(/ß/g,"ss").trim();
  const sorted=items=>[...items].sort((a,b)=>a.ko.localeCompare(b.ko,"ko"));
  const statusLabel=p=>p.domestic.status==="ending"?"기존 공급 종료 예정":"유통 자료 확인";
  const supplyLabel=p=>p.domestic.supplyType==="domestic"?"국내 생산":"수입";
  const show=(v,suffix="")=>v==null||v===""?"미확인":String(v)+suffix;
  function filter(criteria={}) {
    const query=normalize(criteria.q),words=query.split(/\s+/).filter(Boolean);
    return sorted(products.filter(p=>{
      const c=p.classification, haystack=normalize([p.ko,p.name,p.region,p.brandCountry,c.name,c.en,c.groupName,families[c.family]].join(" "));
      return (!criteria.country||p.region===criteria.country)&&(!criteria.group||c.group===criteria.group)&&
        (!criteria.style||p.style===criteria.style)&&(!criteria.status||p.domestic.status===criteria.status)&&
        (!criteria.supply||p.domestic.supplyType===criteria.supply)&&
        (words.every(word=>haystack.includes(word))||haystack.replace(/\s+/g,"").includes(query.replace(/\s+/g,"")));
    }));
  }
  function group(items,mode="group") {
    if(mode==="all")return [{key:"all",label:"전체 제품",items}];
    const groups=new Map();
    for(const p of items) {
      const c=p.classification;
      const [key,label]=mode==="country"?[p.region,p.region]:mode==="style"?[p.style,c.name]:[c.group,c.groupName];
      if(!groups.has(key))groups.set(key,{key,label,items:[]});
      groups.get(key).items.push(p);
    }
    const order=data.groups.map(g=>g.id);
    return [...groups.values()].sort((a,b)=>mode==="group"?order.indexOf(a.key)-order.indexOf(b.key):a.label.localeCompare(b.label,"ko"));
  }
  function picture(p,detail=false) {
    return '<div class="product-picture'+(detail?' product-picture-large':'')+'">'+
      '<span class="picture-fallback">'+(p.image?'이미지를 불러올 수 없음':'이미지 미확인')+'</span>'+
      (p.image?'<img src="'+esc(p.image.url)+'" alt="'+esc(p.ko+' 제품 이미지')+'" '+(detail?'fetchpriority="high"':'loading="lazy"')+' decoding="async" referrerpolicy="no-referrer">':'')+
      (p.image?.reference?'<span class="picture-caption">참고 이미지</span>':'')+'</div>';
  }
  function badges(p) {
    return '<span class="product-tag country">'+esc(p.region)+'</span>'+(p.domestic.supplyType==="domestic"?'<span class="product-tag">국내 생산</span>':'')+'<span class="product-tag">'+esc(p.classification.groupName)+'</span><span class="product-tag style">'+esc(p.classification.name)+(p.styleScope==="related"?" · 관련":"")+'</span>';
  }
  function card(p,selected=false,full=false) {
    return '<article class="catalog-card"><a class="catalog-card-link" href="#'+esc(p.id)+'" data-open-product="'+esc(p.id)+'">'+picture(p)+
      '<div class="card-info"><div class="card-name"><h3>'+esc(p.ko)+'</h3><span class="product-en">'+esc(p.name)+'</span></div>'+
      '<div class="card-tags">'+badges(p)+'</div><div class="card-bottom"><strong>'+esc(show(p.abv,"%"))+'</strong>'+
      (p.domestic.status==="ending"?'<span class="market-status ending">공급 종료 예정</span>':'<span class="card-arrow" aria-hidden="true">↗</span>')+'</div></div></a><button type="button" class="compare-pick" data-compare-product="'+esc(p.id)+'" aria-label="'+esc(p.ko+(selected?' 비교 선택 해제':' 비교에 추가'))+'" aria-pressed="'+selected+'"'+(full&&!selected?' disabled':'')+'>'+(selected?'✓ 비교 선택됨':'+ 비교에 추가')+'</button></article>';
  }
  const src=(id,label)=>{const s=window.ATLAS.sources[id];return s?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(label||s.name)+' ↗</a>':'';};
  const fact=(label,value)=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>';
  function detail(p,selected=false,full=false) {
    const d=p.domestic,c=p.classification;
    const metrics=[["ABV · 도수",p.abv,"%"],["IBU · 쓴맛",p.ibu,""],["SRM · 색도",p.srm,""],["EBC · 색도",p.ebc,""],["EBU · 쓴맛",p.ebu,""]];
    const used=[...new Set([d.source,p.source,...d.sources])];
    const specs='<section class="product-specs"><h2>제품 사양</h2><div class="spec-metrics">'+metrics.map(([label,value,unit])=>'<div'+(value==null?' class="unknown"':'')+'><small>'+esc(label)+'</small><strong>'+esc(show(value,unit))+'</strong></div>').join("")+'</div>'+
      '<p class="note">수치 출처: '+esc(p.market)+' · '+esc(p.checked)+'. SRM·EBC 및 IBU·EBU는 구분해 표시하며, 스타일 평균으로 채우지 않습니다.</p>'+
      '<dl class="product-facts">'+fact("생산국",p.region)+(p.brandCountry?fact("브랜드 국가",p.brandCountry):"")+fact("국내 확인 규격",d.volumeMl==null?(d.package||"미확인"):d.volumeMl+" mL"+(d.package?" · "+d.package:" · 용기 미확인"))+
      (p.originalWort?fact("초기 맥즙 농도",p.originalWort):"")+fact("양조 계열",families[c.family])+fact("분류",c.groupName)+fact("스타일",c.name+(p.styleScope==="related"?" (관련 분류)":""))+
      fact("제조사",show(p.producer))+fact("유통 구분",supplyLabel(p))+(d.supplyType==="domestic"?"":fact("수입사",show(d.importer)))+fact("유통 상태",statusLabel(p))+
      (d.endDate?fact("기존 공급 종료 예정일",d.endDate):"")+fact("국내 자료 확인일",d.checked)+'</dl>'+
      (p.styleNote?'<p class="note">'+esc(p.styleNote)+'</p>':'')+(d.note?'<p class="note">'+esc(d.note)+'</p>':'')+
      '<a class="insight-chip product-style-link" href="index.html#style/'+esc(p.style)+'">스타일 아틀라스에서 탐색 ↗</a> <a class="text-link" href="products.html?style='+esc(p.style)+'">같은 스타일 제품 보기</a></section>';
    const evidence='<section class="product-evidence"><h2>자료와 출처</h2><ul>'+used.map(id=>{const s=window.ATLAS.sources[id];return '<li>'+src(id)+'<small>'+esc([id===d.source?"국내 유통 근거":id===p.source?"제품 수치·특성":"추가 근거",s.kind,s.checked,s.linkReview?("링크 점검 "+s.linkReview.date+" · "+({opened:"페이지 응답 확인",limited:"내용 확인 제한",unavailable:"접근 오류 · 재확인 필요"}[s.linkReview.status]||"")):""].filter(Boolean).join(" · "))+'</small></li>';}).join("")+
      (p.image?'<li><a href="'+esc(p.image.creditUrl)+'" target="_blank" rel="noopener noreferrer">이미지 출처 · '+esc(p.image.creditName)+' ↗</a><small>'+esc(p.image.reference?"포장·규격이 다를 수 있는 참고 사진":"제품 이미지 자료")+' · '+esc(p.image.checked)+'</small></li>':'')+'</ul></section>';
    const description='<section class="product-description"><h2>원료 · 풍미 · 설명</h2><dl class="product-facts">'+fact("공개 원료",show(p.ingredients))+fact("풍미",show(p.flavor))+'</dl>'+
      (p.description?'<p>'+esc(p.description)+'</p>':'')+'<p class="note">제품 자료에서 확인한 정보만 나타냅니다. 일반적인 스타일 풍미는 스타일 아틀라스에서 별도로 확인할 수 있습니다.</p></section>';
    return '<button type="button" id="back-to-catalog" class="back-to-catalog">← 제품 목록</button><div class="product-detail-card"><div class="product-detail-heading"><h1 tabindex="-1" id="product-detail-title">'+esc(p.ko)+'</h1><p class="product-en">'+esc(p.name)+'</p><div class="card-tags">'+badges(p)+'</div><button class="compare-pick detail-compare-pick" type="button" data-compare-product="'+esc(p.id)+'" aria-label="'+esc(p.ko+(selected?' 비교 선택 해제':' 비교에 추가'))+'" aria-pressed="'+selected+'"'+(full&&!selected?' disabled':'')+'>'+(selected?'✓ 비교 선택됨':'+ 비교에 추가')+'</button></div><div class="product-detail-top"><div class="product-photo-panel">'+picture(p,true)+(p.image?'<p class="note">이미지: '+esc(p.image.creditName)+(p.image.reference?" · 국내 확인 규격과 다를 수 있음":"")+'</p>':'')+'</div>'+specs+'</div>'+evidence+description+'</div>';
  }
  const maxCompare=4;
  function selection(ids) {
    return [...new Set(ids)].filter(id=>products.some(p=>p.id===id)).slice(0,maxCompare);
  }
  function comparison(ids,expanded=false) {
    const chosen=selection(ids).map(id=>products.find(p=>p.id===id));
    const metrics=[["ABV · 도수","abv","%"],["IBU · 쓴맛","ibu",""],["SRM · 색도","srm",""],["EBU · 쓴맛","ebu",""],["EBC · 색도","ebc",""]];
    const rows=[
      ...metrics.map(([label,key,unit])=>[label,p=>{
        const v=p[key],maximum=Math.max(1,...chosen.map(x=>x[key]??0));
        return v==null?'미확인':'<strong>'+esc(show(v,unit))+'</strong><div class="product-meter" aria-hidden="true"><i style="width:'+(v/maximum*100)+'%"></i></div>';
      }]),
      ["생산국",p=>esc(p.region)],["유통 구분",p=>esc(supplyLabel(p))],
      ["양조 계열",p=>esc(families[p.classification.family])],["스타일",p=>'<a href="index.html#style/'+esc(p.style)+'">'+esc(p.classification.name)+(p.styleScope==="related"?" (관련)":"")+'</a>'],
      ["국내 확인 규격",p=>esc(show(p.domestic.volumeMl," mL")+(p.domestic.package?" · "+p.domestic.package:""))],
      ["유통 상태",p=>esc(statusLabel(p))],["공개 원료",p=>esc(show(p.ingredients))],["공개 풍미",p=>esc(show(p.flavor))],
      ["수치·특성 출처",p=>src(p.source,p.market)+'<small>'+esc(p.checked)+'</small>']
    ];
    return '<div class="product-compare-toolbar"><div><h2>제품 비교 <span>'+chosen.length+' / '+maxCompare+'</span></h2><p class="note">2~4개 제품을 선택해 비교하세요.</p></div><div class="product-compare-actions"><button type="button" data-compare-action="toggle" aria-expanded="'+Boolean(expanded&&chosen.length>=2)+'" '+(chosen.length<2?'disabled':'')+'>'+(expanded?'비교 접기':'비교 열기')+'</button><button type="button" data-compare-action="clear" '+(!chosen.length?'disabled':'')+'>선택 해제</button></div></div>'+
      (chosen.length?'<div class="product-compare-selected">'+chosen.map(p=>'<button type="button" data-compare-product="'+esc(p.id)+'" aria-label="'+esc(p.ko)+' 비교 선택 해제">'+esc(p.ko)+' ×</button>').join("")+'</div>':'')+
      (expanded&&chosen.length>=2?'<div class="product-compare-scroll" tabindex="0" aria-label="제품 비교표"><table class="product-compare-table" style="min-width:'+(132+chosen.length*165)+'px"><caption class="sr-only">선택 제품 공개 사양 비교</caption><thead><tr><th scope="col">항목</th>'+chosen.map(p=>'<th scope="col">'+picture(p)+'<a href="#'+esc(p.id)+'">'+esc(p.ko)+'</a><small>'+esc(p.name)+'</small></th>').join("")+'</tr></thead><tbody>'+
      rows.map(([label,fn])=>'<tr><th scope="row">'+esc(label)+'</th>'+chosen.map(p=>'<td>'+fn(p)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div><p class="note">막대는 선택한 제품의 동일 단위 중 최댓값 대비 비율입니다. 수치가 없는 제품은 미확인으로 표시하고, IBU·EBU와 SRM·EBC는 각각 분리합니다. 스타일 기준값을 제품 수치로 대체하지 않습니다.</p>':'');
  }
  function bindPictures(el) {
    el.querySelectorAll(".product-picture img").forEach(img=>{
      const failed=()=>{img.hidden=true;img.parentElement.classList.add("image-failed");};
      img.addEventListener("error",failed,{once:true});
      if(img.complete&&!img.naturalWidth)failed();
    });
  }
  function mount() {
    const $=id=>document.getElementById(id), list=$("catalog-view"), panel=$("product-detail-view");
    const inputs={q:$("product-search"),country:$("country-filter"),supply:$("supply-filter"),group:$("group-filter"),style:$("style-filter"),status:$("status-filter"),by:$("group-by")};
    const distinct=values=>[...new Set(values)].sort((a,b)=>a.localeCompare(b,"ko"));
    const options=(select,choices)=>{const first=select.options[0].outerHTML;select.innerHTML=first+choices.map(([id,label])=>'<option value="'+esc(id)+'">'+esc(label)+'</option>').join("");};
    options(inputs.country,distinct(products.map(p=>p.region)).map(x=>[x,x]));
    options(inputs.group,data.groups.filter(g=>products.some(p=>p.classification.group===g.id)).map(g=>[g.id,g.name]));
    function styleOptions() {
      const prior=inputs.style.value;
      const available=products.filter(p=>!inputs.group.value||p.classification.group===inputs.group.value);
      options(inputs.style,distinct(available.map(p=>p.style)).map(id=>[id,styles[id].name]).sort((a,b)=>a[1].localeCompare(b[1],"ko")));
      inputs.style.value=available.some(p=>p.style===prior)?prior:"";
    }
    const query=new URLSearchParams(location.search);
    let compareIds=selection((query.get("compare")||"").split(",")),compareOpen=compareIds.length>=2;
    for(const key of ["q","country","supply","group","status","by"])if(query.has(key))inputs[key].value=query.get(key);
    if(!inputs.by.value)inputs.by.value="group";
    styleOptions();if(query.has("style"))inputs.style.value=query.get("style");
    const states=()=>Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value]));
    function updateUrl() {
      const url=new URL(location.href);
      for(const [key,value] of Object.entries(states())){if(value&&(key!=="by"||value!=="group"))url.searchParams.set(key,value);else url.searchParams.delete(key);}
      if(compareIds.length)url.searchParams.set("compare",compareIds.join(","));else url.searchParams.delete("compare");
      history.replaceState(history.state,"",url);
    }
    $("catalog-stats").innerHTML='<div><strong>'+products.length+'</strong><span>제품</span></div><div><strong>'+new Set(products.map(p=>p.region)).size+'</strong><span>생산국</span></div><div><strong>'+new Set(products.map(p=>p.style)).size+'</strong><span>스타일</span></div><div><strong>'+esc(products[0]?.domestic.checked||"")+'</strong><span>자료 확인 기준</span></div>';
    let lastCard=null,scroll=0,activeRoute=null;
    function renderList() {
      const f=states(),items=filter(f);
      $("product-count").innerHTML='<strong>'+items.length+'</strong> / '+products.length+'개 제품';
      $("catalog-results").innerHTML=items.length?group(items,f.by).map(g=>'<section class="catalog-group"><div class="catalog-group-title"><h2>'+esc(g.label)+'</h2><span class="count">'+g.items.length+'개</span></div><div class="catalog-grid">'+g.items.map(p=>card(p,compareIds.includes(p.id),compareIds.length>=maxCompare)).join("")+'</div></section>').join(""):'<div class="catalog-empty"><h2>일치하는 제품이 없습니다.</h2><p>검색어나 필터를 변경해 보세요.</p></div>';
      bindPictures($("catalog-results"));
      bindCompare($("catalog-results"));renderCompare();
    }
    function bindCompare(container) {
      container.querySelectorAll("[data-compare-product]").forEach(button=>button.onclick=()=>{
        const id=button.dataset.compareProduct;
        compareIds=compareIds.includes(id)?compareIds.filter(x=>x!==id):selection([...compareIds,id]);
        if(compareIds.length<2)compareOpen=false;
        updateUrl();renderList();
        if(!panel.hidden){refreshDetailComparison();panel.querySelectorAll("[data-compare-product]")[0]?.focus({preventScroll:true});}
        else {
          const btn=[...$("catalog-results").querySelectorAll("[data-compare-product]")].find(x=>x.dataset.compareProduct===id);btn?.focus({preventScroll:true});
        }
      });
    }
    function refreshDetailComparison(){
      if(panel.hidden)return;
      const p=products.find(x=>x.id===activeRoute);
      if(p){panel.innerHTML=detail(p,compareIds.includes(p.id),compareIds.length>=maxCompare);bindPictures(panel);bindCompare(panel);bindBack();}
    }
    function renderCompare(){
      const holder=$("product-comparison");if(!holder)return;
      holder.hidden=!compareIds.length;
      holder.classList?.toggle("compare-expanded",compareOpen&&compareIds.length>=2);
      holder.innerHTML=comparison(compareIds,compareOpen);
      bindCompare(holder);bindPictures(holder);
      holder.querySelectorAll("[data-compare-action]").forEach(btn=>btn.onclick=()=>{
        const action=btn.dataset.compareAction;
        if(action==="clear"){
          compareIds=[];compareOpen=false;updateUrl();renderList();refreshDetailComparison();
          (panel.hidden?inputs.q:panel.querySelectorAll("[data-compare-product]")[0])?.focus({preventScroll:true});
          return;
        }
        else {compareOpen=!compareOpen;renderCompare();}
        [...holder.querySelectorAll("[data-compare-action]")].find(x=>x.dataset.compareAction===action)?.focus();
      });
    }
    function bindBack(){
      $("back-to-catalog").onclick=()=>{if(history.state?.catalogDetail)history.back();else{history.replaceState(null,"",location.pathname+location.search);showRoute();}};
    }
    function showRoute() {
      let id="";try{id=decodeURIComponent(location.hash.slice(1));}catch{}
      if(activeRoute===id)return;
      activeRoute=id;
      const p=products.find(x=>x.id===id),wasList=!list.hidden;
      if(id){
        if(wasList)scroll=window.scrollY;
        list.hidden=true;panel.hidden=false;panel.innerHTML=p?detail(p,compareIds.includes(p.id),compareIds.length>=maxCompare):'<button type="button" id="back-to-catalog" class="back-to-catalog">← 제품 목록</button><div class="catalog-empty"><h2>제품을 찾을 수 없습니다.</h2><p>국내 유통 제품 목록에서 다시 선택해 주세요.</p></div>';
        bindPictures(panel);bindCompare(panel);document.title=(p?p.ko:"제품 상세")+" · KnoAtlas";window.scrollTo(0,0);
        $("product-detail-title")?.focus({preventScroll:true});
        bindBack();
      }else{
        panel.hidden=true;list.hidden=false;document.title="KnoAtlas · 국내 유통 맥주";if(!wasList){updateUrl();window.scrollTo(0,scroll);const id=lastCard?.dataset?.openProduct;const target=id?[...$("catalog-results").querySelectorAll("[data-open-product]")].find(a=>a.dataset.openProduct===id):lastCard;target?.focus({preventScroll:true});lastCard=null;}
      }
    }
    $("catalog-results").addEventListener("click",e=>{
      const link=e.target.closest("[data-open-product]");
      if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.button!=null&&e.button!==0))return;
      e.preventDefault();lastCard=link;history.pushState({catalogDetail:true},"",link.getAttribute("href"));showRoute();
    });
    for(const [key,input] of Object.entries(inputs))input.addEventListener(key==="q"?"input":"change",()=>{if(key==="group")styleOptions();updateUrl();renderList();});
    $("reset-products").onclick=()=>{for(const [k,input] of Object.entries(inputs))input.value=k==="by"?"group":"";styleOptions();updateUrl();renderList();inputs.q.focus();};
    window.addEventListener("popstate",showRoute);window.addEventListener("hashchange",showRoute);
    renderList();showRoute();
  }
  return {products,styles,filter,group,card,detail,selection,comparison,mount};
})();
if(typeof document!=="undefined"&&document.getElementById("catalog-view"))window.BeerProducts.mount();

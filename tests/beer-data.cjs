/* Portable checks with small DOM doubles; not a rendered browser/layout test. */
const fs = typeof require === "function" ? require("node:fs") : null;
const vm = fs ? require("node:vm") : null;
const readText = path => fs ? fs.readFileSync(path, "utf8") : readFile(path);
const report = typeof print === "function" ? print : console.log;
globalThis.window = globalThis;
for (const path of ["data/atlas.js","data/beer.js","data/beer-image-cache.js","data/beer-products.js","assets/products.js","assets/world.js","assets/beer-insights.js","assets/explorer.js"]) {
  if (vm) vm.runInThisContext(readText(path), {filename:path});
  else load(path);
}
new Function(readText("assets/app.js"));
const markup=readText("index.html");
const scripts=[...markup.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
for(const path of scripts)new Function(readText(path));
if(scripts.indexOf("assets/beer-insights.js")>scripts.indexOf("assets/app.js")||!scripts.includes("assets/beer-insights.js"))throw new Error("Incorrect view script order");
const b=window.ATLAS_DATA.beer, registry=window.ATLAS.sources;
let checks=0;
function ok(condition,msg) {checks++;if(!condition)throw new Error(msg);}
function unique(items,label) {ok(new Set(items).size===items.length,"Duplicate "+label);}
const styles=b.groups.flatMap(group=>group.styles.map(([id,name,en,description,region,flavor])=>({id,name,en,description,region,flavor,group,family:b.familyOverrides?.[id]||group.family})));
const byId=Object.fromEntries(styles.map(s=>[s.id,s]));
const styleIds=new Set(styles.map(s=>s.id)), familyIds=new Set(b.families.map(f=>f.id)), groupIds=new Set(b.groups.map(g=>g.id));
const sourceIds=new Set([...b.sources,...Object.keys(window.ATLAS.productSources)]);
const ids=(items,set,label)=>{for(const id of items||[])ok(set.has(id),label+" invalid: "+id);};
const source=(id,label)=>ok(Boolean(registry[id]&&sourceIds.has(id)),label+" missing source: "+id);
function checkRefs(value,label) {
  if(!value||typeof value!=="object")return;
  if(Array.isArray(value)){value.forEach((v,i)=>checkRefs(v,label+"."+i));return;}
  for(const [k,v] of Object.entries(value)){
    if(k==="sources"&&Array.isArray(v))for(const id of v)source(id,label);
    else if(k==="source"&&typeof v==="string")source(v,label);
    else checkRefs(v,label+"."+k);
  }
}
unique(styles.map(s=>s.id),"style ID");
unique(b.groups.map(g=>g.id),"group ID");
unique(b.families.map(f=>f.id),"family ID");
unique(b.sources,"source list");
unique(b.products.map(p=>p.id),"product ID");
unique(b.guide.history.map(e=>e.id),"event ID");
unique(b.historyRelations.map(r=>r.id),"history relation ID");
unique(b.flavorPaths.map(p=>p.id),"path ID");
unique(b.guide.process.map(p=>p.id),"process ID");
for(const s of styles)ok(familyIds.has(s.family)&&s.name&&s.en&&s.description&&s.region&&s.flavor,"Incomplete style "+s.id);
for(const k of ["familyOverrides","ingredientTags","bjcpReferences","measurements","styleSources"])ids(Object.keys(b[k]||{}),styleIds,k);
ids(Object.keys(b.context.overrides||{}),styleIds,"context.overrides");
ids(Object.keys(b.context.groups||{}),groupIds,"context.groups");
ids(Object.values(b.familyOverrides||{}),familyIds,"familyOverrides values");
for(const [id,r] of Object.entries(b.bjcpReferences)){ok(r.code&&r.url.startsWith("https://"),"Invalid BJCP reference: "+id);}
for(const s of styles){
  const ref=b.bjcpReferences[s.id], m=b.measurements[s.id];
  ok(ref||b.styleSources[s.id]?.length,"Missing style evidence "+s.id);
  if(m){
    if(m.guideline){
      ok(m.guideline.name&&m.guideline.section&&m.guideline.url.startsWith("https://"),"Incomplete alternate guideline "+s.id);
    } else ok(ref&&ref.scope!=="related","Related source used as exact range "+s.id);
    for(const k of ["abv","ibu","srm"]){
      const r=m[k];ok(Array.isArray(r)&&r.length===2&&r.every(Number.isFinite)&&r[0]>=0&&r[0]<=r[1],s.id+" invalid "+k);
    }
    ok(m.abv[1]<=100,s.id+" invalid percentage");
  }
}
const pairKeys=[];
const relationTypes=new Set(["historical_adaptation","shared_tradition","style_variant","historical_influence","process_variant","ingredient_variant","similarity"]);
for(const r of b.styleRelations){
  ids([r.from,r.to,...r.refs],styleIds,"style relation");
  ok(r.from!==r.to&&relationTypes.has(r.type)&&r.label&&r.text&&r.refs.length,"Incomplete relation "+r.from);
  pairKeys.push([r.from,r.to].sort().join("|"));
  for(const id of r.refs)ok(b.bjcpReferences[id]||b.styleSources[id],"Relation evidence "+id);
}
unique(pairKeys,"style relation pair");
for(const [name,r] of Object.entries(b.regions)){
  ok(r.point.length===2&&r.point.every(Number.isFinite)&&Math.abs(r.point[0])<=180&&Math.abs(r.point[1])<=85,"Invalid coordinate "+name);
  ok(r.tradition&&r.text&&r.sources.length,"Incomplete region "+name);
  ids(r.related,styleIds,"region "+name);
  ok(styles.some(s=>AtlasViews.regionMatches(s,name,b.regions)),"Region has no style "+name);
}
unique(b.ingredients.map(i=>i.id),"ingredient IDs");
for(const i of b.ingredients){
  ok(["malt","hop","yeast","water"].includes(i.category)&&i.name&&i.en&&i.text&&i.flavors.length&&i.sources.length,"Incomplete ingredient "+i.id);
  ids(i.styles,styleIds,"ingredient style "+i.id);
  ids(i.paths,new Set(b.flavorPaths.map(p=>p.id)),"ingredient path "+i.id);
}
for(const s of styles){
  const g=BeerInsights.relationGraph(b,s.id);
  ok(g.nodes.includes(s.id)&&Object.keys(g.positions).length===g.nodes.length,"Graph missing node "+s.id);
  for(const e of g.edges)ok(g.positions[e.from]&&g.positions[e.to],"Graph missing endpoint");
}
const sample=["pilsner-urquell","guinness-draught","weihenstephan-wheat","cass-fresh","sierra-pale"];
ok(BeerProducts.selection([...sample,"invalid",sample[0]]).length===4,"Comparison max size");
ok(BeerProducts.selection(["invalid",sample[0],sample[0]]).length===1,"Comparison unique valid IDs");
const productComparison=BeerProducts.comparison(sample.slice(0,2),true);
ok(productComparison.includes("제품 비교")&&productComparison.includes("미확인")&&productComparison.includes("IBU")&&productComparison.includes("EBU")&&productComparison.includes("product-meter")&&!productComparison.includes("NaN"),"Product comparison metrics");
ok(!BeerProducts.comparison([sample[0]],true).includes("product-compare-table"),"One product comparison disabled");
const eventIds=new Set(b.guide.history.map(e=>e.id)), pathIds=new Set(b.flavorPaths.map(p=>p.id));
for(const e of b.guide.history)ok(e.title&&e.date&&e.type&&e.certainty&&e.text,"Incomplete event "+e.id);
for(const r of b.historyRelations){ids([r.id],eventIds,"history event");ids(r.styles,styleIds,"history style");ids(r.groups,groupIds,"history group");ids(r.families,familyIds,"history family");ok(r.relation&&(r.all||r.styles?.length||r.groups?.length||r.families?.length),"Empty history link "+r.id);}
ok(b.historyRelations.length===eventIds.size,"Unlinked event");
for(const p of b.flavorPaths){ok(p.title&&p.nodes.length===3&&p.nodes.every(n=>n.length===3&&n.every(Boolean))&&p.styles.length&&p.sources.length,"Incomplete path "+p.id);ids(p.styles,styleIds,"path "+p.id);unique(p.styles,"path styles "+p.id);}
for(const p of b.guide.process){ok(p.title&&p.short&&p.text,"Incomplete process "+p.id);ids(p.paths,pathIds,"process path "+p.id);}
for(const p of b.products){ids([p.style],styleIds,"product "+p.id);ok(/^\d{4}-\d{2}-\d{2}$/.test(p.checked)&&p.name&&p.market&&(p.domestic||p.flavor),"Incomplete product "+p.id);for(const k of ["abv","ibu","srm","ebu","ebc"])if(k in p)ok(p[k]===null||Number.isFinite(p[k])&&p[k]>=0,"Invalid product "+p.id+" "+k);}
checkRefs(b,"beer");
for(const [id,s] of Object.entries(window.ATLAS.productSources)){
  ok(s.name&&s.url.startsWith("https://")&&s.kind&&/^\d{4}-\d{2}-\d{2}$/.test(s.checked),"Incomplete product source "+id);
  ok(s.linkReview?.date==="2026-12-28"&&["opened","limited","unavailable"].includes(s.linkReview.status),"Invalid product link review "+id);
  ok(!b.sources.includes(id),"Product source duplicated in style research registry "+id);
}
const domestic=b.products.filter(p=>p.domestic);
function isHttps(value){
  if(typeof URL==="undefined")return /^https:\/\/[^/\s]+(?:\/[^\s]*)?$/.test(value);
  try{return new URL(value).protocol==="https:";}catch{return false;}
}
for(const p of domestic){
  const d=p.domestic;
  ok(p.ko&&p.region&&p.name&&/^[a-z0-9-]+$/.test(p.id),"Incomplete domestic product "+p.id);
  ok(["listed","ending"].includes(d.status)&&/^\d{4}-\d{2}-\d{2}$/.test(d.checked),"Invalid domestic evidence "+p.id);
  ok(["domestic","imported"].includes(d.supplyType),"Invalid supply type "+p.id);
  if(d.supplyType==="domestic")ok(p.region==="대한민국"&&p.producer&&!d.importer,"Invalid local producer "+p.id);
  ok(d.volumeMl===null||Number.isFinite(d.volumeMl)&&d.volumeMl>0,"Invalid package volume "+p.id);
  ok(d.status!=="ending"||/^\d{4}-\d{2}-\d{2}$/.test(d.endDate),"Missing end date "+p.id);
  ok(p.styleScope==="stated"||p.styleScope==="related"&&p.styleNote,"Missing style relationship scope "+p.id);
  ok(p.abv===null||p.abv<=100,"Invalid ABV "+p.id);
  ok(p.image&&isHttps(p.image.sourceUrl)&&isHttps(p.image.creditUrl)&&p.image.creditName,"Image URL or credit missing "+p.id);
  ok(/^assets\/beer-images\/[a-z0-9-]+\.(jpg|png|webp|gif)$/.test(p.image.url)&&p.image.url===window.BEER_IMAGE_CACHE[p.image.sourceUrl],"Local image mapping missing "+p.id);
  ok(fs?fs.statSync(p.image.url).isFile():Boolean(readFile(p.image.url,"binary")),"Local image missing "+p.id);
  const item=BeerProducts.products.find(x=>x.id===p.id);
  const card=BeerProducts.card(item),detail=BeerProducts.detail(item);
  ok(card.includes(p.ko)&&card.includes('href="#'+p.id+'"')&&card.includes("product-tag"),"Card information/link missing "+p.id);
  ok(detail.includes("index.html#style/"+p.style)&&detail.includes("제품 사양")&&detail.indexOf("제품 사양")<detail.indexOf("원료 · 풍미 · 설명"),"Detail information order or backlink missing "+p.id);
  ok(detail.includes(registry[d.source].url.replace(/&/g,"&amp;"))&&detail.includes(p.image.creditName.replace(/&/g,"&amp;")),"Detail provenance missing "+p.id);
  ok(!detail.includes("undefined")&&!detail.includes("NaN"),"Invalid detail markup "+p.id);
  const styleHTML=BeerInsights.detail(b,byId[p.style],byId);
  ok(styleHTML.includes("products.html?style="+p.style),"Missing style to product catalogue link "+p.id);
}
ok(Object.keys(window.BEER_IMAGE_CACHE).length===new Set(domestic.map(p=>p.image.sourceUrl)).size,"Unused or missing image cache keys");
if(fs){
  const referenced=new Set(domestic.map(p=>p.image.url));
  for(const filename of fs.readdirSync("assets/beer-images").filter(name=>/\.(jpg|png|webp|gif)$/.test(name))){
    ok(referenced.has("assets/beer-images/"+filename),"Unreferenced image "+filename);
  }
}
ok(BeerProducts.products.length===domestic.length,"Product catalogue includes unverified imports");
ok(BeerProducts.filter({q:"Lagunitas"}).some(p=>p.id==="lagunitas-ipa"),"English search");
ok(BeerProducts.filter({q:"라구니타스"}).some(p=>p.id==="lagunitas-ipa"),"Korean search");
ok(BeerProducts.filter({q:"필스너우르켈"}).some(p=>p.id==="pilsner-urquell"),"Korean spacing search");
ok(BeerProducts.filter({q:"Erdinger Weissbier"}).some(p=>p.id==="erdinger-weissbier"),"German name search");
ok(BeerProducts.filter({country:"베트남"}).length===5,"Vietnam catalogue");
ok(BeerProducts.filter({supply:"domestic"}).length>=9,"Korean production catalogue");
ok(BeerProducts.filter({country:"일본",supply:"imported"}).length>=7,"Japanese imports catalogue");
ok(BeerProducts.filter({q:"일본",supply:"domestic"}).some(p=>p.id==="kirin-ichiban-local"),"Licensed Japanese brand search");
ok(!BeerProducts.detail(BeerProducts.products.find(p=>p.id==="cass-fresh")).includes("수입사"),"Local beer must not show importer");
ok(BeerProducts.filter({country:"독일",group:"wheat"}).every(p=>p.region==="독일"&&p.classification.group==="wheat"),"Combined filters");
ok(BeerProducts.filter({style:"weissbier"}).length===domestic.filter(p=>p.style==="weissbier").length,"Style filter");
ok(BeerProducts.filter({status:"ending"}).length===domestic.filter(p=>p.domestic.status==="ending").length,"Status filter");
for(const mode of ["all","group","style","country"])ok(BeerProducts.group(BeerProducts.filter(),mode).flatMap(g=>g.items).length===domestic.length,"Grouping loses products "+mode);
const productHTML=readText("products.html"), productScripts=[...productHTML.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
for(const entries of [scripts,productScripts]){
  const cacheIndex=entries.indexOf("data/beer-image-cache.js");
  ok(cacheIndex>=0&&cacheIndex<entries.indexOf("data/beer-products.js"),"Incorrect image cache script order");
}
ok(productScripts.indexOf("data/beer-products.js")>productScripts.indexOf("data/beer.js")&&productScripts.indexOf("assets/products.js")>productScripts.indexOf("data/beer-products.js"),"Incorrect product script order");
for(const path of productScripts)new Function(readText(path));
ok(markup.includes('href="products.html"'),"Catalogue navigation missing");
for(const id of ["catalog-view","product-detail-view","product-search","country-filter","supply-filter","group-filter","style-filter","status-filter","group-by","catalog-results","reset-products","product-comparison"])ok(productHTML.includes('id="'+id+'"'),"Missing product HTML target "+id);
for(const refs of Object.values(b.styleSources))for(const id of refs)source(id,"style evidence");
for(const id of ["explore","results","detail","process-guide","history-guide","flavor-guide","style-relations-guide","quality-guide","comparison-guide","source-list"])ok(markup.includes('id="'+id+'"'),"Missing HTML target "+id);
const productDocsPath="Docs/주종별/맥주/09-국내-수입-제품.md";
let productDocs=null;try{productDocs=readText(productDocsPath);}catch{}
if(productDocs){
  for(const p of domestic)ok(productDocs.includes(p.ko+" ("+p.name+")"),"Missing local catalogue doc product "+p.id);
  for(const [id,s] of Object.entries(window.ATLAS.productSources))ok(productDocs.includes("**["+id+"]**")&&productDocs.includes(s.url),"Missing local catalogue source "+id);
}
const docsPath="Docs/09-출처와-검증.md";
let docs=null;try{docs=readText(docsPath);}catch{} // Private Docs directory is not required in a public checkout.
for(const id of b.sources){
  const s=registry[id];
  ok(s&&s.name&&s.url.startsWith("https://")&&s.docId,"Incomplete source "+id);
  if(s.checked)ok(/^\d{4}-\d{2}-\d{2}$/.test(s.checked),"Invalid checked date "+id);
  if(docs){
    const entry=docs.split("\n").find(line=>line.includes("**["+s.docId+"]**"));
    ok(entry,"Source missing in local docs "+id);
    if(id!=="bjcp")ok(entry.includes(s.url)||entry.replace("https://www.","https://").includes(s.url.replace("https://www.","https://")),"Source URL mismatch "+id);
  }
}
for(const s of styles){
  const html=BeerInsights.detail(b,s,byId);
  const measurement=b.measurements[s.id];
  ok(html.includes("스타일 지침 수치")&&!html.includes("undefined")&&!html.includes("NaN"),"Bad style HTML "+s.id);
  ok(!measurement?html.includes("별도 검증된 수치 범위 없음"):html.includes((measurement.guideline?.name||"BJCP 2021")+" · 스타일 범위"),"Wrong range display "+s.id);
  if(measurement?.guideline)ok(html.includes(measurement.guideline.url)&&html.includes(measurement.guideline.section),"Alternate guideline link missing "+s.id);
}
// Small DOM double: test tree and map node construction, not browser layout.
class Element {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.dataset={};this.innerHTML="";this.textContent="";this.listeners={};this.classList={toggle:()=>true};}
  append(...children){this.children.push(...children);}
  setAttribute(k,v){this.attrs[k]=String(v);}
  addEventListener(k,fn){this.listeners[k]=fn;}
}
const nodes=(el,pred)=>[...(pred(el)?[el]:[]),...el.children.flatMap(c=>nodes(c,pred))];
globalThis.document={createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag)};
const root=AtlasViews.graph(styles,b.families,b.groups,styles[0].id,new Set(),false,true);
ok(nodes(root,el=>el.attrs["data-style"]).length===styles.length,"Full tree loses styles");
const folded=AtlasViews.graph(styles,b.families,b.groups,styles[0].id,new Set(),false,false);
ok(nodes(folded,el=>el.attrs["data-style"]).length===0,"Folded tree shows styles");
const first=styles[0], expanded=AtlasViews.graph(styles,b.families,b.groups,first.id,new Set(["group:"+first.group.id+":"+first.family]),false,false);
ok(nodes(expanded,el=>el.attrs["data-style"]).length===styles.filter(s=>s.group===first.group&&s.family===first.family).length,"Group expansion failed");
const map=AtlasViews.map(styles,first.id,"대한민국",b.regions);
ok(nodes(map,el=>el.attrs["data-region"]).length===Object.keys(b.regions).length,"Map pin count");
ok(nodes(map,el=>el.className==="map-region-detail").length===1,"Region detail missing");
ok(nodes(map,el=>el.className==="cards-grid")[0].innerHTML.includes("관련 전통"),"Map context incorrectly presented as origin");
// View event logic: parse data attributes to give event handlers stable test inputs.
const holders={};
class Holder {
  constructor(){this.scrollTop=0;this._html="";this.controls={};}
  set innerHTML(html){this._html=html;this.controls={};}
  get innerHTML(){return this._html;}
  scrollIntoView(){}
  querySelectorAll(selector){
    if(this.controls[selector])return this.controls[selector];
    const attr=selector.match(/^\[(data-[a-z-]+)\]$/)?.[1];if(!attr)return [];
    const key=attr.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
    return this.controls[selector]=[...this._html.matchAll(new RegExp(attr+'="([^"]+)"','g'))].map(m=>({dataset:{[key]:m[1]},focus(){},value:""}));
  }
  querySelector(selector){
    if(selector==="select")return this.controls.select||=( {onchange:null,focus(){}} );
    if(selector===".timeline-list")return this;
    const match=selector.match(/^\[(data-[a-z-]+)="([^"]+)"\]$/);
    if(match)return this.querySelectorAll("["+match[1]+"]").find(el=>Object.values(el.dataset).includes(match[2]));
    return null;
  }
}
let click, jumped, closed=0;
document.getElementById=id=>holders[id]||=(new Holder());
document.addEventListener=(event,fn)=>{if(event==="click")click=fn;};
BeerInsights.mount({data:b,styles,byId,openStyle:id=>{jumped=id;},relatedTo:(s,r)=>Boolean(r.all||r.styles?.includes(s.id)||r.groups?.includes(s.group.id)||r.families?.includes(s.family)),closeDrawer:()=>closed++});
const process=holders["process-guide"];
ok(process.querySelectorAll("[data-process-step]").length===b.guide.process.length,"Process step count");
process.querySelectorAll("[data-process-step]")[1].onclick();ok(process.innerHTML.includes(b.guide.process[1].text),"Process selection");
const flavor=holders["flavor-guide"];
flavor.querySelector("select").onchange({target:{value:"water-ions"}});
flavor.querySelectorAll("[data-path-node]")[2].onclick();ok(flavor.innerHTML.includes(b.flavorPaths.find(p=>p.id==="water-ions").nodes[2][2]),"Flavor selection");
const timeline=holders["history-guide"];
timeline.querySelector("select").onchange({target:{value:"산업화"}});
ok(timeline.querySelectorAll("[data-event-id]").length===b.guide.history.filter(e=>e.type==="산업화").length,"Timeline filter");
timeline.querySelectorAll("[data-event-id]")[1].onclick();ok(timeline.innerHTML.includes("한국의 근대 맥주 산업"),"Timeline selection");
const compare=holders["comparison-guide"];
const slot=compare.querySelectorAll("[data-compare-slot]")[0];slot.value="umqombothi";slot.onchange();
ok(compare.innerHTML.includes("별도 검증 범위 없음")&&compare.innerHTML.includes("미확인")&&!compare.innerHTML.includes("NaN"),"Missing data comparison");
click({target:{closest:()=>({dataset:{compareStyle:"tripel"}})}});ok(compare.innerHTML.includes("Westmalle Tripel")&&closed===1,"Add comparison");
click({target:{closest:()=>({dataset:{jumpStyle:"gose"}})}});ok(jumped==="gose","Style navigation");
click({target:{closest:()=>({dataset:{pathJump:"smoke"}})}});ok(flavor.innerHTML.includes("훈연 맥아")&&closed===2,"Path navigation");
const ingredients=holders["ingredient-guide"];
ok(ingredients.innerHTML.includes("원료 도감")&&ingredients.innerHTML.includes("캐스케이드"),"Ingredient catalogue");
ingredients.querySelectorAll("[data-ingredient-category]").find(x=>x.dataset.ingredientCategory==="water").onclick();
ok(ingredients.innerHTML.includes("중탄산염"),"Ingredient category selection");
ingredients.querySelectorAll("[data-ingredient]").find(x=>x.dataset.ingredient==="bicarbonate").onclick();
ok(ingredients.innerHTML.includes("알칼리도"),"Ingredient detail selection");
const relationView=holders["style-relations-guide"];
ok(relationView.innerHTML.includes("아메리칸 IPA")&&relationView.innerHTML.includes("역사적 관계"),"Style relationship explorer");
click({target:{closest:()=>({dataset:{relationStyle:"german-pils"}})}});ok(relationView.innerHTML.includes("뉴질랜드 필스너"),"Follow style relationship");
// Product navigation with a minimal browser-history double (not a layout test).
class QueryDouble {
  constructor(q=""){this.entries=new Map(String(q).replace(/^\?/,"").split("&").filter(Boolean).map(v=>v.split("=").map(decodeURIComponent)));}
  get(k){return this.entries.get(k)??null;} has(k){return this.entries.has(k);}
  set(k,v){this.entries.set(k,v);} delete(k){this.entries.delete(k);}
  toString(){return [...this.entries].map(([k,v])=>encodeURIComponent(k)+"="+encodeURIComponent(v)).join("&");}
}
class URLDouble {
  constructor(url){const m=String(url).match(/^(https?:\/\/[^/]+)?([^?#]*)(\?[^#]*)?(#.*)?$/);this.origin=m[1]||"https://atlas.example";this.pathname=m[2];this.searchParams=new QueryDouble(m[3]);this.hash=m[4]||"";}
  get search(){const q=this.searchParams.toString();return q?"?"+q:"";}
  get href(){return this.origin+this.pathname+this.search+this.hash;}
}
globalThis.URL=URLDouble;globalThis.URLSearchParams=QueryDouble;
let current=new URLDouble("https://atlas.example/products.html?country="+encodeURIComponent("독일")+"&style=weissbier");
globalThis.location={get href(){return current.href;},get hash(){return current.hash;},get search(){return current.search;},get pathname(){return current.pathname;}};
const browserEvents={},stack=[];
globalThis.addEventListener=(event,fn)=>{browserEvents[event]=fn;};
globalThis.scrollY=0;globalThis.scrollTo=(_,y)=>{globalThis.scrollY=y;};
const setRoute=target=>{current=new URLDouble(typeof target==="string"?(target.startsWith("#")?current.origin+current.pathname+current.search+target:target):target.href);};
globalThis.history={state:null,replaceState(state,_,target){this.state=state;setRoute(target);},pushState(state,_,target){stack.push([this.state,current.href]);this.state=state;setRoute(target);},back(){const prev=stack.pop();if(!prev)return;this.state=prev[0];setRoute(prev[1]);browserEvents.popstate?.();browserEvents.hashchange?.();}};
class CatalogueControl{
  constructor(id){this.id=id;this.hidden=id==="product-detail-view";this.value=id==="group-by"?"group":"";this.innerHTML="";this.events={};this.classes=new Set();this.classList={toggle:(key,on)=>on?this.classes.add(key):this.classes.delete(key)};this.options=[{outerHTML:'<option value="">전체</option>'}];}
  addEventListener(k,fn){this.events[k]=fn;} querySelectorAll(selector){
    const attr=selector.match(/^\[(data-compare-[a-z]+)\]$/)?.[1];if(!attr)return [];
    if(this.queryHtml!==this.innerHTML){this.queryHtml=this.innerHTML;this.queryCache={};}
    if(this.queryCache[selector])return this.queryCache[selector];
    const key=attr.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
    return this.queryCache[selector]=[...this.innerHTML.matchAll(new RegExp(attr+'="([^"]+)"','g'))].map(m=>({dataset:{[key]:m[1]},focus(){}}));
  } focus(){this.focused=true;}
}
const controls={};document.getElementById=id=>controls[id]||=(new CatalogueControl(id));
BeerProducts.mount();
ok(controls["country-filter"].value==="독일"&&controls["style-filter"].value==="weissbier","Query restores catalogue filters");
ok(controls["catalog-results"].innerHTML.includes("weihenstephan-wheat")&&!controls["catalog-results"].innerHTML.includes("corona-extra"),"Catalogue initial filtered list");
const cardLink={getAttribute:()=>"#weihenstephan-wheat",focus(){this.focused=true;}};
globalThis.scrollY=321;controls["catalog-results"].events.click({target:{closest:()=>cardLink},button:0,preventDefault(){}});
ok(location.hash==="#weihenstephan-wheat"&&controls["catalog-view"].hidden&&!controls["product-detail-view"].hidden,"Catalogue opens detail route");
ok(controls["product-detail-view"].innerHTML.includes("바이엔슈테판 헤페바이스비어")&&document.title.includes("바이엔슈테판"),"Detail renders selected product");
controls["back-to-catalog"].onclick();
ok(location.hash===""&&!controls["catalog-view"].hidden&&controls["product-detail-view"].hidden&&scrollY===321&&cardLink.focused,"Return preserves filtered list and scroll");
controls["reset-products"].onclick();
ok(location.search===""&&controls["catalog-results"].innerHTML.includes("corona-extra"),"Reset clears persisted filters");
controls["product-search"].value="필스너우르켈";controls["product-search"].events.input();
ok(current.searchParams.get("q")==="필스너우르켈"&&controls["catalog-results"].innerHTML.includes("pilsner-urquell")&&!controls["catalog-results"].innerHTML.includes("corona-extra"),"Search updates query and list");
controls["reset-products"].onclick();
controls["supply-filter"].value="domestic";controls["supply-filter"].events.change();
ok(current.searchParams.get("supply")==="domestic"&&controls["catalog-results"].innerHTML.includes("cass-fresh")&&!controls["catalog-results"].innerHTML.includes("corona-extra"),"Supply filter updates query and list");
history.replaceState(null,"",current.origin+current.pathname+"#not-a-real-product");browserEvents.hashchange();
ok(controls["product-detail-view"].innerHTML.includes("제품을 찾을 수 없습니다"),"Unknown direct detail route");
controls["back-to-catalog"].onclick();ok(!controls["catalog-view"].hidden,"Unknown route returns to catalogue");
const compareDock=controls["product-comparison"];
controls["reset-products"].onclick();
ok(compareDock.hidden,"Comparison overlay is hidden without selections");
const pickProduct=id=>controls["catalog-results"].querySelectorAll("[data-compare-product]").find(b=>b.dataset.compareProduct===id).onclick();
pickProduct("corona-extra");
ok(!compareDock.hidden&&!compareDock.classes.has("compare-expanded")&&compareDock.innerHTML.includes("코로나 엑스트라"),"Selection shows compact comparison overlay");
pickProduct("cass-fresh");
compareDock.querySelectorAll("[data-compare-action]").find(b=>b.dataset.compareAction==="toggle").onclick();
ok(compareDock.classes.has("compare-expanded")&&compareDock.innerHTML.includes("product-compare-table"),"Comparison overlay expands");
compareDock.querySelectorAll("[data-compare-action]").find(b=>b.dataset.compareAction==="clear").onclick();
ok(compareDock.hidden&&!compareDock.classes.has("compare-expanded")&&!current.searchParams.has("compare"),"Clearing closes comparison overlay");
// Style explorer startup and explicit selection, using real graph rendering.
const explorerControls={};
const bodyClasses=new Set();
const viewButtons=["tree","directory","cards","map"].map(view=>({dataset:{view},setAttribute(){},addEventListener(k,fn){this[k]=fn;}}));
Element.prototype.prepend=function(child){this.children.unshift(child);};
class ExplorerControl extends CatalogueControl {
  append(){} prepend(){} scrollIntoView(){} insertBefore(){}
  setAttribute(){}
  querySelector(selector){return selector===".detail-body"?this:null;}
  replaceChildren(graph){this.graph=graph;this.innerHTML="";}
}
document.getElementById=id=>explorerControls[id]||=(new ExplorerControl(id));
document.querySelector=()=>new ExplorerControl("caption");
document.querySelectorAll=selector=>selector==="[data-view]"?viewButtons:[];
document.body={classList:{toggle(k,on){on?bodyClasses.add(k):bodyClasses.delete(k);},add:k=>bodyClasses.add(k),remove:k=>bodyClasses.delete(k)}};
globalThis.matchMedia=()=>({matches:false});
const originalMount=BeerInsights.mount;BeerInsights.mount=()=>{};
setRoute("https://atlas.example/index.html");
new Function(readText("assets/app.js"))();
const explorer=explorerControls.results, detailPanel=explorerControls.detail;
const treeStyles=()=>nodes(explorer.graph,el=>el.attrs["data-style"]);
const pressed=()=>treeStyles().filter(el=>el.attrs["aria-pressed"]==="true");
const explorerClick=(selector,dataset={})=>explorer.events.click({target:{closest:s=>s===selector?{dataset}:null}});
ok(treeStyles().length===styles.length&&pressed().length===0&&!bodyClasses.has("detail-open"),"Initial tree must be fully expanded without a selected style");
ok(detailPanel.innerHTML.includes("스타일을 선택하면"),"Initial detail must not show a style");
viewButtons.find(b=>b.dataset.view==="directory").click();
ok((explorer.innerHTML.match(/aria-pressed="false"/g)||[]).length===styles.length&&!explorer.innerHTML.includes('aria-pressed="true"'),"Directory must have no implicit selection");
ok(!explorer.innerHTML.match(/<details[^>]+data-key="[^"]+">/),"Initial directory groups must all be open");
viewButtons.find(b=>b.dataset.view==="tree").click();
explorerClick("[data-tree-expand]");ok(treeStyles().length===0,"Collapse without a selected style");
explorerClick("[data-tree-expand]");ok(treeStyles().length===styles.length&&pressed().length===0,"Re-expand without a selected style");
explorerControls["family-filter"].value="lager";explorerControls["family-filter"].events.change();
ok(treeStyles().length===styles.filter(s=>s.family==="lager").length&&pressed().length===0,"Filtering must not auto-select a style");
explorerControls["family-filter"].value="";explorerControls["family-filter"].events.change();
explorerClick("[data-style]",{style:first.id});
ok(pressed().length===1&&pressed()[0].attrs["data-style"]===first.id&&bodyClasses.has("detail-open")&&location.hash==="#style/"+first.id,"Explicit style selection opens detail");
explorerControls.search.value="no-matching-style-xyz";explorerControls.search.events.input();
ok(!bodyClasses.has("detail-open")&&location.hash==="#explore","Excluded selection clears drawer and route");
explorerControls.search.value="";explorerControls.search.events.input();
ok(treeStyles().length===styles.length&&pressed().length===0,"Clearing search restores an unselected tree");
setRoute("https://atlas.example/index.html#style/"+first.id);browserEvents.hashchange();
ok(pressed().length===1&&bodyClasses.has("detail-open"),"Explicit style deep link still opens detail");
BeerInsights.mount=originalMount;
report(JSON.stringify({checks,styles:styles.length,measurements:Object.keys(b.measurements).length,relations:b.styleRelations.length,regions:Object.keys(b.regions).length,events:b.guide.history.length,process:b.guide.process.length,paths:b.flavorPaths.length,products:b.products.length,domesticProducts:domestic.length,productCountries:new Set(domestic.map(p=>p.region)).size,productStyles:new Set(domestic.map(p=>p.style)).size,productSources:Object.keys(window.ATLAS.productSources).length,sources:b.sources.length,ingredients:b.ingredients.length,localDocsChecked:!!docs,localProductDocsChecked:!!productDocs}));

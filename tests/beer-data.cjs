/* Portable checks with small DOM doubles; not a rendered browser/layout test. */
const fs = typeof require === "function" ? require("node:fs") : null;
const vm = fs ? require("node:vm") : null;
const readText = path => fs ? fs.readFileSync(path, "utf8") : readFile(path);
const report = typeof print === "function" ? print : console.log;
globalThis.window = globalThis;
for (const path of ["data/atlas.js","data/beer.js","assets/world.js","assets/beer-insights.js","assets/explorer.js"]) {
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
const sourceIds=new Set(b.sources);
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
    ok(ref&&ref.scope!=="related","Related source used as exact range "+s.id);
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
const eventIds=new Set(b.guide.history.map(e=>e.id)), pathIds=new Set(b.flavorPaths.map(p=>p.id));
for(const e of b.guide.history)ok(e.title&&e.date&&e.type&&e.certainty&&e.text,"Incomplete event "+e.id);
for(const r of b.historyRelations){ids([r.id],eventIds,"history event");ids(r.styles,styleIds,"history style");ids(r.groups,groupIds,"history group");ids(r.families,familyIds,"history family");ok(r.relation&&(r.all||r.styles?.length||r.groups?.length||r.families?.length),"Empty history link "+r.id);}
ok(b.historyRelations.length===eventIds.size,"Unlinked event");
for(const p of b.flavorPaths){ok(p.title&&p.nodes.length===3&&p.nodes.every(n=>n.length===3&&n.every(Boolean))&&p.styles.length&&p.sources.length,"Incomplete path "+p.id);ids(p.styles,styleIds,"path "+p.id);unique(p.styles,"path styles "+p.id);}
for(const p of b.guide.process){ok(p.title&&p.short&&p.text,"Incomplete process "+p.id);ids(p.paths,pathIds,"process path "+p.id);}
for(const p of b.products){ids([p.style],styleIds,"product "+p.id);ok(/^\d{4}-\d{2}-\d{2}$/.test(p.checked)&&p.name&&p.market&&p.flavor,"Incomplete product "+p.id);for(const k of ["abv","ibu","srm","ebu","ebc"])if(k in p)ok(p[k]===null||Number.isFinite(p[k])&&p[k]>=0,"Invalid product "+p.id+" "+k);}
checkRefs(b,"beer");
for(const refs of Object.values(b.styleSources))for(const id of refs)source(id,"style evidence");
for(const id of ["explore","results","detail","process-guide","history-guide","flavor-guide","style-relations-guide","quality-guide","comparison-guide","source-list"])ok(markup.includes('id="'+id+'"'),"Missing HTML target "+id);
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
  ok(html.includes("스타일 지침 수치")&&!html.includes("undefined")&&!html.includes("NaN"),"Bad style HTML "+s.id);
  ok(!b.measurements[s.id]?html.includes("별도 검증된 수치 범위 없음"):html.includes("BJCP 2021"),"Wrong range display "+s.id);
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
const relationView=holders["style-relations-guide"];
ok(relationView.innerHTML.includes("아메리칸 IPA")&&relationView.innerHTML.includes("역사적 관계"),"Style relationship explorer");
click({target:{closest:()=>({dataset:{relationStyle:"german-pils"}})}});ok(relationView.innerHTML.includes("뉴질랜드 필스너"),"Follow style relationship");
report(JSON.stringify({checks,styles:styles.length,measurements:Object.keys(b.measurements).length,relations:b.styleRelations.length,regions:Object.keys(b.regions).length,events:b.guide.history.length,process:b.guide.process.length,paths:b.flavorPaths.length,products:b.products.length,sources:b.sources.length,localDocsChecked:!!docs}));

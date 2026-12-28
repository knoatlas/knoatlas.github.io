// Domestic import catalogue: package-specific evidence, producer specs and reference images.
// Listing evidence is not live stock. Keep product metrics separate from style guideline ranges.
(() => {
  const beer = window.ATLAS_DATA.beer;
  const checked = "2026-12-27";
  const registry = window.ATLAS.productSources = {};
  function source(id, name, url, kind) {
    registry[id] = {name,url,kind,checked};
    window.ATLAS.sources[id] = registry[id];
    return id;
  }
  const wbm = (id,code,name) => source(id,"월드비어마켓 · "+name+" 국내 상품 정보",code==="2102010001"?"https://worldbeermarket.kr/product/view?catcode=101000&prdcode="+code:code==="2209280063"?"https://worldbeermarket.kr/mobile/product/product_tag.php?prdcode="+code:"https://worldbeermarket.kr/product/product_tag.php?prdcode="+code,"국내 유통 카탈로그");
  const win = (id,brand,page) => source(id,"윈비어 · "+brand,"https://www.winbeer.co.kr/"+page,"국내 수입사");
  const producer = (id,name,url) => source(id,name,url,"제조사·전문기관");
  const image = (url,creditUrl,creditName,reference=false) => ({url:window.BEER_IMAGE_CACHE?.[url] || url,sourceUrl:url,creditUrl,creditName,reference,checked});
  const photo = (code,ext="webp") => ext==="webp"?"https://drink-it.s3.ap-northeast-2.amazonaws.com/product/wbm_"+code+"_1024.webp":"https://worldbeermarket.kr/userfiles/prdimg/"+code+"_M."+ext;
  const wbmImage = (id,code,ext) => image(photo(code,ext),registry[id].url,"월드비어마켓");
  const ending = source("kr-ae-ending","뉴스1 · 에이이브랜드코리아 수입·유통 종료 보도","https://www.news1.kr/industry/distribution/6332431","유통 변경 보도");
  const endingFollowup = source("kr-ae-ending-followup","뉴스1 · 필스너 우르켈과 코젤 공급 종료 후속 보도","https://www.news1.kr/industry/distribution/6353159","유통 변경 보도");
  const endingNote = "기존 수입사는 2026년 12월 31일 공급 종료 예정입니다. 2026년 12월 27일 확인 기준 후속 수입사와 재고는 미확인입니다.";
  const heineken = source("kr-heineken-portfolio","하이네켄코리아 · 국내 브랜드 포트폴리오","https://www.heineken.com/kr/ko/%EC%9A%B0%EB%A6%AC%EC%9D%98-%EC%9D%B4%EC%95%BC%EA%B8%B0/%ED%95%98%EC%9D%B4%EB%84%A4%EC%BC%84%EC%BD%94%EB%A6%AC%EC%95%84","국내 수입사");
  const paulanerImport = source("kr-paulaner-import","파울라너 · 한국 공식 유통사 변경 발표","https://www.prnewswire.com/kr/news-releases/uD30CuC6B8uB77CuB108u002Cu002DuD55CuAD6Du002DuACF5uC2DDu002DuC720uD1B5uC0ACu002DuD558uC774uB124uCF04u002DuCF54uB9ACuC544uB85Cu002DuBCC0uACBD-302625772.html","수입사 공식 발표");
  const mz = source("kr-mz","매일홀딩스 · 엠즈베버리지 브랜드","https://maeilholdings.com/group/business3.jsp","국내 수입사");
  const budvarMarket = source("kr-budvar","뉴시스 · 부드바르 오리지널·다크 국내 출시","https://www.newsis.com/view/NISX20261224_0003923694","국내 출시 보도");
  const trappe = win("kr-la-trappe","라 트라페","latrappe");
  const trappist = producer("prod-la-trappe","International Trappist Association · La Trappe","https://www.trappist.be/en/products/beers/la-trappe/");
  const delirium = win("kr-delirium","델리리움","delirium");
  const oud = win("kr-oud-beersel","오드 베르셀","oudbeersel");
  const geuzeProd=producer("prod-oud-geuze","Oud Beersel · Oude Geuze","https://oudbeersel.com/beers/oude-geuze-oud-beersel/");
  const kriekProd=producer("prod-oud-kriek","Oud Beersel · Oude Kriek","https://oudbeersel.com/beers/oude-kriek-oud-beersel/");
  const oudFAQ = producer("prod-oud-beersel","Oud Beersel · 람빅 및 전통 제품 FAQ","https://oudbeersel.com/faq/");
  // The original five representative records are reused by ID, not duplicated.
  function add(p) {
    const old = beer.products.find(x=>x.id===p.id);
    const {domesticSource,volumeMl,packageType,importer,relatedSources,supplyType="imported",status="listed",marketNote,styleNote, ...fields}=p;
    const domestic = {source:domesticSource,checked,status,supplyType,volumeMl:volumeMl??null,package:packageType??null,importer:importer??null,sources:relatedSources||[],note:marketNote||null};
    if(status==="ending") domestic.endDate="2026-12-31";
    const record = {ibu:null,srm:null,abv:null,checked,...old,...fields,domestic,styleScope:styleNote?"related":"stated",styleNote:styleNote||null};
    if(!record.source) {record.source=domesticSource;record.market="국내 유통 자료 공개값";}
    else if(!record.market) record.market="제조사 공개값";
    if(old) Object.assign(old,record); else beer.products.push(record);
  }
  function retail(p,code,ext) {
    const domesticSource=wbm("kr-"+p.id,code,p.ko);
    add({domesticSource,image:wbmImage(domesticSource,code,ext),...p});
  }
  function pale(p,code,ext) {
    retail({style:"international-lager",styleNote:"제품의 페일 라거·필스너 표현에 근거한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",...p},code,ext);
  }
  const pu=source("kr-pilsner-urquell","GS SHOP · 필스너 우르켈 수입 표시","https://m.gsshop.com/prd/prd.gs?mseq=424243-6&prdid=1000767138","국내 상품 표시");
  add({id:"pilsner-urquell",ko:"필스너 우르켈",domesticSource:pu,volumeMl:330,packageType:"캔",importer:"에이이브랜드코리아",status:"ending",relatedSources:[ending,endingFollowup],marketNote:endingNote,image:image("https://www.prazdroj.cz/cospospohzeg/uploads/2016/03/Asset__2-1080x1080.png",window.ATLAS.sources.urquell.url,"Plzeňský Prazdroj",true)});
  const sierra=source("kr-sierra-pale","GS SHOP · 시에라 네바다 페일 에일 수입 표시","https://m.gsshop.com/prd/prd.gs?ispre=Y&mseq=424304-10&prdid=1057427417&rank=10","국내 상품 표시");
  add({id:"sierra-pale",ko:"시에라 네바다 페일 에일",domesticSource:sierra,volumeMl:355,packageType:"병",importer:"에이티엘코리아",image:image("https://asset.m-gs.kr/prod/1057427417/1/550",registry[sierra].url,"GS SHOP")});
  retail({id:"guinness-draught",ko:"기네스 드래프트",volumeMl:440,packageType:"캔"},"2011160010");
  retail({id:"weihenstephan-wheat",ko:"바이엔슈테판 헤페바이스비어",volumeMl:330,packageType:"병"},"2209280063");
  const vitus=source("kr-vitus-label","GS SHOP · 바이엔슈테판 비투스 수입 표시","https://m.gsshop.com/prd/prd.gs?ispre=Y&mseq=424304-78&prdid=1052713898&rank=78","국내 상품 표시");
  const vitusProd=producer("prod-vitus","Weihenstephaner · Vitus","https://www.weihenstephaner.de/en/our-beers/vitus-1");
  retail({source:vitusProd,ibu:17,originalWort:"16.5% (질량 기준)",flavor:"정향, 바나나, 말린 살구와 감귤 향",id:"weihenstephan-vitus",ko:"바이엔슈테판 비투스",name:"Weihenstephaner Vitus",style:"weizenbock",region:"독일",abv:7.7,volumeMl:500,packageType:"병",importer:"베스트바이엔베버리지",relatedSources:[vitus]},"2301050346");
  pale({id:"asahi-super-dry",ko:"아사히 슈퍼드라이",name:"Asahi Super Dry",region:"일본",abv:5,volumeMl:500,packageType:"캔",importer:"롯데아사히주류",flavor:"드라이한 마무리"},"2011190075");
  pale({id:"sapporo-premium",ko:"삿포로 프리미엄",name:"Sapporo Premium Beer",region:"일본",abv:5,volumeMl:500,packageType:"캔",importer:"엠즈베버리지",relatedSources:[mz],image:image("https://parkhillcellars.com.au/cdn/shop/files/SAPPORO_PREMIUM_BEER_CAN_500ML.png?v=1744965217&width=1600","https://parkhillcellars.com.au/products/sapporo-premium-beer-can-500ml","Parkhill Cellars",true)},"2307260003");
  pale({id:"tiger-lager",ko:"타이거",name:"Tiger Lager",region:"싱가포르",abv:5,volumeMl:330,packageType:"캔",importer:"하이네켄코리아",relatedSources:[heineken],marketNote:"규격은 국내 카탈로그의 기록이며 해당 판촉은 종료되었습니다. 국내 공식 브랜드 목록도 확인했습니다.",image:image("https://www.heineken.com/media/ixbhjtt3/tiger.png?height=768&v=1dc0f58f404db90&width=768",registry[heineken].url,"하이네켄코리아",true)},"2305080011");
  const tsingtao=source("kr-tsingtao-label","GS SHOP · 칭따오 수입 표시","https://m.gsshop.com/prd/prd.gs?prdid=1000841240","국내 상품 표시");
  pale({id:"tsingtao-lager",ko:"칭따오 라거",name:"Tsingtao Lager",region:"중국",abv:4.7,volumeMl:500,packageType:"캔",relatedSources:[tsingtao],importer:"비어케이",marketNote:"수입원은 동일 제품의 330mL 표시 자료에서도 확인했습니다."},"2011190108");
  const ts1903=source("kr-tsingtao-1903-launch","이데일리 · 칭따오 1903 국내 출시","https://www.edaily.co.kr/News/Read?newsId=03004486642170888","국내 출시 보도");
  pale({id:"tsingtao-1903",ko:"칭따오 1903",name:"Tsingtao 1903",region:"중국",abv:5,volumeMl:500,packageType:"캔",relatedSources:[ts1903]},"2506050002");
  retail({id:"tsingtao-wheat",ko:"칭따오 밀맥주",name:"Tsingtao Wheat Beer",style:"witbier",styleNote:"국내 유통 자료의 밀맥주·위트비어 표현에 따른 관련 분류이며 세부 양조 방식은 미확인입니다.",region:"중국",abv:4.7,volumeMl:500,packageType:"캔"},"2101060026");
  retail({id:"kozel-dark",ko:"코젤 다크",name:"Velkopopovický Kozel Dark",style:"czech-dark-lager",styleNote:"체코산 다크 라거로 연결하며 제품 도수는 BJCP 3D 범위보다 낮습니다.",region:"체코",abv:3.8,volumeMl:500,packageType:"캔",importer:"에이이브랜드코리아",status:"ending",relatedSources:[ending,endingFollowup],marketNote:endingNote},"2011190083");
  const pw=producer("prod-paulaner-weiss","Paulaner · Weissbier","https://www.paulaner.com/our-products/weissbier");
  retail({id:"paulaner-weiss",ko:"파울라너 헤페바이스비어",name:"Paulaner Hefe-Weißbier",style:"weissbier",region:"독일",abv:5.5,volumeMl:500,packageType:"캔",importer:"하이네켄코리아",relatedSources:[paulanerImport],source:pw,ingredients:"밀맥아, 보리맥아, 홉, 효모, 물",image:image("https://cdn.paulaner.de/media/pages/en/our-products/weissbier/modules/weissbier-intro/a42dd5863e-1761744408/bottle-int-1000x1550-hwbn.png",registry[pw].url,"Paulaner",true)},"2011170005");
  const pd=producer("prod-paulaner-dunkel","Paulaner · Weissbier Dunkel","https://www.paulaner.com/our-products/weissbier-dunkel");
  retail({id:"paulaner-dunkel",ko:"파울라너 둔켈 바이스비어",name:"Paulaner Hefe-Weißbier Dunkel",style:"dunkles-weissbier",region:"독일",abv:5.3,volumeMl:500,packageType:"캔",importer:"하이네켄코리아",relatedSources:[paulanerImport],source:pd,ingredients:"밀맥아, 보리맥아, 헤르쿨레스 홉"},"2107120001");
  pale({id:"stella-artois",ko:"스텔라 아르투아",name:"Stella Artois",region:"벨기에",abv:5,volumeMl:740,packageType:"캔",importer:"오비맥주"},"2403060001");
  retail({id:"hoegaarden",ko:"호가든",name:"Hoegaarden Original",style:"witbier",region:"벨기에",abv:4.9,volumeMl:330,packageType:"캔",importer:"오비맥주",marketNote:"벨기에산 330mL 캔에 한정. 국내 라이선스 생산 제품과 별개입니다."},"2205120017");
  pale({id:"corona-extra",ko:"코로나 엑스트라",name:"Corona Extra",region:"멕시코",abv:4.6,volumeMl:355,packageType:"병",importer:"오비맥주"},"2011190092");
  const blueLaunch=source("kr-blue-moon-launch","연합뉴스 · 무학 블루문 국내 공식 판매","https://www.yna.co.kr/view/AKR20251101051000052","국내 출시 보도");
  retail({importer:"무학",relatedSources:[blueLaunch],id:"blue-moon",ko:"블루문",name:"Blue Moon Belgian White",style:"witbier",styleNote:"벨기에식 밀맥주를 참고한 관련 분류입니다.",region:"캐나다",abv:5.4,volumeMl:330,packageType:"캔",marketNote:"미국 브랜드이지만 확인한 국내 유통 규격의 생산국 표기는 캐나다입니다."},"2601090002");
  const tremens=producer("prod-delirium-tremens","Delirium · Tremens","https://www.delirium.be/en/beers/delirium-tremens");
  const nocturnum=producer("prod-delirium-nocturnum","Delirium · Nocturnum","https://www.delirium.be/en/beers/delirium-nocturnum");
  add({id:"delirium-tremens",ko:"델리리움 트레멘스",name:"Delirium Tremens",style:"belgian-golden-strong",region:"벨기에",abv:8.5,ibu:24.5,ebc:7.5,source:tremens,domesticSource:delirium,volumeMl:330,packageType:"병",importer:"윈비어",image:image("https://www.delirium.be/themes/custom/delirium/assets/img/beers/beer_delirium_tremens_bottle.png?v=1",registry[tremens].url,"Delirium"),flavor:"과일 향과 향신료를 연상시키는 발효 향"});
  add({id:"delirium-nocturnum",ko:"델리리움 녹터넘",name:"Delirium Nocturnum",style:"belgian-dark-strong",styleNote:"제조사의 다크 스트롱 맥주 표현에 근거한 관련 분류이며 색도는 스타일 지침과 다를 수 있습니다.",region:"벨기에",abv:8.5,ibu:24,ebc:80,source:nocturnum,domesticSource:delirium,volumeMl:330,packageType:"병",importer:"윈비어",image:image("https://www.delirium.be/themes/custom/delirium/assets/img/beers/beer_delirium_nocturnum_bottle.png?v=1",registry[nocturnum].url,"Delirium"),flavor:"캐러멜, 볶은 맥아와 향신료"});
  // Overseas packaging is marked as reference.
  const laRows=[
    ["witte","비테 트라피스트","Witte Trappist","witbier",5.5,"감귤, 허브","https://beercellar.co.nz/cdn/shop/files/la_trappe_witte_330ml_600x.jpg?v=1727407267","https://beercellar.co.nz/products/la-trappe-witte-trappist-330ml","Beer Cellar"],
    ["dubbel","두벨","Dubbel","dubbel",7,"맥아, 말린 과일, 향신료","https://www.lasanahoria.com/web/image/product.template/26441/image_1024?unique=36681de","https://www.lasanahoria.com/shop/8711406000564-la-trappe-cerveza-dubbel-botella-330-ml-26441","La Sanahoria"],
    ["tripel","트리펠","Tripel","tripel",8,"복숭아, 살구, 꽃 향","https://beercellar.co.nz/cdn/shop/files/La_Trappe_Tripel_330ml.jpg?v=1736036639","https://beercellar.co.nz/products/la-trappe-tripel-330ml","Beer Cellar"],
    ["quadrupel","쿼드루펠","Quadrupel","belgian-dark-strong",10,"말린 과일, 캐러멜, 향신료","https://cdn.webshopapp.com/shops/317814/files/377578711/1000x1000x2/la-trappe-la-trappe-quadrupel-33cl-10.jpg","https://www.hellobier.nl/la-trappe-quadrupel-24-33.html","Hellobier"]
  ];
  for(const [id,ko,en,style,abv,flavor,url,credit,label] of laRows) add({id:"la-trappe-"+id,ko:"라 트라페 "+ko,name:"La Trappe "+en,style,styleNote:id==="quadrupel"?"쿼드루펠을 벨지안 다크 스트롱 에일과 관련된 범주로 연결합니다.":null,region:"네덜란드",abv,flavor,source:trappe,market:"국내 수입사 공개값",domesticSource:trappe,relatedSources:[trappist],volumeMl:330,packageType:"병",importer:"윈비어",image:image(url,credit,label,true)});
  const fourchette=win("kr-fourchette","푸르셰트","fourchette");
  add({id:"fourchette-tripel",ko:"푸르셰트",name:"Fourchette Tripel",style:"tripel",region:"벨기에",abv:7.5,domesticSource:fourchette,volumeMl:330,packageType:"병",importer:"윈비어",producer:"Brouwerij Van Steenberge",flavor:"꽃, 과일",ingredients:"밀, 오렌지 껍질, 홉",image:image("https://cdn.imweb.me/thumbnail/20230729/90ac900e16564.jpg",registry[fourchette].url,"윈비어")});
  const rod=win("kr-rodenbach","로덴바흐","rodenbach");
  add({id:"rodenbach-grand-cru",ko:"로덴바흐 그랑 크뤼",name:"Rodenbach Grand Cru",style:"flanders-red",region:"벨기에",abv:6,domesticSource:rod,volumeMl:330,packageType:"병",importer:"윈비어",description:"젊은 맥주 1/3과 오크통에서 2년 숙성한 맥주 2/3를 블렌딩합니다.",image:image("https://www.mercabeer.es/1705453-large_default/rodenbach-gran-cru-33cl.jpg","https://www.mercabeer.es/botellas-de-cerveza/rodenbach-gran-cru-33cl.html","Mercabeer",true)});
  const tribute=win("kr-st-austell","세인트 오스텔","staustell");
  add({id:"st-austell-tribute",ko:"세인트 오스텔 트리뷰트",name:"St Austell Tribute",style:"english-pale-ale",region:"영국",abv:4.2,domesticSource:tribute,volumeMl:500,packageType:"병",importer:"윈비어",ingredients:"Cornish Gold, Maris Otter 맥아 · Fuggles, Celeia, Willamette 홉",image:image("https://shop.edenproject.com/cdn/shop/files/Tribute-Ale-500ml.jpg?v=1702651542","https://shop.edenproject.com/products/tribute-ale-500ml","Eden Project",true)});
  const sam=win("kr-samuel-smith","사무엘 스미스","samuelsmith");
  add({id:"samuel-smith-imperial",ko:"사무엘 스미스 임페리얼 스타우트",name:"Samuel Smith Imperial Stout",style:"imperial-stout",styleNote:"제조사 제품명에 따른 연결입니다. 제품 도수 7%는 BJCP 20C 범위보다 낮습니다.",region:"영국",abv:7,domesticSource:sam,volumeMl:355,packageType:"병",importer:"윈비어",image:image("https://assets.business.veluga.kr/media/public/Samuel_Smith_Imperial_Stout.png","https://business.veluga.kr/drink/2136/2668/","벨루가",true)});
  add({id:"oud-beersel-geuze",abv:6.5,source:geuzeProd,ingredients:"물, 보리맥아, 밀, 홉",flavor:"산미, 과일 향, 자연발효 향",ko:"오드 베르셀 오드 괴즈",name:"Oud Beersel Oude Geuze",style:"gueuze",region:"벨기에",domesticSource:oud,relatedSources:[oudFAQ],volumeMl:375,packageType:"병",importer:"윈비어",description:"다양한 숙성 기간의 람빅을 블렌딩하는 전통 괴즈입니다.",image:image("https://cdn.veluga.kr/files/supplier/10/drinks/%EC%98%A4%EB%93%9C%20%EA%B4%B4%EC%A6%88%28Oude%20Geuze%29-%EC%9C%A0%EB%A6%AC%EB%B3%91%28750mL%29.png","https://business.veluga.kr/drink/285/438/","벨루가",true)});
  add({id:"oud-beersel-kriek",abv:6,source:kriekProd,ingredients:"물, 모렐로 체리(400g/L), 보리맥아, 밀, 홉",flavor:"체리, 아몬드를 연상시키는 향",ko:"오드 베르셀 오드 크릭",name:"Oud Beersel Oude Kriek",style:"kriek",region:"벨기에",domesticSource:oud,relatedSources:[oudFAQ],volumeMl:375,packageType:"병",importer:"윈비어",description:"람빅에 체리를 넣어 발효·침출하고 블렌딩 및 병내 재발효를 거치는 제품입니다.",image:image("https://shop.oudbeersel.com/wp-content/uploads/2020/03/cliff-lucas-oudbeerselwebshop-02868-1.jpg","https://shop.oudbeersel.com/product/oude-kriek-oud-beersel-375-cl/","Oud Beersel",true)});
  const bo=producer("prod-budvar-original","Budvar · Original","https://budweiserbudvar.com/uk/product/budvar-original/");
  add({id:"budvar-original",ko:"부드바르 오리지널",name:"Budweiser Budvar Original",style:"czech-premium-lager",region:"체코",abv:5,ibu:22,ebc:10,source:bo,market:"해외 제조사 공개값 · 국내 실측 아님",domesticSource:budvarMarket,volumeMl:500,packageType:"캔",importer:"엠즈베버리지",image:image("https://beercellar.co.nz/cdn/shop/products/budweiser-budvar.png?v=1666750547","https://beercellar.co.nz/products/budweiser-budvar-original-czech-lager-500ml","Beer Cellar",true)});
  const bd=producer("prod-budvar-dark","Budvar · Dark Lager","https://budejovicky-budvar.com/blog/product/budejovicky-budvar-dark-lager/");
  add({id:"budvar-dark",ko:"부드바르 다크",name:"Budweiser Budvar Dark Lager",style:"czech-dark-lager",region:"체코",abv:4.7,ibu:24,ebc:90,source:bd,market:"해외 제조사 공개값 · 국내 실측 아님",domesticSource:budvarMarket,volumeMl:500,packageType:"캔",importer:"엠즈베버리지",image:image("https://budweiserbud.wpenginepowered.com/wp-content/uploads/sites/7/2019/12/Budvar_bottle_Dark-Lager_05L-Group-logo-28th-July.png",registry[bd].url,"Budvar",true)});
  const duvel=source("kr-duvel","월드비어마켓 · 듀벨","https://worldbeermarket.kr/mobile/product/product_tag.php?prdcode=2011190003","국내 유통 카탈로그");
  add({id:"duvel",ko:"듀벨",name:"Duvel",style:"belgian-golden-strong",region:"벨기에",abv:8.5,domesticSource:duvel,volumeMl:330,packageType:"병",image:image("https://www.bodegasjucar.es/30970-large_default/cerveza-duvel-85-33cl.jpg","https://www.bodegasjucar.es/es/inicio/25170-cerveza-duvel-85-33cl.html","Bodegas Júcar",true)});
  const hk=source("kr-heineken-original","국내 유통 자료 · 하이네켄 오리지널 330mL","https://xn--9v2b29f7tlp0m.com/p/heineken.html","국내 유통 카탈로그");
  add({id:"heineken-original",ko:"하이네켄 오리지널",name:"Heineken Original",style:"international-lager",styleNote:"국내·공식 제품의 페일 라거 표현을 관련 범주로 연결합니다.",region:"네덜란드",abv:5,domesticSource:hk,relatedSources:[heineken],volumeMl:330,packageType:"병",importer:"하이네켄코리아",image:image("https://www.heineken.com/media/svcbg1ho/1-heineken-correct2.png?height=768&v=1dc0f58f50841d0&width=768",registry[heineken].url,"하이네켄코리아",true)});
  const lagKR=source("kr-lagunitas","삼정물산 · 라구니타스 IPA 수입맥주","https://jejusamjung.com/BEER/?bmode=view&idx=11533879","국내 유통 카탈로그");
  const lagProd=producer("prod-lagunitas","Lagunitas · The Legendary IPA","https://www.lagunitas.com/en-us/our-beers/the-legendary-ipa/");
  add({id:"lagunitas-ipa",ko:"라구니타스 IPA",name:"Lagunitas IPA",style:"american-ipa",region:"미국",abv:6.2,ibu:45,source:lagProd,market:"현행 미국 제조사 공개값 · 국내 실측 아님",domesticSource:lagKR,relatedSources:[heineken],importer:"하이네켄코리아",marketNote:"국내 유통 자료는 규격을 명시하지 않아 용량과 용기를 미확인 처리했습니다.",ingredients:"Cascade, Centennial, Chinook, Simcoe 홉 · 캐러멜 계열 맥아",flavor:"홉 향과 캐러멜 맥아의 균형",image:image("https://cdn11.bigcommerce.com/s-t5ovgcn8tc/images/stencil/1280x1280/products/35111/69791/d1oygi1qqzse3bpkyjbz__42933.1729056543.jpg?c=1&imbypass=on","https://abcfws.com/lagunitas-ipa/560231","ABC Fine Wine & Spirits",true)});
  retail({id:"budweiser",ko:"버드와이저",name:"Budweiser",style:"american-lager",styleNote:"미국산 라거로 연결하며 미국 이외의 생산 규격은 포함하지 않습니다.",region:"미국",abv:5,volumeMl:500,packageType:"캔",importer:"오비맥주",marketNote:"미국산 500mL 규격만 해당하며 다른 용량·국내 제조 제품과 구분합니다."},"2102010001");
  pale({id:"carlsberg-pilsner",ko:"칼스버그 필스너",name:"Carlsberg Danish Pilsner",region:"덴마크",abv:5,volumeMl:500,packageType:"캔",importer:"칼스버그코리아"},"2506240002");
  retail({id:"leffe-blonde",ko:"레페 블론드",name:"Leffe Blonde",style:"belgian-blond",region:"벨기에",abv:6.6,volumeMl:330,packageType:"병"},"2209280042");
  const peroni=source("kr-peroni","벨루가 · 페로니 나스트라즈로 330mL","https://business.veluga.kr/drink/19977/21317/","국내 유통 카탈로그");
  add({id:"peroni-nastro-azzurro",ko:"페로니 나스트라즈로",name:"Peroni Nastro Azzurro",style:"international-lager",styleNote:"페일 라거에 해당하는 관련 분류입니다.",region:"이탈리아",abv:5.1,volumeMl:330,packageType:"병",producer:"Birra Peroni S.R.L.",domesticSource:peroni,image:image("https://cdn.veluga.kr/files/supplier/307/drinks/14.%E1%84%8B%E1%85%A6%E1%84%8B%E1%85%B5%E1%84%8B%E1%85%B5%E1%84%87%E1%85%B3%E1%84%85%E1%85%A2%E1%86%AB%E1%84%83%E1%85%B3%E1%84%8F%E1%85%A9%E1%84%85%E1%85%B5%E1%84%8B%E1%85%A1_%E1%84%8B%E1%85%B2%E1%84%92%E1%85%A1%E1%86%AB%E1%84%92%E1%85%AC%E1%84%89%E1%85%A1_%E1%84%91%E1%85%A6%E1%84%85%E1%85%A9%E1%84%82%E1%85%B5_%E1%84%82%E1%85%A1%E1%84%89%E1%85%B3%E1%84%90%E1%85%B3%E1%84%85%E1%85%A1%E1%84%8C%E1%85%B3%E1%84%85%E1%85%A9.png",registry[peroni].url,"벨루가")});
  const blanc=source("kr-1664-blanc","벨루가 · 1664 블랑 330mL","https://business.veluga.kr/drink/5342/5512/","국내 유통 카탈로그");
  const blancLabel=source("kr-1664-label","수입식품 표시자료 재게시 · 1664 블랑 (2026-12-14)","https://open.114.ai.kr/maker/imported/330047a680215adecef97a1e","수입 표시자료 재게시");
  add({id:"1664-blanc",ko:"1664 블랑",name:"Kronenbourg 1664 Blanc",style:"witbier",styleNote:"밀 및 감귤·고수 원료의 위트 에일로 관련 분류합니다. 브랜드의 프랑스 기원과 생산국은 구분합니다.",region:"폴란드",abv:5,volumeMl:330,packageType:"캔",producer:"Carlsberg Supply Company Polska S.A.",importer:"칼스버그코리아",domesticSource:blanc,relatedSources:[blancLabel],marketNote:"330mL 폴란드산 국내 유통 자료와 2026-12-14 수입 표시자료 재게시를 확인했습니다.",ingredients:"맥아, 밀, 홉 추출물, 시트러스 향료, 오렌지 껍질, 고수 등",image:image("https://cdn.veluga.kr/files/supplier/143/drinks/1664%20%EB%B8%94%EB%9E%91%281664%20Blanc%29-%EC%BA%94%28330mL%29.png",registry[blanc].url,"벨루가")});
  const erd=source("kr-erdinger","벨루가 · 에딩거 바이스비어 330mL","https://business.veluga.kr/drink/3484/3502/","국내 유통 카탈로그");
  const erdProd=producer("prod-erdinger","ERDINGER · 제품별 사양","https://biere-informationen.erdinger.de/");
  add({id:"erdinger-weissbier",ko:"에딩거 바이스비어",name:"Erdinger Weißbier",style:"weissbier",region:"독일",abv:5.3,originalWort:"12.6 °P",volumeMl:330,packageType:"병",producer:"Erdinger Weißbräu",source:erdProd,domesticSource:erd,image:image("https://stage-cdn.veluga.kr/files/supplier/104/package_variation/3502.png",registry[erd].url,"벨루가")});
  // Additional regional and style coverage — actual Korean catalogue or importer evidence.
  const hanwol=source("kr-hanwol","한월비즈 · 국내 수입 제품 목록","https://hanwolbiz.com/","국내 수입사");
  const sgSpecial=source("kr-saigon-special","GS SHOP · 사이공 스페셜 330mL 한글 표시","https://m.gsshop.com/prd/prd.gs?mseq=420651&prdid=1061060307","국내 상품 표시");
  const sgExport=source("kr-saigon-export","GS SHOP · 사이공 익스포트 프리미엄 한글 표시","https://m.gsshop.com/prd/prd.gs?ispre=Y&mseq=424304-70&prdid=1079394700&rank=70","국내 상품 표시");
  const sabecoExport=producer("prod-saigon-export","SABECO · Bia Saigon Export Premium","https://www.sabeco.com.vn/en-US/brands/beer/bia-saigon-export-premium-5");
  const habeco=producer("prod-hanoi-premium","HABECO · Hanoi Premium","https://www.habeco.com.vn/default.aspx?category_id=f053a56b-eefd-4d66-96f1-51bafa31776b&do=group&page=product");
  const bababa=producer("prod-333","SABECO · 333 Beer","https://www.sabeco.com.vn/en-US/Default.aspx?zoneid=112");
  const cambodia=source("kr-cambodia-premium","한월비즈 · 캄보디아 프리미엄","https://hanwolbiz.com/BEER/?bmode=view&idx=166683043","국내 수입사");
  const hanwolImage=file=>image("https://cdn.imweb.me/thumbnail/20250710/"+file+".jpg",registry[hanwol].url,"한월비즈");
  const regionalLager={style:"international-lager",styleNote:"밝은 라거 제품과 연결한 관련 분류입니다. BJCP 세부 스타일 판정은 아닙니다.",importer:"한월비즈"};
  add({...regionalLager,id:"saigon-special",ko:"사이공 스페셜",name:"Bia Saigon Special",region:"베트남",abv:4.9,volumeMl:330,packageType:"병",producer:"SABECO",domesticSource:sgSpecial,relatedSources:[hanwol],ingredients:"정제수, 맥아, 쌀, 홉",image:hanwolImage("57730e42fb4f8")});
  add({...regionalLager,id:"saigon-export",ko:"사이공 익스포트 프리미엄",name:"Bia Saigon Export Premium",region:"베트남",abv:4.8,volumeMl:330,packageType:"병",producer:"SABECO",domesticSource:sgExport,relatedSources:[hanwol,sabecoExport],ingredients:"물, 보리, 맥아, 쌀, 홉, 천연 과일 향료",image:hanwolImage("64431829f8470")});
  add({...regionalLager,id:"hanoi-premium",ko:"하노이 프리미엄",name:"Hanoi Premium Beer",region:"베트남",abv:4.9,volumeMl:330,producer:"HABECO",domesticSource:hanwol,relatedSources:[habeco],image:hanwolImage("6d63799dcd24e")});
  add({...regionalLager,id:"333-bababa",ko:"333 바바바",name:"333 Beer (Ba Ba Ba)",region:"베트남",abv:5.3,volumeMl:330,packageType:"캔",producer:"SABECO",domesticSource:hanwol,relatedSources:[bababa],ingredients:"물, 보리맥아, 곡류, 홉",image:hanwolImage("e787faf5aa566")});
  add({...regionalLager,id:"bia-hanoi",ko:"비아 하노이",name:"Bia Hà Nội",region:"베트남",abv:4.6,volumeMl:330,producer:"HABECO",domesticSource:hanwol,image:hanwolImage("7440e8309c4fa")});
  add({...regionalLager,id:"cambodia-premium",ko:"캄보디아 프리미엄",name:"Cambodia Premium Beer",region:"캄보디아",abv:5,volumeMl:330,producer:"Khmer Beverages",domesticSource:cambodia,relatedSources:[hanwol],image:hanwolImage("d6a8646bbefa8")});
  const veluga=(id,name,url)=>source("kr-"+id,"벨루가 · "+name,url,"국내 유통 카탈로그");
  function velugaProduct(p,url,img) {
    const domesticSource=veluga(p.id,p.ko,url);
    add({domesticSource,image:image(img,url,"벨루가"),...p});
  }
  const thaiImport=source("kr-thai-imports","온셋 · 태국 맥주 수입식품 표시자료 목록","https://onset.co.kr/maker/firms/imported/type/%EB%A7%A5%EC%A3%BC/%ED%83%9C%EA%B5%AD","수입 표시자료 재게시");
  velugaProduct({id:"singha",ko:"싱하",name:"Singha",region:"태국",style:"international-lager",styleNote:"페일 라거 관련 분류입니다.",abv:5,volumeMl:330,packageType:"병",producer:"Pathumthani Brewery Co., Ltd.",importer:"에스비씨코리아",relatedSources:[thaiImport],image:image("https://adultfoodnbeverage.com/cdn/shop/products/SINGHABEERSMALLBOTTLE330ML.png?v=1666166289&width=1946","https://adultfoodnbeverage.com/products/singha-beer-small-bottle","Adult Food and Beverage",true)},"https://business.veluga.kr/drink/5351/5526/","https://adultfoodnbeverage.com/cdn/shop/products/SINGHABEERSMALLBOTTLE330ML.png?v=1666166289&width=1946");
  const changLabel=source("kr-chang-label","수입식품 표시자료 재게시 · 창맥주 320mL","https://open.114.ai.kr/maker/imported/01bd925005289a28b1140285","수입 표시자료 재게시");
  velugaProduct({id:"chang-lager",ko:"창 라거",name:"Chang Lager",region:"태국",style:"international-lager",styleNote:"페일 라거 관련 분류입니다.",abv:5,volumeMl:320,packageType:"병",producer:"Cosmos Brewery (Thailand) Co., Ltd.",importer:"선인터내셔널",source:changLabel,market:"국내 한글 표시자료 공개값",relatedSources:[changLabel],marketNote:"유통 카탈로그와 한글표시사항의 제조사 표기가 달라 제조사는 수입 표시자료를 우선했습니다.",ingredients:"정제수, 맥아, 쌀, 홉"},"https://business.veluga.kr/drink/20593/22083/","https://cdn.veluga.kr/drinks/20593/main/5335c9e65a73410ea97290231e3c255d_3.png");
  velugaProduct({id:"san-miguel-light",ko:"산미구엘 라이트",name:"San Miguel Light",region:"필리핀",style:"international-lager",styleNote:"이 제품의 도수는 5%이므로 명칭만으로 BJCP 아메리칸 라이트 라거에 넣지 않습니다.",abv:5,volumeMl:330,packageType:"병",producer:"San Miguel Brewery, Inc."},"https://business.veluga.kr/drink/24046/25605/","https://cdn.veluga.kr/drinks/24046/main/2ee7b45b928b4fd883702b934f4532bc_%EC%82%B0%EB%AF%B8%EA%B5%AC%EC%97%98%EB%9D%BC%EC%9D%B4%ED%8A%B8.png");
  retail({id:"san-miguel-negra",ko:"산미구엘 세르베샤 네그라",name:"San Miguel Cerveza Negra",region:"필리핀",style:"international-dark-lager",styleNote:"어두운 라거 제품으로 관련 분류에 연결합니다.",abv:5,volumeMl:330,packageType:"병",producer:"San Miguel Brewery, Inc.",image:image("https://images.squarespace-cdn.com/content/v1/58fd30b7a5790ac52b7b31c4/1701797659527-8W41V6NV49TRK169BRTQ/image-asset.png?format=1500w","https://www.gviimports.com/our-products","Global Village Imports",true)},"2209280092");
  velugaProduct({id:"estrella-damm",ko:"에스트렐라 담 바르셀로나",name:"Estrella Damm",region:"스페인",style:"international-lager",styleNote:"라거 관련 분류입니다.",abv:4.6,volumeMl:330,packageType:"병",producer:"Damm",marketNote:"국내 유통 자료에 기재된 4.6% 규격이며 타 시장 사양과 다를 수 있습니다."},"https://business.veluga.kr/drink/29318/31200/","https://cdn.veluga.kr/drinks/pv/31200.png");
  const orig=producer("prod-weihenstephan-original","Weihenstephaner · Original Helles","https://www.weihenstephaner.de/en/our-beers/original-helles-1");
  velugaProduct({id:"weihenstephan-original",ko:"바이엔슈테판 오리지널 헬레스",name:"Weihenstephaner Original Helles",region:"독일",style:"helles",abv:5.1,ibu:21,originalWort:"11.6% (질량 기준)",volumeMl:500,packageType:"병",producer:"Bayerische Staatsbrauerei Weihenstephan",source:orig,flavor:"은은한 맥아와 홉 향"},"https://business.veluga.kr/drink/19995/21341/","https://cdn.veluga.kr/files/supplier/309/drinks/15.%E1%84%87%E1%85%A6%E1%84%89%E1%85%B3%E1%84%90%E1%85%B3%E1%84%87%E1%85%A1%E1%84%8B%E1%85%B5%E1%84%8B%E1%85%A2%E1%86%AB%E1%84%87%E1%85%A6%E1%84%87%E1%85%A5%E1%84%85%E1%85%B5%E1%84%8C%E1%85%B5%E1%84%8C%E1%85%AE_%E1%84%87%E1%85%A1%E1%84%8B%E1%85%B5%E1%84%8B%E1%85%A6%E1%86%AB%E1%84%89%E1%85%B2%E1%84%90%E1%85%A6%E1%84%91%E1%85%A1%E1%86%AB_%E1%84%8B%E1%85%A9%E1%84%85%E1%85%B5%E1%84%8C%E1%85%B5%E1%84%82%E1%85%A1%E1%86%AF.png");
  velugaProduct({id:"schneider-hell",ko:"슈나이더 바이리쉬 헬",name:"Schneider Bayrisch Hell",region:"독일",style:"helles",abv:4.9,volumeMl:500,packageType:"병",producer:"G. Schneider & Sohn",ingredients:"할러타우 홉, 켈하임 지역 맥아",flavor:"꽃 향, 맥아"},"https://business.veluga.kr/drink/19200/20414/","https://cdn.veluga.kr/files/supplier/6/drinks/19968_Main_-_Schneider_Bayrish_Hell.png");
  const aven=producer("prod-schneider-aventinus","Schneider Weisse · Aventinus","https://app.schneider-weisse.de/weissbier/mein-aventinus");
  velugaProduct({id:"schneider-aventinus",ko:"슈나이더 바이세 아벤티누스 TAP6",name:"Schneider Weisse TAP 6 Aventinus",region:"독일",style:"weizenbock",abv:8.2,ibu:16,originalWort:"18.5% (Stammwürze)",volumeMl:500,packageType:"병",producer:"G. Schneider & Sohn",source:aven,ingredients:"밀맥아, 보리맥아, Hallertauer Herkules 홉",flavor:"바나나, 건포도, 자두, 맥아",description:"제조사는 바이젠 도펠복으로 명시하며 개방 발효와 병내 재발효, 비여과·비살균을 공개합니다. 밀맥주 전통에 따라 바이젠복에 연결했습니다."},"https://business.veluga.kr/drink/116/153/","https://cdn.veluga.kr/files/supplier/6/package_variation/153.png");
  velugaProduct({id:"lost-ghost-dipa",ko:"로스트 고스트 헤이지 더블 IPA",name:"Lost Coast Lost Ghost Hazy DIPA",region:"미국",style:"double-ipa",styleNote:"더블 IPA의 강도와 헤이지 IPA의 외관·홉 풍미를 함께 가진 제품입니다.",abv:8,volumeMl:355,packageType:"병",producer:"Lost Coast Brewery",ingredients:"Azacca, Amarillo, El Dorado 홉 · 보리, 귀리, 밀",flavor:"감귤, 망고, 부드러운 질감"},"https://business.veluga.kr/drink/2134/2666/","https://assets.business.veluga.kr/media/public/Lost_Coast_Lost_Ghost_Hazy_DIPA.png");
  velugaProduct({id:"block15-space-candy",ko:"블록 15 스페이스 캔디",name:"Block 15 Space Candy",region:"미국",style:"hazy-ipa",abv:7.3,volumeMl:473,packageType:"캔",producer:"Block 15 Brewing",ingredients:"귀리맥아",flavor:"망고, 살구, 열대과일 계열 홉 향"},"https://business.veluga.kr/drink/36664/38797/","https://cdn.veluga.kr/files/modern/package-variation-image/01a2534c-44e6-796f-845e-18dc26747d90.png");
  velugaProduct({id:"deschutes-abyss-reserve",ko:"데슈츠 어비스 리저브",name:"Deschutes The Abyss Reserve",image:image("https://cdn11.bigcommerce.com/s-ekskcalehb/products/8577/images/314942/207304__13639.1639949902.386.513.jpg?c=2","https://www.marinamarket.com/beverages/beer-wine/beer/deschutes-reserve-series-the-abyss-barrel-aged-imperial-stout-12oz/","Marina Market",true),region:"미국",style:"imperial-stout",abv:11.7,volumeMl:355,packageType:"병",producer:"Deschutes Brewery",flavor:"커피, 다크 초콜릿, 바닐라, 체리",description:"국내 유통 자료에 버번 오크, 피노 누아 와인 오크, 새 미국산 오크통을 사용한 숙성 제품으로 소개되어 있습니다."},"https://business.veluga.kr/drink/30904/33025/","https://cdn.veluga.kr/drinks/30904/pv/main/ca6b9f53f487423389c36e765de8e028_%E1%84%83%E1%85%A6%E1%84%89%E1%85%B2%E1%84%8E%E1%85%B3_%E1%84%8B%E1%85%A5%E1%84%87%E1%85%B5%E1%84%89%E1%85%B3_%E1%84%85%E1%85%B5%E1%84%8C%E1%85%B3%E1%84%87%E1%85%B3.png");
  const samuelSeasonal = {
    domesticSource:sam, region:"영국", abv:5, volumeMl:355, packageType:"병",
    importer:"윈비어", producer:"Samuel Smith’s Old Brewery",
    marketNote:"국내 수입사가 시즈널 제품으로 소개합니다."
  };
  const samuelPhoto = file => image("https://cdn.imweb.me/thumbnail/20261226/"+file+".png",registry[sam].url,"윈비어");
  const taddy = producer("prod-samuel-taddy","Samuel Smith · Taddy Porter","https://samuelsmithsbrewery.co.uk/shop/bottles/stout-bottles/taddy-porter/");
  const oatmeal = producer("prod-samuel-oatmeal","Samuel Smith · Oatmeal Stout","https://samuelsmithsbrewery.co.uk/shop/bottles/stout-bottles/oatmeal-stout/");
  const brown = producer("prod-samuel-nut-brown","Samuel Smith · Nut Brown Ale","https://samuelsmithsbrewery.co.uk/shop/bottles/ale/nut-brown-ale/");
  add({...samuelSeasonal,id:"samuel-smith-taddy-porter",ko:"사무엘 스미스 태디 포터",name:"Samuel Smith Taddy Porter",
    style:"porter",source:taddy,flavor:"구운 맥아 향",image:samuelPhoto("b7fe79c3b9943")});
  add({...samuelSeasonal,id:"samuel-smith-oatmeal-stout",ko:"사무엘 스미스 오트밀 스타우트",name:"Samuel Smith Oatmeal Stout",
    style:"oatmeal-stout",source:oatmeal,flavor:"부드럽고 매끄러운 질감",image:samuelPhoto("59981b3cf97ba")});
  add({...samuelSeasonal,id:"samuel-smith-nut-brown",ko:"사무엘 스미스 넛 브라운 에일",name:"Samuel Smith Nut Brown Ale",
    style:"british-brown",source:brown,flavor:"견과류를 연상시키는 맥아 풍미",image:samuelPhoto("de4ee6314dfe7")});

  const dupont = producer("prod-saison-dupont","Brasserie Dupont · Saison Dupont 33 cL","https://www.brasserie-dupont.com/wp-content/uploads/2025/11/FT-SAL-01-Saison-Dupont.pdf#page=4");
  velugaProduct({id:"saison-dupont",ko:"세종 듀퐁",name:"Saison Dupont",style:"saison",region:"벨기에",abv:6.5,
    originalWort:"13.4 °P",ingredients:"물, 보리맥아, 설탕, 홉, 효모",checked:"2026-12-28",volumeMl:330,packageType:"병",producer:"Brasserie Dupont",source:dupont},
    "https://business.veluga.kr/drink/350/527/","https://cdn.veluga.kr/files/supplier/19/package_variation/527.png");

  const schlenkerla = producer("prod-schlenkerla-marzen","Schlenkerla · Rauchbier Märzen","https://www.schlenkerla.de/rauchbier/sorten/sortene.html");
  velugaProduct({id:"schlenkerla-rauchbier-marzen",ko:"슐렌케를라 라우흐비어 메르첸",name:"Aecht Schlenkerla Rauchbier Märzen",style:"rauchbier",
    styleNote:"제조사의 훈연 메르첸을 라우흐비어에 연결합니다.",region:"독일",abv:5.1,volumeMl:500,packageType:"병",
    producer:"Brauerei Heller-Trum",source:schlenkerla,flavor:"너도밤나무 훈연 맥아"},
    "https://business.veluga.kr/drink/321/487/","https://cdn.veluga.kr/files/supplier/16/package_variation/487.png");

  const eisbock = producer("prod-schneider-eisbock","Schneider Weisse · Aventinus Eisbock","https://mio.schneider-weisse.de/weissbier/aventinus-eisbock");
  velugaProduct({id:"schneider-aventinus-eisbock",ko:"슈나이더 아벤티누스 아이스복",name:"Schneider Aventinus Eisbock",style:"eisbock",
    styleNote:"밀맥주를 냉동 농축한 제품으로 아이스복에 관련 분류했습니다.",region:"독일",abv:12,originalWort:"25.5 °P",
    volumeMl:330,packageType:"병",producer:"G. Schneider & Sohn",source:eisbock},
    "https://business.veluga.kr/drink/159/235/","https://cdn.veluga.kr/files/supplier/6/drinks/19967_Layer_4.png");

  const koestritzer = producer("prod-koestritzer-schwarzbier","Köstritzer · Schwarzbier","https://www.koestritzer.de/biere/spezialitaeten/schwarzbier/");
  retail({id:"koestritzer-schwarzbier",ko:"쾨스트리처 슈바르츠비어",name:"Köstritzer Schwarzbier",style:"schwarzbier",
    region:"독일",abv:4.8,volumeMl:330,packageType:"병",producer:"Köstritzer Schwarzbierbrauerei",
    source:koestritzer,flavor:"볶은 맥아"}, "2108020006");

  const gilde = producer("prod-gilde-pilsner","Gilde Brauerei · Pilsener Export","https://gilde-brauerei.com/en/beers/pilsener-export-en/");
  retail({id:"gilde-pilsener",ko:"길데 필스너",name:"Gilde Pilsener",style:"german-pils",
    styleNote:"독일 양조장의 필스너 제품을 독일 필스에 연결합니다.",region:"독일",abv:4.9,volumeMl:500,
    packageType:"캔",producer:"Gilde Brauerei",source:gilde}, "2107050002");
  // Korean-made beers and additional Japanese products, with package-specific catalogue evidence.
  {
    const id="cass-fresh", url="https://business.veluga.kr/drink/19965/21292/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"카스 프레시",url,"국내 제조·유통 카탈로그");
    add({id:"cass-fresh",ko:"카스 프레시",name:"Cass Fresh",region:"대한민국",producer:"오비맥주",abv:4.5,volumeMl:500,packageType:"병",style:"international-lager",supplyType:"domestic",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/19965/pv/main/93b128b455b44e89bfffe62d4b624c4f_%E1%84%8F%E1%85%A1%E1%84%89%E1%85%B3-500ml.png",url,"벨루가",true)});
  }
  {
    const id="hanmac", url="https://business.veluga.kr/drink/19968/21299/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"한맥",url,"국내 제조·유통 카탈로그");
    add({id:"hanmac",ko:"한맥",name:"Hanmac",region:"대한민국",producer:"오비맥주",abv:4.6,volumeMl:500,packageType:"캔",style:"international-lager",supplyType:"domestic",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://hanmac.ob.co.kr/resources/images/index/ob-hanmac-beer-500ml-can.webp","https://hanmac.ob.co.kr/index.php","한맥 공식 홈페이지",true)});
  }
  {
    const id="terra", url="https://business.veluga.kr/drink/19064/21456/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"테라",url,"국내 제조·유통 카탈로그");
    add({id:"terra",ko:"테라",name:"Terra",region:"대한민국",producer:"하이트진로",abv:4.6,volumeMl:330,packageType:"병",style:"international-lager",supplyType:"domestic",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://cdn.veluga.kr/files/supplier/228/drinks/%E1%84%90%E1%85%A6%E1%84%85%E1%85%A1%20%E1%84%86%E1%85%A2%E1%86%A8%E1%84%8C%E1%85%AE(TERRA%20BEER)_%E1%84%92%E1%85%A1%E1%84%8B%E1%85%B5%E1%84%90%E1%85%B3%E1%84%8C%E1%85%B5%E1%86%AB%E1%84%85%E1%85%A9(hitejinro).png",url,"벨루가",true)});
  }
  {
    const id="kelly", url="https://business.veluga.kr/drink/25750/32624/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"켈리",url,"국내 제조·유통 카탈로그");
    add({id:"kelly",ko:"켈리",name:"Kelly",region:"대한민국",producer:"하이트진로",abv:4.5,volumeMl:330,packageType:"병",style:"international-lager",supplyType:"domestic",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/0/main/89886797d77b4ed482faae613c649cd6_%E1%84%8F%E1%85%A6%E1%86%AF%E1%84%85%E1%85%B5.png",url,"벨루가",true)});
  }
  {
    const id="jeju-wit", url="https://business.veluga.kr/drink/19919/21230/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"제주 위트 에일",url,"국내 제조·유통 카탈로그");
    add({id:"jeju-wit",ko:"제주 위트 에일",name:"Jeju Wit Ale",region:"대한민국",producer:"제주맥주",abv:5.3,volumeMl:500,packageType:"캔",style:"witbier",supplyType:"domestic",styleNote:"제품의 위트·화이트 에일 표현에 따른 관련 분류이며 세부 양조 방식은 미확인입니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/0/main/fdda4c667c154e5d9af0d866d7b63494_%E1%84%8C%E1%85%A6%E1%84%8C%E1%85%AE_%E1%84%8B%E1%85%B1%E1%84%90%E1%85%B3%E1%84%8B%E1%85%A6%E1%84%8B%E1%85%B5%E1%86%AF.png",url,"벨루가",true)});
  }
  {
    const id="jeju-pellong", url="https://business.veluga.kr/drink/19917/21226/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"제주 펠롱 에일",url,"국내 제조·유통 카탈로그");
    add({id:"jeju-pellong",ko:"제주 펠롱 에일",name:"Jeju Pellong Ale",region:"대한민국",producer:"제주맥주",abv:5.5,volumeMl:500,packageType:"캔",style:"american-pale-ale",supplyType:"domestic",styleNote:"페일 에일 제품에 연결한 관련 분류이며 미국식 세부 스타일은 미확인입니다.",domesticSource,
      image:image("https://drink-it.s3.ap-northeast-2.amazonaws.com/product/wbm_2311270005_1024.webp","https://worldbeermarket.kr/product/product_view.html?catcode=100000&page=11&prdcode=2311270005&s_order=wdate","월드비어마켓")});
  }
  {
    const id="gangseo-mild-ale", url="https://business.veluga.kr/drink/25884/27558/";
    const domesticSource=source("kr-"+id,"벨루가 · 강서 마일드 에일",url,"국내 제조·유통 카탈로그");
    const regional=source("kr-gangseo-regional","강원특별자치도 · 강서 마일드 에일 제품 정보","https://tradesupport.gwd.go.kr/portal/E10000/E10100/productView?prod_seq=534","국내 제품 자료");
    add({id,ko:"강서 마일드 에일",name:"Gangseo Mild Ale",region:"대한민국",producer:"세븐브로이맥주",
      abv:4.6,ibu:25,volumeMl:330,packageType:"병",style:"american-pale-ale",supplyType:"domestic",
      styleNote:"국내 카탈로그의 페일 에일 표현에 따른 관련 분류입니다.",domesticSource,relatedSources:[regional],
      image:image("https://cdn.veluga.kr/drinks/0/main/da30751add8f472e87a3d74a0bcad34c_%EA%B0%95%EC%84%9C%EB%A7%88%EC%9D%BC%EB%93%9C%EC%97%90%EC%9D%BC.png",url,"벨루가")});
  }
  {
    const id="yebisu", url="https://business.veluga.kr/drink/19899/21203/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"에비스",url,"국내 유통 카탈로그");
    add({id:"yebisu",ko:"에비스",name:"Yebisu Beer",region:"일본",producer:"Sapporo Breweries",abv:5,volumeMl:633,packageType:"병",style:"international-lager",supplyType:"imported",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/0/main/dc963ef4f5cd45a691cdedcfb8c860dc_yebisu.png",url,"벨루가",true)});
  }
  {
    const id="suntory-premium-malts", url="https://business.veluga.kr/drink/3576/3613/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"산토리 더 프리미엄 몰츠",url,"국내 유통 카탈로그");
    add({id:"suntory-premium-malts",ko:"산토리 더 프리미엄 몰츠",name:"Suntory The Premium Malt’s",region:"일본",producer:"Suntory",abv:5.5,volumeMl:334,packageType:"병",style:"international-lager",supplyType:"imported",styleNote:"제조사가 소개하는 필스너 계열에 연결한 관련 분류입니다.",domesticSource,
      image:image("https://cdn.veluga.kr/files/supplier/103/package_variation/3613.png",url,"벨루가")});
  }
  {
    const id="hitachino-yuzu", url="https://business.veluga.kr/drink/30669/32750/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"히타치노 네스트 유자 라거",url,"국내 유통 카탈로그");
    add({id:"hitachino-yuzu",ko:"히타치노 네스트 유자 라거",name:"Hitachino Nest Yuzu Lager",region:"일본",producer:"Kiuchi Brewery",abv:5.5,volumeMl:330,packageType:"병",style:"international-lager",supplyType:"imported",styleNote:"밝은 라거 제품에 연결한 관련 분류이며 BJCP 세부 스타일 판정은 아닙니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/30669/pv/main/a1b1a631bc684560aa18a9028d1a6740_%E1%84%92%E1%85%B5%E1%84%90%E1%85%A1%E1%84%8E%E1%85%B5%E1%84%82%E1%85%A9_%E1%84%82%E1%85%A6%E1%84%89%E1%85%B3%E1%84%90%E1%85%B3_%E1%84%8B%E1%85%B2%E1%84%8C%E1%85%A1_%E1%84%85%E1%85%A1%E1%84%80%E1%85%A5.png",url,"벨루가",true)});
  }
  {
    const id="hitachino-white", url="https://business.veluga.kr/drink/25882/27556/";
    const domesticSource=source("kr-"+id,"벨루가 · "+"히타치노 네스트 화이트 에일",url,"국내 유통 카탈로그");
    add({id:"hitachino-white",ko:"히타치노 네스트 화이트 에일",name:"Hitachino Nest White Ale",region:"일본",producer:"Kiuchi Brewery",abv:5.5,volumeMl:330,packageType:"병",style:"witbier",supplyType:"imported",styleNote:"제품의 위트·화이트 에일 표현에 따른 관련 분류이며 세부 양조 방식은 미확인입니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/0/main/41aaaf1998704f209a4b43836b0cfe2e_Hitachino_Nest_White_Ale.png",url,"벨루가",true)});
  }
  {
    const url="https://business.veluga.kr/drink/19890/21185/";
    const domesticSource=source("kr-kloud-draft","벨루가 · 클라우드 생 드래프트",url,"국내 제조·유통 카탈로그");
    add({id:"kloud-draft",ko:"클라우드 생 드래프트",name:"Kloud 生 Draft",region:"대한민국",producer:"롯데칠성음료",
      abv:4.5,volumeMl:330,packageType:"병",style:"international-lager",supplyType:"domestic",
      styleNote:"밝은 라거 제품에 연결한 관련 분류입니다.",domesticSource,
      image:image("https://cdn.veluga.kr/drinks/0/main/b335a7b0ee064079b851e88ec86afba6_%E1%84%8F%E1%85%B3%E1%86%AF%E1%84%85%E1%85%A1%E1%84%8B%E1%85%AE%E1%84%83%E1%85%B3_%E1%84%89%E1%85%A2%E1%86%BC.png",url,"벨루가",true)});
  }
  {
    const url="https://business.veluga.kr/drink/19822/21104/";
    const domesticSource=source("kr-asahi-dry-black","벨루가 · 아사히 드라이 블랙",url,"국내 유통 카탈로그");
    add({id:"asahi-dry-black",ko:"아사히 드라이 블랙",name:"Asahi Super Dry Black",region:"일본",producer:"Asahi Breweries",
      abv:5.5,volumeMl:500,packageType:"캔",style:"international-dark-lager",supplyType:"imported",
      styleNote:"다크 라거 표현에 따른 관련 분류입니다.",domesticSource,
      image:image("https://cdn.veluga.kr/files/supplier/287/drinks/6.%E1%84%8C%E1%85%AE%E1%84%85%E1%85%A9%E1%86%BA%E1%84%83%E1%85%A6%E1%84%8B%E1%85%A1%E1%84%89%E1%85%A1%E1%84%92%E1%85%B5%E1%84%8C%E1%85%AE%E1%84%85%E1%85%B2_%E1%84%8B%E1%85%A1%E1%84%89%E1%85%A1%E1%84%92%E1%85%B5_%E1%84%89%E1%85%AE%E1%84%91%E1%85%A5_%E1%84%83%E1%85%B3%E1%84%85%E1%85%A1%E1%84%8B%E1%85%B5-%E1%84%83%E1%85%B3%E1%84%85%E1%85%A1%E1%84%8B%E1%85%B5_%E1%84%87%E1%85%B3%E1%86%AF%E1%84%85%E1%85%A2%E1%86%A8.png",url,"벨루가",true)});
  }
  {
    const domesticSource=source("kr-kirin-local","연합뉴스 · 기린 이치방 국내 캔 생산","https://www.yna.co.kr/amp/view/AKR20261009032500030","국내 생산 보도");
    const catalogue=source("kr-kirin-catalogue","벨루가 · 기린 이치방 500mL 캔","https://business.veluga.kr/drink/5344/5517/","국내 유통 카탈로그");
    add({id:"kirin-ichiban-local",ko:"기린 이치방 시보리",name:"Kirin Ichiban",region:"대한민국",brandCountry:"일본",
      producer:"하이트진로",volumeMl:500,packageType:"캔",style:"international-lager",supplyType:"domestic",
      styleNote:"밝은 라거 제품에 연결한 관련 분류입니다.",domesticSource,relatedSources:[catalogue],
      marketNote:"일본 브랜드의 국내 라이선스 생산 캔입니다. 일본산 수입품도 유통될 수 있습니다. 국내 생산품 도수는 별도 확인이 필요합니다.",
      image:image("https://cdn.veluga.kr/files/supplier/143/drinks/%EA%B8%B0%EB%A6%B0%20%EC%9D%B4%EC%B9%98%EB%B0%A9(Kirin%20Ichiban)-%EC%BA%94(500mL).png","https://business.veluga.kr/drink/5344/5517/","벨루가",true)});
  }
  // URL review is separate from the original factual/market confirmation date.
  const unavailable=new Set(["prod-schneider-aventinus","prod-samuel-taddy","prod-samuel-oatmeal","prod-samuel-nut-brown","prod-schneider-eisbock","kr-gangseo-regional"]);
  const limited=new Set(["kr-corona-extra"]);
  for(const [id,record] of Object.entries(registry)){
    record.linkReview={date:"2026-12-28",status:unavailable.has(id)?"unavailable":limited.has(id)?"limited":"opened"};
  }
})();

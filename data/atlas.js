// Subject registry. Add a new subject script and registry entry to extend the atlas.
window.ATLAS = {
  subjects: [
    {
      id: "beer", title: "맥주 아틀라스", number: "001",
      description: "한 잔의 맥주에서 시작하는 지식 지도. 발효 방식과 원료, 지역의 전통을 따라 다양한 맥주 스타일을 탐색하세요.",
      illustration: "assets/beer-illustration.svg", illustrationCaption: "THE BEER ATLAS",
      dataKey: "beer"
    }
  ],
  sources: {
    bjcp: { name: "BJCP · 2021 Beer Style Guidelines", url: "https://styles.bjcp.org/bjcp-2021-beer" },
    ba: { name: "Brewers Association · Style Guidelines", url: "https://www.brewersassociation.org/edu/brewers-association-beer-style-guidelines/" },
    ancient: { name: "Peter Damerow · Sumerian Beer", url: "https://cdli.earth/articles/cdlj/2012-2" },
    process: { name: "University of Michigan · Beer", url: "https://encyclopedia.che.engin.umich.edu/beer/" },
    lager: { name: "FEMS Yeast Research · Lager yeast history", url: "https://academic.oup.com/femsyr/article/doi/10.1093/femsyr/foad023/7142826" },
    czech: { name: "CzechTourism · Pilsner history", url: "https://www.visitczechia.com/en-us/news/2017/09/n-czech-beer-journey" }
  }
};

Object.assign(window.ATLAS.sources, {
  hopsHistory: {name:"The Met · 중세 맥주와 홉", url:"https://www.metmuseum.org/perspectives/medieval-beers-oktoberfest"},
  hopsScience: {name:"Oklahoma State University · 홉의 역할", url:"https://extension.okstate.edu/fact-sheets/from-seed-to-sip-a-small-batch-hop-experiment"},
  yeast: {name:"BJCP · 효모와 발효", url:"https://www.bjcp.org/exam-certification/program/studying/beer-exam-study-guide/yeast-and-fermentation/"},
  temp: {name:"NC State · 맥주의 발효 온도", url:"https://news.ncsu.edu/2015/12/science-of-beer-2015/"},
  microbes: {name:"The Microbiology of Malting and Brewing", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3668669/"},
  hopTrade: {name:"University of Toronto · 중세 맥주와 교역", url:"https://www.economics.utoronto.ca/munro5/FromWinetoBeerBelgium.pdf"}
});

// Beer research sources. Producer pages support published product specifications only.
Object.assign(window.ATLAS.sources, {
  belgiumCulture:{docId:"S34",name:"UNESCO · 벨기에 맥주 문화",url:"https://ich.unesco.org/en/RL/beer-culture-in-belgium-01062"},
  japanHistory:{docId:"S35",name:"Brewery Convention of Japan · 일본 맥주 산업사",url:"https://www.brewers.or.jp/english/09-history.html"},
  koreaHistory:{docId:"S36",name:"국립민속박물관 · 맥주",url:"https://folkency.nfm.go.kr/topic/detail/7567"},
  koreanBrewing:{docId:"S37",name:"History of Korean brewing industry (2020)",url:"https://koreascience.or.kr/article/JAKO202018853212275.do"},
  sorghum:{docId:"S38",name:"Maize and Sorghum as Raw Materials for Brewing (2021)",url:"https://www.mdpi.com/2076-3417/11/7/3139"},
  umqombothi:{docId:"S39",name:"Scientific Reports · Umqombothi 제조 연구 (2021)",url:"https://www.nature.com/articles/s41598-021-00097-w"},
  water:{docId:"S40",name:"Montana State University · 양조수 미네랄",url:"https://www.montana.edu/barleybreeding/learning-center/brewer-resources/ionic/mineral-impacts.html"},
  analytics:{docId:"S41",name:"Analytica Chimica Acta · 맥주 분석과 품질관리 (2019)",url:"https://www.sciencedirect.com/science/article/pii/S0003267019308992"},
  hopChemistry:{docId:"S42",name:"Fundamentals of beer and hop chemistry (2000)",url:"https://doi.org/10.1590/S0100-40422000000100019"},
  flavorFaults:{docId:"S43",name:"BJCP · Beer Characteristics",url:"https://www.bjcp.org/exam-certification/program/studying/beer-exam-study-guide/troubleshooting/"},
  oxidation:{docId:"S44",name:"Journal of the Institute of Brewing · 산화 안정성 리뷰 (2022)",url:"https://doi.org/10.1002/jib.699"},
  labBrewing:{docId:"S45",name:"Current Protocols · Brewing and Analyzing Beer (2019)",url:"https://doi.org/10.1002/cpmc.91"},
  maltQuality:{docId:"S46",name:"Influence of malt composition on the quality of a top fermented beer (2020)",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8076352/"},
  sierra:{docId:"S47",name:"Sierra Nevada · Pale Ale 제품 정보",url:"https://sierranevada.com/brews/pale-ale"},
  guinness:{docId:"S48",name:"Guinness · Draught 한국 제품 정보",url:"https://www.guinness.com/ko-kr/beers/guinness-draught"},
  westmalle:{docId:"S49",name:"Westmalle · Tripel 제품 정보",url:"https://www.trappistwestmalle.be/en/trappist-beer/westmalle-tripel/"},
  weihenstephan:{docId:"S50",name:"Weihenstephan · Wheat Beer 제품 정보",url:"https://www.weihenstephaner.de/en/our-beers/wheat-beer"},
  urquell:{docId:"S51",name:"Plzeňský Prazdroj · Pilsner Urquell 제품 정보",url:"https://www.prazdroj.cz/en/znacka/pilsner-urquell"},
  chinaAncient:{docId:"S13",name:"PNAS · 미자야 유적의 곡물 잔류물 (2016)",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4988576/"},
  hansen:{docId:"S27",name:"Carlsberg · Emil C. Hansen",url:"https://carlsberg.com/en-ca/pioneers/emil-c-hansen/"},
  craftHistory:{docId:"S29",name:"Smithsonian · Sierra Nevada Pale Ale",url:"https://americanhistory.si.edu/ja/collections/object/nmah_1854865"}
});
for (const key of ["belgiumCulture","japanHistory","koreaHistory","koreanBrewing","sorghum","umqombothi","water","analytics","hopChemistry","flavorFaults","oxidation","labBrewing","maltQuality","sierra","guinness","westmalle","weihenstephan","urquell"]) {
  window.ATLAS.sources[key].checked = "2026-12-26";
}

// Existing documentation identifiers. No new checked date for previously collected pages.
Object.entries({
  bjcp:"S21",ba:"S20",ancient:"S22",process:"S18",lager:"S08",czech:"S26",
  hopsHistory:"S52",hopsScience:"S53",yeast:"S54",temp:"S55",microbes:"S56",hopTrade:"S57"
}).forEach(([key,docId])=>{window.ATLAS.sources[key].docId=docId;});
window.ATLAS.sources.bjcp.checked="2026-12-26";

// Ingredient reference sheets, checked 2026-12-28.
for (const [id,docId,name,url] of [
  ["hopCascade","S58","Yakima Chief Hops · Cascade","https://www.yakimachief.com/variety/cascade"],
  ["hopCitra","S59","Yakima Chief Hops · Citra","https://www.yakimachief.ca/variety/citra-brand"],
  ["hopMosaic","S60","Yakima Chief Hops · Mosaic","https://www.yakimachief.com/variety/mosaic-brand"],
  ["hopSaaz","S61","Yakima Chief Hops · Czech Saaz","https://www.yakimachief.com/variety/saaz-czs01"],
  ["hopHallertau","S62","Yakima Chief Hops · Hallertauer Mittelfrüher","https://www.yakimachief.com/variety/hallertauer-mittelfruher"],
  ["maltPils","S63","Weyermann · Pilsner Malt","https://www.weyermann.de/en-us/product/weyermann-pilsner-malt-2/"],
  ["maltCrystal","S64","Weyermann · CARAMUNICH Type 1","https://www.weyermann.de/en-us/product/weyermann-caramunich-type-1-2/"],
  ["waterBjcp","S65","BJCP · Water","https://www.bjcp.org/exam-certification/program/studying/beer-exam-study-guide/water/"],
  ["yeastUS05","S66","Fermentis · SafAle US-05","https://fermentis.com/en/product/safale-us-05/"],
  ["hopSimcoe","S67","Yakima Chief Hops · Simcoe","https://www.yakimachief.com/variety/simcoe-brand"]
]) window.ATLAS.sources[id]={docId,name,url,checked:"2026-12-28"};

// Original research links were reviewed separately from content confirmation.
for(const [id,record] of Object.entries(window.ATLAS.sources)){
  if(record.checked==="2026-12-28")continue;
  const unavailable=["process","hopsScience","koreanBrewing","hopChemistry","oxidation","labBrewing","westmalle","craftHistory"];
  const limited=["microbes","belgiumCulture","maltQuality","chinaAncient","urquell","water"];
  record.linkReview={date:"2026-12-28",status:unavailable.includes(id)?"unavailable":limited.includes(id)?"limited":"opened"};
}

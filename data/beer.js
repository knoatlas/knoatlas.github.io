// Editorial navigation groups can overlap. A style may belong to multiple groups.
window.ATLAS_DATA = window.ATLAS_DATA || {};
window.ATLAS_DATA.beer = {
  families: [
    {id:"ale", label:"에일", en:"Ale", symbol:"A", bg:"#f5dfae", ink:"#80551c"},
    {id:"lager", label:"라거", en:"Lager", symbol:"L", bg:"#dbe8e9", ink:"#42636b"},
    {id:"mixed", label:"자연·혼합발효", en:"Mixed / Spontaneous", symbol:"M", bg:"#e8dded", ink:"#6c527b"},
    {id:"other", label:"다양한 전통", en:"Other traditions", symbol:"＋", bg:"#e4e8d0", ink:"#50633a"}
  ],
  groups: [
    {id:"pale-ale", name:"페일 에일", family:"ale", note:"홉과 맥아의 균형을 중심으로 발전한 밝은 에일 계열입니다.",
      styles:[
        ["english-pale-ale","잉글리시 페일 에일","English Pale Ale","영국식 맥아의 빵과 토스트 풍미가 홉과 어우러집니다.","영국","토스트, 꽃, 허브"],
        ["american-pale-ale","아메리칸 페일 에일","American Pale Ale","미국 홉의 감귤과 솔 향이 자주 강조되는 페일 에일입니다.","미국","감귤, 솔, 맥아"],
        ["bitter","비터","English Bitter","영국 펍 문화와 연결된 에일로 강도에 따라 여러 형태가 있습니다.","영국","비스킷, 흙, 허브"]
      ]},
    {id:"ipa", name:"IPA", family:"ale", note:"홉의 향과 쓴맛을 중심으로 여러 지역적 변형이 발달했습니다.",
      styles:[
        ["english-ipa","잉글리시 IPA","English IPA","영국식 맥아와 홉의 균형이 특징인 IPA입니다.","영국","허브, 흙, 토스트"],
        ["american-ipa","아메리칸 IPA","American IPA","미국 홉의 향과 뚜렷한 쓴맛을 살리는 에일입니다.","미국","감귤, 솔, 열대과일"],
        ["west-coast-ipa","웨스트 코스트 IPA","West Coast IPA","건조한 마무리와 선명한 홉 풍미가 흔합니다.","미국","솔, 자몽, 쓴맛"],
        ["hazy-ipa","헤이지 IPA","Hazy IPA / New England IPA","탁한 외관과 과일을 연상시키는 홉 향이 흔한 IPA입니다.","미국","망고, 감귤, 부드러운 질감"],
        ["double-ipa","더블 IPA","Double IPA","일반적인 IPA보다 높은 강도와 풍부한 홉 풍미를 지향합니다.","미국","열대과일, 솔, 알코올"],
        ["session-ipa","세션 IPA","Session IPA","비교적 낮은 도수에서 홉 향을 강조하는 표현입니다.","다지역","감귤, 홉, 가벼운 질감"],
        ["black-ipa","블랙 IPA","Black IPA","어두운 색과 홉 중심의 풍미를 결합한 스타일입니다.","다지역","솔, 볶은 곡물"],
        ["belgian-ipa","벨지안 IPA","Belgian IPA","벨기에식 발효 향과 IPA의 홉 풍미를 결합합니다.","벨기에 계열","정향, 과일, 홉"]
      ]},
    {id:"dark-ale", name:"포터 · 스타우트", family:"ale", note:"볶은 곡물 향이 흔한 어두운 에일 계열입니다. 발틱 포터는 라거 효모도 자주 사용합니다.",
      styles:[
        ["porter","포터","Porter","맥아의 토스트와 볶은 향이 중심이 되는 어두운 맥주입니다.","영국","초콜릿, 토스트"],
        ["dry-stout","드라이 스타우트","Dry Stout","볶은 곡물의 풍미와 비교적 건조한 마무리가 특징입니다.","아일랜드","커피, 볶은 곡물"],
        ["sweet-stout","스위트 스타우트","Sweet Stout","상대적으로 달고 부드러운 인상을 주는 스타우트입니다.","영국","초콜릿, 단맛"],
        ["oatmeal-stout","오트밀 스타우트","Oatmeal Stout","귀리를 활용해 부드러운 질감을 내는 스타우트입니다.","영국 계열","귀리, 커피, 질감"],
        ["imperial-stout","임페리얼 스타우트","Imperial Stout","높은 도수와 진한 볶은 풍미를 가진 강한 스타우트입니다.","영국 계열","초콜릿, 커피, 말린 과일"]
      ]},
    {id:"wheat", name:"밀맥주", family:"ale", note:"밀을 사용하는 맥주에는 서로 다른 지역과 발효 전통이 있습니다.",
      styles:[
        ["weissbier","바이스비어","Weissbier","독일식 밀맥주로 바나나와 정향을 연상시키는 발효 향이 흔합니다.","독일","바나나, 정향"],
        ["dunkles-weissbier","둔클레스 바이스비어","Dunkles Weissbier","독일식 밀맥주의 발효 향에 어두운 맥아 풍미가 더해집니다.","독일","바나나, 빵 껍질"],
        ["weizenbock","바이젠복","Weizenbock","독일식 밀맥주의 향을 강한 도수와 결합한 스타일입니다.","독일","바나나, 말린 과일"],
        ["witbier","위트비어","Witbier","벨기에식 밀맥주로 고수와 오렌지 껍질을 쓰는 전통이 있습니다.","벨기에","감귤, 고수, 밀"],
        ["american-wheat","아메리칸 휘트","American Wheat Beer","밀 풍미와 비교적 절제된 발효 향이 흔합니다.","미국","밀, 가벼운 홉"]
      ]},
    {id:"belgian", name:"벨기에 · 농가 에일", family:"ale", note:"벨기에와 주변 지역의 다양한 양조 전통을 묶어 탐색합니다.",
      styles:[
        ["saison","세종","Saison","건조한 마무리와 과일·향신료 계열 발효 향이 흔합니다.","벨기에","후추, 과일"],
        ["dubbel","두벨","Dubbel","어두운 과일과 맥아 풍미가 어우러지는 벨기에식 에일입니다.","벨기에","건포도, 캐러멜"],
        ["tripel","트리펠","Tripel","밝은 색과 높은 도수, 향신료 계열 발효 향이 흔합니다.","벨기에","배, 정향, 허브"],
        ["belgian-dark-strong","벨지안 다크 스트롱","Belgian Dark Strong Ale","강한 도수와 어두운 과일 풍미가 특징입니다.","벨기에","자두, 건포도"],
        ["biere-de-garde","비에르 드 가르드","Bière de Garde","프랑스 북부의 저장 양조 전통과 연결된 맥주입니다.","프랑스","토스트, 맥아"]
      ]},
    {id:"pale-lager", name:"페일 라거 · 필스너", family:"lager", note:"밝은 색의 라거로 맥아와 홉의 균형에 따라 여러 스타일이 있습니다.",
      styles:[
        ["czech-pale-lager","체코 페일 라거","Czech Pale Lager","밝은 색과 부드러운 맥아·홉 풍미의 체코식 라거입니다.","체코","빵, 허브"],
        ["czech-premium-lager","체코 프리미엄 페일 라거","Czech Premium Pale Lager","맥아의 풍부함과 홉의 쓴맛을 균형 있게 보여줍니다.","체코","빵, 꽃, 홉"],
        ["german-pils","독일 필스","German Pils","비교적 건조한 마무리와 선명한 홉의 쓴맛이 특징입니다.","독일","허브, 쓴맛"],
        ["helles","뮌헨 헬레스","Munich Helles","부드러운 밝은 맥아 풍미가 중심인 라거입니다.","독일","곡물, 빵"],
        ["american-lager","아메리칸 라거","American Lager","절제된 풍미와 가벼운 질감이 흔한 라거입니다.","미국","가벼운 곡물"],
        ["light-lager","아메리칸 라이트 라거","American Light Lager","가벼운 질감과 낮은 풍미 강도를 지향합니다.","미국","가벼운 질감"],
        ["international-lager","인터내셔널 페일 라거","International Pale Lager","밝은 색과 비교적 절제된 풍미의 넓은 라거 범주입니다.","다지역","곡물, 약한 홉"]
      ]},
    {id:"amber-lager", name:"앰버 · 다크 라거", family:"lager", note:"맥아의 가열과 원료 선택에 따라 호박색부터 검은색까지 나타납니다.",
      styles:[
        ["vienna-lager","비엔나 라거","Vienna Lager","호박색과 토스트 같은 맥아 풍미가 특징입니다.","오스트리아","토스트, 빵"],
        ["marzen","메르첸","Märzen","구운 맥아 풍미가 두드러지는 라거 전통입니다.","독일","빵 껍질, 토스트"],
        ["festbier","페스트비어","Festbier","밝은 색과 맥아 풍미를 가진 독일 축제 라거입니다.","독일","맥아, 빵"],
        ["dunkel","뮌헨 둔켈","Munich Dunkel","진한 맥아의 빵 껍질 풍미가 특징인 어두운 라거입니다.","독일","토스트, 맥아"],
        ["schwarzbier","슈바르츠비어","Schwarzbier","검은 색과 절제된 볶은 향을 가진 라거입니다.","독일","볶은 곡물, 코코아"],
        ["bock","복","Bock","맥아 풍미가 풍부한 강한 독일식 라거 계열입니다.","독일","맥아, 토스트"],
        ["doppelbock","도펠복","Doppelbock","강한 도수와 깊은 맥아 풍미를 지향하는 복 계열입니다.","독일","맥아, 말린 과일"],
        ["baltic-porter","발틱 포터","Baltic Porter","강한 어두운 포터 계열로 라거 효모가 흔히 쓰입니다.","발트 지역","초콜릿, 말린 과일"]
      ]},
    {id:"sour", name:"산미 · 자연·혼합발효", family:"mixed", note:"효모와 세균의 작용, 환경에서 유입된 미생물, 숙성 방식을 함께 살펴야 합니다.",
      styles:[
        ["lambic","람빅","Lambic","벨기에의 자연발효 전통과 숙성으로 알려진 밀맥주입니다.","벨기에","산미, 흙, 숙성 향"],
        ["gueuze","괴즈","Gueuze","서로 다른 숙성 단계의 람빅을 혼합하는 전통입니다.","벨기에","산미, 탄산, 과일"],
        ["kriek","크릭","Kriek","체리를 활용하는 람빅 계열 전통입니다.","벨기에","체리, 산미"],
        ["flanders-red","플랑드르 레드","Flanders Red Ale","숙성과 미생물의 작용으로 과일 같은 산미가 나타납니다.","벨기에","붉은 과일, 산미"],
        ["oud-bruin","아우드 브라윈","Oud Bruin","갈색 맥아 풍미와 숙성 산미가 어우러지는 플랑드르 전통입니다.","벨기에","캐러멜, 산미"],
        ["wild-ale","와일드 에일","Wild Ale","비전통적 효모와 혼합 미생물을 활용하는 넓은 표현입니다.","다지역","산미, 다양한 발효 향"]
      ]},
    {id:"other-traditions", name:"기타 전통", family:"other", note:"발효와 숙성의 조합이 독특한 전통을 모았습니다.",
      styles:[
        ["kolsch","쾰시","Kölsch","에일 효모로 발효한 뒤 차갑게 숙성하는 쾰른 전통입니다.","독일","배, 맥아, 깔끔함"],
        ["altbier","알트비어","Altbier","에일 발효와 저온 숙성을 활용하는 뒤셀도르프 전통입니다.","독일","토스트, 홉"],
        ["california-common","캘리포니아 커먼","California Common","라거 효모를 비교적 따뜻하게 발효하는 미국 전통입니다.","미국","토스트, 허브"],
        ["gose","고제","Gose","소금과 고수를 사용하는 전통이 있는 산미 있는 밀맥주입니다.","독일","산미, 소금, 고수"],
        ["berliner-weisse","베를리너 바이세","Berliner Weisse","가벼운 질감과 산미를 가진 독일식 밀맥주입니다.","독일","산미, 밀"],
        ["rauchbier","라우흐비어","Rauchbier","훈연 맥아의 향을 특징으로 하는 독일식 맥주입니다.","독일","연기, 토스트"]
      ]}
  ],
  sources: ["bjcp","ba","process","ancient","lager","czech","hopsHistory","hopsScience","hopTrade","yeast","temp","microbes"]
};
// Primary fermentation tags for styles whose editorial group spans families.
window.ATLAS_DATA.beer.familyOverrides = {
  "baltic-porter":"lager", "kolsch":"ale", "altbier":"ale",
  "california-common":"lager", "gose":"mixed", "berliner-weisse":"mixed",
  "rauchbier":"lager"
};

window.ATLAS_DATA.beer.guide = {
  process: [
    {title:"제맥과 당화", text:"곡물을 발아시켜 얻은 맥아의 효소로 전분을 발효 가능한 당으로 바꿉니다.", source:"process"},
    {title:"맥즙과 홉", text:"당이 든 액체를 분리하고 끓이며 홉의 쓴맛과 향을 조절합니다.", source:"process"},
    {title:"발효와 숙성", text:"효모가 당을 알코올과 이산화탄소로 바꿉니다. 이후 숙성과 탄산 조절을 거칩니다.", source:"process"}
  ],
  history: [
    {title:"고대 메소포타미아", date:"기원전 3천년기", text:"설형문자 기록에 곡물 음료의 생산과 공급이 등장합니다.", source:"ancient"},
    {title:"바이에른의 저온 양조", date:"근세 유럽", text:"겨울철 양조와 차가운 저장 공간을 활용한 전통이 라거의 역사와 연결됩니다.", source:"lager"},
    {title:"플젠의 필스너", date:"1842년", text:"오늘날 체코의 플젠에서 밝은 색의 라거가 양조되어 필스너 전통이 시작됐습니다.", source:"czech"}
  ]
};

// Typical ingredient associations for search. These are not product recipes.
window.ATLAS_DATA.beer.ingredientTags = {
  "weissbier":["밀","보리맥아"], "dunkles-weissbier":["밀","보리맥아"],
  "weizenbock":["밀","보리맥아"], "witbier":["밀","보리맥아","고수","오렌지"],
  "american-wheat":["밀","보리맥아"], "oatmeal-stout":["귀리","보리맥아"],
  "gose":["밀","소금","고수"], "berliner-weisse":["밀","보리맥아"],
  "lambic":["밀","보리맥아"], "gueuze":["밀","보리맥아"],
  "kriek":["밀","체리"], "rauchbier":["훈연 맥아","보리맥아"]
};

// BJCP 2021 references. Some commercial variants map to a broader guideline.
window.ATLAS_DATA.beer.bjcpReferences = {
  "american-pale-ale": {
    "code": "18B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/18/18b-american-pale-ale"
  },
  "bitter": {
    "code": "11B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/11/11b-best-bitter"
  },
  "english-ipa": {
    "code": "12C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/12/12c-english-ipa"
  },
  "american-ipa": {
    "code": "21A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/21/21a-american-ipa"
  },
  "hazy-ipa": {
    "code": "21C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/21/21c-hazy-ipa"
  },
  "double-ipa": {
    "code": "22A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/22/22a-double-ipa"
  },
  "west-coast-ipa": {
    "code": "21A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/21/21a-american-ipa"
  },
  "black-ipa": {
    "code": "21B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/21/21b-specialty-ipa"
  },
  "belgian-ipa": {
    "code": "21B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/21/21b-specialty-ipa"
  },
  "porter": {
    "code": "13C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/13/13c-english-porter"
  },
  "dry-stout": {
    "code": "15B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/15/15b-irish-stout"
  },
  "sweet-stout": {
    "code": "16A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/16/16a-sweet-stout"
  },
  "oatmeal-stout": {
    "code": "16B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/16/16b-oatmeal-stout"
  },
  "imperial-stout": {
    "code": "20C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/20/20c-imperial-stout"
  },
  "weissbier": {
    "code": "10A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/10/10a-weissbier"
  },
  "dunkles-weissbier": {
    "code": "10B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/10/10b-dunkles-weissbier"
  },
  "weizenbock": {
    "code": "10C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/10/10c-weizenbock"
  },
  "witbier": {
    "code": "24A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/24/24a-witbier"
  },
  "american-wheat": {
    "code": "1D",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/1/1d-american-wheat-beer"
  },
  "saison": {
    "code": "25B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/25/25b-saison"
  },
  "dubbel": {
    "code": "26B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/26/26b-belgian-dubbel"
  },
  "tripel": {
    "code": "26C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/26/26c-belgian-tripel"
  },
  "belgian-dark-strong": {
    "code": "26D",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/26/26d-belgian-dark-strong-ale"
  },
  "biere-de-garde": {
    "code": "24C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/24/24c-biere-de-garde"
  },
  "czech-pale-lager": {
    "code": "3A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/3/3a-czech-pale-lager"
  },
  "czech-premium-lager": {
    "code": "3B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/3/3b-czech-premium-pale-lager"
  },
  "german-pils": {
    "code": "5D",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/5/5d-german-pils"
  },
  "helles": {
    "code": "4A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/4/4a-munich-helles"
  },
  "american-lager": {
    "code": "1B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/1/1b-american-lager"
  },
  "light-lager": {
    "code": "1A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/1/1a-american-light-lager"
  },
  "international-lager": {
    "code": "2A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/2/2a-international-pale-lager"
  },
  "vienna-lager": {
    "code": "7A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/7/7a-vienna-lager"
  },
  "marzen": {
    "code": "6A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/6/6a-marzen"
  },
  "festbier": {
    "code": "4B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/4/4b-festbier"
  },
  "dunkel": {
    "code": "8A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/8/8a-munich-dunkel"
  },
  "schwarzbier": {
    "code": "8B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/8/8b-schwarzbier"
  },
  "doppelbock": {
    "code": "9A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/9/9a-doppelbock"
  },
  "baltic-porter": {
    "code": "9C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/9/9c-baltic-porter"
  },
  "lambic": {
    "code": "23D",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23d-lambic"
  },
  "gueuze": {
    "code": "23E",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23e-gueuze"
  },
  "kriek": {
    "code": "23F",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23f-fruit-lambic"
  },
  "flanders-red": {
    "code": "23B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23b-flanders-red-ale"
  },
  "oud-bruin": {
    "code": "23C",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23c-oud-bruin"
  },
  "kolsch": {
    "code": "5B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/5/5b-kolsch"
  },
  "altbier": {
    "code": "7B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/7/7b-altbier"
  },
  "california-common": {
    "code": "19B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/19/19b-california-common"
  },
  "gose": {
    "code": "23G",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23g-gose"
  },
  "berliner-weisse": {
    "code": "23A",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/23/23a-berliner-weisse"
  },
  "rauchbier": {
    "code": "6B",
    "url": "https://styles.bjcp.org/bjcp-2021-beer/6/6b-rauchbier"
  }
};

// Historical and process context used by the guide and individual style panels.
window.ATLAS_DATA.beer.context = {
  fermentation: {
    ale: {
      title:"에일 · 상면발효 전통",
      text:"주로 S. cerevisiae 계열 효모를 사용합니다. 전통적인 발효조에서는 활발한 발효 중 효모가 거품과 함께 표면에 모여 이를 거두어 재사용할 수 있었습니다. 현대 발효조에서는 에일 효모도 바닥에 모입니다. 보통 실온에 가까운 비교적 높은 온도에서 발효하며, 균주에 따라 과일 향을 내는 에스터가 두드러질 수 있습니다.",
      sources:["yeast","microbes","temp"]
    },
    lager: {
      title:"라거 · 하면발효와 저온 숙성",
      text:"주로 저온에 적응한 S. pastorianus 계열 효모를 사용합니다. 전통적으로 효모가 바닥에 모이는 양상과 연결되며, 전형적인 라거 발효 온도는 약 7~15°C이지만 균주와 공정에 따라 달라집니다. 발효 후 차갑게 저장하는 라거링은 효모 침전과 향미 변화에 기여합니다. 발효 온도와 숙성 온도는 서로 다른 단계의 값입니다.",
      sources:["lager","yeast","temp"]
    },
    mixed: {
      title:"자연·혼합발효",
      text:"효모와 유산균 등 여러 미생물이 산미와 향에 관여할 수 있습니다. 자연 유입과 배양 미생물 접종은 구별되는 방식입니다. 산미가 있다고 모두 자연발효인 것은 아니며, 산미 형성 방법은 스타일과 생산자에 따라 달라집니다.",
      sources:["microbes","bjcp"]
    }
  },
  // Styles with different fermentation and conditioning traditions.
  overrides: {
    kolsch:{family:"ale", extra:"쾰시는 에일 효모로 발효한 뒤 저온 숙성하는 전통입니다. 차가운 숙성만으로 라거 효모를 썼다고 판단할 수 없습니다.",sources:["bjcp"]},
    altbier:{family:"ale", extra:"알트비어는 상면발효 후 저온 숙성하는 전통입니다. 효모와 숙성 방식이 각각의 특징에 기여합니다.",sources:["bjcp"]},
    "california-common":{family:"lager", extra:"라거 효모를 비교적 따뜻한 조건에서 발효하는 전통으로, 온도만으로 효모 계열을 판정하기 어렵습니다.",sources:["bjcp"]},
    "baltic-porter":{family:"lager", extra:"포터 계열의 역사와 연결되지만 오늘날 라거 효모를 사용하는 경우가 흔합니다. 생산자에 따라 발효 방식이 다릅니다.",sources:["bjcp"]},
    gose:{family:"mixed", extra:"고제의 산미는 유산균 발효 등으로 형성할 수 있습니다. 반드시 환경 미생물에 맡겨 발효하는 것은 아닙니다.",sources:["bjcp"]},
    "berliner-weisse":{family:"mixed", extra:"베를리너 바이세는 유산균이 만드는 산미가 중요합니다. 산미 형성과 효모 발효의 순서는 양조 방식에 따라 달라집니다.",sources:["bjcp"]},
    "rauchbier":{family:"lager", extra:"라우흐비어의 대표적인 밤베르크 양식은 훈연 맥아와 라거 발효를 연결합니다. 훈연은 원료 처리 방식입니다.",sources:["bjcp"]},
    "biere-de-garde":{family:"ale", extra:"비에르 드 가르드는 저장 전통과 연결되며 에일 또는 라거 효모를 쓰는 사례가 있습니다.",sources:["bjcp"]},
    "bitter":{family:"ale",extra:"영국 비터는 캐스크에서 추가 발효와 숙성을 거치는 전통이 있습니다.",sources:["bjcp"]},
    lambic:{family:"mixed",extra:"람빅은 식힌 맥즙에 환경 미생물이 유입되고 여러 미생물이 시간에 따라 작용하는 전통입니다.",sources:["microbes","bjcp"]},
    gueuze:{family:"mixed",extra:"괴즈는 숙성 단계가 다른 람빅을 섞어 병에서 재발효하는 전통과 연결됩니다.",sources:["bjcp"]},
    kriek:{family:"mixed",extra:"람빅 계열 크릭은 체리를 활용합니다. 과일 첨가와 후속 발효가 향미에 영향을 줍니다.",sources:["bjcp"]}
  },
  hops: {
    title:"왜 맥주에 홉을 넣게 되었을까?",
    text:"중세 유럽의 곡물 발효 음료에는 여러 식물 재료가 쓰였습니다. 홉 사용은 중세 기록에서 확인되며, 쓴맛과 향을 더하고 일부 미생물의 성장을 억제하는 성질이 양조와 저장에 유용했습니다. 홉이 널리 쓰이는 과정은 수도원과 도시 양조, 교역, 지역의 규제와도 얽혀 있었습니다. 지역마다 전환 시점이 달랐습니다. 오늘날에는 끓임 중 홉의 알파산이 쓴맛에 기여하고, 후반 첨가나 드라이 호핑은 향을 강조하는 데 쓰입니다.",
    sources:["hopsHistory","hopsScience","hopTrade"]
  }
};
window.ATLAS_DATA.beer.guide = {
  process: [
    {title:"제맥과 당화",text:"보리를 싹 틔우고 건조해 맥아를 만듭니다. 맥아를 물과 섞어 효소가 전분을 발효 가능한 당으로 분해하도록 합니다. 맥아를 건조하고 볶는 방법은 색과 토스트·커피 같은 풍미에 영향을 줍니다.",source:"process"},
    {title:"홉과 맥즙",text:"당화한 액체를 분리해 끓이고 홉을 넣는 과정에서 쓴맛 성분이 형성됩니다. 향을 살리기 위해 끓임 후 또는 발효 중 홉을 더할 수도 있습니다. 홉은 일부 미생물의 성장을 억제해 보존에도 기여합니다.",source:"hopsScience"},
    {title:"발효와 효모",text:"효모가 당을 에탄올과 이산화탄소로 바꿉니다. 에일은 보통 라거보다 따뜻한 조건에서 발효하며, 효모의 성질과 온도는 향미에도 영향을 줍니다. 상면과 하면은 전통적인 효모 회수 양상에서 나온 표현입니다.",source:"yeast"},
    {title:"숙성과 탄산",text:"발효 후에는 효모 침전, 향미 변화, 탄산 조절을 위해 숙성합니다. 라거는 저온 저장 전통과 밀접하지만 에일 발효 후 차갑게 숙성하는 쾰시와 알트비어도 있습니다.",source:"bjcp"}
  ],
  history: [
    {id:"ancient-grain",title:"메소포타미아의 곡물 음료",date:"기원전 3천년기",text:"설형문자 기록에는 곡물 음료 생산과 원료 공급이 등장합니다. 양조는 식생활과 배급, 사회적 모임에 연결됐습니다. 기록만으로 당시 음료의 맛이나 현대 맥주와 같은 제조법을 확정하기는 어렵습니다.",source:"ancient"},
    {id:"hops-europe",title:"홉이 널리 쓰이기까지",date:"중세 유럽",text:"홉을 이용한 맥주에 관한 기록은 중세에 나타납니다. 그 이전과 이후에도 지역별 식물 재료가 사용됐습니다. 홉은 쓴맛과 향을 주고 저장성에도 기여해 도시 양조와 장거리 교역에 유용했습니다. 홉 사용의 확산은 지역의 생산·과세 제도와 함께 진행됐습니다.",source:"hopsHistory"},
    {id:"bavarian-lager",title:"바이에른의 차가운 양조",date:"근세 유럽",text:"서늘한 계절과 지하 저장 공간은 낮은 온도의 발효와 저장을 가능하게 했습니다. 저온에 적응한 효모와 양조 관행이 결합해 라거 전통이 발전했습니다. 현대 라거 효모의 형성 시기와 장소에는 여러 가설이 있습니다.",source:"lager"},
    {id:"pilsner-1842",title:"필스너의 등장",date:"1842년",text:"플젠에서 밝은 라거가 양조됐습니다. 지역의 물과 홉, 밝은 맥아 처리, 저온 양조가 결합한 양식은 이후 여러 지역의 밝은 라거에 영향을 주었습니다.",source:"czech"},
    {id:"yeast-industry",title:"효모 과학과 냉각 기술",date:"19세기",text:"기계식 냉각은 계절에 덜 의존하는 저온 양조를 가능하게 했습니다. 순수 효모 배양과 미생물 관리는 발효의 일관성을 높였습니다. 바닥 발효와 저온 저장 관행은 이런 산업 기술보다 앞서 존재했습니다.",source:"microbes"},
    {id:"craft-hops",title:"홉 풍미의 다양화",date:"현대 크래프트 양조",text:"다양한 홉 품종과 첨가 시점을 활용하면서 페일 에일과 IPA의 풍미가 세분화됐습니다. 홉 중심 스타일에서도 색, 도수, 탁도, 발효 향이 서로 달라질 수 있습니다.",source:"ba"}
  ]
};

window.ATLAS_DATA.beer.context.groups = {
  "pale-ale": {text:"페일 에일과 비터는 영국의 에일 전통과 연결됩니다. 맥아 건조 방식과 홉 사용에 따라 밝은 색과 풍미의 균형이 달라집니다.",sources:["bjcp"]},
  ipa: {text:"IPA는 영국의 페일 에일 전통에서 출발해 여러 지역에서 변형됐습니다. 현대 미국식 IPA에서는 홉 품종과 후반 첨가, 드라이 호핑으로 향을 강조합니다. 홉의 양만으로 IPA의 역사나 풍미를 설명하기는 어렵습니다.",sources:["bjcp","ba"]},
  "dark-ale": {text:"포터와 스타우트는 어두운 맥아와 곡물 풍미가 중요한 전통입니다. 볶은 원료가 색과 향을 만들며 홉은 맥아 풍미와 균형을 이룹니다. 발틱 포터처럼 라거 효모를 사용하는 사례도 있습니다.",sources:["bjcp"]},
  wheat: {text:"독일식 바이스비어와 벨기에식 위트비어는 모두 밀을 활용합니다. 독일식 밀맥주의 바나나·정향 향은 효모와 연결되고, 위트비어는 고수와 오렌지 껍질을 쓰는 전통이 있습니다.",sources:["bjcp"]},
  belgian: {text:"벨기에와 주변 지역의 에일 전통은 효모 풍미, 곡물과 당류, 숙성 관행에 따라 다양합니다. 세종과 두벨, 트리펠은 발효 향과 도수, 맥아 균형에서 서로 다른 특징을 보입니다.",sources:["bjcp"]},
  "pale-lager": {text:"1842년 플젠의 밝은 라거는 필스너 전통의 중요한 이정표입니다. 밝은 맥아, 홉, 차가운 발효와 저장이 어우러진 양식은 이후 다른 지역에서 발전했습니다.",sources:["czech","lager","bjcp"]},
  "amber-lager": {text:"라거 계열에서도 맥아의 건조와 볶음에 따라 호박색부터 짙은 색까지 나타납니다. 바이에른의 저장 전통과 지역별 맥아 사용을 함께 살펴볼 수 있습니다.",sources:["lager","bjcp"]},
  sour: {text:"람빅과 플랑드르 맥주 등은 미생물의 작용과 숙성이 만드는 산미를 비교하기 좋은 전통입니다. 람빅에서는 오래 보관한 홉을 쓰기도 하며, 홉의 쓴맛이 강하지 않은 경우가 많습니다.",sources:["bjcp","microbes"]},
  "other-traditions": {text:"이 묶음에는 발효 효모와 숙성, 산미, 훈연 등 서로 다른 특징을 가진 지역 양조 전통이 들어갑니다. 개별 스타일의 발효 방식은 위의 설명과 함께 확인하세요.",sources:["bjcp"]}
};

// Links describe historical context, not proof of direct descent.
window.ATLAS_DATA.beer.historyRelations = [
  {id:"ancient-grain", all:true, relation:"곡물 발효의 역사적 배경"},
  {id:"hops-europe", all:true, relation:"홉 사용의 역사"},
  {id:"bavarian-lager", families:["lager"], styles:["kolsch","altbier"], relation:"저온 양조와 저장"},
  {id:"pilsner-1842", groups:["pale-lager"], relation:"밝은 라거의 발달"},
  {id:"yeast-industry", all:true, relation:"발효 기술의 발전"},
  {id:"craft-hops", groups:["pale-ale","ipa"], relation:"현대 홉 풍미의 다양화"}
];

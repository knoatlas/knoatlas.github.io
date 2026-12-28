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
    {id:"wheat", name:"밀·호밀 맥주", family:"ale", note:"밀이나 호밀을 사용하는 맥주에는 서로 다른 지역과 발효 전통이 있습니다.",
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
    {id:"amber-lager", name:"앰버 · 다크 · 복 라거", family:"lager", note:"맥아의 가열과 원료 선택에 따라 밝은 색부터 검은색까지 나타납니다.",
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

// Verified style guideline ranges (not product measurements). Missing entries stay unknown.
// Source: BJCP Beer Style Guidelines 2021, per-style reference below; reviewed 2026-12-26.
window.ATLAS_DATA.beer.measurements = {
  "altbier":{"abv":[4.3,5.5],"ibu":[25,50],"srm":[9,17]},
  "american-barleywine":{"abv":[8,12],"ibu":[50,100],"srm":[9,18]},
  "american-ipa":{"abv":[5.5,7.5],"ibu":[40,70],"srm":[6,14]},
  "american-lager":{"abv":[4.2,5.3],"ibu":[8,18],"srm":[2,3.5]},
  "american-pale-ale":{"abv":[4.5,6.2],"ibu":[30,50],"srm":[5,10]},
  "american-wheat":{"abv":[4,5.5],"ibu":[15,30],"srm":[3,6]},
  "australian-sparkling":{"abv":[4.5,6],"ibu":[20,35],"srm":[4,7]},
  "baltic-porter":{"abv":[6.5,9.5],"ibu":[20,40],"srm":[17,30]},
  "belgian-blond":{"abv":[6,7.5],"ibu":[15,30],"srm":[4,6]},
  "belgian-dark-strong":{"abv":[8,12],"ibu":[20,35],"srm":[12,22]},
  "berliner-weisse":{"abv":[2.8,3.8],"ibu":[3,8],"srm":[2,3]},
  "biere-de-garde":{"abv":[6,8.5],"ibu":[18,28],"srm":[6,19]},
  "bock":{"abv":[6.3,7.2],"ibu":[20,27],"srm":[14,22]},
  "british-brown":{"abv":[4.2,5.9],"ibu":[20,30],"srm":[12,22]},
  "california-common":{"abv":[4.5,5.5],"ibu":[30,45],"srm":[9,14]},
  "cream-ale":{"abv":[4.2,5.6],"ibu":[8,20],"srm":[2,5]},
  "czech-pale-lager":{"abv":[3,4.1],"ibu":[20,35],"srm":[3,6]},
  "czech-premium-lager":{"abv":[4.2,5.8],"ibu":[30,45],"srm":[3.5,6]},
  "dark-mild":{"abv":[3,3.8],"ibu":[10,25],"srm":[14,25]},
  "doppelbock":{"abv":[7,10],"ibu":[16,26],"srm":[6,25],"scope":"밝은 색과 어두운 색 변형을 포함"},
  "double-ipa":{"abv":[7.5,10],"ibu":[60,100],"srm":[6,14]},
  "dry-stout":{"abv":[3.8,5],"ibu":[25,45],"srm":[25,40]},
  "dubbel":{"abv":[6,7.6],"ibu":[15,25],"srm":[10,17]},
  "dunkel":{"abv":[4.5,5.6],"ibu":[18,28],"srm":[17,28]},
  "dunkles-weissbier":{"abv":[4.3,5.6],"ibu":[10,18],"srm":[14,23]},
  "eisbock":{"abv":[9,14],"ibu":[25,35],"srm":[17,30]},
  "english-barleywine":{"abv":[8,12],"ibu":[35,70],"srm":[8,22]},
  "english-ipa":{"abv":[5,7.5],"ibu":[40,60],"srm":[6,14]},
  "festbier":{"abv":[5.8,6.3],"ibu":[18,25],"srm":[4,6]},
  "flanders-red":{"abv":[4.6,6.5],"ibu":[10,25],"srm":[10,17]},
  "german-pils":{"abv":[4.4,5.2],"ibu":[22,40],"srm":[2,4]},
  "gose":{"abv":[4.2,4.8],"ibu":[5,12],"srm":[3,4]},
  "grodziskie":{"abv":[2.5,3.3],"ibu":[20,35],"srm":[3,6]},
  "gueuze":{"abv":[5,8],"ibu":[0,10],"srm":[5,6]},
  "hazy-ipa":{"abv":[6,9],"ibu":[25,60],"srm":[3,7]},
  "helles":{"abv":[4.7,5.4],"ibu":[16,22],"srm":[3,5]},
  "helles-bock":{"abv":[6.3,7.4],"ibu":[23,35],"srm":[6,9]},
  "helles-export":{"abv":[5,6],"ibu":[20,30],"srm":[4,6]},
  "imperial-stout":{"abv":[8,12],"ibu":[50,90],"srm":[30,40]},
  "international-lager":{"abv":[4.5,6],"ibu":[18,25],"srm":[2,6]},
  "kolsch":{"abv":[4.4,5.2],"ibu":[18,30],"srm":[3.5,5]},
  "lambic":{"abv":[5,6.5],"ibu":[0,10],"srm":[3,6]},
  "light-lager":{"abv":[2.8,4.2],"ibu":[8,12],"srm":[2,3]},
  "marzen":{"abv":[5.6,6.3],"ibu":[18,24],"srm":[8,17]},
  "nz-pilsner":{"abv":[4.5,5.8],"ibu":[25,45],"srm":[2,6]},
  "oatmeal-stout":{"abv":[4.2,5.9],"ibu":[25,40],"srm":[22,40]},
  "oud-bruin":{"abv":[4,8],"ibu":[20,25],"srm":[17,22]},
  "porter":{"abv":[4,5.4],"ibu":[18,35],"srm":[20,30]},
  "rauchbier":{"abv":[4.8,6],"ibu":[20,30],"srm":[12,22]},
  "roggenbier":{"abv":[4.5,6],"ibu":[10,20],"srm":[14,19]},
  "sahti":{"abv":[7,11],"ibu":[0,15],"srm":[4,22]},
  "saison":{"abv":[5,7],"ibu":[20,35],"srm":[5,14],"scope":"표준 도수·밝은 색 변형 (table 3.5–5%, super 7–9.5%; 어두운 색 15–22 SRM)"},
  "schwarzbier":{"abv":[4.4,5.4],"ibu":[20,35],"srm":[19,30]},
  "sweet-stout":{"abv":[4,6],"ibu":[20,40],"srm":[30,40]},
  "tripel":{"abv":[7.5,9.5],"ibu":[20,40],"srm":[4.5,7]},
  "vienna-lager":{"abv":[4.7,5.5],"ibu":[18,30],"srm":[9,15]},
  "weissbier":{"abv":[4.3,5.6],"ibu":[8,15],"srm":[2,6]},
  "weizenbock":{"abv":[6.5,9],"ibu":[15,30],"srm":[6,25],"scope":"밝은 색과 어두운 색 변형을 포함"},
  "witbier":{"abv":[4.5,5.5],"ibu":[8,20],"srm":[2,4]}
};

// Additional styles fill catalogue gaps and broaden geographic coverage.
// Editorial labels and identifiers remain stable; category codes are not product claims.
(() => {
  const beer = window.ATLAS_DATA.beer;
  const add = (group, rows) => beer.groups.find(g => g.id === group).styles.push(...rows);
  add("pale-ale", [
    ["australian-sparkling","오스트레일리안 스파클링 에일","Australian Sparkling Ale","호주식 상면발효 맥주로 높은 탄산과 과일 계열 발효 향이 특징입니다.","호주","배, 사과, 허브"]
  ]);
  add("pale-lager", [
    ["helles-export","도르트문트 엑스포트","German Helles Exportbier","도르트문트에서 발전한 맥아와 홉의 균형 있는 밝은 라거입니다.","독일","빵, 허브, 균형"]
  ]);
  add("amber-lager", [
    ["helles-bock","헬레스 복","Helles Bock","밝은 색과 풍부한 맥아 풍미를 가진 강한 라거입니다.","독일","빵, 맥아, 홉"],
    ["eisbock","아이스복","Eisbock","동결 농축으로 물의 일부를 제거한 복 전통입니다.","독일","맥아, 말린 과일"]
  ]);
  add("belgian", [["belgian-blond","벨지안 블론드","Belgian Blond Ale","밝은 색과 비교적 절제된 발효 향을 가진 벨기에 에일입니다.","벨기에","곡물, 과일, 향신료"]]);
  add("wheat", [["roggenbier","로겐비어","Roggenbier","호밀 맥아와 독일식 밀맥주 효모를 연결한 전통입니다.","독일","호밀, 후추, 정향"]]);
  // Existing bock id is retained, but the specific entry is distinguished from the family.
  const bock = beer.groups.find(g => g.id === "amber-lager").styles.find(s => s[0] === "bock");
  bock.splice(1,5,"둔클레스 복","Dunkles Bock","호박색에서 갈색을 띠는 강한 맥아 중심 라거입니다.","독일","맥아, 토스트");
  beer.groups.push({id:"british-strong",name:"브라운 · 강한 에일",family:"ale",note:"영국의 맥아 중심 에일과 발리와인 전통, 미국의 강한 홉 중심 변형을 비교합니다.",styles:[
    ["dark-mild","다크 마일드","Dark Mild","낮은 도수와 부드러운 어두운 맥아 풍미가 특징입니다.","영국","맥아, 토스트"],
    ["british-brown","브리티시 브라운 에일","British Brown Ale","견과와 토스트를 연상시키는 맥아 풍미의 에일입니다.","영국","견과, 빵"],
    ["english-barleywine","잉글리시 발리와인","English Barleywine","높은 도수와 깊은 맥아 풍미가 특징인 강한 에일입니다.","영국","토피, 말린 과일"],
    ["american-barleywine","아메리칸 발리와인","American Barleywine","강한 맥아와 뚜렷한 홉 풍미가 공존하는 미국식 변형입니다.","미국","맥아, 감귤, 홉"]
  ]});
  add("other-traditions", [
    ["cream-ale","크림 에일","Cream Ale","밝은 색과 절제된 향을 가진 미국식 에일로 유제품을 뜻하지 않습니다.","미국","곡물, 가벼운 질감"],
    ["sahti","사흐티","Sahti","주니퍼와 곡물을 활용하고 맥즙을 끓이지 않는 핀란드 농가 맥주 전통입니다.","핀란드","주니퍼, 바나나, 맥아"],
    ["grodziskie","그로지스키에","Piwo Grodziskie","참나무로 훈연한 밀맥아, 높은 탄산과 산미 없는 깔끔한 향의 폴란드 전통입니다.","폴란드","훈연, 밀, 허브"],
    ["nz-pilsner","뉴질랜드 필스너","New Zealand Pilsner","현지 홉 향을 강조하는 밝은 맥주로 라거 또는 중립적 에일 효모를 사용합니다.","뉴질랜드","라임, 구스베리, 열대과일"],
    ["umqombothi","움콤보티","Umqombothi","수수맥아와 옥수수를 이용하며 효모와 세균의 발효가 관여하는 남아프리카 전통 맥주입니다.","남아프리카공화국","곡물, 산미, 걸쭉한 질감"]
  ]);
  Object.assign(beer.familyOverrides, {"cream-ale":"ale",sahti:"ale",grodziskie:"ale","nz-pilsner":"other",umqombothi:"mixed","biere-de-garde":"other","baltic-porter":"lager"});
  Object.assign(beer.ingredientTags,{
    "helles-export":["보리맥아","홉"],"helles-bock":["보리맥아"],bock:["뮌헨 맥아","비엔나 맥아"],
    "british-brown":["보리맥아"],"dark-mild":["보리맥아"],"english-barleywine":["보리맥아"],"american-barleywine":["보리맥아","홉"],
    "australian-sparkling":["보리맥아","호주 홉"],"belgian-blond":["보리맥아"],"roggenbier":["호밀 맥아","보리맥아"],
    "cream-ale":["보리맥아"],sahti:["보리맥아","호밀","주니퍼"],grodziskie:["참나무 훈연 밀맥아"],"nz-pilsner":["보리맥아","뉴질랜드 홉"],
    umqombothi:["수수맥아","옥수수"],"hazy-ipa":["보리맥아","홉","밀·귀리 등 곡물"],"american-ipa":["보리맥아","홉"]
  });
  const root="https://styles.bjcp.org/bjcp-2021-beer/";
  const ref=(code,path,scope="exact")=>({code,url:root+path,scope});
  Object.assign(beer.bjcpReferences,{
    "helles-export":ref("5C","5/5c-german-helles-exportbier"),bock:ref("6C","6/6c-dunkles-bock"),
    "helles-bock":ref("4C","4/4c-helles-bock"),eisbock:ref("9B","9/9b-eisbock"),
    "dark-mild":ref("13A","13/13a-dark-mild"),"british-brown":ref("13B","13/13b-british-brown-ale"),
    "english-barleywine":ref("17D","17/17d-english-barleywine"),"american-barleywine":ref("22C","22/22c-american-barleywine"),
    "belgian-blond":ref("25A","25/25a-belgian-blond-ale"),"cream-ale":ref("1C","1/1c-cream-ale"),
    "australian-sparkling":ref("12B","12/12b-australian-sparkling-ale"),sahti:ref("27 · Sahti","27/27i-sahti"),
    "nz-pilsner":ref("X5","b/x5-new-zealand-pilsner"),
    grodziskie:{code:"27 · Piwo Grodziskie",url:"https://www.bjcp.org/style/2021/27/historical-beer/",scope:"exact"},
    roggenbier:{code:"27 · Roggenbier",url:"https://www.bjcp.org/style/2021/27/",scope:"exact"},
    "session-ipa":ref("21B · 강도 변형","21/21b-specialty-ipa","related"),
    "english-pale-ale":ref("11 · British Bitter","11","related"),
    "wild-ale":ref("28 · American Wild Ale","28","related")
  });
  for (const id of ["bitter","west-coast-ipa","kriek"]) beer.bjcpReferences[id].scope="related";
  beer.bjcpReferences["black-ipa"]=ref("21B · Black IPA","21/21b-specialty-ipa#specialty-ipa-black-ipa");
  beer.bjcpReferences["belgian-ipa"]=ref("21B · Belgian IPA","21/21b-specialty-ipa#specialty-ipa-belgian-ipa");
  const others = beer.context.fermentation;
  others.other={title:"발효 방식이 다양한 전통",text:"이 분류는 양조 효모와 온도의 조합이 다양하거나, 하나의 발효 계열로 한정하기 어려운 경우입니다.",sources:["bjcp"]};
  Object.assign(beer.context.overrides,{
    "nz-pilsner":{family:"other",extra:"중립적인 라거 효모 또는 저온의 중립적 에일 효모가 모두 쓰입니다.",sources:["bjcp"]},
    "biere-de-garde":{family:"other",extra:"에일 또는 라거 효모로 발효하며 차갑게 저장하는 전통입니다.",sources:["bjcp"]},
    sahti:{family:"ale",extra:"일반적인 현대 맥주와 달리 맥즙을 끓이지 않는 전통이며 주니퍼 가지를 맥즙 분리에 이용합니다.",sources:["bjcp"]},
    umqombothi:{family:"mixed",extra:"수수맥아와 옥수수를 사용하고 유산균 산 생성과 효모의 알코올 발효가 관여합니다. 제조 시기와 재료는 다양합니다.",sources:["sorghum","umqombothi"]}
  });
  beer.context.groups["british-strong"]={text:"낮은 도수의 마일드와 높은 도수의 발리와인을 같은 역사적 계보로 단정하지 않습니다. 영국의 발리와인은 미국 크래프트 양조에서 홉 풍미가 더 두드러지는 방향으로 변형되었습니다.",sources:["bjcp"]};
  beer.measurementsReviewed="2026-12-26";
  beer.styleSources={umqombothi:["sorghum","umqombothi"]};
})();

// Directed historical claims are distinct from stylistic similarity and ingredients.
window.ATLAS_DATA.beer.styleRelations = [
  {from:"english-pale-ale",to:"american-pale-ale",type:"historical_adaptation",label:"지역적 변형",text:"영국식 페일 에일을 미국산 홉과 현지 양조 관행으로 재해석했습니다.",refs:["american-pale-ale"]},
  {from:"english-pale-ale",to:"bitter",type:"shared_tradition",label:"전통 공유",text:"영국의 페일 에일·비터 용례는 겹치며 강도 및 제공 방식에 따라 나뉩니다. 동일한 이름은 아닙니다.",refs:["bitter"]},
  {from:"english-pale-ale",to:"english-ipa",type:"historical_adaptation",label:"수출 전통",text:"런던의 저장용 페일 에일이 18세기 말 인도로 수출됐습니다. 특정 양조자가 최초 발명했다는 주장은 확정하지 않습니다.",refs:["english-ipa"]},
  {from:"english-ipa",to:"american-ipa",type:"historical_adaptation",label:"미국식 재해석",text:"미국 크래프트 양조에서 영국식 IPA를 현지 홉과 발효 풍미로 재구성했습니다.",refs:["american-ipa"]},
  {from:"american-ipa",to:"west-coast-ipa",type:"style_variant",label:"하위 표현",text:"건조하고 쓴맛이 뚜렷한 미국식 IPA를 가리키는 표현이며, BJCP 21A의 별도 수치 범주는 아닙니다.",refs:["american-ipa"]},
  {from:"american-ipa",to:"hazy-ipa",type:"historical_adaptation",label:"현대적 변형",text:"미국 뉴잉글랜드에서 과일 계열 홉 향, 부드러운 질감과 탁도를 강조하는 IPA가 발전했습니다.",refs:["hazy-ipa"]},
  {from:"american-ipa",to:"double-ipa",type:"style_variant",label:"강도 확장",text:"1990년대 중후반 미국에서 도수와 홉 강도를 높인 변형이 발전했습니다.",refs:["double-ipa"]},
  {from:"american-ipa",to:"session-ipa",type:"style_variant",label:"강도 변형",text:"기본 IPA의 강도를 낮춘 표현입니다. 실제 스타일 및 도수는 제품마다 확인합니다.",refs:["session-ipa"]},
  {from:"porter",to:"dry-stout",type:"historical_adaptation",label:"포터에서 분화",text:"런던 포터 전통에서 아일랜드 스타우트가 발전하며 볶은 보리·어두운 맥아의 풍미가 강조됐습니다.",refs:["dry-stout"]},
  {from:"porter",to:"baltic-porter",type:"historical_adaptation",label:"발트해 지역 변형",text:"영국 포터 수입의 영향을 받아 발트해 여러 국가에서 독자적으로 발전했습니다. 일부에서 하면 효모로 전환했습니다.",refs:["baltic-porter"]},
  {from:"czech-premium-lager",to:"german-pils",type:"historical_adaptation",label:"현지 양조에 맞춘 변형",text:"체코 필스너를 독일의 물과 홉, 양조 조건에 맞춰 변화시킨 계열입니다.",refs:["german-pils"]},
  {from:"czech-premium-lager",to:"helles",type:"historical_influence",label:"경쟁과 영향",text:"뮌헨의 헬레스는 밝은 필스너형 맥주와 경쟁하는 과정에서 1894년 등장한 것으로 설명됩니다.",refs:["helles"]},
  {from:"czech-premium-lager",to:"helles-export",type:"historical_influence",label:"지역적 대응",text:"1870년대 도르트문트에서 밝은 필스너형 맥주에 대응해 발전했습니다.",refs:["helles-export"]},
  {from:"marzen",to:"festbier",type:"historical_influence",label:"축제 전통의 변화",text:"뮌헨 축제에서 기존 호박색 맥주 대신 밝은 페스트비어가 주류가 되었습니다. 두 범주의 색과 맥아 균형은 다릅니다.",refs:["festbier"]},
  {from:"bock",to:"helles-bock",type:"style_variant",label:"같은 복 계열",text:"밝은 색과 더 뚜렷한 홉 균형을 가진 복 계열입니다. 직접적인 발명 계보는 단정하지 않습니다.",refs:["helles-bock"]},
  {from:"bock",to:"doppelbock",type:"shared_tradition",label:"복 전통 공유",text:"맥아 중심 복 전통의 서로 다른 강도입니다. 단일 레시피의 직접 계보를 뜻하지 않습니다.",refs:["bock","doppelbock"]},
  {from:"doppelbock",to:"eisbock",type:"process_variant",label:"동결 농축",text:"강한 복 계열 맥주에서 물의 일부를 동결 제거하는 농축 과정이 특징입니다.",refs:["eisbock"]},
  {from:"weissbier",to:"dunkles-weissbier",type:"style_variant",label:"맥아 색·풍미 변형",text:"같은 밀맥주 효모 풍미에 어두운 맥아 풍미가 결합합니다.",refs:["dunkles-weissbier"]},
  {from:"dunkles-weissbier",to:"roggenbier",type:"ingredient_variant",label:"곡물 변형",text:"밀 대신 호밀 맥아를 중심으로 하면서 유사한 효모 풍미를 보입니다.",refs:["roggenbier"]},
  {from:"lambic",to:"gueuze",type:"process_variant",label:"블렌딩·재발효",text:"서로 다른 숙성 단계의 람빅을 혼합하고 병에서 재발효하는 전통입니다.",refs:["gueuze"]},
  {from:"lambic",to:"kriek",type:"ingredient_variant",label:"과일 변형",text:"람빅을 기반으로 체리를 더하는 과일 람빅 전통입니다.",refs:["kriek"]},
  {from:"english-barleywine",to:"american-barleywine",type:"style_variant",label:"지역 변형",text:"미국식 발리와인은 영국식보다 대체로 홉 풍미와 쓴맛을 더 강조합니다.",refs:["american-barleywine","english-barleywine"]},
  {from:"rauchbier",to:"grodziskie",type:"similarity",label:"훈연 공정 비교",text:"둘 다 훈연 맥아를 사용하지만 라우흐비어는 대표적으로 라거, 그로지스키에는 밀맥아를 이용한 에일입니다. 계보 관계가 아닙니다.",refs:["rauchbier","grodziskie"]},
  {from:"german-pils",to:"nz-pilsner",type:"similarity",label:"필스너형 풍미 비교",text:"뉴질랜드 홉을 강조하고 라거 또는 중립적 에일 효모를 활용합니다. 독일 필스의 직계 후손이라는 뜻은 아닙니다.",refs:["nz-pilsner","german-pils"]}
];

// Each point is an approximate regional anchor, not a brewery location.
// "related" connects historical context without claiming the region is a style's birthplace.
window.ATLAS_DATA.beer.regions = {
  "영국":{point:[-2,54],tradition:"페일 에일·비터와 포터, 캐스크 제공",text:"런던의 포터와 저장용 페일 에일, 버튼의 IPA 전통 및 펍의 캐스크 제공 관행을 함께 볼 수 있습니다.",sources:["bjcp"]},
  "아일랜드":{point:[-8,53],tradition:"아이리시 스타우트",text:"런던 포터에서 영향을 받아 지역 스타우트 전통이 발전했습니다. 질소를 활용한 현대 드래프트 제공 방식과 역사적인 포터 양조는 구별합니다.",sources:["bjcp","guinness"]},
  "독일":{point:[10,51],tradition:"저온 저장·밀맥주·지역별 에일",text:"바이에른의 저온 양조, 남부의 밀맥주와 뮌헨 라거, 쾰른·뒤셀도르프의 에일 발효 후 저온 저장은 서로 다른 전통입니다.",sources:["lager","bjcp"]},
  "체코":{point:[15,49.8],tradition:"플젠의 밝은 라거",text:"플젠의 1842년 양조가 중요한 이정표입니다. 낮은 미네랄의 물과 체코 홉, 맥아 처리 등이 함께 작용하며 물만으로 기원을 설명하지 않습니다.",sources:["czech","bjcp"]},
  "오스트리아":{point:[14,47.5],tradition:"비엔나 라거",text:"호박색 비엔나 라거는 비엔나 맥아의 구운 빵 계열 풍미와 연결됩니다. 19세기 말 이주 양조자들이 멕시코에 이 전통을 전했습니다.",sources:["bjcp"]},
  "벨기에":{point:[4.5,50.8],tradition:"수도원·농가·자연발효",text:"왈로니아의 세종, 수도원 양조, 브뤼셀 주변 람빅과 플랑드르 숙성 산미 맥주는 각각 다른 발효 전통입니다. 벨기에 맥주 문화는 2016년 유네스코 무형유산 대표목록에 등재되었습니다.",sources:["belgiumCulture","bjcp"]},
  "프랑스":{point:[2,46],tradition:"북부의 저장 맥주",text:"비에르 드 가르드는 프랑스 북부의 저장 맥주 전통으로 에일 또는 라거 효모를 사용할 수 있습니다.",sources:["bjcp"]},
  "발트 지역":{point:[21,57],tradition:"발틱 포터",text:"영국 포터의 영향을 받은 발트해 주변 여러 나라의 강한 어두운 맥주입니다. 오늘날 라거 발효가 흔하지만 지역별 예외가 있습니다.",sources:["bjcp"]},
  "미국":{point:[-100,39],tradition:"이주 라거와 크래프트 에일",text:"유럽 양조 전통의 현지화와 1970~1980년대 크래프트 양조의 홉 중심 재해석이 공존합니다.",sources:["bjcp","craftHistory"]},
  "멕시코":{point:[-102,23],tradition:"비엔나 라거 전통의 전파",text:"19세기 후반 오스트리아계 양조자의 비엔나 라거 전파가 BJCP에 기록되어 있습니다. 현대 멕시코 맥주 전체가 이 스타일인 것은 아닙니다.",related:["vienna-lager"],sources:["bjcp"]},
  "핀란드":{point:[26,64],tradition:"사흐티 농가 양조",text:"주니퍼와 곡물을 활용하고 맥즙을 끓이지 않는 지역 농가 양조 전통입니다.",sources:["bjcp"]},
  "폴란드":{point:[19,52],tradition:"그로지스키에와 발틱 포터",text:"그로지스크의 훈연 밀맥주와 발트해 지역 포터 전통을 비교할 수 있습니다.",related:["baltic-porter"],sources:["bjcp"]},
  "호주":{point:[134,-25],tradition:"스파클링 에일",text:"높은 자연 탄산과 발효 과일 향을 갖는 에일 전통은 영국산 병입 페일 에일과의 경쟁 속에서 발전했습니다.",sources:["bjcp"]},
  "뉴질랜드":{point:[173,-41],tradition:"현지 홉 중심 필스너",text:"1990년대 중반 현지 양조 사례와 함께 뉴질랜드 홉 중심의 필스너형 맥주가 발전했습니다.",sources:["bjcp"]},
  "일본":{point:[139,36],tradition:"근대 맥주 산업",text:"1870년 요코하마 스프링밸리 양조장, 1876년 삿포로 관영 양조장이 근대 산업화의 사례입니다. 국제 페일 라거는 이 산업 맥락을 탐색하기 위한 연결입니다.",related:["international-lager"],sources:["japanHistory"]},
  "대한민국":{point:[127.8,36.1],tradition:"근대 양조 산업과 라거",text:"1933년 식민지 시기에 조선맥주와 쇼와기린맥주 양조사가 설립되었습니다. 국립민속박물관 자료는 국내 대형 양조사의 라거 중심 생산을 설명합니다. 개별 제품 스타일은 별도 확인합니다.",related:["international-lager"],sources:["koreaHistory","koreanBrewing"]},
  "남아프리카공화국":{point:[25,-29],tradition:"수수·옥수수 전통 맥주",text:"움콤보티는 맥아 수수와 옥수수, 효모 및 세균의 발효를 활용하는 탁한 전통 곡물 맥주입니다. 유럽식 스타일 지침에 맞추어 수치 범위를 추정하지 않습니다.",sources:["sorghum","umqombothi"]}
};

window.ATLAS_DATA.beer.flavorPaths = [
  {id:"malt-roast",title:"맥아의 가열과 색·볶은 향",nodes:[
    ["원료","맥아·볶은 곡물","맥아의 종류와 가열 정도가 색과 향의 바탕을 만듭니다."],
    ["공정","건조·로스팅","가열 중 마이야르 반응 등으로 색과 향 성분이 달라집니다."],
    ["풍미","토스트 · 커피 · 코코아","실제 커피나 코코아가 첨가되었다는 뜻은 아닙니다."]
  ],styles:["dunkel","porter","dry-stout","schwarzbier","imperial-stout","czech-dark-lager","international-dark-lager","sweet-stout","black-ipa","baltic-porter"],sources:["maltQuality","labBrewing","bjcp"]},
  {id:"malt-sugar",title:"당화·발효도와 바디",nodes:[
    ["원료","곡물 전분","맥아 효소는 전분을 당으로 변환하는 데 기여합니다."],
    ["공정","당화와 발효","당화 조건과 효모의 당 이용 능력은 발효 후 잔류 추출물에 영향을 줍니다."],
    ["풍미","바디 · 드라이함","잔류 성분과 알코올, 탄산이 함께 질감과 단맛 인상을 바꿉니다."]
  ],styles:["saison","tripel","dark-mild","english-barleywine"],sources:["labBrewing","analytics","bjcp"]},
  {id:"hop-bitter",title:"홉 가열과 쓴맛",nodes:[
    ["원료","홉 알파산","홉 품종과 투입량에 따라 알파산 공급이 달라집니다."],
    ["공정","맥즙 끓이기","가열 중 알파산이 이소알파산으로 전환되며 쓴맛에 기여합니다."],
    ["풍미","쓴맛","IBU와 체감 쓴맛은 동일하지 않습니다."]
  ],styles:["german-pils","english-ipa","american-ipa","double-ipa"],sources:["hopChemistry","bjcp"]},
  {id:"hop-aroma",title:"홉 향과 드라이 호핑",nodes:[
    ["원료","홉의 휘발성 향 성분","품종에 따라 감귤·솔·열대과일 등을 연상시키는 성분 구성이 다릅니다."],
    ["공정","후반 첨가·드라이 호핑","끓임 후 또는 발효 중 첨가로 향 추출과 변환 양상이 달라집니다."],
    ["풍미","감귤 · 열대과일 · 솔","헤이지 IPA의 경우 곡물과 홉 성분은 탁도 및 질감에도 연관됩니다. 향만으로 품종을 확정할 수 없습니다."]
  ],styles:["american-pale-ale","american-ipa","hazy-ipa","nz-pilsner","west-coast-ipa","session-ipa"],sources:["analytics","hopChemistry","bjcp","ba"]},
  {id:"yeast-ester",title:"효모의 에스터와 페놀",nodes:[
    ["원료","효모·발효 전구체","효모 균주에 따라 만들어지는 향 성분이 달라집니다."],
    ["공정","알코올 발효","균주와 온도 등 조건은 에스터와 페놀의 생성에 영향을 미칩니다."],
    ["풍미","바나나 · 정향 · 배","이소아밀 아세테이트는 바나나 향, 일부 페놀은 정향 향과 연결됩니다. 과일 첨가와 구분합니다."]
  ],styles:["weissbier","weizenbock","roggenbier","tripel","sahti","dunkles-weissbier","belgian-ipa","belgian-golden-strong"],sources:["flavorFaults","bjcp"]},
  {id:"water-ions",title:"양조수의 미네랄과 감각 균형",nodes:[
    ["원료","칼슘 · 황산염 · 염화물","알칼리도와 미네랄 구성은 양조수의 중요한 속성입니다."],
    ["공정","당화 pH·양조수 조정","칼슘 등은 당화 pH와 효소 활성에 관여합니다."],
    ["풍미","쓴맛의 인상 · 바디","황산염은 건조하고 선명한 쓴맛을, 염화물은 충만한 질감을 강조할 수 있습니다. 농도와 맥주 구성에 따라 달라집니다."]
  ],styles:["czech-premium-lager","german-pils","english-ipa","hazy-ipa","helles-export"],sources:["water","bjcp"]},
  {id:"mixed-acid",title:"혼합 미생물과 산미",nodes:[
    ["원료","효모 · 유산균","여러 미생물 또는 환경에서 유입된 미생물이 관여할 수 있습니다."],
    ["공정","산 생성·발효·숙성","젖산 발효와 알코올 발효는 서로 다른 경로이며 순서는 전통마다 다릅니다."],
    ["풍미","산미 · 숙성 향","산미의 강도와 향은 미생물 구성과 숙성 조건에 따라 다릅니다."]
  ],styles:["lambic","gueuze","gose","berliner-weisse","flanders-red","umqombothi","oud-bruin","kriek"],sources:["microbes","bjcp","sorghum"]},
  {id:"smoke",title:"훈연 원료와 연기 향",nodes:[
    ["원료","훈연 맥아","훈연에 노출된 맥아에서 연기 향 성분이 생길 수 있습니다."],
    ["공정","훈연·당화","훈연은 발효 유형이 아니라 맥아 처리 방식입니다."],
    ["풍미","연기 · 나무","사용한 목재 및 원료와 양조 조건에 따라 풍미가 달라집니다."]
  ],styles:["rauchbier","grodziskie"],sources:["bjcp"]},
  {id:"conditioning",title:"숙성과 탄산, 질감",nodes:[
    ["원료","발효된 맥주 · 효모","발효 후에도 효모와 향미 성분은 변화할 수 있습니다."],
    ["공정","저온 저장·병내 재발효","저온 저장과 병내 재발효는 서로 다른 숙성 방식입니다."],
    ["풍미","깔끔함 · 탄산감","저온 저장은 침전에, 병내 재발효는 자연 탄산 형성에 기여할 수 있습니다."]
  ],styles:["kolsch","altbier","helles","gueuze","tripel","australian-sparkling","biere-de-garde"],sources:["process","bjcp"]},
  {id:"toasty-malt",title:"뮌헨·비엔나 맥아와 빵 향",nodes:[
    ["원료","뮌헨·비엔나 맥아","메르첸과 둔클레스 복에는 뮌헨 맥아가 흔히 쓰이고, 비엔나 라거에는 비엔나 맥아가 대표적입니다."],
    ["공정","맥아 건조와 당화","색과 향이 다른 맥아를 배합해 당화합니다. 전통 메르첸에서는 맥아의 풍미를 더하는 디콕션 당화도 사용합니다."],
    ["풍미","빵 껍질 · 토스트","고소한 빵 향에서 진한 토스트 향까지 맥아의 조합과 양조 방식에 따라 달라집니다."]
  ],styles:["vienna-lager","marzen","bock","doppelbock"],sources:["maltQuality","bjcp"]},
  {id:"oats-texture",title:"귀리와 스타우트의 질감",nodes:[
    ["원료","귀리","오트밀 스타우트는 어두운 맥아와 함께 귀리를 사용합니다."],
    ["공정","곡물과 함께 당화","귀리를 맥아와 함께 당화하며 배합 비율에 따라 최종 질감이 달라집니다."],
    ["풍미","매끄러운 질감","귀리가 들어가면 바디가 더 충만하고 부드럽게 느껴질 수 있습니다. 볶은 곡물의 풍미도 함께 남습니다."]
  ],styles:["oatmeal-stout"],sources:["bjcp"]},
  {id:"fruit-lambic",title:"체리와 람빅의 숙성",nodes:[
    ["원료","람빅과 신맛이 강한 체리","크릭은 체리를 더하는 람빅 전통입니다."],
    ["공정","과실 침출과 발효","숙성되는 람빅에 체리를 더하면 색과 향 성분이 우러나고 과일의 당이 발효됩니다."],
    ["풍미","체리 향과 산미","람빅의 산미에 체리의 향과 색이 더해집니다. 제품마다 단맛과 산미의 균형이 다릅니다."]
  ],styles:["kriek"],sources:["bjcp"]},
  {id:"ice-concentration",title:"냉동 농축과 아이스복",nodes:[
    ["원료","숙성한 복 계열 맥주","복 계열의 풍부한 맥아 풍미가 바탕이 됩니다."],
    ["공정","부분 냉동 후 얼음 제거","맥주를 부분적으로 얼리고 얼음 일부를 분리해 남은 액체를 농축합니다."],
    ["풍미","진한 맥아와 두터운 질감","알코올과 맥아 풍미가 짙어지고 빵이나 말린 과일을 연상시키는 향이 나타날 수 있습니다."]
  ],styles:["eisbock"],sources:["bjcp"]}
];

window.ATLAS_DATA.beer.quality = [
  {title:"산화·노화",text:"산소 접촉과 저장 조건 등으로 향이 감소하거나 종이 같은 노화 향이 생길 수 있습니다. 단일 화학 측정값으로 모든 노화를 판정할 수 없습니다.",sources:["oxidation"]},
  {title:"광취",text:"빛과 리보플라빈의 작용으로 홉 유래 화합물이 변해 불쾌한 황 화합물(MBT) 향이 생길 수 있습니다.",sources:["hopChemistry","oxidation"]},
  {title:"발효 향의 맥락",text:"디아세틸의 버터 향이나 페놀의 정향 향은 스타일과 강도에 따라 결점 또는 허용 풍미가 될 수 있습니다.",sources:["flavorFaults","bjcp"]},
  {title:"탁도·거품·탄산",text:"탁도와 탄산감은 스타일의 일부일 수 있습니다. 맑고 거품이 많은 맥주를 일률적으로 더 높은 품질이라고 평가할 수 없습니다.",sources:["analytics","bjcp"]}
];

window.ATLAS_DATA.beer.products = [
  {id:"pilsner-urquell",style:"czech-premium-lager",name:"Pilsner Urquell",abv:4.4,ibu:null,srm:null,region:"체코",flavor:"맥아, 홉의 쓴맛",source:"urquell",market:"제조사 영문 정보",checked:"2026-12-26"},
  {id:"sierra-pale",style:"american-pale-ale",name:"Sierra Nevada Pale Ale",abv:5.6,ibu:38,srm:null,region:"미국",flavor:"캐스케이드 홉, 솔·감귤 향",source:"sierra",market:"제조사 영문 정보",checked:"2026-12-26"},
  {id:"guinness-draught",style:"dry-stout",name:"Guinness Draught",abv:4.2,ibu:null,srm:null,region:"아일랜드",flavor:"볶은 보리, 커피·초콜릿 인상",source:"guinness",market:"한국어 제품 페이지",checked:"2026-12-26"},
  {id:"westmalle-tripel",style:"tripel",name:"Westmalle Tripel",abv:9.5,ibu:null,srm:null,ebc:11,ebu:38,region:"벨기에",flavor:"과일 향, 드라이한 마무리",source:"westmalle",market:"제조사 영문 정보",checked:"2026-12-26"},
  {id:"weihenstephan-wheat",style:"weissbier",name:"Weihenstephaner Wheat Beer",abv:5.4,ibu:14,srm:null,region:"독일",flavor:"바나나·정향 향",source:"weihenstephan",market:"제조사 영문 정보",checked:"2026-12-26"}
];

// Revise the existing guide using the same data model; no second independent timeline.
(() => {
  const b=window.ATLAS_DATA.beer;
  b.guide.process=[
    {id:"malting",title:"제맥",short:"맥아",text:"곡물을 발아시켜 효소를 확보하고 건조합니다. 가열 방식은 색과 향에 영향을 줍니다.",source:"labBrewing",paths:["malt-roast"]},
    {id:"mashing",title:"분쇄·당화",short:"당이 든 혼합물",text:"효소가 전분을 발효 가능한 당과 다른 추출물로 바꿉니다. 물의 알칼리도와 당화 조건이 영향을 줍니다.",source:"labBrewing",paths:["malt-sugar","water-ions","toasty-malt","oats-texture"]},
    {id:"lautering",title:"맥즙 분리",short:"맥즙",text:"일반적인 현대 양조에서는 고형물과 당이 든 액체를 분리합니다.",source:"process",paths:["malt-sugar"]},
    {id:"boiling",title:"끓임·홉 첨가",short:"홉 맥즙",text:"끓임은 홉의 쓴맛 성분 형성과 단백질 응집 등에 관여합니다. 사흐티처럼 끓이지 않는 전통도 있습니다.",source:"hopChemistry",paths:["hop-bitter","hop-aroma"]},
    {id:"fermentation",title:"냉각·발효",short:"발효 맥주",text:"효모가 맥즙의 당을 에탄올과 이산화탄소로 바꾸며 향 성분을 만듭니다. 일부 스타일은 유산균도 관여합니다.",source:"microbes",paths:["yeast-ester","mixed-acid","hop-aroma"]},
    {id:"conditioning",title:"숙성·포장",short:"완성 맥주",text:"저온 저장, 병내 재발효, 여과·탄산 조절 등은 양조 방식에 따라 선택됩니다. 저장 중 빛과 산소에 의한 품질 저하를 관리합니다.",source:"analytics",paths:["conditioning","fruit-lambic","ice-concentration"]}
  ];
  const previous=Object.fromEntries(b.guide.history.map(e=>[e.id,e]));
  b.guide.history=[
    {id:"china-grain",title:"중국 미자야 유적의 양조 흔적",date:"약 5,000년 전",type:"고고학",certainty:"잔류물 해석",text:"도구에서 기장·보리 등 곡물의 잔류물이 보고되었으며 연구자는 이를 곡물 발효 음료 제조의 증거로 해석했습니다.",source:"chinaAncient",note:"발명 연대나 현대 스타일의 직접 조상을 뜻하지 않습니다."},
    {...previous["ancient-grain"],type:"고고학·문헌",certainty:"기록 해석",note:"고대 곡물 음료가 현대 맥주와 같았는지는 확인되지 않았습니다."},
    {...previous["hops-europe"],type:"원료·교역",certainty:"역사 개설"},
    {...previous["bavarian-lager"],type:"양조 기술",certainty:"역사 기록",note:"현대 라거 효모의 정확한 교잡 기원은 가설입니다."},
    {id:"porter-tradition",title:"런던 포터와 지역 스타우트",date:"18~19세기",type:"스타일 발달",certainty:"역사 개설",text:"포터의 전통에서 아일랜드 스타우트가 분화하고 발트해 지역에 영향을 주었습니다. 오늘날 스타일과 당시 레시피는 동일하지 않습니다.",source:"bjcp"},
    {id:"ipa-export",title:"영국 페일 에일의 인도 수출",date:"18세기 말~19세기",type:"스타일·교역",certainty:"역사 개설",text:"런던의 저장형 페일 에일 수출과 이후 버튼 양조가 영국 IPA의 역사와 연결됩니다. 특정 최초 발명자나 홉만으로 수출이 가능했다는 주장은 단정하지 않습니다.",source:"bjcp"},
    {...previous["pilsner-1842"],type:"스타일 발달",certainty:"문헌·기관"},
    {id:"japan-industry",title:"일본의 근대 맥주 양조장",date:"1870~1876년",type:"산업화",certainty:"기관 기록",text:"요코하마 스프링밸리와 삿포로 관영 양조장의 설립은 일본 맥주 산업 성장의 이정표입니다.",source:"japanHistory"},
    {...previous["yeast-industry"],date:"19세기 후반",type:"양조 기술",certainty:"역사 개설"},
    {id:"pure-yeast",title:"순수 효모 배양의 생산 적용",date:"1883년",type:"발효 기술",certainty:"기관 기록",text:"칼스버그의 한센이 순수 효모 배양을 생산에 적용했습니다. 라거 자체가 이때 발명된 것은 아닙니다.",source:"hansen"},
    {id:"munich-helles",title:"뮌헨 헬레스의 등장",date:"1894년",type:"스타일 발달",certainty:"역사 개설",text:"밝은 필스너형 맥주에 대응한 뮌헨의 맥아 중심 라거가 나타났습니다.",source:"bjcp"},
    {id:"korea-industry",title:"한국의 근대 맥주 산업",date:"1933년",type:"산업화",certainty:"기관·학술 기록",text:"일본 식민지 시기에 조선맥주와 쇼와기린맥주 양조회사가 설립되었습니다.",source:"koreanBrewing"},
    {id:"tripel-1934",title:"웨스트말 트리펠",date:"1934년",type:"스타일 발달",certainty:"양조장 기록",text:"웨스트말 수도원에서 트리펠 양조가 시작되었다는 자체 기록과 BJCP의 설명이 있습니다.",source:"westmalle"},
    {id:"craft-1980",title:"미국 크래프트 페일 에일",date:"1970~1980년대",type:"지역적 변형",certainty:"박물관·지침",text:"미국산 홉을 강조하는 페일 에일이 확산되었습니다. 시에라 네바다 페일 에일은 1980년 양조된 대표 사례입니다.",source:"craftHistory"},
    {id:"hazy-modern",title:"뉴잉글랜드 IPA의 확산",date:"2010년대",type:"스타일 변형",certainty:"역사 개설",text:"미국 뉴잉글랜드의 IPA 변형이 확산되며 과일 계열 홉 향과 부드러운 질감이 강조되었습니다.",source:"bjcp"},
    {id:"belgium-unesco",title:"벨기에 맥주 문화 등재",date:"2016년",type:"문화유산",certainty:"공식 기록",text:"유네스코 인류무형문화유산 대표목록에 벨기에 맥주 문화가 등재되었습니다.",source:"belgiumCulture"}
  ];
  b.historyRelations=b.historyRelations.filter(r=>r.id!=="craft-hops");
  b.historyRelations.push(
    {id:"china-grain",all:true,relation:"곡물 발효의 고고학적 배경"},
    {id:"porter-tradition",styles:["porter","dry-stout","baltic-porter","imperial-stout"],relation:"포터의 발전"},
    {id:"ipa-export",styles:["english-pale-ale","english-ipa"],relation:"수출 전통"},
    {id:"japan-industry",styles:["international-lager"],relation:"산업 맥락 (기원 아님)"},
    {id:"pure-yeast",all:true,relation:"효모 기술"},
    {id:"munich-helles",styles:["helles","german-pils"],relation:"밝은 라거의 변화"},
    {id:"korea-industry",styles:["international-lager"],relation:"산업 맥락 (기원 아님)"},
    {id:"tripel-1934",styles:["tripel"],relation:"스타일 전통"},
    {id:"craft-1980",styles:["american-pale-ale","american-ipa"],relation:"크래프트 양조"},
    {id:"hazy-modern",styles:["hazy-ipa","american-ipa"],relation:"현대적 스타일 변형"},
    {id:"belgium-unesco",styles:["saison","dubbel","tripel","belgian-blond","belgian-dark-strong","lambic","gueuze","kriek","flanders-red","oud-bruin","witbier"],relation:"문화유산 맥락"}
  );
  b.sources=[...new Set([...b.sources,"belgiumCulture","japanHistory","koreaHistory","koreanBrewing","sorghum","umqombothi","water","analytics","hopChemistry","flavorFaults","oxidation","labBrewing","maltQuality","sierra","guinness","westmalle","weihenstephan","urquell","chinaAncient","hansen","craftHistory"])];
})();

// Catalogue expansion, reviewed 2026-12-27. These are style guidelines, not product measurements.
(() => {
  const b=window.ATLAS_DATA.beer;
  b.groups.find(g=>g.id==="belgian").styles.push(["belgian-golden-strong","벨지안 골든 스트롱 에일","Belgian Golden Strong Ale","밝은 색과 높은 발효도, 과일·향신료 계열 향을 가진 강한 벨기에식 에일입니다.","벨기에","배, 사과, 향신료"]);
  b.groups.find(g=>g.id==="amber-lager").styles.push(["czech-dark-lager","체코 다크 라거","Czech Dark Lager","풍부한 맥아 풍미와 체코식 홉의 균형을 보여 주는 어두운 라거입니다.","체코","빵, 캐러멜, 볶은 맥아"]);
  b.groups.find(g=>g.id==="amber-lager").styles.push(["international-dark-lager","인터내셔널 다크 라거","International Dark Lager","밝은 인터내셔널 라거를 어둡게 변형한 넓은 범주로, 볶은 맛과 홉의 쓴맛은 비교적 절제됩니다.","다지역","맥아, 캐러멜, 가벼운 볶은 향"]);
  b.bjcpReferences["international-dark-lager"]={code:"2C",url:"https://www.bjcp.org/style/2021/2/",scope:"exact"};
  b.measurements["international-dark-lager"]={abv:[4.2,6],ibu:[8,20],srm:[14,30],checked:"2026-12-27"};
  b.bjcpReferences["belgian-golden-strong"]={code:"25C",url:"https://styles.bjcp.org/bjcp-2021-beer/25/25c-belgian-golden-strong-ale",scope:"exact"};
  b.bjcpReferences["czech-dark-lager"]={code:"3D",url:"https://www.bjcp.org/style/2021/3/",scope:"exact"};
  b.measurements["belgian-golden-strong"]={abv:[7.5,10.5],ibu:[22,35],srm:[3,6],checked:"2026-12-27"};
  b.measurements["czech-dark-lager"]={abv:[4.4,5.8],ibu:[18,34],srm:[17,35],checked:"2026-12-27"};
  const ba2026="https://cdn.brewersassociation.org/wp-content/uploads/2025/12/12085737/2026_BA_Beer_Style_Guidelines.pdf";
  const baRef=(section,page)=>({name:"Brewers Association 2026",section,url:ba2026+"#page="+page});
  Object.assign(b.measurements,{
    "black-ipa":{abv:[5.5,9],ibu:[50,90],srm:[25,40],checked:"2026-12-27"},
    "belgian-ipa":{abv:[6.2,9.5],ibu:[50,100],srm:[5,8],checked:"2026-12-27"},
    "english-pale-ale":{abv:[4.4,5.3],ibu:[20,40],srm:[5,12],checked:"2026-12-27",
      guideline:baRef("Classic English-Style Pale Ale",12)},
    "session-ipa":{abv:[0.5,5],ibu:[20,55],srm:[3,12],checked:"2026-12-27",
      guideline:baRef("Session India Pale Ale",17)},
    "west-coast-ipa":{abv:[6.3,7.5],ibu:[50,75],srm:[2,6],checked:"2026-12-27",
      guideline:baRef("West Coast-Style India Pale Ale",20)}
  });
})();

// Source review: the original guideline ranges were checked against their specification sections.
(() => {
  const b=window.ATLAS_DATA.beer, root="https://styles.bjcp.org/bjcp-2021-beer/";
  for(const [id,path] of Object.entries({
    grodziskie:"27/27e-piwo-grodziskie",roggenbier:"27/27h-roggenbier",
    "international-dark-lager":"2/2c-international-dark-lager","czech-dark-lager":"3/3d-czech-dark-lager"
  })) b.bjcpReferences[id].url=root+path;
  for(const m of Object.values(b.measurements))m.checked="2026-12-28";
  b.measurementsReviewed="2026-12-28";
  // Historical stock ale and modern competition-style pale ale are not identical.
  const ipa=b.styleRelations.find(r=>r.from==="english-pale-ale"&&r.to==="english-ipa");
  ipa.type="historical_influence";
  ipa.text="18세기 말 런던의 저장용 페일 에일이 인도로 수출되었습니다. 현대 잉글리시 페일 에일 기준과 당시 저장용 에일을 동일시하지 않으며 특정 발명자는 확정하지 않습니다.";
  // These styles share a process/ingredient relationship without asserting a documented descent.
  b.styleRelations.push(
    {from:"weissbier",to:"weizenbock",type:"style_variant",label:"강도·맥아 변형",text:"밀맥주 발효 특성에 복 수준의 강도와 맥아 풍미를 결합합니다.",refs:["weizenbock","weissbier"]},
    {from:"dry-stout",to:"sweet-stout",type:"shared_tradition",label:"스타우트 전통 공유",text:"볶은 곡물 풍미를 공유하나 스위트 스타우트는 단맛과 질감의 균형이 다릅니다.",refs:["dry-stout","sweet-stout"]},
    {from:"sweet-stout",to:"oatmeal-stout",type:"similarity",label:"질감 비교",text:"귀리와 잔당이 만드는 질감은 서로 다른 특성입니다. 직접 계보를 뜻하지 않습니다.",refs:["sweet-stout","oatmeal-stout"]},
    {from:"american-ipa",to:"black-ipa",type:"style_variant",label:"어두운 색 변형",text:"IPA의 홉 중심 균형에 색이 짙은 맥아를 더한 스타일입니다.",refs:["black-ipa"]},
    {from:"american-ipa",to:"belgian-ipa",type:"style_variant",label:"발효 향 변형",text:"IPA의 홉 중심 균형과 벨기에 효모의 발효 풍미를 결합하는 표현입니다.",refs:["belgian-ipa"]}
  );
  // Catalogue associations indicate suitable examples, not a confirmed commercial recipe.
  const items=[
    ["pils-malt","malt","필스너 맥아","Pilsner malt","기본 맥아",["곡물","꿀"],"밝게 건조한 기본 맥아로 당화 효소를 제공하며 옅은 색과 부드러운 곡물 향을 냅니다.",["german-pils","helles","czech-premium-lager","tripel"],["malt-sugar"],["maltPils","bjcp"]],
    ["munich-malt","malt","뮌헨 맥아","Munich malt","기본 맥아",["빵","토스트"],"상대적으로 높은 온도로 건조해 빵 껍질과 구운 맥아 느낌을 강화합니다.",["dunkel","marzen","bock","doppelbock"],["toasty-malt"],["bjcp","maltQuality"]],
    ["crystal-malt","malt","캐러멜 맥아","Crystal / caramel malt","특수 맥아",["캐러멜","토피"],"곡립 내부의 당화와 가열로 캐러멜 풍미와 색을 더합니다. 제조사별 색도와 향의 차이가 있습니다.",["british-brown","dark-mild","altbier","american-pale-ale"],["malt-roast"],["maltCrystal","bjcp"]],
    ["roasted-grain","malt","볶은 보리·흑맥아","Roasted barley / dark malt","볶은 곡물",["커피","초콜릿"],"강한 볶음으로 어두운 색과 커피 계열 풍미를 형성합니다. 볶은 보리와 발아시킨 흑맥아는 구별합니다.",["dry-stout","porter","imperial-stout","schwarzbier"],["malt-roast"],["bjcp"]],
    ["wheat-malt","malt","밀맥아","Wheat malt","곡물",["밀","빵"],"곡물 단백질이 거품과 질감에 관여합니다. 밀맥주의 바나나·정향은 주로 효모 발효에 연결됩니다.",["weissbier","dunkles-weissbier","weizenbock","american-wheat"],["yeast-ester"],["bjcp","yeast"]],
    ["oats","malt","귀리","Oats","부원료",["부드러운 질감"],"귀리는 단백질과 베타글루칸 등을 통해 질감에 영향을 줄 수 있으며 사용량과 공정에 따라 달라집니다.",["oatmeal-stout","hazy-ipa"],["oats-texture"],["bjcp"]],
    ["saaz","hop","사츠","Saaz","체코",["꽃","향신료","풀"],"체코의 전통 향미 홉. 체코식 필스너와 연결됩니다.",["czech-premium-lager","czech-pale-lager"],["hop-aroma","hop-bitter"],["hopSaaz","bjcp"]],
    ["hallertau","hop","할러타우 미텔프뤼","Hallertauer Mittelfrüher","독일",["허브","향신료","감귤"],"독일의 전통 향미 홉으로 바이에른 라거와 잘 어울립니다.",["helles","german-pils","helles-export"],["hop-aroma"],["hopHallertau","bjcp"]],
    ["cascade","hop","캐스케이드","Cascade","미국",["자몽","꽃","솔","허브"],"미국의 페일 에일과 크래프트 IPA 발전에 연결되는 홉 품종입니다.",["american-pale-ale","american-ipa"],["hop-aroma"],["hopCascade","bjcp"]],
    ["citra","hop","시트라","Citra","미국 · HBC 394",["감귤","핵과류","열대과일"],"과일 계열 향을 강조하는 현대 홉 품종입니다. 실제 맥주 향은 사용 시점과 효모에도 좌우됩니다.",["american-ipa","hazy-ipa","double-ipa"],["hop-aroma"],["hopCitra","bjcp"]],
    ["mosaic","hop","모자이크","Mosaic","미국 · HBC 369",["베리","감귤","열대과일","핵과류"],"다양한 과일 계열 향을 지닌 현대 홉입니다.",["american-ipa","hazy-ipa"],["hop-aroma"],["hopMosaic","bjcp"]],
    ["simcoe","hop","심코","Simcoe","미국 · YCR 14",["감귤","자몽","열대과일","나무"],"다채로운 과일과 수목 계열 향을 내는 홉 품종입니다.",["american-ipa","west-coast-ipa"],["hop-aroma"],["hopSimcoe","bjcp"]],
    ["ale-yeast","yeast","에일 효모","Saccharomyces cerevisiae","효모 계열",["과일","발효 향"],"균주별로 당 발효 능력과 에스터 생성 등이 다릅니다.",["english-ipa","bitter","porter"],["yeast-ester"],["yeast"]],
    ["us05","yeast","US-05","SafAle US-05","상업 효모 균주",["절제된 발효 향"],"미국식 에일을 위한 비교적 중립적인 상업 효모로 홉과 맥아 향이 드러나기 쉽습니다.",["american-pale-ale","american-ipa"],["yeast-ester"],["yeastUS05","bjcp"]],
    ["lager-yeast","yeast","라거 효모","Saccharomyces pastorianus","효모 계열",["깔끔한 발효 향"],"저온 발효에 적응한 효모 계열입니다. 발효 온도와 숙성 조건은 균주 및 공정에 따라 다릅니다.",["helles","german-pils","czech-premium-lager"],["conditioning"],["yeast","lager"]],
    ["weizen-yeast","yeast","밀맥주 효모","Weizen yeast","에일 효모 계열",["바나나","정향"],"밀맥주용 효모의 에스터와 페놀 생성이 특유의 발효 향에 연결됩니다.",["weissbier","dunkles-weissbier","weizenbock"],["yeast-ester"],["yeast","bjcp"]],
    ["lactic","yeast","유산균","Lactic acid bacteria","발효 미생물 · 세균",["산미"],"젖산 생성에 관여합니다. 자연발효와 배양 접종을 구분해야 하며 효모와 발효 순서는 다양합니다.",["gose","berliner-weisse","lambic"],["mixed-acid"],["microbes","bjcp"]],
    ["sulfate","water","황산염","Sulfate","양조수 이온",["건조한 인상","홉 쓴맛"],"농도와 다른 이온의 조합에 따라 홉의 쓴맛과 건조한 인상이 두드러질 수 있습니다.",["english-ipa","german-pils"],["water-ions"],["waterBjcp","bjcp"]],
    ["chloride","water","염화물","Chloride","양조수 이온",["충만한 질감","맥아 인상"],"적정 농도에서 맥아의 둥근 인상과 질감에 영향을 줄 수 있습니다. 과량은 부작용이 있습니다.",["helles","vienna-lager"],["water-ions"],["waterBjcp"]],
    ["bicarbonate","water","중탄산염","Bicarbonate","양조수 이온",["당화 pH"],"물의 알칼리도에 관여해 맥아의 산과 완충 작용을 합니다. 직접적인 단일 풍미 점수로 표현할 수 없습니다.",["dunkel","porter"],["water-ions"],["waterBjcp"]]
  ];
  b.ingredients=items.map(([id,category,name,en,origin,flavors,text,styles,paths,sources])=>({id,category,name,en,origin,flavors,text,styles,paths,sources,checked:"2026-12-28"}));
  b.sources=[...new Set([...b.sources,...b.ingredients.flatMap(i=>i.sources)])];
})();

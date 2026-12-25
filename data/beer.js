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
  sources: ["bjcp","ba","process","lager","czech"]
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

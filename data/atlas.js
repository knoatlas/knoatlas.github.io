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

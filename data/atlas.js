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

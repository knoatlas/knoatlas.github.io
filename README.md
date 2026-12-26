# knoatlas.github.io
A knowledge atlas across disciplines.

## 맥주 아틀라스 개발

정적 웹앱으로 기존 분류·지도·스타일 카드와 제조·역사·풍미·스타일 비교 탐색을 제공한다. 맥주 데이터는 `data/beer.js`, 출처 레지스트리는 `data/atlas.js`에서 관리한다.

데이터 및 구성 요소 로직 검증:

```sh
sh tests/check-beer.sh
```

Node.js 또는 macOS JavaScriptCore가 필요하다. 브라우저 레이아웃 검증과는 별도이다.

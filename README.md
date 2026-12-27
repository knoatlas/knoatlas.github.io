# knoatlas.github.io
A knowledge atlas across disciplines.

## 맥주 아틀라스 개발

정적 웹앱으로 기존 분류·지도·스타일 카드와 제조·역사·풍미·스타일 비교 탐색을 제공한다. 맥주 데이터는 `data/beer.js`, 출처 레지스트리는 `data/atlas.js`에서 관리한다.

`products.html`은 국내 수입 맥주 카탈로그다. `data/beer-products.js`가 기존 제품 ID와 스타일을 재사용하며 국내 유통 증거, 제품 공개 사양, 이미지 출처를 기록한다. 제품과 스타일 화면은 양방향으로 연결된다. 제품 목록에서 유통 자료 확인은 현재 재고를 보증하지 않으며, 외부 사진은 포장 규격이 다를 수 있다.

개발 시 제품 목록은 `products.html?style=weissbier`, 제품 상세는 `products.html#pilsner-urquell`처럼 접근할 수 있다.

데이터 및 구성 요소 로직 검증:

```sh
sh tests/check-beer.sh
```

Node.js 또는 macOS JavaScriptCore가 필요하다. 브라우저 레이아웃 검증과는 별도이다.

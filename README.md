# knoatlas.github.io
A knowledge atlas across disciplines.

## 맥주 아틀라스 개발

정적 웹앱으로 기존 분류·지도·스타일 카드와 제조·역사·풍미·스타일 비교 탐색을 제공한다. 맥주 데이터는 `data/beer.js`, 출처 레지스트리는 `data/atlas.js`에서 관리한다.

`products.html`은 국내 생산 맥주와 수입 맥주 카탈로그다. `data/beer-products.js`가 기존 제품 ID와 스타일을 재사용하며 국내 유통 증거, 유통 구분, 제품 공개 사양, 이미지 출처를 기록한다. 제품과 스타일 화면은 양방향으로 연결된다. 제품 비교는 2~4개를 선택해 사용하며, 선택 목록은 URL의 `compare` 파라미터로 복원할 수 있다. 원료 도감은 원료·풍미·스타일 및 제조 원리를 연결하며, 스타일 관계도는 역사적 영향과 특성 변형, 유사성을 구분한다. 제품 목록에서 유통 자료 확인은 현재 재고를 보증하지 않으며, 참고 사진은 포장 규격이 다를 수 있다.

제품 사진은 `assets/beer-images/`에서 불러온다. `data/beer-image-cache.js`가 원본 URL과 로컬 경로를 연결한다. 새 제품 사진을 추가하거나 갱신할 때는 아래 명령을 실행하고 생성된 이미지와 목록 파일을 함께 저장한다. 다운로드에 실패한 사진은 기존 외부 URL을 사용한다.

```sh
node tools/cache-beer-images.cjs
```

개발 시 제품 목록은 `products.html?style=weissbier`, 제품 상세는 `products.html#pilsner-urquell`처럼 접근할 수 있다.

데이터 및 구성 요소 로직 검증:

```sh
sh tests/check-beer.sh
```

데이터 검증에는 Node.js 또는 macOS JavaScriptCore가 필요하다. 이미지 다운로드와 검증에는 Python 3 및 Pillow(`python3 -m pip install Pillow`)가 필요하다. 검증 스크립트는 로컬 파일과 출처 연결을 점검하고 이미지의 손상 여부와 빈 사진을 확인한다. 브라우저 화면 점검은 별도이다.

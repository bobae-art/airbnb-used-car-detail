# Airbnb 스타일 중고차 상세 페이지

2014 MINI 컨버터블 쿠퍼 S 매물을 한국어로 현지화하고, Airbnb의 여백·카드·코랄 포인트 컬러를 참고해 제작한 모바일 상세 페이지입니다.

## 공개 페이지

https://bobae-art.github.io/airbnb-used-car-detail/

## 주요 기능

- 한국식 가격·주행거리·날짜 표기
- 6단계 가격 변동 내역과 접기/펼치기
- 관심 차량 저장 상태와 안내 토스트
- 구매 가능 여부 상담 패널
- 모바일 하단 고정 CTA

## 로컬 실행

정적 사이트이므로 저장소 폴더에서 간단한 웹 서버를 실행하면 됩니다.

```bash
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173`을 여세요.

## 테스트

```bash
npm test
```

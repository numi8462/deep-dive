# 딥다이브 (Deep Dive)

물고기들이 수심별로 헤엄쳐 다니는 인터랙티브 웹 도감입니다. 프로젝트 지침은 [CLAUDE.md](CLAUDE.md)를 참고하세요.

## 시작하기

Node.js 22.12 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
```

## 명령어

| 명령 | 설명 |
|---|---|
| `npm run dev` / `build` / `start` | 개발 서버 / 빌드 / 실행 |
| `npm run lint` / `typecheck` / `test` | 린트 / 타입 검사 / 단위 테스트 |
| `npm run data:build` / `data:load` | 데이터 정제 / 적재 (미구현) |
| `npm run eval` | AI 평가 (미구현) |

## 로컬 DB

Docker를 실행한 뒤:

```bash
npx supabase start
npx supabase db reset   # supabase/migrations 적용
```

## 데이터 출처와 라이선스

- 생물 정보: [FishBase](https://www.fishbase.org) — CC BY-NC. 이 프로젝트는 **비상업** 목적으로만 이용합니다. FishBase의 사진은 사용하지 않습니다.
- 아쿠아리움 전시 정보: 각 아쿠아리움 공식 홈페이지를 보고 수작업으로 정리합니다.
- 전시 생물은 바뀔 수 있으니 방문 전 확인하세요.

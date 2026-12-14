# TRD — 한글 게임 놀이터 (재구축)

> 설계·구조·설정값의 **현재 상태**를 적는 문서다. 변경 이력은 [`LOG.md`](./LOG.md)에 남긴다.

## 1. 저장소·배포

| 항목 | 값 |
|------|----|
| 원격 | `github.com/littleanti/hangul-games` — public |
| 기본 브랜치 | `main` |
| 릴리스 | `main` 푸시 = 릴리스 (`CLAUDE.md` GR-1). LOG 헤더의 날짜가 출시일 |
| 배포 | GitHub Pages — `https://littleanti.github.io/hangul-games/`. `main` 브랜치 루트를 그대로 배포, `.nojekyll`로 Jekyll 처리 끔. Day 1에 켬 (LOG D2) |
| 문서 | 루트 `docs/` 하나(PRD·TRD·PLAN·LOG). 게임별 문서는 두지 않는다 |

## 2. 기술 스택

- **빌드 없는 정적 웹** — HTML · CSS · JavaScript 모듈(`type="module"`). 외부 라이브러리 없음 (LOG D2).
- 모듈을 쓰므로 파일을 바로 열면(`file://`) 동작하지 않는다. 로컬에서는 `python -m http.server`로 연다.
- 테스트: Node 기본 테스트(`npm test` = `node --test`, Node 20 이상). `package.json`은 `"type": "module"`과 `test` 스크립트만 있고 의존성은 없다.
- 경로는 모두 **상대 경로**로 쓴다. 사이트가 `/hangul-games/` 아래에 있어 `/`로 시작하는 경로는 깨진다.

## 3. 브라우저 저장소 접두사

- 이 사이트와 원본 `hangul_game`은 **같은 도메인**(`littleanti.github.io`)이라 localStorage·IndexedDB·Cache Storage를 함께 쓴다.
  원본은 `vowel_finder_scores`, `2sa:progress`, `compound_split_*`, `hangul-games-*`(캐시) 같은 이름을 쓴다.
- 그래서 이 repo의 **모든 저장 키는 `hg2:`로, 모든 캐시 이름은 `hg2-`로 시작한다.** 서비스 워커는 자기 접두사가 붙은 캐시만 지운다.
- 이 규칙을 지키는지 검사하는 자동 테스트는 공통 테스트를 만들 때 넣는다(PLAN).

## 4. 원본에서 가져오는 것

| 종류 | 방침 |
|------|------|
| 코드 | 가져오지 않는다 |
| 한자·단어 데이터, SVG 그림 | 가져올 수 있다. 가져온 Day의 LOG와 커밋 메시지에 출처(원본 경로)를 적는다 |
| 사진 | 새로 구한다. 파일별 출처·라이선스를 기록한다 |
| 외부 라이브러리 | 라이선스 파일을 함께 둔다 |

## 5. 폴더 구조 (LOG D2)

```
index.html                 입구 — 지금은 1칸 링크 하나
games/<게임>/              게임 하나 = 폴더 하나
  index.html  style.css  main.js(화면)  quiz.js(규칙)  words.js(데이터)
tests/<게임>.test.mjs      규칙·데이터 테스트
.nojekyll  package.json
```

- 규칙(순수 함수)과 화면을 파일로 나눠, 규칙은 브라우저 없이 Node로 테스트한다.

## 6. 1칸 초성 퀴즈 (`games/chosung-quiz/`, LOG D2)

| 항목 | 값 |
|------|----|
| 화면 | 시작(초성 퀴즈 · "그림을 보고 단어를 맞혀봐요 🧩" · 시작하기 🚀) → 문제(그림 · 초성 · 정답 확인 ✨) → 정답 공개(초성 자리에 단어 · 맞혔어요! ⭕ / 틀렸어요 ❌) → 끝(끝났어요! · 맞힌 개수 / 10 · 다시 하기 🔄) |
| 단어 | 25개 — 과일·동물·탈것·음식·자연 5개씩, 단어마다 이모지와 종류. 같은 초성인 단어는 없다 |
| 한 판 | 10문제, 겹치지 않게 무작위(`pickQuestions`, 원래 목록은 그대로) |
| 채점 | 아이가 단어를 말하고 정답을 확인한 뒤, 맞혔는지를 직접 누른다("맞혔어요" +1) → 다음 문제. 10문제 뒤 끝 화면 |
| 초성 뽑기 | 완성형 한글 `(코드 − 0xAC00) ÷ 588`의 몫 → 초성 19자. 한글이 아닌 글자는 그대로 |
| 화면 모양 | 꾸미기 전 — 기기 글꼴(`-apple-system`, Apple SD Gothic Neo, Noto Sans KR, 맑은 고딕, `system-ui` 순), 높이 64px 버튼, 폭 480px 이하 한 줄, 문제 화면의 버튼은 아래쪽 |
| 그림 | 이모지 — 기기마다 모양이 조금 다르다 |
| 저장 | 없음 |

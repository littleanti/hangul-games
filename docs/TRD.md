# TRD — 한글 게임 놀이터 (재구축)

> 설계·구조·설정값의 **현재 상태**를 적는 문서다. 변경 이력은 [`LOG.md`](./LOG.md)에 남긴다.

## 1. 저장소·배포

| 항목 | 값 |
|------|----|
| 원격 | `github.com/littleanti/hangul-games` — public |
| 기본 브랜치 | `main` |
| 릴리스 | `main` 푸시 = 릴리스 (`CLAUDE.md` GR-1). LOG 헤더의 날짜가 출시일 |
| 배포 | GitHub Pages — `https://littleanti.github.io/hangul-games/`. **첫 게임이 생기는 Day 1에 켠다** |
| 문서 | 루트 `docs/` 하나(PRD·TRD·PLAN·LOG). 게임별 문서는 두지 않는다 |

## 2. 기술 스택

- 미정 — Day 1(첫 게임)에서 정해 이 절에 적는다. 원본은 빌드 없는 정적 웹(HTML·CSS·JavaScript)이었다.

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

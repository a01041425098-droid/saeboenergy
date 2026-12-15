# 세보에너지 국·영문 홈페이지 시안 v1.1

제작일 2026-12-15 · 아직 도메인 연결·배포는 하지 않은 시안입니다.

## v1.1 변경 (2026-12-15)
02 고압산소챔버(O2JOY · OXYPET) 카드에 바로가기 링크 2개를 추가했습니다.

| 링크 | 주소 | 표기(KO / EN) |
|---|---|---|
| 오투조이 공식 몰 | https://saebo7088.cafe24.com | 오투조이 공식 몰 / O2JOY Mall |
| 옥시펫 카탈로그 PDF | https://drive.google.com/file/d/1EeDbcXbu9bxAUzQFK5osbnq-P4UT04uv/view | 옥시펫 카탈로그 PDF / OXYPET Catalog |

- 둘 다 새 탭(`target="_blank" rel="noopener"`)으로 열립니다.
- 기존 `챔버 도입 문의 →` 링크와 `15년 · 1,000여 대` 표기는 그대로 카드 하단에 유지했습니다.
- 라벨은 `.card__pill` 안의 `<span data-en="...">`에 넣어 KO/EN 전환 시 아이콘까지 유지됩니다.
- **주의**: 옥시펫 카탈로그 파일은 현재 공유 권한이 소유자 1건뿐이라, 로그인하지 않은 방문자에게는 구글 로그인 화면이 뜹니다. 해당 파일을 "링크가 있는 모든 사용자(뷰어)"로 공유해야 링크가 실제로 열립니다.

## 파일
- `index.html` — 사이트 전체(단일 파일). CSS·JS·SVG 아이콘·로고가 모두 안에 들어 있어 이 파일 하나만 있으면 열립니다.
- 미리보기(v1.1): `downloads/saebo-web-pc2-updated.png`(02 카드 KO), `saebo-web-pc2-updated-en.png`(02 카드 EN), `saebo-web-mobile2-updated.png`(02 카드 모바일).
- 미리보기(v1): `downloads/saebo-web-pc1.png`(PC 국문), `saebo-web-pc2.png`(사업부문), `saebo-web-en.png`(영문), `saebo-web-mobile.png`(모바일).

## 내용을 고칠 때
- 모든 문구는 한글이 본문에, 영어가 `data-en="..."` 속성에 들어 있습니다. 같은 자리의 두 언어를 같이 고치면 KO/EN 전환이 그대로 유지됩니다.
- 연락처·주소는 `index.html` 안에서 `saebo@naver.com`, `314-81-99639`, `+82-42-934-2121` 을 찾아 바꾸면 전체에 반영됩니다.
- 폼은 서버 없이 `mailto:saebo@naver.com` 으로 메일 앱을 여는 방식입니다. 나중에 호스팅에 PHP/폼 서비스를 붙이면 `#cform` 의 submit 처리만 바꾸면 됩니다.
- 폰트는 Google Fonts(Plus Jakarta Sans·Inter·Noto Sans KR)를 불러옵니다. 인터넷이 없으면 시스템 폰트로 자동 대체됩니다.

## 배포할 때
- 카페24·가비아 등 정적 호스팅에 `index.html` 을 올리고 도메인을 연결하면 바로 공개됩니다.
- 가스킹 링크는 `https://xn--o39aj34b93j.com`(가스킹.com)으로 연결되어 있습니다. 브리프에 있던 `gasking.co.kr` 은 다른 회사(s-fac)로 넘어가는 도메인이라 쓰지 않았습니다.

## 미리보기 다시 만들기
```
python3 -m http.server 8765 --bind 127.0.0.1   # saebo-website 폴더에서
python3 tools/shot_saebo.py                    # downloads/ 에 4장 생성
```
이 환경에는 시스템 브라우저가 없어 Playwright Chromium과 필요 라이브러리를 `/workspace/.cache`에 설치해 두었습니다. 실행 시 `LD_LIBRARY_PATH=/workspace/.cache/deps/usr/lib/x86_64-linux-gnu` 를 붙여야 합니다.

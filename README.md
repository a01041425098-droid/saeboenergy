# 세보에너지 국·영문 홈페이지 시안 v1.1

제작일 2026-12-15 · **2026-12-15 GitHub Pages로 공개 배포됨**

## 공개 주소 (2026-12-15 배포)
- 사이트: **https://sbenergy.co.kr/** (커스텀 도메인) · 저장소 주소 https://a01041425098-droid.github.io/saeboenergy/
- 저장소: https://github.com/a01041425098-droid/saeboenergy (Public, `main` 브랜치 루트)
- GitHub Pages: Source = Deploy from a branch / `main` / `/ (root)` · Enforce HTTPS 켜짐 · 비용 0원
- 옥시펫 카탈로그 PDF는 '링크가 있는 모든 사용자(뷰어)'로 공개해 로그인 없이 열립니다.
- 도메인(saeboenergy.co.kr 등)은 아직 연결하지 않았습니다. 연결하려면 Pages 설정의 Custom domain에 도메인을 넣고 DNS를 잡으면 됩니다.
- 수정 방법: 이 폴더의 `index.html`을 고치고 `git add -A && git commit -m '...' && git push` → 1~2분 뒤 사이트에 반영됩니다. (Pickle GitHub App에는 저장소 생성·Pages 설정 권한이 없어, 그 두 가지는 브라우저나 대표님이 직접 해야 합니다.)

## v22b 변경 (2026-12-19) — 노트북 오른쪽 잘림 대응(헤더·카드 그리드) + 18개 카테고리 카드 클릭 → 품목 모달

대표님 화면 사진(`sbenergy.co.kr/global-trading.html#endoscopy` 오른쪽 잘림) 확인 후, **1024~1440px 전 폭에서 가로 넘침 0건**이 되도록 헤더·그리드를 손보고, 같은 배포에서 카테고리 카드를 누르면 **품목 리스트 모달**이 열리게 했습니다.

| 항목 | 내용 |
|---|---|
| 원인 | ① 헤더가 `.nav` 글자 크기를 `rem`으로 두고 9개 메뉴를 `nowrap`으로 늘어놓아, 브라우저/윈도우 글자 크기가 커지면(root 24px 등) 1200~1440px에서 메뉴가 컨테이너를 넘어 `KO` 토글이 화면 밖으로 밀림(150px까지). ② 카테고리 카드가 `repeat(4,1fr)` 고정 4열이라 폭이 좁아져도 3열·2열로 자연스럽게 줄지 않음. ③ 1140px 이하에서 `.hdr__right`가 오른쪽 정렬되지 않았음(로고 옆에 붙음) |
| 헤더 수정 (`assets/pages.css`·`index.html`) | `.nav a` → `clamp(12px,.92rem,14.72px)`, `.lang__btn` → `clamp(10px,.72rem,11.52px)`, `.btn--sm` → `clamp(11px,.82rem,13.12px)`, `.hdr__inner` gap `clamp(16px,2vw,30px)`·`min-width:0`, `.hdr__right{flex:0 0 auto}`, 1140px 이하 `.hdr__right{margin-left:auto}`. `.ihero__cta .btn,.cta__btns .btn`도 상한 캡 |
| 카드 그리드 | `.ecats` → `repeat(auto-fit,minmax(240px,1fr))` (1024~1140px 3열, 1150px 이상 4열, 760px 이하 2열). 카드는 `<button class="ecat">`로 변경, 하단 `품목 보기 →` 표기 추가 |
| 품목 모달 (`#ecat-modal`) | 18개 카테고리 버튼 → 모달에 카테고리명(KO/EN)·품목 수·**품번·규격·설명·호환 기종** 표(카탈로그 `build_catalog_unified.py`의 `SECTIONS` 114품목 그대로, 18번 스트레스 부트는 직경·호환 기종). **가격·USD·FOB 금액·원공급처(`제이와이피`·`JYP`·`이주형`·`스코프커넥션`) 이름·이메일 0건** (카탈로그 06번 USD 할증 문구는 비가격 문장으로 대체) |
| 참고 도식 | 기존 사진 없음 → 카테고리별 원본 SVG 선 도식 18종(타사 로고·워터마크 없음) + `대표 참고 이미지(연출 이미지) · 실제 형상은 발송 전 확인` / `Representative illustration only — actual product confirmed before shipment.` 1줄 |
| 견적 버튼 | 모달 하단 고정 `견적 · 카탈로그 요청` / `Request quote / catalogue` → `mailto:a01041425098@gmail.com` (제목·본문에 카테고리 번호·이름 자동 입력) |
| 동작 | `×` · `ESC` · 배경 클릭으로 닫기, 열린 동안 배경 스크롤 잠금·포커스 트랩, 닫으면 카드로 포커스 복귀, 열린 상태에서 한·영 전환 시 내용 즉시 전환, 640px 이하에서는 바텀시트 + 표가 카드 목록으로 전환 |
| 검수 | Playwright: 360·390·760·1024·1100·1140·1141·1150·1170·1200·1280·1366·1440px × 한·영 × 기본(16px)·확대(root 24px) 전 조합에서 `scrollWidth == innerWidth`, 넘치는 요소 0건. 모달 18개 전수 열어 행 수·문구·mailto 확인, 금지어 0건. 라이브 캡처 `browser/sbenergy-gt-fixed-*.png`·`browser/sbenergy-gt-modal-*.png` |

## v22 변경 (2026-12-19) — 글로벌 트레이딩 내시경 섹션 신설 (`global-trading.html`) · 공식 통일 연락처 반영

대표님 지시(`우리 홈피 글로벌 트레이딩에 내시경관련된 사항을 수출의 한분야로 올려놓고 링크를 메일에 링크를 걸어주면`)에 따라, **글로벌 트레이딩 전용 페이지 `global-trading.html`**을 신설하고 **내시경 수리부품 및 리퍼·중고 장비 수출 섹션(한·영)**을 올렸습니다. 같은 날 확정한 공식 통일 연락처를 사이트 전체에 반영했습니다.

| 항목 | 내용 |
|---|---|
| 신규 `global-trading.html` | `#endoscopy` — Endoscope Replacement Parts & Refurbished Systems(18 Categories · 114 Compatible Repair Parts: Bending Rubber·Insertion Tube·Biopsy Channel·Light Guide Bundle·Control Body Parts 등, 카테고리 18종·품목 수 포함) / `#inspection` — 선적 전 품질검수·시리얼별 작동 영상(리퍼·중고 6단계 검수 + 주문 4단계) / `#quote` — 직접 문의·카탈로그 요청 CTA(`a01041425098@gmail.com`, `+82-1522-1506`, 무가격·견적 문의형) |
| 직통 URL | 국문 `https://sbenergy.co.kr/global-trading.html#endoscopy` · 영문 `https://sbenergy.co.kr/global-trading.html?lang=en#endoscopy` (사이트 기존 `?lang=en` 방식) |
| 연락처 통일 | 주소 `대전광역시 대덕구 벚꽃길 116-1` / `116-1 Beotkkot-gil, Daedeok-gu, Daejeon, Republic of Korea`, 전화 `1522-1506` / `+82-1522-1506`, 이메일 `a01041425098@gmail.com`. 옛 주소(`상서동 295-5`)·옛 전화(`042-934-2121`)·팩스(`042-934-2776`)를 7개 페이지 + `llms.txt` + 신규 페이지에서 제거 |
| 메뉴·링크 | index 04번 카드 → GLOBAL TRADING(내시경 부품·수출 보기 → `global-trading.html#endoscopy`), 7개 페이지 모바일 드로어에 `글로벌 트레이딩 — 내시경`, 푸터에 `글로벌 트레이딩 — 내시경 수리부품` 링크 추가 |
| 문서 | `assets/spec-sheets/SAEBO-Endoscope-Repair-Parts-Catalog-2026.pdf`를 통일 연락처판으로 교체(본문 동일·연락처만 변경). 영문 스펙시트 6종(O2JOY·OXYPET·O2BOT·GASKING·중고 의료기기 수출·Company Profile)도 통일 연락처·팩스 삭제로 재빌드해 교체(본문 동일, `downloads.html` 용량 표기 3건 보정). `sitemap.xml`에 `global-trading.html` 추가, `llms.txt` 갱신 |
| 비노출 원칙 | 가격 숫자·마진·원공급처 이름/이메일 0건, `치료·효능·국내최초` 0건. 도식은 연출 이미지(Representative illustration) 1줄 표기. Olympus·Pentax·Fujinon은 `Compatible with Olympus / Pentax / Fujinon series` 호환 설명으로만 표기 |

## v21 변경 (2026-12-19) — 지식재산권 포트폴리오(IP Portfolio) 섹션 신설 (한·영)

대표님 승인(`그래 있어보이게`)에 따라, `index.html` 회사소개(`#company`)와 FAQ 사이에 **딥네이비 + 화이트 + 실버/골드 포인트의 「지식재산권 포트폴리오」 섹션(`#ip`)** 을 추가했습니다. 근거는 `downloads/세보에너지-김대현-지식재산권-전수조사-2026-12-19.md`(KIPRIS 조회 2026-12-19)이며, 그 문서에 없는 권리·수치는 넣지 않았습니다.

| 항목 | 내용 |
|---|---|
| 상단 지표 5칸 | `등록 완료 8건` / `등록 특허 4건(회사 3 · 대표 개인 1)` / `등록 디자인 3건` / `등록 상표 1건(GASKING · 제35류)` / `출원·심사 중 3건` |
| 등록 완료 카드 3장 | ① 특허 4 — 제10-1170384호 산소 챔버(2012-07-26) · 제10-1670480호 자동문이 구비된 산소캡슐(2016-10-24) · 제10-1992046호 산소 자동판매기(2019-06-17) · 제10-2129833호 기체 멤브레인과 물을 이용한 공기정화 및 산소발생장치(2020-06-29, **김대현 대표 개인 명의** — 금색 테두리·네이비 태그로 회사 명의 3건과 구분) ② 디자인 3 — 제30-1158765호 반려동물용 고압산소챔버(2022-04-05) · 제30-0962411호 산소 발생기(2018-06-22) · 제30-0748502호 반신 온열기(2014-06-16) ③ 상표 1 — 제40-2296462호 GASKING / 가스킹 로고 제35류(2025-01-03, 존속기간 만료예정 2035-01-03) |
| 출원·심사 중 3건 | 별도 다크 패널(`#ip-pending`)에 `출원 중 / Pending` 표기만 사용(등록 표기 없음) — 오투조이 상표 40-2025-0176340(제10·11류, 심사 중) · ATMOVEX 40-2026-0279645(제9·11·35류, 2026-12-18, 김대현 개인) · 오투조이 제35류 202612180048420(2026-12-18, 김대현 개인) |
| 하단 고지 | “권리 상태는 2026년 12월 19일 KIPRIS 조회 기준 · 출원 중 권리는 등록 전” + KIPRIS 검색 링크 |
| 넣지 않은 것 | 오마이캡슐·옥시원·Saeboxy(갱신/미사용), 소멸 4건, 거절 3건, 포기 2건, 미출원 임시저장 3건(202612110046379·386·387)과 이동형 챔버 초안, “특허 10건 보유”·“국내 최초”·의료/치료 효능 문구 |
| 메뉴·링크 | 7개 페이지 데스크톱 내비·모바일 드로어의 `회사소개` 뒤에 `지식재산권 / IP Portfolio → #ip` 추가, 푸터 `회사` 열에도 추가 |
| 기타 | `sitemap.xml` 페이지 7건·`llms.txt` lastmod 2026-12-19 갱신, `llms.txt`에 IP 사실·금지 표기 추가 |

- 검수: 한·영 모두 `i18n` 누락 0건, 금지어 0건, 1440~360px 전 구간 가로 넘침 0건(documentElement.scrollWidth = clientWidth), 데스크톱 메뉴 9개가 1141px까지 한 줄 유지.

## v20 변경 (2026-12-19) — 04 글로벌 무역 카드 소개글·제목·칩 개편, 03 ATMOVEX 카드 정식 오픈 반영

메인 `#business` 사업부문 카드 두 장을 대표님 지시에 맞춰 손봤습니다.

- **04 GLOBAL MEDICAL TRADE**: 소개글(`<p>`)을 "내시경 등 의료기기와 특수가스·케미컬 같은 위험물까지, 품질 검수와 통관·위험물 서류를 바탕으로 수출입을 진행합니다. 고객이 원하는 제품을 원하는 곳까지 연결해 드리는 글로벌 무역 에이전트입니다."로 다시 쓰고, `data-en`도 같은 취지의 영문으로 교체했습니다. 제목 `글로벌 의료기기 무역` → `글로벌 의료기기 · 위험물 무역`(EN `Global Medical &amp; Regulated Trade`), 칩은 `품질 검수` / `위험물·통관 서류` / `수출입 에이전트`(EN `Quality inspection` / `DG &amp; customs docs` / `Trade agent`).
- **03 ATMOVEX**: 정식 오픈한 `https://atmovex.co.kr/`에 맞춰 `Launching Soon` 배지와 `사전 문의`(Join the waitlist) 링크를 01 GASKING 카드와 같은 형식으로 교체 — 왼쪽 `atmovex.co.kr ↗` 공식 몰 링크(새 창), 오른쪽 `B2B 전용몰`(EN `B2B Mall`) 노트.

## v19 변경 (2026-12-19) — 상단 메뉴 'ROI 계산기' → 'ROI(수익 계산기)' 표기 변경

7개 페이지(`index.html`·`cases.html`·`downloads.html`·`partners.html`·`privacy.html`·`roi.html`·`warranty.html`)의 데스크톱 상단 내비게이션(`.nav`)과 모바일 드로어(`.mnav`)에 있는 `ROI 계산기` 한국어 라벨을 `ROI(수익 계산기)`로 바꿨습니다. 영문 표기(`data-en="ROI"`)는 그대로입니다. 푸터 메뉴·본문 문구·페이지 제목(`도입 ROI 계산기`)은 기존대로 두었습니다. 1280px 기준 메뉴 한 줄 유지(ROI 항목 폭 111px, 메뉴와 로고 사이 여유 291px) 확인.

## v18 변경 (2026-12-19) — EN 전환 시 '오투조이 제품안내서 PDF' 영문판 연결

`assets/i18n.js`에 `data-en-href` 지원을 추가했습니다. 요소의 `data-ko-href`(없으면 초기 `href`)를 보존해 두고, `lang === 'en'`일 때 `data-en-href`로 `href`를 바꾸며 `lang === 'ko'`로 돌아오면 원래 `href`를 복원합니다. 기존 `data-en`·`data-en-ph`·`data-en-label`·`data-en-content` 동작은 그대로입니다.

`index.html` 02번 카드의 `오투조이 제품안내서 PDF`(`data-en="O2JOY Guide PDF"`) 링크에 `data-en-href="assets/spec-sheets/SAEBO-O2JOY-Series-Guide-EN-2026.pdf"`를 추가해, 오른쪽 위 KO/EN을 EN으로 전환하면 영문판 안내서가 열립니다.

## v17 변경 (2026-12-19) — 메인 O2JOY·OXYPET 카드에 '오투조이 제품안내서 PDF' 버튼 추가

`index.html` 02번 카드의 `.card__links`에서 `오투조이 공식 몰`과 `옥시펫 카탈로그 PDF` 사이에 `오투조이 제품안내서 PDF` 버튼(`card__pill card__pill--pdf`, `data-en="O2JOY Guide PDF"`)을 추가했습니다. 링크는 `assets/spec-sheets/SAEBO-O2JOY-Series-Guide-KO-2026.pdf`(한국어판, 새 창)이며 영문판(`-EN-2026.pdf`)은 기존대로 자료실에 있습니다. `i18n.js`는 href를 바꾸지 않으므로 영문 모드에서도 한국어판이 열립니다. (v18에서 `data-en-href` 지원을 추가해 영문 모드에서는 영문판이 열리도록 보완했습니다.)

## v16 변경 (2026-12-18) — 산소발생기 공급 농도 기준 통일 (약 70~80% · 유량 설정에 따라 변동)

대표님 확인 기준에 따라 **산소발생기 공급 농도**를 종전 `30% 내외`／`40% 내외` 표기에서 **`약 70~80% (유량 설정에 따라 변동 — 저유량 시 높고 고유량 시 낮음)`**로 바로잡고, **챔버 내부 농도는 `21~45% 내외`(산소실린더 21~70% 내외)**로 구분해 표기했습니다. (PSA 산소발생기는 유량을 줄일수록 공급 농도가 높고, 유량을 늘릴수록 낮아집니다.)

| 파일 | 변경 내용 |
|---|---|
| `assets/spec-sheets/SAEBO-Vet-Clinic-Proposal-OXYPET-Endoscopy-2026-KO.pdf` (교체, 16쪽) | `build_vet_hospital_proposal.py` 5쪽(요약 항목명 '챔버 내 산소 농도', 강조박스 문구·발생기 공급 농도 설명, 사양표 '공급 산소 농도' `약 70~80% (유량에 따라 변동, 저유량 시 고농도)`)·7쪽(공급 방식 표 '공급 산소 농도'·각주 문구) 수정 후 재빌드 |
| `assets/spec-sheets/SAEBO-O2JOY-Series-Guide-KO-2026.pdf` (교체, 8쪽) | `work/o2joy-guide/build_guide.py` 표지 라벨 `챔버 내부 산소 농도`, 3·4쪽 공급 산소 농도 `약 70~80% (유량 설정에 따라 변동 — 저유량 시 높고 고유량 시 낮음)` 및 본문·표 읽는 방법 설명 추가 |
| `assets/spec-sheets/SAEBO-O2JOY-Series-Guide-EN-2026.pdf` (교체, 8쪽) | `work/o2joy-guide/build_guide_en.py` 표지 라벨 `Chamber O2 concentration`, 3·4쪽 `Approx. 70–80% (varies with flow)` 및 본문·박스 설명 추가 |
| `index.html` | FAQ(한·영, 화면·JSON-LD)에 발생기 공급 농도 설명 추가, Product JSON-LD `Chamber oxygen concentration`·`Oxygen generator supply concentration` 항목 보강 |
| `downloads.html` | 안내서 카드 설명(한·영)·칩·JSON-LD(7·10·11번)에 '챔버 내 산소 농도' 구분 및 발생기 공급 농도 `약 70~80%` 추가 |
| `llms.txt` | 안내서 2종 설명에 챔버 내 농도·발생기 공급 농도 구분 반영 |

## v15 변경 (2026-12-18) — 오투조이 안내서 영문판 추가 · 산소농도 수치 통일 · SEO/크롤링 루트 최적화

대표님 지시로 (1) 완성된 **오투조이 시리즈 안내서 영문판**을 자료실에 올리고, (2) 사이트·제안서에 남아 있던 옛 산소농도 표기 `21~55%`를 오늘 확정한 **산소발생기 21~45% 내외 · 산소실린더 21~70% 내외**로 통일하고, (3) 7개 페이지의 검색어(제목·설명·키워드·구조화 데이터)와 `sitemap.xml`·`llms.txt`를 손봤습니다.

| 파일 | 변경 내용 |
|---|---|
| `assets/spec-sheets/SAEBO-O2JOY-Series-Guide-EN-2026.pdf` (신규, 2.8 MB) | `downloads/오투조이-시리즈-안내서-2026-12-18/SAEBO-O2JOY-Series-Official-Guide-2026-12-18.pdf` 원본 그대로(문서번호 SBE-OJ-G1-20261218-EN, 8쪽, 영문판) |
| `assets/spec-sheets/SAEBO-Vet-Clinic-Proposal-OXYPET-Endoscopy-2026-KO.pdf` (교체, 3.7 MB, 16쪽) | `build_vet_hospital_proposal.py` 5쪽(제품 정의·강조박스·사양표)·7쪽(압력·농도 각주)의 `21~55%`를 `산소발생기 21~45% 내외 · 산소실린더 21~70% 내외`로 수정해 재빌드 |
| `downloads.html` | 오투조이 시리즈 안내서 **영문판 카드 신설**(한·영 문구·2.8 MB·한/영 다운로드 링크), 섹션·히어로 문구 '네 가지→다섯 가지', 스펙시트 칩 `21–55 % O₂` → `21–45 % · 21–70 % O₂`(O2JOY·OXYPET 2곳), 제목·설명·og·twitter·`#i18n-meta`·JSON-LD ItemList(11종, 7번 설명 포함)·`meta keywords` 갱신 |
| `cases.html` | 반려동물·웰니스 사례의 `21–55%` 본문(한·영)과 사실 칩을 `발생기 21–45% / 실린더 21–70%`로 수정. 제목·설명·JSON-LD에 오투조이·옥시펫·가압 휴식 캡슐·반려동물 산소챔버 반영, `meta keywords` 추가 |
| `index.html` | 제목·설명에 가스킹·오투조이·옥시펫 반영, `meta keywords` 추가, **자주 묻는 질문(FAQ, 7문답) 섹션 신설 + FAQPage JSON-LD**, Product(O2JOY·OXYPET)에 산소 농도·가압 휴식 캡슐 alternateName 추가, Organization keywords·Service alternateName 보강 |
| `partners.html` · `warranty.html` · `roi.html` · `privacy.html` | 제목·설명에 오투조이 O2JOY·옥시펫 OXYPET·특수가스 등 핵심 검색어 보강, 전 페이지 `meta keywords` 추가 |
| `sitemap.xml` | 전 페이지 `lastmod 2026-12-18`(warranty·roi·privacy 포함), 공개 PDF 11종(신규 영문판 포함) URL 추가 |
| `llms.txt` | 영문판 안내서·한국어판 산소농도 수치 반영, 문서 5종·영문판 설명 갱신, 명칭·검색어 별칭 줄 추가 |

## v14 변경 (2026-12-18) — 2020년 사례 표기를 '데모(시범) 설치'로 법적 안전화

대표님 지시(2020년은 전파법 KC 적합등록 2026-12-11 이전이므로 '판매·도입'으로 읽히면 적합등록 전 판매로 문제될 수 있음)에 따라, 제안서 8쪽·목차의 2020년 사례 표기를 **`2020년 데모(시범) 장비 설치`·`시범 운영처`(익명)·`설치 연도 · 데모 장비`·`2020 · 시범 운영 당시`**로 바꾸고, 각주에 "본 사례는 2020년 무상 데모(시범 테스트) 목적으로 설치되어 장기 운영된 기록이며, 정식 판매 제품(전파법 적합등록 완료)은 05쪽 사양을 따릅니다"를 넣었습니다.

| 파일 | 변경 내용 |
|---|---|
| `assets/spec-sheets/SAEBO-Vet-Clinic-Proposal-OXYPET-Endoscopy-2026-KO.pdf` (교체) | 16쪽 유지. 8쪽 사례와 3쪽 목차 문구를 데모(시범) 설치 기준으로 수정, 각주 보강 |
| `assets/spec-sheets/SAEBO-OXYPET-Owner-Guide-KO-2026.pdf` (교체) | 6쪽 유지. 산소 농도 표기 정밀화(산소발생기 21~45% 내외 · 산소실린더 21~70% 내외), '산소용기→산소실린더' 표기, 산소실린더 40L·120bar 사용 횟수(1.1기압 30회·1.3기압 20회 내외), 1.3기압 해외 표준 근거·3중 안전장치, 정기 교체 필터 없음·에어컨 내부 필터 2개 내용 반영 (575 KB → 579 KB) |
| `downloads.html` | 제안서 카드 설명 한·영(`2020년 데모(시범) 장비 설치 후 6년간…` / `a free demo unit was installed in 2020…`) 및 JSON-LD ItemList 7번 설명 수정, 보호자 안내서 카드 용량 575 KB → 579 KB |
| `llms.txt` | 자료실 목록의 제안서 설명을 데모(시범) 설치 기준으로 수정 |

## v13 변경 (2026-12-18) — 자료실에 오투조이 시리즈 제품 안내서 추가 · 동물병원 통합제안서 16쪽 최신본 교체

대표님 지시로 자료실(`downloads.html`)에 새 **오투조이 시리즈 제품 안내서**(국문, 8쪽)를 추가하고, **동물병원 통합 도입 제안서**를 16쪽 개정본(6년 장기 실사용 사례 포함)으로 교체했습니다. 옥시펫 보호자용 안내서는 변경 없음.

| 파일 | 변경 내용 |
|---|---|
| `assets/spec-sheets/SAEBO-O2JOY-Series-Guide-KO-2026.pdf` (신규) | 오투조이 시리즈 공식 안내서 8쪽(문서번호 SBE-OJ-G1-20261218) — 5개 모델·10색, 사양, 1.0–1.3기압·산소 농도, 압력 안전장치, KC R-R-S9Z-O2JOY, 설치 환경, 6단계 사용 설명, 안전 수칙, 관리·소모품 |
| `assets/spec-sheets/SAEBO-Vet-Clinic-Proposal-OXYPET-Endoscopy-2026-KO.pdf` (교체) | 15쪽 → 16쪽. 05장 '옥시펫 6년 장기 실사용 사례'(2020년 데모(시범) 장비를 설치한 애견유치원, 익명) 추가 |
| `downloads.html` | '제품 안내서 · 동물병원 제안서 · 보호자 안내서 · 부품 카탈로그' 섹션으로 명칭 갱신, 오투조이 안내서 카드 신설(한·영 라벨), 제안서 카드 16쪽·6년 사례 문구·용량(3.7 MB) 동기화, 히어로 문구·언어 안내·메타 설명·JSON-LD ItemList(10종) 갱신 |
| `llms.txt` | 새 문서 1종 추가·제안서 16쪽 갱신 |

## v11 변경 (2026-12-18) — 다국어 8개 → **한국어·영어 2개**로 축소

대표님 지시로 언어 지원을 한국어(기본)·영어 2개로 줄였습니다. 로고·문의 폼(`a01041425098@gmail.com`)·레이아웃·문구·SEO 제목/설명은 그대로이고, **언어 선택지와 그에 딸린 번역 데이터만** 정리했습니다.

| 파일 | 변경 내용 |
|---|---|
| `assets/i18n.js` | `LANGS` 8개 → `ko`·`en` 2개, JS 동적 문구(`UI`)·공통 문자열(`COMMON`)도 한·영만 유지. 쓰이지 않게 된 사전 로더(`loadDict`)·`dict`/`pending`·`api.dict` 제거. 남아 있는 `?lang=zh` 링크나 예전 `localStorage` 값은 오류 없이 **저장된 언어(없으면 한국어)로 폴백** |
| `index.html`·`cases.html`·`downloads.html`·`partners.html` 헤더 | 언어 드롭다운에서 中文·Tiếng Việt·Español·日本語·Oʻzbek·Русский 6개 버튼 삭제 → `한국어`·`English` 2개 |
| 위 4개 페이지 `<head>` | `hreflang` 8개 → `ko`·`en`·`x-default`만 유지, `og:locale:alternate` 7개 → `en_US` 1개, `#i18n-meta` JSON의 `titles`·`descriptions` 8개 → 한·영만 |
| `assets/i18n/{page}.{lang}.json` (24개) | 6개 언어 사전 전부 삭제(`assets/i18n/` 폴더 제거) — 영어는 원래부터 HTML의 `data-en` 속성에서 직접 나오므로 영어 사전 파일은 없습니다 |
| `sitemap.xml` | 4개 핵심 페이지의 `xhtml:link hreflang`에서 6개 언어 제거(ko·en·x-default 유지), 변경 페이지 `lastmod 2026-12-18` |
| `llms.txt` | "Languages (8)" → "Languages (2)", 안내 예시 `?lang=ru` → `?lang=en`, 갱신일 2026-12-18 |

- 보조 3개 페이지(`warranty.html`, `roi.html`, `privacy.html`)는 원래부터 `KO`·`EN` 2버튼이라 **변경 없음**.
- 문구를 고칠 때: 한국어는 HTML 본문, 영어는 같은 태그의 `data-en`(또는 `data-en-ph`·`data-en-label`·`data-en-content`)을 고치면 됩니다. 번역 사전 JSON은 더 이상 없습니다.
- 언어를 다시 늘리려면: `assets/i18n.js`의 `LANGS`·`UI`에 언어를 추가하고, 각 페이지 드롭다운에 `data-lang` 버튼을 넣은 뒤 `data-en` 원문을 키로 하는 `assets/i18n/{page}.{lang}.json`을 다시 만들면 됩니다(v9 방식).

## v10 변경 (2026-12-17) — 새 공식 로고 적용

대표님이 확정한 새 세보에너지 공식 로고(날렵한 리본 변형 SE 심볼 + `세보에너지 / SAEBO ENERGY`)를 사이트 전체에 적용했습니다.

| 파일 | 변경 내용 |
|---|---|
| `assets/logo-saebo-horizontal-reverse.png` (신규) | 어두운 헤더·푸터용 공식 로고 반전(리버스) 버전 — 투명 배경, 심볼은 시안 그라데이션 유지·네이비 부분과 워드마크는 화이트 틴트(688×160) |
| `assets/logo-saebo-horizontal.png` (신규) | 밝은 배경용 공식 컬러 로고(투명 배경, 688×160) |
| `assets/logo-saebo-symbol-512.png` · `favicon-32/16/192.png` · `apple-touch-icon.png` · `favicon.ico` (신규) | 새 심볼 기반 파비콘 세트(흰 라운드 타일) |
| 전체 7개 페이지 헤더·푸터 | 인라인 SVG 마크 + `SAEBO ENERGY` 텍스트 → 공식 로고 이미지(`.logo__img`, 데스크톱 40px·모바일 34px·푸터 44/38px)로 교체 |
| `index.html`·`assets/pages.css` | `.logo__mark/.logo__txt/.logo__name/.logo__sub` 스타일 정리 → `.logo__img` 추가 |
| 전체 페이지 `<head>` | 기존 인라인 SVG 파비콘 → 새 파비콘 세트 링크 |
| `assets/og-saebo.png` | 상단 로고 영역을 새 공식 로고(반전 버전)로 교체(1200×630 유지) |
| `index.html` JSON-LD | Organization `logo` → `https://sbenergy.co.kr/assets/logo-saebo-symbol-512.png` (`image`는 OG 이미지 유지) |

- 검증: 헤드리스 Chromium으로 7개 페이지 × 국문(1440) + `index.html` × 8개 언어 × 6개 해상도(1440·1366·1280·1261·1024·390)에서 로고 표시·가로 넘침 0·내비 겹침 0 확인.

## v9 변경 (2026-12-16) — 8개 언어(한·영·중·베·서·일·우즈벡·러) 확장 + 다국어 SEO

핵심 4개 페이지(`index.html`, `partners.html`, `downloads.html`, `cases.html`)를 기존 KO/EN에 더해 중국어 간체(`zh`), 베트남어(`vi`), 스페인어(`es`), 일본어(`ja`), 우즈벡어(`uz`), 러시아어(`ru`)까지 **8개 언어**로 지원합니다. (2026-12-16 대표님 추가 지시로 동유럽·CIS 공략을 위한 러시아어 포함)

| 파일 | 변경 내용 |
|---|---|
| `assets/i18n.js` (신규) | 공통 다국어 엔진 — 8개 언어 목록, 헤더 언어 드롭다운 동작, `?lang=` 초기 판정(URL → localStorage → 한국어), `<html lang>`·`<title>`·`meta description`·`og:title`·`og:description`·`og:locale`(alternate 7개 재구성)·자기참조 `canonical`/`og:url` 전환, 폼 상태·복사 버튼·도착 배너 등 JS 동적 문구(UI) 8개 언어 |
| `assets/i18n/{page}.{lang}.json` (신규 24개) | 페이지별·언어별 사전. 키는 기존 `data-en` 영어 원문, 값은 번역 HTML. 해당 언어를 고를 때만 `fetch`로 불러오고(force-cache), 없는 번역은 영어로 폴백 |
| 4개 페이지 `<head>` | `hreflang` 8개 언어 + `x-default`(한국어), `og:locale:alternate` 7개, 페이지별 `#i18n-meta` JSON(8개 언어 title·description) |
| 4개 페이지 헤더 | `KO · EN` 2버튼 → `.lang` 드롭다운(현재 언어 약칭 + 한국어·English·中文·Tiếng Việt·Español·日本語·Oʻzbek·Русский). 긴 문자권 언어는 내비 폰트·간격을 줄이고 1260px 이하에서는 모바일 메뉴로 전환해 390px·1024~1440px 가로 넘침 0 |
| 4개 페이지 본문 | 한글 전용으로 남아 있던 텍스트 보완 — 건너뛰기 링크, `가스킹.com`(→ `GASKING.com`), 연락처 주소, 로고·내비 `aria-label` |
| `sitemap.xml` | 4개 핵심 페이지에 8개 언어 `xhtml:link hreflang` + `x-default` 추가, `lastmod 2026-12-16` |
| `llms.txt` | 8개 언어 URL 규칙 추가 |

- **법적·사실 안전선 유지**: `SAEBO ENERGY`, `1.0–1.3 ATA`, `KC R-R-S9Z-O2JOY` 표기 그대로. 비의료 웰니스 고지("의료기기 아님 — 진단·치료·예방 목적 아님")를 6개 언어 모두 번역 반영. KGMP 보유 표기 없음. 문의 폼 `f-consent` 동의 게이트·`privacy.html`·`robots.txt` 무변경.
- **번역 원칙**: zh 简体中文 B2B / vi 정중한 B2B / es 중남미·글로벌 B2B / ja です・ます 비즈니스 경어 / uz 공식 라틴(Oʻzbekcha) / ru 정중한 B2B. 회사명·브랜드(SAEBO ENERGY, GASKING, O2JOY, OXYPET, O2BOT, ATMOVEX, Robert Kim), 제품 표기·숫자·단위, `ĐIỀU ÁP XUẤT`, `KC R-R-S9Z-O2JOY`, 기관·대학 고유명사는 원문 유지.
- 회사명·주소의 한글 병기(`<small>주식회사 세보에너지</small>`, `<small>대전광역시 대덕구 상서동 295-5</small>`)는 기존 영문판과 같은 방식으로 6개 언어에서도 그대로 둡니다(법인명·주소 원문).
- 검증: 헤드리스 Chromium으로 4페이지 × 8언어 × 2해상도(390×844 · 1280×900) = 64케이스 + 언어 드롭다운 전환 2케이스, **66/66 통과** — JS 에러 0, 미번역(영어 폴백) 0, 한글 잔여 0(법인명·주소 `<small>` 제외), 가로 넘침 0(헤더 포함), `title`·`description`·`canonical`·`og:*` 언어별 일치.
- 문구를 고칠 때: `assets/i18n/{page}.{lang}.json`에서 영어 원문 키를 찾아 값만 바꾸면 됩니다. 새 문구는 해당 페이지에 `data-en`(또는 `data-en-ph`·`data-en-label`·`data-en-content`)을 달고 6개 사전에 같은 영어 원문을 키로 번역을 넣으면 되고, 없으면 영어로 표시됩니다.
- 보조 3개 페이지(`warranty.html`, `roi.html`, `privacy.html`)는 기존 KO/EN 2버튼 그대로입니다(스타일 호환 유지).

## v8 변경 (2026-12-16) — 딜러·다운로드·케이스 3종 추가

수출 강소기업 벤치마킹 보고서(2026-12-16)에서 도출한 0원 즉시 적용 3종을 반영했습니다. `1.0–1.3 ATA` 표기, `privacy.html`·문의 폼 동의 게이트(`f-consent`), `robots.txt`(AI 학습 크롤러 차단)는 그대로입니다. **KGMP 보유 표기는 어디에도 넣지 않았습니다.**

| 파일 | 변경 내용 |
|---|---|
| `partners.html` (전면 보강) | **Dealer & Distributor Program** — 글로벌 딜러·총판 모집. 3트랙(리셀러·국가 독점 총판·OEM/ODM) 유지 + **권역 7개(동남아·중동·중남미·유럽·북미·오세아니아·아프리카) 모집 현황**, **지원 자격 6항목**, **제공 지원 6종**(직공급 수출가·영문 카탈로그/스펙시트·기술교육·초도 물량/데모기·24시간 기술 질의 응답·KC/출하 서류/보증 조건), 신청 절차 4단계(신청→검토·권역 확인→샘플·데모 주문→딜러 계약), 신청서 항목 6가지. 모든 신청 CTA → `index.html?topic=dealer#contact` |
| `downloads.html` (신규) | **Download Center** — 영문 스펙시트 6종 카드(다운로드/새 창 보기), 문서 구성 안내, 인증 현황(현재 기준) 고지, 자료 요청 CTA. `applySeoLang()`·`data-en-content`·`og:*`·`twitter:*`·JSON-LD `@graph`(BreadcrumbList·WebPage·ItemList) 적용 |
| `assets/spec-sheets/` (신규, PDF 6종) | `SAEBO-O2JOY-SpecSheet-EN.pdf` · `SAEBO-OXYPET-SpecSheet-EN.pdf` · `SAEBO-O2BOT-Oxygen-Bar-SpecSheet-EN.pdf` · `SAEBO-GASKING-Specialty-Gases-EN.pdf` · `SAEBO-Used-Medical-Equipment-Export-EN.pdf` · `SAEBO-Company-Profile-EN.pdf`(2쪽). O2JOY/OXYPET은 1페이지(모델·사양·4중 압력방출·KC R-R-S9Z-O2JOY·참고 수출 조건). 모든 PDF 영문 |
| `cases.html` (전면 보강) | **케이스 스터디 3편**으로 재구성 — ① 2022 베트남 현장 산소챔버 설치·가동 개시(압력 컨트롤러 검증·패널 표기 ĐIỀU ÁP XUẤT, 고객명·대수 비공개), ② 국내 대학·정부출연연구소 특수가스·동위원소·맞춤 혼합가스·초저온 공급 구조(RAON ²²Ne, 충남대 UHP 5N CO₂·N₂·H₂·S-Air 47 L — 납품 확인 건과 견적 품목을 구분 표기), ③ 국내 반려동물·웰니스 1.0–1.3 ATA O2JOY·OXYPET 도입·운용 모델 |
| `index.html` | 상단·모바일 메뉴에 `자료실(Downloads)` 추가, `파트너`→`딜러·총판(Dealers)`, 푸터에 딜러 프로그램·자료실 링크. 문의 폼 문의 분야에 `딜러 · 총판 모집(dealer)` 옵션 추가(`?topic=dealer#contact` 자동 선택 → Google Forms 기존 ‘대리점·OEM 제휴’ 값으로 전송). 핵심실적에 `영문 스펙시트 다운로드` 버튼. 안내 배너(`arrive`) 영·국문 전환 대응 |
| `warranty/roi/privacy.html` | 메뉴 8개(자료실 포함)·딜러·총판 라벨·푸터 자료실 링크 통일 |
| `sitemap.xml` | `downloads.html` 추가, 전 페이지 `lastmod` 2026-12-16 |
| `llms.txt` | 자료실·딜러·총판 프로그램·케이스 3편·영문 스펙시트 PDF 주소 추가. `자주 틀리는 내용`에 인증 사실(KC R-R-S9Z-O2JOY만 보유, KGMP·의료기기 허가·CE·ISO 13485·FDA 없음)·사례 비공개 범위·참고가 기준 명시 |

## v7 변경 (2026-12-16) — 해외 SEO 보강 (영문 검색 최적화)

해외 바이어·수입사가 구글에서 영문으로 검색해 찾을 수 있도록 메타·구조화 데이터·영문 문구를 보강했습니다. 1.0–1.3 ATA 표기, 문의 폼 동의 게이트, robots.txt(AI 학습 크롤러 차단)는 그대로입니다.

| 파일 | 변경 내용 |
|---|---|
| `index.html` | `<title>`에 `SAEBO ENERGY`·`(O2JOY·OXYPET)` 추가. `meta description`·`twitter:title/description`에 영문용 `data-en-content` 추가(영문 화면에서 영문 설명으로 교체). `og:title`/`og:description`/`og:image:alt`에 영문 키워드 보강. JSON-LD에 `Product` 2개(O2JOY·OXYPET, 1.0–1.3 ATA·비의료기기 명시)와 `Service` 3개(특수가스·동위원소 공급, 챔버 OEM·총판, 중고 의료기기 수출) 추가, 기존 Organization·OfferCatalog를 영문 병기로 확장. 영문 헤드라인·리드·카드 문구에 `hyperbaric oxygen chamber Korea`, `1.0–1.3 ATA wellness oxygen capsule`, `veterinary pet oxygen chamber OXYPET`, `specialty gas & stable isotope supplier`, `used medical equipment export Korea` 반영 |
| 전체 페이지 | `?lang=en` 전환 시 `meta description`·`twitter:*`를 영문으로 바꾸고, `canonical`·`og:url`을 `?lang=en` 자기참조 주소로, `og:locale`을 `en_US`로 전환하는 `applySeoLang()` 추가. `og:image:alt`·`twitter:title/description` 신설 |
| `cases/warranty/partners/roi/privacy.html` | 각 페이지 `meta description`에 영문 `data-en-content` 추가, JSON-LD를 `BreadcrumbList` + `WebPage`(영문 이름·설명, inLanguage ko/en) `@graph`로 확장 |
| `llms.txt` | 영문 요약 절(`SAEBO ENERGY at a glance (English)`) 추가 |
| `sitemap.xml` | 변경된 페이지 `lastmod` 2026-12-16으로 갱신 |

## v5 변경 (2026-12-16) — 개인정보 동의·처리방침 보강

문의 폼이 개인정보를 받는 이상 필요한 최소한을 갖췄습니다. 디자인·레이아웃·기존 기능은 그대로 두었습니다.

| 파일 | 변경 내용 |
|---|---|
| `privacy.html` (신규) | **개인정보처리방침(KO/EN)** — 수집 항목(담당자명·이메일·연락처·회사명·국가·문의내용), 처리 목적(B2B 견적·상담), 보유 기간(접수일로부터 3년, 요청 시 지체 없이 파기), 제3자 제공 없음, **국외 이전 고지(Google Forms · Google LLC, 미국)**, 권리·파기·안전성 확보·쿠키·책임자(김대현 a01041425098@gmail.com)·권익침해 구제·변경 이력 |
| `index.html` | 문의 폼 **상단에 필수 동의 체크박스** 추가(`개인정보 수집·이용 및 국외 이전에 동의합니다`). 미체크 시 전송되지 않고 안내 문구·붉은 테두리로 표시, '개인정보처리방침 보기' 링크(새 탭) 포함 |
| 전체 페이지 | 푸터 하단 바에 **개인정보처리방침 링크**(금색) 추가 — index·cases·partners·roi·warranty |
| `sitemap.xml` · `llms.txt` | 방침 페이지 등록, 견적 폼의 동의 필수와 Google Forms 국외 이전 사실 기재 |

- 보유 기간은 전자상거래법 시행령 제6조(분쟁처리 기록 3년)에 맞춰 3년으로 잡았습니다. 바꾸려면 `privacy.html`의 보유 기간 표·국외 이전 표 두 곳만 수정하면 됩니다.
- Google Forms 자체에는 동의 문항이 없습니다(폼 소유 계정에서 별도 편집 필요). 동의는 홈페이지 폼에서 전송 전에 막는 방식입니다.

## v4 변경 (2026-12-15) — 고객 구매여정 시뮬레이션 후 개선 + AI 검색 대응

고객 입장에서 PC·모바일(390px)로 홈·파트너·ROI·사례·보증·가스킹·오투조이를 직접 타 보며 막히는 지점을 고쳤습니다.

| 파일 | 변경 내용 |
|---|---|
| `roi.html` | **모바일 가로 넘침(564px) 해결** — 원인은 `.result`가 `position:static`이 되면서 장식 글로우(::before)가 `.container` 기준으로 튀어나온 것. `position:relative`로 고정. 프리셋 표는 760px 이하에서 카드형으로 전환(셀마다 `data-label`, KO/EN 라벨 전환) |
| `index.html` | 모바일에서 **문의 폼을 인사말 바로 아래로** 배치(연락처·해외사업은 그 아래). 가스킹에서 `?q=[상품명]`을 들고 오면 **요청 품목 배너 + 폼으로 바로 이동**. 모바일 메뉴에서 항목을 눌렀을 때 앵커가 어긋나던 문제 수정. 오투조이 링크를 옛 주소(`saebo7088.cafe24.com`) → `o2joy.co.kr`로 교체. KO/EN 버튼 터치 영역 확대. EN 모바일에서 실적 인용 블록이 가로로 넘치던 그리드 `min-width` 문제 수정 |
| `robots.txt` (신규) | 검색엔진·AI 봇(GPTBot·OAI-SearchBot·ClaudeBot·PerplexityBot·Google-Extended 등) 전체 허용 + Sitemap 명시 |
| `sitemap.xml` (신규) | 5개 페이지 + KO/EN `hreflang` 대체 주소 |
| `llms.txt` (신규) | AI 에이전트용 요약 — 4대 사업부문, 공식 주소, 견적 요청 URL 규칙(`?topic=`·`q=`), 연락처, "가격은 비공개·B2B 전용·의료기기 아님" 같은 오답 방지 사실 |
| 전체 페이지 | `Schema.org JSON-LD` — Organization·WebSite·LocalBusiness·Service·OfferCatalog(4개 사업부문) + 페이지별 BreadcrumbList, `og:image`(1200×630 신규 제작)·Twitter 카드, `hreflang` ko/en/x-default 정리 |
| 전체 페이지 | `?lang=en`이 실제로 영문 화면을 열도록 수정(기존엔 localStorage만), 언어 전환 시 주소에도 반영 |

- 손대지 않은 것: 가격·결제·배송 정책(카페24), 오투조이 canonical(`saebo7088.cafe24.com`) — 대표님 확인 후 진행할 제안 목록으로 별도 보고

## v3 변경 (2026-12-15) — 납품 사례·A/S보증 추가 (신뢰 증거 1단계)

해외 바이어·국내 기관이 처음 보는 “확인 가능한 증거”를 두 페이지로 분리해 공개했습니다.

| 파일 | 내용 |
|---|---|
| `cases.html` (신규) | 실제 납품 사례 3건 — ① 기초과학연구원 중이온가속기 RAON ²²Ne(네온-22) + 중국 등 해외 특수가스 ② 충남대학교 외 국내 대학·연구기관 UHP 5N CO₂·N₂·H₂ + 레귤레이터·밸브·피팅 원스톱 ③ 오투조이·옥시펫 동물병원·웰니스 시설 공급 + 베트남·몽골 수출 + 홍콩·마카오·동남아·미주 B2B/OEM. 사례마다 `비슷한 조건으로 견적 요청` → `index.html?topic=…#contact` |
| `warranty.html` (신규) | A/S·품질보증·부품공급 기준 — 전담 창구 `1522-1506`·`a01041425098@gmail.com`, 영업일 1일 내 회신, 접수 4단계, 보증기간은 견적서·계약서 기준(임의 개월 수 없음), 부품 상시 공급, COA·통관 서류 |

- **메뉴를 7개로 재구성**: 사업부문 · **납품사례** · **A/S·보증** · 파트너 · ROI 계산기 · 회사소개 · 문의 (기존 `핵심실적`은 `납품사례`로 통합하고 `index.html#proof`는 푸터에 유지)
- `index.html` `#proof` 하단에 `납품 사례 3건 자세히 보기` / `A/S·보증·부품공급 기준 보기` 버튼 추가, 푸터 링크 확장
- `partners.html`·`roi.html` 메뉴·푸터 동일 적용
- `assets/pages.css`에 `.case`(사례 카드), `.chans`(지원 창구) 스타일 추가. 1080px 이하에서 메뉴 간격 축소
- 확인되지 않은 보증 개월 수·무상 조건·고객 실명·직원 수는 쓰지 않았습니다. 챔버는 웰니스·휴식용(의료기기 아님) 고지 유지

## v1.2 변경 (2026-12-15)
연락처 메일을 지메일 **`a01041425098@gmail.com` 단독**으로 통일했습니다. (기존 네이버 메일 표기 및 `mailto:` 연결 전부 교체)

| 위치 | 변경 내용 |
|---|---|
| 모바일 메뉴 하단 연락처 | 네이버 메일 → 지메일 |
| 회사소개 정보표(Email) | 두 줄 표기(네이버+지메일) → 지메일 한 줄 |
| 문의 섹션 Email + 복사 버튼 | 지메일 한 줄, `mailto:`·복사값 모두 지메일 |
| 문의 폼 안내문(KO/EN) | 직접 보낼 주소를 지메일로 |
| 푸터 Contact | `mailto:`·표기 모두 지메일 |
| 문의 폼 전송(`#cform`) | `mailto:a01041425098@gmail.com` 으로 수신 |

## v1.1 변경 (2026-12-15)
02 고압산소챔버(O2JOY · OXYPET) 카드에 바로가기 링크 2개를 추가했습니다.

| 링크 | 주소 | 표기(KO / EN) |
|---|---|---|
| 오투조이 공식 몰 | https://saebo7088.cafe24.com | 오투조이 공식 몰 / O2JOY Mall |
| 옥시펫 카탈로그 PDF | https://drive.google.com/file/d/1EeDbcXbu9bxAUzQFK5osbnq-P4UT04uv/view | 옥시펫 카탈로그 PDF / OXYPET Catalog |

- 둘 다 새 탭(`target="_blank" rel="noopener"`)으로 열립니다.
- 기존 `챔버 도입 문의 →` 링크와 `15년 · 1,000여 대` 표기는 그대로 카드 하단에 유지했습니다.
- 라벨은 `.card__pill` 안의 `<span data-en="...">`에 넣어 KO/EN 전환 시 아이콘까지 유지됩니다.
- 옥시펫 카탈로그 파일은 2026-12-15에 "링크가 있는 모든 사용자(뷰어)"로 공유를 열었고, 로그인 없이 열리는 것을 확인했습니다.

## 파일
- `index.html` — 메인(사업부문·핵심실적·회사소개·문의). CSS·JS·SVG 아이콘·로고가 모두 안에 들어 있습니다.
- `partners.html` — 대리점·국가 총판·OEM 파트너 모집
- `roi.html` — O2JOY·OXYPET·O2BOT 도입 ROI 계산기
- `cases.html` — 실제 납품 사례 3건 (v3)
- `warranty.html` — A/S·품질보증·부품공급 기준 (v3)
- `assets/pages.css` — 서브페이지 공통 스타일 (index.html만 인라인 CSS)
- `assets/logo-saebo-horizontal.png`(밝은 배경용 공식 로고) · `assets/logo-saebo-horizontal-reverse.png`(어두운 헤더·푸터용) · `assets/logo-saebo-symbol-512.png` · `assets/favicon-*.png` · `apple-touch-icon.png` · `favicon.ico` (v10)
- `assets/og-saebo.png` — 1200×630 OG 이미지 (v10에서 새 로고로 갱신)
- `assets/i18n.js` — 8개 언어 공통 엔진 (v9)
- `assets/i18n/` — 페이지·언어별 번역 사전 JSON 24개 (`{page}.{lang}.json`, v9)
- 미리보기(v1.1): `downloads/saebo-web-pc2-updated.png`(02 카드 KO), `saebo-web-pc2-updated-en.png`(02 카드 EN), `saebo-web-mobile2-updated.png`(02 카드 모바일).
- 미리보기(v1): `downloads/saebo-web-pc1.png`(PC 국문), `saebo-web-pc2.png`(사업부문), `saebo-web-en.png`(영문), `saebo-web-mobile.png`(모바일).

## 내용을 고칠 때
- 모든 문구는 한글이 본문에, 영어가 `data-en="..."` 속성에 들어 있습니다. 같은 자리의 두 언어를 같이 고치면 KO/EN 전환이 그대로 유지됩니다.
- 연락처·주소는 `index.html` 안에서 `a01041425098@gmail.com`, `314-81-99639`, `+82-42-934-2121` 을 찾아 바꾸면 전체에 반영됩니다. (대표 연락 메일은 2026-12-15부터 지메일 `a01041425098@gmail.com` 단독 사용)
- 폼은 서버 없이 `mailto:a01041425098@gmail.com` 으로 메일 앱을 여는 방식입니다. 나중에 호스팅에 PHP/폼 서비스를 붙이면 `#cform` 의 submit 처리만 바꾸면 됩니다.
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

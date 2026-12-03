# ROBUST WEALTH v1.7 — GitHub Pages Edition

기존 RATEPICK 및 ROBUST V20의 공개 결과만 읽는 독립 종합 자산관리 사이트. Cloudflare, 별도 서버, API 인증키, GitHub Actions 추가 설정은 필요하지 않습니다. 기존 두 프로젝트와 V20 엔진 및 안드로이드 앱은 변경하지 않습니다.

## 1. 배포 (GitHub Free 기준)
1. 신규 `robust-wealth` 저장소에 민감한 소스/개인정보/인증키가 없는지 먼저 확인하세요. 이 ZIP에는 실제 개인 자산 데이터와 V20 핵심 엔진이 없습니다. 기존 엔진 저장소는 Private 상태를 유지합니다.
2. `robust-wealth` > Settings > General > Danger Zone > Change repository visibility > Make public. 신규 저장소만 Public으로 변경하세요. 이전 Cloudflare 전용 패키지를 이미 업로드했다면 새 패키지로 교체하고 공개 전 비밀정보가 커밋된 적이 없는지 확인하세요.
3. 이 ZIP을 풀고 저장소 루트에 `docs/`, `tests/`, `package.json`, `README.md`, `.gitignore`를 올리고 Commit changes. 브라우저에서 숨김 파일이 누락될 수 있습니다. `docs/.nojekyll`은 빈 파일이며 선택적으로 직접 추가 가능합니다. ZIP 자체는 업로드하지 마세요.
4. Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: main > Folder: /docs > Save.
5. Pages의 배포가 성공하면 Settings > Pages의 Visit site 버튼으로 접속하세요. 예상 주소: https://ktj112511251125112511251125-web.github.io/robust-wealth/ . HTTPS를 사용하세요.
6. V20 및 공시금리 조회와 개인 저장/복원을 가상 금액으로 확인한 뒤 실제 자료를 등록하세요.

## 2. 개인 데이터 및 보안
- 공개 Pages에는 로그인 인증이 없습니다. 주소를 공유하지 않아도 다른 사람이 발견하고 접속할 수 있습니다. noindex는 검색엔진에 대한 요청일 뿐 접근 제한이 아닙니다.
- 본 프로그램은 개인 자산정보를 브라우저 localStorage에 보관하고 원격 서버로 업로드하지 않습니다. 기존 RATEPICK 저장 키와 분리하여 서로의 데이터를 실수로 덮어쓰지 않도록 했습니다. 동일 github.io 도메인의 다른 프로젝트는 동일 출처이므로 저장 키 분리는 보안 경계가 아닙니다. 신뢰할 수 없는 스크립트가 같은 출처에서 실행되면 저장값에 접근할 수 있습니다. 로컬 데이터 자체도 암호화되어 있지 않으므로 공유 PC 사용을 피하세요.
- 기존 RATEPICK에서 개인 데이터 백업(JSON)을 내려받고 신규 사이트 상단의 불러오기를 이용하면 금융상품 및 대출을 이전할 수 있습니다. 자동으로 가져오지는 않습니다. 원본 RATEPICK 데이터는 변경하지 않습니다.
- 암호화 저장(AES-GCM/PBKDF2)을 이용하여 암호화 백업을 다운로드하세요. 암호를 잊으면 복구할 수 없습니다. 개인 백업, 계좌 정보, API 키를 GitHub에 올리지 마세요. PC 간 자동 동기화는 지원하지 않습니다.
- 서버 로그인 및 Cloudflare 인증은 Pages 버전에서 제거했습니다. 카드 사용내역, 실제 계좌 연동, 자동 주문은 지원하지 않습니다.

## 3. 연동 및 기능
- V20: `https://raw.githubusercontent.com/ktj112511251125112511251125-web/robust-v20-app-data/main/latest.json`을 1분마다 조회(화면 활성화 중). 신호가 임시/만료/오류이면 안내를 보류하고 마지막 확인 시세를 구분 표시합니다. QQQ/QLD/TQQQ 및 환율은 해당 피드의 갱신 기준입니다.
- 금리: 기존 RATEPICK Pages의 `/ratepick/data/rates.json`을 조회하며 실패 시 공개 raw 파일을 시도합니다. 기존 자동 수집 작업을 활용하므로 신규 저장소에는 수집용 키나 스케줄이 필요하지 않습니다. 두 upstream이 정상적으로 갱신되어야 최신 값이 표시됩니다.
- 예금/적금/퇴직연금, 중도상환/한도대출, 투자 평가, 현금, 부동산, 임대보증금 및 월세 순수입, 누적 이자와 원리금, 순자산 수동 기록, 암호화 백업 등 기존 v1.0 기능을 유지합니다. 기타 종목과 부동산 평가가격은 직접 입력합니다. 금액은 추정치이며 실제 납부/평가액과 다를 수 있습니다.

## 4. 검증
이번 v1.3 수정본은 `npm test` 70개 통과. 브라우저 실행 환경 제한으로 이번 수정본의 화면 검증과 실제 GitHub Pages 접속 및 데이터 연동은 확인하지 못했습니다. 배포 후 확인이 필요합니다. 독립적인 보안 감사는 실시하지 않았습니다. 상세 내용은 UPDATE_v1.3.md 참고.

## v1.4
V20 계좌 전체 순투입원금, 평가액, 누적 손익 및 단순 누적 수익률을 개별 ETF 손익과 분리합니다. 자세한 사항은 UPDATE_v1.4.md를 참조하세요.

## v1.5
V20 포트폴리오를 현재 보유 평가액, 현금, ETF 평가손익과 종목별 구성으로 간소화했습니다. 최초 투자금과 입출금 결산 UI는 제거하되 이전 백업 데이터는 유지합니다. 자세한 내용은 UPDATE_v1.5.md 참고.

## v1.6
금액·수량의 천 단위 쉼표 표시 및 기존 대출 LIVE 디자인과 일치하는 V20 포트폴리오. 자세한 내용은 UPDATE_v1.6.md 참고.

## v1.7
IRP 현재 평가액·상품별 손익·ETF/원리금보장/현금 구성비를 V20과 동일한 대시보드 스타일로 표시. 기존 자산 계산, 저장, 입력 및 LIVE 상품 연동 유지. 자세한 사항은 UPDATE_v1.7.md 참고.

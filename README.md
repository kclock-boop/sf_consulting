# 에스지서보(주) 스마트공장 컨설팅 회의자료

경남형 스마트공장 컨설팅지원사업 회의자료입니다. `public/index.html`은 2026년 12월 10일 1차 킥오프, `public/meeting-02.html`은 일정 미정인 2차 현장진단 초안입니다. 상단의 **회의자료** 메뉴에서 회차를 선택합니다. 안건 검색은 세부 내용도 찾습니다. **인쇄 / PDF**는 현재 회차의 전 안건을 출력합니다.

**컨설팅 회의** 메뉴의 **1차 착수회의 진행 대본**을 누르면 `public/kickoff-script.html`이 열립니다. 시작 멘트, 현장 질문, 담당자·기한 합의 멘트를 확인하고 대본 PDF를 내려받을 수 있습니다.

## 1회차 검토안

1. 참석자 소개
2. 기업소개
3. 스마트공장 컨설팅 신청 목적
4. ’26~’27년 경남형 스마트공장 컨설팅 이해
5. SG서보 컨설팅 수행계획
6. 현장순회
7. 토론 및 Q&A
8. 수행결과(1회차)

박경부·강사회 컨설턴트는 각각 1~12회차 수행계획으로 표시합니다. 회차별 방문일과 운영 방식은 협의 후 반영합니다. [Netlify에서 1회차 회의 보기](https://sgservo.netlify.app/#agenda)

컨설팅 메뉴를 누르면 회의 안건, 스마트공장·AX/DX 자료실, 기업 요청사항, 구축 사례, 수행일지의 하위 항목이 펼쳐집니다. 1회차 첫 화면에서는 AI훈련확산센터 안내 배너 아래에 메뉴가 있습니다. 메뉴와 하위 항목은 `public/site-menu.js`에서, 자료 내용과 수행일지 목록은 `public/resources.html`에서 수정합니다. 1회차 수행결과는 현장 확인과 회의 합의가 끝난 뒤 입력할 항목을 표시합니다. [Netlify에서 컨설팅 자료 보기](https://sgservo.netlify.app/resources)

**수행일지** 메뉴를 열면 1~12회차를 바로 선택할 수 있습니다. **수행일지 전체**에서는 12개 회차의 작성 상태와 연결된 자료를 카드로 확인합니다. [수행일지 전체 보기](https://sgservo.netlify.app/resources#journals)

크리스마스 카드의 **캐럴 재생**을 누르면 징글벨 연주가 시작됩니다. **화면 일시정지 / 화면 재생**은 벽난로 불꽃 움직임을 따로 조절합니다. 기기의 동작 줄이기 설정이 켜져 있으면 불꽃은 멈춘 상태에서 시작합니다. 벽난로 사진과 연주는 [기존 회의자료 저장소](https://github.com/kclock-boop/besthrd)의 원본 파일을 사용합니다.

## 일정 수정

`public/index.html`의 날짜, 안건 본문과 단계별 일정표를 수정합니다. 일정표의 월차는 협약일 기준 협의안입니다. 협약일과 종료일, 전문가별 회차 운영, 2차 방문 시간과 담당자는 회의에서 확인한 내용으로 반영합니다. 상단에는 SG SERVO 회사 로고를 표시하고, 제공받은 홈페이지 캡처의 회사 전경을 회의 제목과 일정의 배경으로 사용합니다. [SG SERVO 로고 원본](https://www.sgservo.co.kr/kor/images/gnb/logo.png)

## 회차 추가

1. 기존 회차 페이지를 같은 폴더의 `meeting-03.html`로 복사하고, 문서 제목·설명, 회차·일자, 안건 본문과 바로가기 선택지, 사이드바와 하단 문구를 해당 회의자료로 바꿉니다.
2. 새 페이지의 메뉴에서 `data-meeting="03"`을 지정하고, `data-meeting-label` 요소에 해당 회차 이름을 적습니다. 공통 `meeting-menu.js`는 페이지에 포함합니다.
3. `public/meeting-menu.js`의 `meetings` 배열에 `{ id: '03', label: '3차 회의', path: 'meeting-03.html' }`처럼 추가합니다. 등록 순서대로 모든 회차 페이지에서 같은 메뉴가 표시되며, 현재 보고 있는 회차를 강조합니다.
4. 각 회차의 화면과 인쇄를 확인한 뒤 `main`에 푸시합니다. 사이트 첫 화면은 1차 킥오프 자료로 유지됩니다.

## GitHub와 Netlify

1. [sf_consulting](https://github.com/kclock-boop/sf_consulting) 저장소의 루트에 이 폴더의 `public/`, `netlify.toml`, `README.md`를 반영합니다. 기존 파일이 있으면 변경 사항을 검토한 뒤 병합합니다.
2. Netlify에서 **Add new project → Import an existing project → GitHub**로 이동해 `kclock-boop/sf_consulting`과 배포할 브랜치를 선택합니다.
3. 빌드 명령은 비워 두고 게시 디렉터리는 `public`을 사용합니다. `netlify.toml`에 게시 디렉터리가 설정되어 있습니다.
4. 배포 URL을 열어 안건 펼치기, 검색과 인쇄를 확인합니다. 게시 대상 파일은 `public/` 안에 두고, 회사 원본 신청서·전문가 등록서·현장 증빙은 별도 경로에서 관리합니다.

[Netlify Git 저장소 연동 안내](https://docs.netlify.com/start/quickstarts/deploy-from-repository/)

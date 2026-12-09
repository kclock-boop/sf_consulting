export const suggestedQuestions = [
  '1차 회의에 무엇을 준비하나요?',
  'MES와 ERP의 차이는?',
  'LOT 추적은 어떻게 하나요?',
  '스마트공장 지원사업은 어디서 보나요?',
  'AX와 DX의 차이는?',
  '수행일지는 어떻게 작성하나요?',
];

const topics = {
  overview: {
    title: '스마트공장',
    keywords: ['스마트공장이란', '스마트공장이뭐', '스마트공장이무엇', '스마트공장뜻', '스마트공장정의', '스마트공장개념', '스마트팩토리', '스마트제조란', '스마트공장수준', '기초단계', '고도화'],
    answer: [
      '스마트공장은 생산·설비·품질 정보를 연결해 현장 상태를 확인하고, 그 정보를 작업 관리와 개선에 쓰는 제조 운영 방식입니다.',
      '처음에는 개선할 공정 하나와 확인할 지표 하나를 정하고, 작업지시에서 검사까지 어떤 기록이 이어져야 하는지 그려 보세요. 지원사업상 수준이나 세부 요건은 해당 공고에서 확인할 수 있습니다.',
    ],
    example: '가공작업 한 건의 계획수량, 실제 실적, 설비, 검사 판정을 같은 LOT로 조회해 재작업 원인을 확인하는 방식입니다.',
    links: [['스마트공장 자료실', 'resources.html#library']],
  },
  support: {
    title: '스마트공장 지원사업과 신청',
    keywords: ['지원사업', '정부지원', '경남테크노파크', '공고', '신청자격', '지원자격', '신청방법', '어디신청', '신청서', '지원금', '자부담', '접수', '신청기간', '사업비', '공급기업', '경남형'],
    answer: [
      '경남형 컨설팅은 전문가 매칭, 현장·공정 진단, 도입 방향과 구축 로드맵 수립을 지원합니다.',
      '신청 가능 여부, 접수 기간, 지원금과 자부담은 사업별 공고에서 확인하세요. 신청서에는 해결할 현장 문제, 현재 수치, 개선 목표, 수집 가능한 데이터를 구체적으로 적으면 검토하기 쉽습니다.',
    ],
    example: '“검사 이력을 찾는 데 LOT 한 건당 몇 분이 걸리는지”를 먼저 측정하고, 그 시간을 줄이기 위해 연결할 기록과 공정을 신청서에 적습니다.',
    links: [
      ['스마트공장 사업관리시스템', 'https://www.smart-factory.kr/'],
      ['경남형 컨설팅 참여기업 공고', 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000127204'],
      ['신청서 검토 항목', 'resources.html#requests'],
    ],
  },
  preparation: {
    title: '1차 회의 수요기업 준비사항',
    keywords: ['준비사항', '회의준비', '무엇을준비', '뭘준비', '뭐준비', '준비해야', '준비하면', '준비자료', '자료준비', '수요기업', '준비물', '가져갈자료', '필요한자료', '참석자'],
    answer: [
      '같은 대표 LOT의 작업지시서, 작업일보, 공정검사 기록을 각 1건 준비합니다.',
      '생산관리·가공·품질 담당자와 함께 자료가 이어지는 지점을 확인하세요. 방문 전에 순회 동선, 보호구, 촬영 가능 구역도 확인합니다. 추가 자료의 범위·담당자·기한은 회의에서 합의합니다.',
    ],
    example: '최근 가공을 끝낸 품목을 고르고, 해당 작업지시번호가 적힌 지시서와 같은 LOT의 작업일보·검사 기록을 시간순으로 나란히 놓으면 됩니다.',
    links: [['1차 수요기업 준비사항', './#prep'], ['2차 수요기업 준비사항', 'meeting-02.html#prep']],
  },
  kickoff: {
    title: '1차 착수회의',
    keywords: ['킥오프', '착수회의', '1차회의', '1회차회의', '회의프로그램', '진행대본', '진행멘트', '회의순서', '1회차결과', '1차결과', '1차수행결과'],
    answer: [
      '1차 착수회의는 참석자·기업 소개, 신청 목적, 사업 이해, 수행계획, 현장순회, 토론, 수행결과 순으로 진행합니다.',
      '현장에서는 대표 품목·LOT 한 건과 예외사례를 확인할 범위를 정합니다. 마무리 때 자료별 담당자·제공 기한과 차기 일정을 합의합니다. 1회차 결과 페이지는 현재 기록할 항목을 보여줍니다.',
    ],
    links: [['1회차 회의 안건', './#agenda'], ['1차 착수회의 진행 대본', 'kickoff-script.html'], ['1회차 수행결과 항목', './#results']],
  },
  nextMeeting: {
    title: '2차 현장진단',
    keywords: ['2차현장진단', '2회차현장진단', '2차회의', '2회차회의', '다음회의', '다음방문', '차기회의', '차기방문', '2차일정', '2회차일정', '2차', '2회차'],
    answer: [
      '2차 현장진단 일정은 현재 사이트에 미정으로 표시돼 있습니다. 2차 자료는 현장진단 초안입니다.',
      '같은 LOT의 작업지시·가공실적·검사기록을 대조하고, 대체설비나 재작업 등 예외 한 건의 이력을 확인할 계획입니다. 현행 공정도 초안과 KPI 기준선 실측도 함께 준비합니다.',
    ],
    links: [['2차 현장진단 초안', 'meeting-02.html#run-of-show'], ['2차 준비자료', 'meeting-02.html#prep']],
  },
  lot: {
    title: '대표 LOT와 이력 추적',
    keywords: ['lot', '로트', '롯트', '배치추적', '제조번호', '생산이력', '이력추적', '추적성', '공정검사', '검사이력', '현장순회'],
    answer: [
      'LOT는 함께 생산되거나 관리되는 품목 묶음에 부여하는 식별 단위입니다. 추적하려면 작업지시 → 실제 공정·설비 → 검사 결과에서 같은 LOT 또는 연결 키를 확인합니다.',
      '대표 한 건을 골라 지시서, 작업일보, 검사·시험 기록을 시간순으로 나열하세요. LOT가 갈라지거나 번호가 바뀌는 공정에서는 원 LOT와 연결하는 키, 인계 시각, 담당자가 기록되는지 확인합니다.',
    ],
    example: '가상의 LOT A-01이 가공 후 A-01A와 A-01B로 분할됐다면, 두 검사기록 모두 원 LOT A-01과 작업지시번호를 다시 찾을 수 있어야 합니다.',
    links: [['1차 현장순회 질문', './#diagnosis'], ['2차 대표 LOT 대조 항목', 'meeting-02.html#lot-trace']],
  },
  exception: {
    title: '예외공정의 변경 이력',
    keywords: ['예외공정', '예외사례', '대체설비', '재작업', '작업중단', '중단재개', 'lot분할', 'lot보류', '외주인계', '외주전환', '대체공정', '비표준'],
    answer: [
      '원래 계획과 실제 처리의 차이, 변경 사유·시각, 승인자, 기록 위치를 한 사례에서 대조합니다.',
      '대체설비·LOT 분할·보류·재작업이 발생해도 원 작업지시와 검사 이력으로 돌아갈 수 있는지 확인하세요. 중단·재개 사례는 실가공 시간과 대기 포함 경과시간을 구분해 기록합니다.',
    ],
    example: '가상 예시로 설비 A가 멈춰 설비 B로 옮겼다면, 원 LOT, 실제 투입설비 B, 변경사유, 승인과 검사 결과가 같은 이력에 이어지는지 확인합니다.',
    links: [['예외공정 확인 항목', 'meeting-02.html#exception']],
  },
  kpi: {
    title: 'KPI 기준선 측정',
    keywords: ['kpi', '기준선', '핵심성과지표', '성과지표', '생산성', '불량률', '실적취합시간', '취합정리시간', 'lot추적시간', 'lot이력추적시간', '측정방법', '소요시간'],
    answer: [
      'KPI 기준선은 개선 전 상태를 같은 기준으로 재어 둔 값입니다. SG서보 진단안에서는 생산실적 취합·정리시간과 LOT 추적시간을 먼저 측정합니다.',
      '실적 취합은 월간 보고 한 건에 투입된 시간을 담당자별 인·분으로 합산합니다. LOT 추적은 품목·LOT를 받은 때부터 작업지시, 실제 설비, 검사 결과를 모두 찾을 때까지 분 단위로 잽니다. 측정기간, 표본 수, 출처와 누락 여부를 함께 기록하세요.',
    ],
    example: '예를 들어 담당자 A가 원자료 수집에 25분, 담당자 B가 대조·집계에 35분을 썼다면 이 보고의 취합 투입량은 60인·분입니다. 방문 실측값과 구분해 예시로만 사용하세요.',
    links: [['2차 KPI 기준선 실측 항목', 'meeting-02.html#baseline']],
  },
  journals: {
    title: '수행일지와 현장 증빙',
    keywords: ['수행일지', '작성일지', '현장일지', '일지', '증빙사진', '증빙', '서명', '날인', '사진몇장'],
    answer: [
      '수행일지에는 실제 방문일과 시작·종료 시각, 컨설턴트, 진단 범위, 확인 결과, 합의 사항과 차기 계획을 적습니다.',
      '사이트의 회차 자료에는 촬영 허용 구역에서 컨설턴트와 기업 담당자가 함께 나온 증빙사진을 최소 2매 확보하고, 촬영시각과 서명·날인을 확인하는 것으로 정리돼 있습니다.',
    ],
    example: '기록은 “확인한 사실 → 근거 자료 → 후속 조치와 담당자·기한” 순서로 작성합니다. 예를 들어 같은 LOT의 지시서와 검사기록을 확인했으나 설비 실적 기록은 추가 확인 중이라고 남길 수 있습니다.',
    links: [['1~12회차 수행일지', 'resources.html#journals'], ['수행일지 및 증빙 기준', 'meeting-02.html#records']],
  },
  roadmap: {
    title: 'SG서보 6개월 컨설팅 수행계획',
    keywords: ['수행계획', '추진계획', '전체일정', '6개월', '로드맵', '구축순서', '구축절차', '도입절차', '단계별', '협약기간', '컨설턴트', '박경부', '강사회'],
    answer: [
      '사이트의 계획안은 협약일 기준 6개월입니다. 현황 파악 → 공정·데이터 흐름 분석 → 수집·요구사항 정의 → 목표 운영체계 설계 → 시스템 연계 검토 → 실행 로드맵·보고 순으로 진행합니다.',
      '박경부·강사회 컨설턴트는 각각 1~12회차 계획으로 표시돼 있습니다. 실제 방문일, 공동·개별 수행 방식과 계약상 일정은 확정 자료에서 확인하세요.',
    ],
    links: [['SG서보 컨설팅 수행계획', './#schedule']],
  },
  systems: {
    title: 'MES·ERP·POP의 역할',
    keywords: ['mes', 'erp', 'pop', '제조실행시스템', '전사적자원관리', '생산시점관리', '생산관리시스템', '엠이이에스', '이알피'],
    answer: [
      'MES는 작업지시의 진행, 실제 생산실적, 공정·품질 이력을 관리합니다. ERP는 수주·구매·재고·회계 등 회사의 자원과 거래를 관리합니다. POP는 작업이 일어나는 현장에서 실적·설비 상태 등을 입력하거나 수집하는 접점입니다.',
      '시스템을 연결하려면 품목코드·작업지시번호·LOT처럼 같은 대상을 식별할 키와, 각 정보를 최초로 입력·관리하는 시스템을 먼저 정하세요.',
    ],
    example: 'ERP의 작업지시를 받아 현장에서 POP 화면으로 작업 시작과 양품 수량을 기록하고, MES가 실제 투입설비와 검사 결과를 묶어 관리하는 방식입니다.',
    links: [['SG서보 진단 범위와 ERP 연계', './#scope'], ['스마트공장 자료실', 'resources.html#library']],
  },
  equipment: {
    title: 'PLC·SCADA·FEMS',
    keywords: ['plc', 'scada', 'fems', '설비제어', '공장에너지관리', '설비모니터링', '설비데이터', '에너지관리'],
    answer: [
      'PLC는 센서 입력에 따라 설비를 제어하는 장치입니다. SCADA는 설비 상태와 경보를 통합해서 감시하고 필요한 경우 상위 제어를 수행합니다. FEMS는 공장의 에너지 사용량을 측정·분석하는 시스템입니다.',
      '현장진단에서는 필요한 설비 신호와 단위, 수집 목적을 정한 뒤 설비 담당자와 조회 경로와 연동 범위를 협의합니다.',
    ],
    example: '설비의 가동·정지 신호로 공정 대기를 파악하는 것과, 전력계 데이터를 모아 교대별 에너지 사용량을 비교하는 것은 다른 수집 목적입니다.',
    links: [['스마트공장 자료실', 'resources.html#library']],
  },
  planningSystems: {
    title: 'SCM·WMS·MRP·PLM·PDM',
    keywords: ['scm', 'wms', 'mrp', 'plm', 'pdm', '공급망관리', '창고관리', '자재소요량', '제품수명주기', '제품데이터관리'],
    answer: [
      'SCM은 공급망 전체의 흐름, WMS는 창고의 위치·입출고·재고 작업을 관리합니다. MRP는 생산계획과 BOM, 가용재고를 바탕으로 자재의 필요량과 시점을 계산합니다.',
      'PLM은 기획·설계부터 생산과 단종까지 제품의 수명주기 정보를 관리하며, PDM은 설계 도면과 제품 데이터, 승인된 버전의 관리에 초점을 둡니다.',
    ],
    links: [['스마트공장 자료실', 'resources.html#library']],
  },
  axdx: {
    title: 'DX와 AX',
    keywords: ['ax', 'dx', 'ai', '디지털전환', '인공지능전환', '제조ai', '피지컬ai', '인공지능', '이상탐지', '품질예측', '예지보전'],
    answer: [
      'DX는 작업지시·설비 상태·검사 기록 등을 디지털화하고 연결해 운영에 활용하는 전환입니다. AX는 축적된 데이터를 이용해 AI로 이상 탐지, 품질 예측 같은 현장 과제를 해결하는 전환입니다.',
      'AI를 적용하기 전에는 분석 대상, 연결 키, 기록 기준과 누락을 확인하세요. 검증에는 정상·이상 표본과 실제 현장 판단 기준이 필요합니다.',
    ],
    example: '검사기록과 설비 조건을 LOT 단위로 조회할 수 있게 만드는 것은 DX입니다. 같은 기록을 바탕으로 불량 가능성을 예측하고 담당자가 검토하는 것은 AX 적용 예입니다.',
    links: [
      ['AX·DX 자료실', 'resources.html#ax-dx'],
      ['중소벤처기업부 제조 AI 정책 자료', 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1072107&cbIdx=86&parentSeq=1072107'],
    ],
  },
  data: {
    title: '제조데이터 수집과 시스템 연계',
    keywords: ['데이터수집', '제조데이터', '수집항목', '기준정보', '품목코드', '설비코드', 'bom', '연동', '데이터연계', '인터페이스', '데이터흐름'],
    answer: [
      '목표 지표에 필요한 최소 항목부터 정합니다. 예로 작업지시번호, 품목·LOT, 공정·설비코드, 시작·종료 시각, 수량과 검사 판정이 있습니다.',
      '항목마다 수집 위치, 입력 담당자, 단위, 저장 위치와 누락 처리 방법을 적습니다. ERP와 현장 시스템에서 코드가 다르면 같은 품목·설비를 대조할 기준과 변경 담당자를 정하세요.',
    ],
    example: '품목코드의 기준은 ERP, 실제 가공 시작·종료 시각의 기준은 작업일보 또는 현장 시스템으로 정하고, 작업지시번호와 LOT로 연결합니다.',
    links: [['SG서보 컨설팅 진단 범위', './#scope'], ['현행 공정과 데이터 대조', 'meeting-02.html#lot-trace']],
  },
  security: {
    title: '현장자료와 접근권한',
    keywords: ['보안', '개인정보', '민감자료', '자료공유', '자료제공범위', '촬영허용', '촬영가능', '반출', '열람권한', '접근권한', '마스킹', '네트워크분리'],
    answer: [
      '자료마다 열람·촬영·공유 허용 범위와 담당자를 먼저 정합니다. 반출이 제한된 자료는 현장에서 열람하고, 공유본에서는 불필요한 개인정보·거래처명 등 민감 항목을 가립니다.',
      '현장 시스템을 검토할 때는 먼저 조회 범위와 기록이 필요한 항목을 정하고, 접근·수정 권한은 기업 담당자와 협의합니다.',
    ],
    links: [['2차 자료 제공·열람 준비사항', 'meeting-02.html#prep'], ['기업 요청사항', 'resources.html#requests']],
  },
  cases: {
    title: '스마트공장 구축 사례',
    keywords: ['구축사례', '성공사례', '도입사례', '우수사례', 'dst', '바이오닷'],
    answer: [
      '자료실에는 DST의 가공공정·생산관리 고도화 사례와 바이오닷의 QR·바코드 기반 LOT 추적 사례가 있습니다.',
      '사례를 읽을 때는 시작 당시의 현장 문제, 먼저 연결한 데이터, 적용한 업무 범위가 우리 공정과 어떻게 닮았는지 확인해 보세요.',
    ],
    links: [['DST 가공공정 사례', 'resources.html#case-dst'], ['바이오닷 LOT 추적 사례', 'resources.html#case-biodot']],
  },
};

const normalize = (text) => text.normalize('NFKC').toLowerCase();
const compact = (text) => text.replace(/[^\p{L}\p{N}]/gu, '');
const keywordIndex = Object.entries(topics).map(([id, topic]) => ({
  id,
  cues: topic.keywords.map((keyword) => {
    const key = compact(normalize(keyword));
    const acronym = /^[a-z]+$/.test(key) ? new RegExp(`(?:^|[^a-z0-9])${key}(?:$|[^a-z0-9])`) : null;
    const numbered = /^\d/.test(key) ? new RegExp(`(?:^|[^0-9])${key}`) : null;
    return { key, acronym, numbered };
  }),
}));

function findTopic(question, text) {
  if (text === '스마트공장' || text === '스마트제조') return 'overview';
  let match = null;
  let bestScore = 0;
  for (const { id, cues } of keywordIndex) {
    const hits = cues.filter(({ key, acronym, numbered }) => {
      if (acronym) return acronym.test(question);
      if (numbered) return numbered.test(text);
      return text.includes(key);
    });
    if (!hits.length) continue;
    const score = Math.max(...hits.map(({ key }) => key.length)) + Math.min(hits.length - 1, 2);
    if (score > bestScore) {
      bestScore = score;
      match = id;
    }
  }
  return match;
}

export function getChatReply(input, previousTopic = null) {
  const question = normalize(input).trim();
  const text = compact(question);

  if (/^(?:안녕|안녕하세요|반가워요|고마워요|감사합니다|고마워|감사)$/.test(text)) {
    return { topic: previousTopic, paragraphs: ['스마트공장이나 SG서보 회의자료에 관해 질문해 주세요. LOT 추적, 수행일지, 수요기업 준비사항도 안내할 수 있어요.'] };
  }

  const round = !/\d\s*[~–-]\s*\d/.test(question) && question.match(/(?:^|[^\d])(1[0-2]|[3-9])\s*(?:회차|차(?:\s|방문|회의|현장|일정|일지|수행|$))/);
  if (round) {
    const number = round[1];
    return {
      topic: 'journals',
      paragraphs: [`${number}회차는 현재 사이트에서 일정과 수행 기록이 미정입니다. 회차별 상태는 수행일지에서 확인할 수 있어요.`],
      links: [[`${number}회차 수행일지`, `resources.html#journal-${number.padStart(2, '0')}`]],
    };
  }

  const wantsExample = /예시|예를들|샘플/.test(text);
  const wantsBrief = /한줄|간단히|짧게|요약/.test(text);
  const wantsLinks = /출처|근거|링크|자료는어디/.test(text);
  const topicId = findTopic(question, text) || ((wantsExample || wantsBrief || wantsLinks) && previousTopic);
  const topic = topics[topicId];

  if (!topic) {
    return {
      topic: previousTopic,
      paragraphs: ['확인할 수 있는 답을 자료에서 찾지 못했어요. “2차 회의는 언제인가요?” 또는 “MES와 ERP의 차이는?”처럼 주제를 한 가지 넣어 질문해 주세요.'],
      links: [['스마트공장 자료실', 'resources.html#library']],
    };
  }
  let paragraphs = topic.answer;
  if (wantsExample && topic.example) {
    paragraphs = previousTopic === topicId ? [topic.example] : [topic.answer[0], topic.example];
  } else if (wantsLinks) {
    paragraphs = [`${topic.title} 관련 자료입니다.`];
  } else if (wantsBrief) {
    paragraphs = [topic.answer[0]];
  }
  return { topic: topicId, paragraphs, links: topic.links };
}

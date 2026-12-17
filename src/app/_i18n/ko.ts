import type { SiteContent } from "./types";

const maturityStages = [
  {
    number: "01",
    english: "AI Adoption",
    title: "AI 도구 활용",
    description:
      "사람이 개별 도구를 익히고 자신의 업무 일부에 AI를 사용합니다.",
    signal: "Individual use",
    focus: false,
  },
  {
    number: "02",
    english: "Workflow Automation",
    title: "워크플로 자동화",
    description:
      "정해진 업무 단계에 AI를 연결해 반복 작업과 수작업을 줄입니다.",
    signal: "Assisted steps",
    focus: false,
  },
  {
    number: "03",
    english: "Agentic Operation",
    title: "에이전틱 운영",
    description:
      "에이전트가 회사의 맥락과 통제 안에서 연결된 업무를 실행하고 예외를 올립니다.",
    signal: "Connected execution",
    focus: true,
  },
  {
    number: "04",
    english: "AI-native Operating Model",
    title: "AI 네이티브 운영모델",
    description:
      "에이전트가 반복 가능한 흐름을 운영하고, 사람은 방향·기준·예외·책임을 맡습니다.",
    signal: "Human on the loop",
    focus: true,
  },
];

const operatingSystems = [
  {
    number: "01",
    english: "Work System",
    title: "업무 운영체계",
    items: "비즈니스 병목 · 업무 흐름 · 역할 · 예외 · 운영 리듬",
  },
  {
    number: "02",
    english: "Agent System",
    title: "에이전트 시스템",
    items: "맥락 · 스킬과 도구 · 오케스트레이션 · 권한 · 평가와 피드백",
  },
  {
    number: "03",
    english: "Capability System",
    title: "역량 시스템",
    items: "리더십 정렬 · 품질 기준 · 팀 학습 · 오너십 · 지속 개선",
  },
];

const operatingLoops = [
  {
    number: "01",
    english: "Find bottleneck",
    title: "병목을 찾습니다",
    description:
      "사용량이 아니라 사업 가치와 자원 제약이 만나는 핵심 업무를 선택합니다.",
    output: "Value-linked priority",
  },
  {
    number: "02",
    english: "Redesign workflow",
    title: "업무를 재설계합니다",
    description:
      "에이전트의 실행, 사람의 의도와 기준, 검토 지점과 예외 경로를 다시 나눕니다.",
    output: "Roles & exceptions",
  },
  {
    number: "03",
    english: "Build harness",
    title: "Harness를 만듭니다",
    description:
      "회사 맥락, 스킬과 도구, 권한과 통제를 실제 시스템에 연결합니다.",
    output: "Governed execution",
  },
  {
    number: "04",
    english: "Evaluate outcome",
    title: "결과를 평가합니다",
    description:
      "품질, 처리 시간, 재작업, 자원당 산출과 사업 영향을 함께 검증합니다.",
    output: "Evidence, not activity",
  },
  {
    number: "05",
    english: "Compound system",
    title: "시스템으로 축적합니다",
    description:
      "현업 피드백을 공유 스킬, 품질 기준과 다음 운영 리듬에 반영합니다.",
    output: "Reusable capability",
  },
];

const harnessLayers = [
  {
    number: "01",
    english: "Context / Knowledge",
    title: "맥락과 지식",
    description: "정책, 데이터, 문서와 업무 상태를 실행 가능한 맥락으로 구성합니다.",
  },
  {
    number: "02",
    english: "Skills / Tools",
    title: "스킬과 도구",
    description: "재사용 가능한 스킬, 내부 API와 업무 도구를 표준 방식으로 연결합니다.",
  },
  {
    number: "03",
    english: "Agents / Orchestration",
    title: "에이전트와 조정",
    description: "역할을 나누고 상태와 순서를 관리하며 여러 실행을 하나의 흐름으로 묶습니다.",
  },
  {
    number: "04",
    english: "Evals / Controls",
    title: "평가와 통제",
    description: "온라인·오프라인 평가, 접근 권한, 가드레일과 에스컬레이션을 운영합니다.",
  },
  {
    number: "05",
    english: "Business Workflow",
    title: "비즈니스 워크플로",
    description: "실제 업무에서 결과를 사용하고, 사람이 예외와 최종 책임을 다룹니다.",
  },
];

const measurementDimensions = [
  {
    number: "D01",
    english: "Business impact",
    title: "비즈니스 영향",
    description:
      "매출, 비용, 리스크 또는 고객 결과 중 해당 업무가 바꿔야 할 가치와 연결합니다.",
    question: "무엇이 실제로 달라져야 하는가?",
  },
  {
    number: "D02",
    english: "Cycle / decision time",
    title: "처리·의사결정 시간",
    description:
      "업무 시작부터 완료까지의 흐름과 판단이 대기하는 시간을 함께 봅니다.",
    question: "가치는 얼마나 빨리 흐르는가?",
  },
  {
    number: "D03",
    english: "Output / constrained resource",
    title: "제약 자원당 산출",
    description:
      "희소한 인력, 예산 또는 시스템 용량이 만들어 내는 유효 산출을 살핍니다.",
    question: "가장 귀한 자원이 어디에 쓰이는가?",
  },
  {
    number: "D04",
    english: "Quality / rework / exception",
    title: "품질·재작업·예외",
    description:
      "첫 결과의 품질, 되돌림과 수정, 사람이 개입해야 하는 예외의 유형을 추적합니다.",
    question: "속도와 함께 품질이 유지되는가?",
  },
  {
    number: "D05",
    english: "Controlled repeatability / autonomy",
    title: "통제된 반복성과 자율성",
    description:
      "정해진 범위에서 안정적으로 반복 실행하고 필요한 순간에 사람에게 올리는지 평가합니다.",
    question: "통제 안에서 얼마나 맡길 수 있는가?",
  },
];

const capabilities = [
  {
    number: "01",
    english: "AX Operating Diagnosis",
    title: "AX 운영 진단",
    description:
      "핵심 병목, 전환 가설과 영향 기준선을 정의하고 우선순위 워크플로 포트폴리오를 구성합니다.",
    includes: "Bottleneck map · Impact baseline · Workflow portfolio",
  },
  {
    number: "02",
    english: "Agentic Workflow Sprint",
    title: "에이전틱 워크플로 스프린트",
    description:
      "하나의 실제 업무를 재설계하고 Harness, 평가 체계와 운영 거버넌스까지 함께 구현합니다.",
    includes: "Workflow redesign · Harness · Evals · Governance",
  },
  {
    number: "03",
    english: "AIX Operating System",
    title: "AIX 운영 시스템",
    description:
      "확장되는 AI 전환을 위해 공통 맥락과 지식, 스킬 레지스트리, 접근 통제, 평가와 피드백을 연결하는 공유 운영 인프라를 설계합니다.",
    includes: "Shared context · Skill registry · Access · Eval infrastructure",
  },
  {
    number: "04",
    english: "Leadership & Capability System",
    title: "리더십·역량 시스템",
    description:
      "경영진의 의사결정 모델, 팀의 품질 기준과 운영 리듬을 정립하고 조직이 스스로 개선할 역량을 이전합니다.",
    includes: "Executive model · Quality standards · Operating cadence",
  },
  {
    number: "05",
    english: "Embedded AX Office",
    title: "임베디드 AX 오피스",
    description:
      "조직 안에서 실행 파트너로 함께 일하며 워크플로 포트폴리오, 기술 구현과 운영 의사결정을 지속적으로 조정합니다.",
    includes: "Embedded delivery · Portfolio governance · System improvement",
  },
];

const lineageAreas = [
  {
    number: "01",
    english: "Enterprise Capability Systems",
    title: "엔터프라이즈 역량 체계",
    description:
      "리더십과 팀 역량, 학습 구조와 품질 기준을 실제 업무에 정착시키는 관점이 있습니다.",
  },
  {
    number: "02",
    english: "Workflow Transformation",
    title: "워크플로 전환",
    description:
      "업무, 의사결정과 지식의 흐름을 진단하고 역할과 운영 리듬을 재설계해 온 기반이 있습니다.",
  },
  {
    number: "03",
    english: "Technical Architecture",
    title: "기술 아키텍처",
    description:
      "ERP, 지식 스택, 데이터, RAG와 에이전트 계층을 운영 목적에 맞게 연결하는 기술 관점이 있습니다.",
  },
];

const principles = [
  {
    number: "01",
    english: "Bottleneck before model",
    title: "모델보다 병목",
    description:
      "어떤 AI를 쓸지보다 어떤 제약을 풀어야 사업 가치가 움직이는지 먼저 결정합니다.",
  },
  {
    number: "02",
    english: "Evaluation is operating design",
    title: "평가는 운영 설계의 일부",
    description:
      "모델, 프롬프트와 스킬이 바뀌어도 결과를 판단하고 개선할 수 있게 처음부터 평가를 설계합니다.",
  },
  {
    number: "03",
    english: "Human on the loop",
    title: "책임은 사람에게",
    description:
      "사람을 모든 단계의 수동 승인자로 두지 않습니다. 방향, 기준, 예외와 최종 책임을 맡게 합니다.",
  },
];

export const ko: SiteContent = {
  locale: "ko",
  path: "/",
  meta: {
    title: "1AI | AI로 일하는 회사를 설계합니다",
    description:
      "1AI는 비즈니스 병목에서 시작해 업무·에이전트·역량 시스템을 연결하고, 에이전트 실행과 사람의 책임이 조화를 이루는 AI 네이티브 운영모델을 설계합니다.",
    ogLocale: "ko_KR",
  },
  languageSwitch: {
    label: "EN",
    href: "/en?lang=en",
    hrefLang: "en",
    ariaLabel: "English version",
  },
  skipLink: "본문으로 바로가기",
  brandAriaLabel: "1AI 홈으로 이동",
  navAriaLabel: "주요 메뉴",
  hero: {
    title: ["AI로 일하는 회사를", "설계합니다."],
    support:
      "에이전트가 반복 가능한 업무를 실행하고, 사람은 방향·기준·예외·책임을 맡습니다. 1AI는 비즈니스 병목에서 시작해 Work System, Agent System, Capability System을 하나의 운영모델로 설계합니다.",
    primaryAction: "운영 병목 이야기하기",
    secondaryAction: "운영모델 살펴보기",
    signalAriaLabel:
      "비즈니스 병목에서 통제된 에이전트 실행과 지속 평가로 이어지는 운영 신호",
  },
  problem: {
    title: ["AI를 쓰는 조직과", "AI로 운영되는 회사는 다릅니다."],
    lead: "전환을 막는 것은 도구 부족보다 운영모델의 간극입니다.",
    body: "업무 흐름과 책임은 그대로인데 AI만 추가하면 사용은 늘어도 성과는 축적되지 않습니다. 회사의 맥락, 실행 권한, 품질 기준과 예외 경로가 연결되어야 에이전트가 실제 운영의 일부가 됩니다.",
    gaps: [
      "개인의 도구 활용만으로 회사의 업무 흐름은 바뀌지 않습니다.",
      "고립된 자동화는 맥락, 통제와 예외를 운영하지 못합니다.",
      "사용량이 아니라 병목과 사업 결과의 변화를 측정해야 합니다.",
    ],
  },
  model: {
    title: ["도입을 넘어,", "운영모델로 전환합니다."],
    body: "1AI는 마지막 두 단계에 집중합니다. 연결된 업무를 에이전트가 실행하고, 조직이 이를 통제·평가·개선하는 체계까지 함께 만듭니다.",
    maturityAriaLabel: "AI 운영 성숙도 단계",
    stages: maturityStages,
    systemsTitle: "세 시스템이 함께 바뀌어야 운영모델이 바뀝니다.",
    systems: operatingSystems,
    outcomeBody:
      "에이전트는 반복 업무를 실행하고 사람은 의도, 기준, 예외와 책임을 운영합니다.",
  },
  approach: {
    title: ["한 번의 구축이 아니라,", "계속 좋아지는 운영 루프."],
    body: "병목에서 시작해 결과를 평가하고 다시 시스템에 학습시키는 다섯 루프가 이어집니다. 마지막 단계의 피드백은 다음 병목을 더 정확하게 찾는 입력이 됩니다.",
    loopsAriaLabel: "1AI의 다섯 운영 루프",
    loops: operatingLoops,
  },
  harness: {
    title: ["에이전트는 모델만으로", "회사의 일을 할 수 없습니다."],
    body: [
      "각 회사에는 고유한 데이터, 정책, 시스템, 품질 기준과 예외가 있습니다. 1AI Agent Harness는 이 맥락을 실행 가능한 구조로 연결하는 회사별 운영 계층입니다.",
      "특정 모델이나 단일 도구에 종속된 데모가 아니라, 변경을 평가하고 통제하며 실제 업무에 반복 적용할 수 있는 기반을 설계합니다.",
    ],
    caption: "회사 맥락이 통제된 실행으로 이어지고, 결과가 다시 시스템을 개선합니다.",
    layers: harnessLayers,
  },
  measurement: {
    title: ["성과를 주장하기 전에,", "무엇을 측정할지 설계합니다."],
    body: "아래는 달성 수치가 아니라 1AI가 기준선과 목표를 설계할 때 사용하는 측정 차원입니다. 활동량과 모델 사용량은 참고 신호일 뿐, 운영 전환의 결과를 대신하지 않습니다.",
    dimensions: measurementDimensions,
  },
  capabilities: {
    title: ["진단에서 운영 인프라까지,", "필요한 깊이로 함께합니다."],
    body: "각 오퍼는 분리된 상품이 아니라 같은 운영모델을 서로 다른 시작점과 범위에서 구현하는 방식입니다.",
    items: capabilities,
  },
  proof: {
    title: ["1AI의 기반은", "에이전트 도구 하나에서 시작되지 않았습니다."],
    body: "기업 역량 체계, 워크플로 전환과 기술 아키텍처라는 세 축을 함께 다뤄 온 관점이 1AI Agentic Operating Model의 기반입니다. 공개 가능한 범주만 설명하며, 확인되지 않은 이름이나 수치로 신뢰를 꾸미지 않습니다.",
    areas: lineageAreas,
    note: "운영모델 전환은 기술 구현만으로도, 교육만으로도 완성되지 않습니다. 일의 구조, 실행 시스템과 조직의 역량이 같은 방향으로 움직여야 합니다.",
  },
  perspective: {
    title: "우리가 놓치지 않는 세 가지.",
    body: "새로운 기술을 설명하는 데 머물지 않고, 어디에 적용하고 어떻게 판단하며 누가 책임질지를 분명히 합니다.",
    principles,
  },
  contact: {
    title: ["AI 도입 계획보다,", "지금 막혀 있는 일을 들려주세요."],
    body: [
      "가장 큰 업무 병목과 바꾸고 싶은 사업 결과에서 시작하겠습니다.",
      "현재의 과제와 운영 환경을 간단히 보내주세요.",
    ],
  },
  footerTagline: "AI로 일하는 회사를 설계합니다.",
};

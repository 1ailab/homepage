import Image from "next/image";
import styles from "./page.module.css";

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

function Arrow() {
  return (
    <span aria-hidden="true" className={styles.arrow}>
      →
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        본문으로 바로가기
      </a>

      <div className={styles.darkShell}>
        <header className={styles.siteHeader}>
          <div className={styles.headerInner}>
            <a className={styles.brand} href="#top" aria-label="1AI 홈으로 이동">
              <Image
                src="/1ai-logo.svg"
                alt="1AI"
                width={100}
                height={40}
                loading="eager"
                fetchPriority="high"
              />
            </a>

            <nav className={styles.navigation} aria-label="주요 메뉴">
              <a href="#operating-model">Model</a>
              <a href="#approach">Loops</a>
              <a href="#harness">Harness</a>
              <a href="#capabilities">Offers</a>
              <a className={styles.navContact} href="#contact">
                Contact
              </a>
            </nav>
          </div>
        </header>

        <main id="main-content">
          <section className={styles.hero} id="top" aria-labelledby="hero-title">
            <div className={styles.heroInner}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>1AI · AGENTIC OPERATING MODEL</p>
                <h1 id="hero-title">
                  AI로 일하는 회사를{" "}
                  <br />
                  설계합니다.
                </h1>
                <p className={styles.heroSupport}>
                  에이전트가 반복 가능한 업무를 실행하고, 사람은 방향·기준·예외·책임을
                  맡습니다. 1AI는 비즈니스 병목에서 시작해 Work System, Agent System,
                  Capability System을 하나의 운영모델로 설계합니다.
                </p>
                <p className={styles.heroEnglish} lang="en">
                  From business bottleneck to governed agentic operation.
                </p>

                <div className={styles.heroActions}>
                  <a className={styles.primaryAction} href="#contact">
                    운영 병목 이야기하기
                    <Arrow />
                  </a>
                  <a className={styles.secondaryAction} href="#operating-model">
                    운영모델 살펴보기
                  </a>
                </div>
              </div>

              <div
                className={styles.signalField}
                aria-label="비즈니스 병목에서 통제된 에이전트 실행과 지속 평가로 이어지는 운영 신호"
              >
                <div className={styles.signalGrid} aria-hidden="true">
                  <span className={styles.axisHorizontal} />
                  <span className={styles.axisVertical} />
                  <span className={styles.signalPath} />
                  <span className={`${styles.node} ${styles.nodeOne}`} />
                  <span className={`${styles.node} ${styles.nodeTwo}`} />
                  <span className={`${styles.node} ${styles.nodeThree}`} />
                  <span className={`${styles.node} ${styles.activeNode}`} />
                </div>
                <div className={styles.signalReadout}>
                  <div>
                    <span>OPERATING SIGNAL</span>
                    <strong>Bottleneck → Governed execution</strong>
                  </div>
                  <span className={styles.signalStatus}>EVAL LOOP ACTIVE</span>
                </div>
              </div>
            </div>

            <div className={styles.heroFooter} aria-hidden="true">
              <span>Work System</span>
              <span>Agent System</span>
              <span>Capability System</span>
              <span>Evaluation</span>
              <span>Feedback</span>
              <span>Business Impact</span>
            </div>
          </section>

          <section className={styles.problemSection} aria-labelledby="problem-title">
            <div className={styles.lightInner}>
              <div className={styles.sectionLabel}>
                <span>01</span>
                <p>THE OPERATING GAP</p>
              </div>
              <div className={styles.problemLayout}>
                <h2 id="problem-title">
                  AI를 쓰는 조직과
                  <br />
                  AI로 운영되는 회사는 다릅니다.
                </h2>
                <div className={styles.problemCopy}>
                  <p className={styles.problemLead}>
                    전환을 막는 것은 도구 부족보다 운영모델의 간극입니다.
                  </p>
                  <p>
                    업무 흐름과 책임은 그대로인데 AI만 추가하면 사용은 늘어도 성과는
                    축적되지 않습니다. 회사의 맥락, 실행 권한, 품질 기준과 예외 경로가
                    연결되어야 에이전트가 실제 운영의 일부가 됩니다.
                  </p>
                </div>
              </div>

              <div className={styles.gapLine}>
                <div>
                  <span>01 / USE ≠ OPERATION</span>
                  <p>개인의 도구 활용만으로 회사의 업무 흐름은 바뀌지 않습니다.</p>
                </div>
                <div>
                  <span>02 / PILOT ≠ SYSTEM</span>
                  <p>고립된 자동화는 맥락, 통제와 예외를 운영하지 못합니다.</p>
                </div>
                <div>
                  <span>03 / ACTIVITY ≠ IMPACT</span>
                  <p>사용량이 아니라 병목과 사업 결과의 변화를 측정해야 합니다.</p>
                </div>
              </div>
            </div>
          </section>

          <section
            className={styles.modelSection}
            id="operating-model"
            aria-labelledby="model-title"
          >
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>02</span>
                <p>1AI AGENTIC OPERATING MODEL</p>
              </div>

              <div className={styles.modelIntro}>
                <h2 id="model-title">
                  도입을 넘어,
                  <br />
                  운영모델로 전환합니다.
                </h2>
                <p>
                  1AI는 마지막 두 단계에 집중합니다. 연결된 업무를 에이전트가 실행하고,
                  조직이 이를 통제·평가·개선하는 체계까지 함께 만듭니다.
                </p>
              </div>

              <ol className={styles.maturityRail} aria-label="AI 운영 성숙도 단계">
                {maturityStages.map((stage) => (
                  <li
                    key={stage.number}
                    className={stage.focus ? styles.maturityFocus : undefined}
                  >
                    <div className={styles.maturityTopline}>
                      <span>{stage.number}</span>
                      <span className={styles.maturityMarker} aria-hidden="true" />
                    </div>
                    <p className={styles.stageEnglish}>{stage.english}</p>
                    <h3>{stage.title}</h3>
                    <p className={styles.maturityDescription}>{stage.description}</p>
                    <div className={styles.maturitySignal}>
                      <span>{stage.signal}</span>
                      {stage.focus ? <strong>1AI FOCUS</strong> : null}
                    </div>
                  </li>
                ))}
              </ol>

              <div className={styles.systemHeading}>
                <p className={styles.microLabel}>THREE SYSTEMS, ONE MODEL</p>
                <h3>세 시스템이 함께 바뀌어야 운영모델이 바뀝니다.</h3>
              </div>

              <div className={styles.systemMap}>
                <ol className={styles.systemList}>
                  {operatingSystems.map((system) => (
                    <li key={system.number}>
                      <span>{system.number}</span>
                      <div>
                        <p>{system.english}</p>
                        <h4>{system.title}</h4>
                      </div>
                      <p>{system.items}</p>
                    </li>
                  ))}
                </ol>
                <div className={styles.systemOutcome}>
                  <span>INTEGRATED OUTCOME</span>
                  <strong>Agentic<br />Operating Model</strong>
                  <p>
                    에이전트는 반복 업무를 실행하고 사람은 의도, 기준, 예외와 책임을
                    운영합니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            className={styles.approachSection}
            id="approach"
            aria-labelledby="approach-title"
          >
            <div className={styles.lightInner}>
              <div className={styles.sectionLabel}>
                <span>03</span>
                <p>FIVE OPERATING LOOPS</p>
              </div>

              <div className={styles.approachIntro}>
                <h2 id="approach-title">
                  한 번의 구축이 아니라,
                  <br />
                  계속 좋아지는 운영 루프.
                </h2>
                <p>
                  병목에서 시작해 결과를 평가하고 다시 시스템에 학습시키는 다섯 루프가
                  이어집니다. 마지막 단계의 피드백은 다음 병목을 더 정확하게 찾는 입력이
                  됩니다.
                </p>
              </div>

              <ol className={styles.loopTrack} aria-label="1AI의 다섯 운영 루프">
                {operatingLoops.map((loop) => (
                  <li key={loop.number}>
                    <div className={styles.loopNode}>
                      <span>{loop.number}</span>
                    </div>
                    <p className={styles.loopEnglish}>{loop.english}</p>
                    <h3>{loop.title}</h3>
                    <p className={styles.loopDescription}>{loop.description}</p>
                    <span className={styles.loopOutput}>{loop.output}</span>
                  </li>
                ))}
              </ol>

              <div className={styles.loopReturn} aria-hidden="true">
                <span>Feedback becomes the next operating input</span>
              </div>
            </div>
          </section>

          <section
            className={styles.harnessSection}
            id="harness"
            aria-labelledby="harness-title"
          >
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>04</span>
                <p>COMPANY-SPECIFIC AGENT HARNESS</p>
              </div>

              <div className={styles.harnessIntro}>
                <div>
                  <p className={styles.microLabel}>THE EXECUTION LAYER</p>
                  <h2 id="harness-title">
                    에이전트는 모델만으로
                    <br />
                    회사의 일을 할 수 없습니다.
                  </h2>
                </div>
                <div className={styles.harnessCopy}>
                  <p>
                    각 회사에는 고유한 데이터, 정책, 시스템, 품질 기준과 예외가 있습니다.
                    1AI Agent Harness는 이 맥락을 실행 가능한 구조로 연결하는 회사별 운영
                    계층입니다.
                  </p>
                  <p>
                    특정 모델이나 단일 도구에 종속된 데모가 아니라, 변경을 평가하고 통제하며
                    실제 업무에 반복 적용할 수 있는 기반을 설계합니다.
                  </p>
                </div>
              </div>

              <figure className={styles.harnessFigure}>
                <figcaption>
                  <span>SYSTEM FLOW</span>
                  <p>회사 맥락이 통제된 실행으로 이어지고, 결과가 다시 시스템을 개선합니다.</p>
                </figcaption>

                <ol className={styles.harnessFlow}>
                  {harnessLayers.map((layer) => (
                    <li key={layer.number}>
                      <div className={styles.harnessTopline}>
                        <span>{layer.number}</span>
                        <span aria-hidden="true" />
                      </div>
                      <p>{layer.english}</p>
                      <h3>{layer.title}</h3>
                      <p>{layer.description}</p>
                    </li>
                  ))}
                </ol>

                <div className={styles.feedbackLoop}>
                  <span className={styles.feedbackStart}>RESULTS · EXCEPTIONS · HUMAN FEEDBACK</span>
                  <span className={styles.feedbackEnd}>REFINE CONTEXT · SKILLS · EVALS</span>
                </div>

                <div className={styles.controlRail}>
                  <span>Privacy</span>
                  <span>Access</span>
                  <span>Security</span>
                  <span>Auditability</span>
                  <strong>CONTROL PLANE</strong>
                </div>
              </figure>
            </div>
          </section>

          <section
            className={styles.measurementSection}
            id="measurement"
            aria-labelledby="measurement-title"
          >
            <div className={styles.lightInner}>
              <div className={styles.sectionLabel}>
                <span>05</span>
                <p>BUSINESS IMPACT MEASUREMENT</p>
              </div>

              <div className={styles.measurementIntro}>
                <h2 id="measurement-title">
                  성과를 주장하기 전에,
                  <br />
                  무엇을 측정할지 설계합니다.
                </h2>
                <div>
                  <p>
                    아래는 달성 수치가 아니라 1AI가 기준선과 목표를 설계할 때 사용하는 측정
                    차원입니다. 활동량과 모델 사용량은 참고 신호일 뿐, 운영 전환의 결과를
                    대신하지 않습니다.
                  </p>
                  <p className={styles.measurementNote}>
                    BASELINE → EVALUATE → DECIDE → IMPROVE
                  </p>
                </div>
              </div>

              <ol className={styles.measurementList}>
                {measurementDimensions.map((dimension) => (
                  <li key={dimension.number}>
                    <div className={styles.measurementIndex}>
                      <span>{dimension.number}</span>
                      <p>{dimension.english}</p>
                    </div>
                    <h3>{dimension.title}</h3>
                    <p>{dimension.description}</p>
                    <strong>{dimension.question}</strong>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className={styles.capabilitiesSection}
            id="capabilities"
            aria-labelledby="capabilities-title"
          >
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>06</span>
                <p>WAYS TO WORK WITH 1AI</p>
              </div>
              <div className={styles.capabilityHeading}>
                <h2 id="capabilities-title">
                  진단에서 운영 인프라까지,
                  <br />
                  필요한 깊이로 함께합니다.
                </h2>
                <p>
                  각 오퍼는 분리된 상품이 아니라 같은 운영모델을 서로 다른 시작점과 범위에서
                  구현하는 방식입니다.
                </p>
              </div>

              <ol className={styles.capabilityList}>
                {capabilities.map((capability) => (
                  <li key={capability.number}>
                    <div className={styles.capabilityIndex}>
                      <span>{capability.number}</span>
                      <p>{capability.english}</p>
                    </div>
                    <h3>{capability.title}</h3>
                    <div className={styles.capabilityBody}>
                      <p>{capability.description}</p>
                      <span>{capability.includes}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={styles.proofSection} aria-labelledby="proof-title">
            <div className={styles.lightInner}>
              <div className={styles.sectionLabel}>
                <span>07</span>
                <p>OUR LINEAGE</p>
              </div>

              <div className={styles.proofIntro}>
                <h2 id="proof-title">
                  1AI의 기반은
                  <br />
                  에이전트 도구 하나에서 시작되지 않았습니다.
                </h2>
                <p>
                  기업 역량 체계, 워크플로 전환과 기술 아키텍처라는 세 축을 함께 다뤄 온
                  관점이 1AI Agentic Operating Model의 기반입니다. 공개 가능한 범주만
                  설명하며, 확인되지 않은 이름이나 수치로 신뢰를 꾸미지 않습니다.
                </p>
              </div>

              <ol className={styles.lineageList}>
                {lineageAreas.map((area) => (
                  <li key={area.number}>
                    <span>{area.number}</span>
                    <p>{area.english}</p>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </li>
                ))}
              </ol>

              <div className={styles.proofNote}>
                <span>WHY IT MATTERS</span>
                <p>
                  운영모델 전환은 기술 구현만으로도, 교육만으로도 완성되지 않습니다. 일의
                  구조, 실행 시스템과 조직의 역량이 같은 방향으로 움직여야 합니다.
                </p>
              </div>
            </div>
          </section>

          <section
            className={styles.perspectiveSection}
            id="perspective"
            aria-labelledby="perspective-title"
          >
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>08</span>
                <p>1AI POINT OF VIEW</p>
              </div>
              <div className={styles.perspectiveIntro}>
                <h2 id="perspective-title">우리가 놓치지 않는 세 가지.</h2>
                <p>
                  새로운 기술을 설명하는 데 머물지 않고, 어디에 적용하고 어떻게 판단하며
                  누가 책임질지를 분명히 합니다.
                </p>
              </div>

              <ol className={styles.principleList}>
                {principles.map((principle) => (
                  <li key={principle.number}>
                    <span className={styles.principleNumber}>{principle.number}</span>
                    <div>
                      <p className={styles.principleEnglish}>{principle.english}</p>
                      <h3>{principle.title}</h3>
                    </div>
                    <p className={styles.principleDescription}>{principle.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className={styles.contactSection}
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className={styles.contactField} aria-hidden="true" />
            <div className={styles.contactInner}>
              <p className={styles.contactLabel}>START WITH THE BOTTLENECK</p>
              <h2 id="contact-title">
                AI 도입 계획보다,
                <br />
                지금 막혀 있는 일을 들려주세요.
              </h2>
              <div className={styles.contactBottom}>
                <p>
                  가장 큰 업무 병목과 바꾸고 싶은 사업 결과에서 시작하겠습니다.
                  <br />
                  현재의 과제와 운영 환경을 간단히 보내주세요.
                </p>
                <a className={styles.contactAction} href="mailto:hello@1ailab.com">
                  <span>hello@1ailab.com</span>
                  <Arrow />
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <Image src="/1ai-logo.svg" alt="1AI" width={100} height={40} />
              <p>
                Intelligence, operationalized.
                <br />
                AI로 일하는 회사를 설계합니다.
              </p>
            </div>

            <div className={styles.footerColumn}>
              <p>EXPLORE</p>
              <a href="#operating-model">Operating model</a>
              <a href="#approach">Five loops</a>
              <a href="#harness">Agent Harness</a>
              <a href="#measurement">Measurement</a>
              <a href="#capabilities">Offers</a>
            </div>

            <div className={styles.footerColumn}>
              <p>CONNECT</p>
              <a href="mailto:hello@1ailab.com">hello@1ailab.com</a>
              <a
                href="https://1ailab.github.io/1ai-design/"
                target="_blank"
                rel="noreferrer"
              >
                Design system ↗
              </a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>© 2026 1AI. All rights reserved.</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </>
  );
}

import Image from "next/image";
import styles from "./page.module.css";

const operatingStages = [
  {
    number: "01",
    title: "Diagnose",
    korean: "진단",
    description:
      "핵심 업무와 의사결정, 지식 흐름을 살펴 AI 전환을 막는 구조적 병목을 찾습니다.",
  },
  {
    number: "02",
    title: "Redesign",
    korean: "재설계",
    description:
      "사람과 AI의 역할, 업무 순서, 지식 구조를 하나의 운영 흐름으로 다시 설계합니다.",
  },
  {
    number: "03",
    title: "Build",
    korean: "구현",
    description:
      "기존 시스템과 연결되는 에이전트 운영 체계와 필요한 기술 기반을 구현합니다.",
  },
  {
    number: "04",
    title: "Operate",
    korean: "운영",
    description:
      "리더와 팀이 새로운 방식을 반복하고 개선할 수 있도록 운영 리듬과 역량을 정착시킵니다.",
  },
];

const operatingLayers = [
  "Strategy",
  "Workflow",
  "Knowledge",
  "Systems",
  "People",
  "Agents",
];

const capabilities = [
  {
    number: "01",
    english: "AX Diagnosis",
    title: "AX 진단",
    description:
      "AI 준비도를 점수로 포장하지 않습니다. 우선순위 업무, 지식 흐름, 시스템 제약, 실행 주체를 함께 진단해 전환 의제를 구체화합니다.",
    focus: "Current state · Priority map · Operating constraints",
  },
  {
    number: "02",
    english: "Knowledge & Workflow Redesign",
    title: "지식·워크플로 재설계",
    description:
      "분절된 문서와 암묵지를 업무에 쓰이는 지식 구조로 전환하고, 사람과 AI가 협업할 수 있는 표준 흐름과 판단 기준을 설계합니다.",
    focus: "Knowledge structure · Decision flow · Human–AI roles",
  },
  {
    number: "03",
    english: "Agent Operations Implementation",
    title: "에이전트 운영 구현",
    description:
      "데모가 아니라 실제 운영을 기준으로 에이전트의 역할, 연결, 권한, 검토 지점, 예외 처리와 개선 루프를 구현합니다.",
    focus: "Agent workflow · Guardrails · Operational loop",
  },
  {
    number: "04",
    english: "Executive & Team Capability",
    title: "리더십·팀 역량 내재화",
    description:
      "리더의 의사결정 언어와 현업의 실행 방식을 함께 바꿉니다. 교육을 실제 업무 과제와 연결해 조직 안에 변화 역량을 남깁니다.",
    focus: "Executive alignment · Team practice · Capability system",
  },
  {
    number: "05",
    english: "Technical Architecture Advisory",
    title: "기술 아키텍처 자문",
    description:
      "ERP, 지식 스택, 데이터, RAG와 에이전트 계층을 현재 환경에 맞게 연결합니다. 도구 선택보다 지속 가능한 구조와 운영 가능성을 우선합니다.",
    focus: "Architecture · Integration · AI-compatible systems",
  },
];

const proofAreas = [
  "엔터프라이즈 규모의 소프트웨어 역량 체계",
  "AX 교육·인증과 개발자 문화",
  "디지털 전환을 위한 업무 프로세스 역량",
  "기술 업스킬링과 리스킬링",
  "지식 스택·ERP·RAG 아키텍처",
];

const principles = [
  {
    number: "01",
    title: "도구보다 워크플로",
    english: "Workflow before tools",
    description:
      "새로운 도구는 기존의 비효율까지 자동화합니다. 먼저 일이 흐르는 방식을 다시 봐야 합니다.",
  },
  {
    number: "02",
    title: "챗봇보다 지식 구조",
    english: "Knowledge structure before chatbots",
    description:
      "찾을 수 있고 맥락을 이해할 수 있는 지식이 있어야 AI의 답이 업무의 판단으로 이어집니다.",
  },
  {
    number: "03",
    title: "일회성 데모보다 역량 내재화",
    english: "Capability building before one-off demos",
    description:
      "시연의 완성도보다 조직이 직접 적용하고 개선할 수 있는 능력이 전환의 속도를 결정합니다.",
  },
  {
    number: "04",
    title: "고립된 파일럿보다 운영 리듬",
    english: "Operating cadence before isolated pilots",
    description:
      "우선순위를 정하고, 결과를 검토하고, 다음 개선을 결정하는 반복 구조가 변화를 축적합니다.",
  },
  {
    number: "05",
    title: "범용 자동화보다 AI 호환 시스템",
    english: "AI-compatible systems before generic automation",
    description:
      "데이터, 권한, 문맥과 예외 처리가 연결된 시스템이 에이전트 운영의 기반이 됩니다.",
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
                priority
              />
            </a>

            <nav className={styles.navigation} aria-label="주요 메뉴">
              <a href="#approach">Approach</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#perspective">Perspective</a>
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
                <p className={styles.eyebrow}>1AI · AX OPERATING COMPANY</p>
                <h1 id="hero-title">
                  AI로 일하는
                  <br />
                  회사를 설계합니다.
                </h1>
                <p className={styles.heroSupport}>
                  전략에서 멈추지 않습니다. 업무와 지식, 기술과 사람을 하나의
                  운영체계로 연결해 AI가 실제 일하는 방식이 되도록 만듭니다.
                </p>
                <p className={styles.heroEnglish} lang="en">
                  Build an AI-native company.
                </p>

                <div className={styles.heroActions}>
                  <a className={styles.primaryAction} href="#contact">
                    AX 진단 시작하기
                    <Arrow />
                  </a>
                  <a className={styles.secondaryAction} href="#approach">
                    1AI의 접근 방식
                  </a>
                </div>
              </div>

              <div
                className={styles.signalField}
                aria-label="전략, 업무, 지식, 시스템, 사람과 에이전트가 하나의 운영 모델로 연결되는 구조"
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
                    <span>OPERATING MODEL</span>
                    <strong>Intent → Repeatable work</strong>
                  </div>
                  <span className={styles.signalStatus}>CONNECTED</span>
                </div>
              </div>
            </div>

            <div className={styles.heroFooter} aria-hidden="true">
              <span>Strategy</span>
              <span>Workflow</span>
              <span>Knowledge</span>
              <span>Systems</span>
              <span>People</span>
              <span>Agents</span>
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
                  AI 도구를 도입해도
                  <br />
                  일하는 방식은 바뀌지 않습니다.
                </h2>
                <div className={styles.problemCopy}>
                  <p className={styles.problemLead}>
                    AI 프로젝트가 멈추는 지점은 모델 성능보다 운영 구조입니다.
                  </p>
                  <p>
                    기존 업무는 그대로인데 도구만 추가되고, 지식은 흩어져 있으며,
                    누가 어떤 판단을 AI에 맡길지 정해지지 않습니다. 그래서 파일럿은
                    실행으로 이어지지 않고 현업의 변화는 축적되지 않습니다.
                  </p>
                </div>
              </div>

              <div className={styles.gapLine}>
                <div>
                  <span>01 / WORK</span>
                  <p>업무 흐름은 분절되어 있습니다.</p>
                </div>
                <div>
                  <span>02 / KNOWLEDGE</span>
                  <p>지식은 문서 안에 머뭅니다.</p>
                </div>
                <div>
                  <span>03 / OWNERSHIP</span>
                  <p>운영 주체와 개선 리듬이 없습니다.</p>
                </div>
              </div>
            </div>
          </section>

          <section
            className={styles.approachSection}
            id="approach"
            aria-labelledby="approach-title"
          >
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>02</span>
                <p>OPERATING MODEL REDESIGN</p>
              </div>
              <div className={styles.approachIntro}>
                <h2 id="approach-title">
                  전환의 방향부터
                  <br />
                  운영되는 방식까지.
                </h2>
                <p>
                  1AI는 단일 솔루션을 먼저 제안하지 않습니다. 조직이 AI로 일하기
                  위해 필요한 여섯 층위를 하나의 변화 흐름으로 설계합니다.
                </p>
              </div>

              <ul className={styles.layerRail} aria-label="운영 모델 설계 영역">
                {operatingLayers.map((layer, index) => (
                  <li key={layer}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {layer}
                  </li>
                ))}
              </ul>

              <ol className={styles.stageList}>
                {operatingStages.map((stage) => (
                  <li key={stage.title}>
                    <div className={styles.stageTopline}>
                      <span>{stage.number}</span>
                      <span className={styles.stageDot} aria-hidden="true" />
                    </div>
                    <p className={styles.stageEnglish}>{stage.title}</p>
                    <h3>{stage.korean}</h3>
                    <p className={styles.stageDescription}>{stage.description}</p>
                  </li>
                ))}
              </ol>

              <p className={styles.approachStatement}>
                <span>From ambition to operation.</span>
                전략을 보고서에 남기지 않고 반복 가능한 업무 방식으로 전환합니다.
              </p>
            </div>
          </section>

          <section
            className={styles.capabilitiesSection}
            id="capabilities"
            aria-labelledby="capabilities-title"
          >
            <div className={styles.lightInner}>
              <div className={styles.sectionLabel}>
                <span>03</span>
                <p>CAPABILITIES</p>
              </div>
              <div className={styles.capabilityHeading}>
                <h2 id="capabilities-title">변화를 실제 운영 역량으로 만듭니다.</h2>
                <p>
                  진단, 설계, 구현, 내재화와 기술 자문을 분리된 서비스가 아닌 하나의
                  AX 여정으로 연결합니다.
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
                      <span>{capability.focus}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={styles.proofSection} aria-labelledby="proof-title">
            <div className={styles.sectionInner}>
              <div className={styles.sectionLabelDark}>
                <span>04</span>
                <p>RELEVANT EXPERIENCE</p>
              </div>
              <div className={styles.proofLayout}>
                <div className={styles.proofIntro}>
                  <h2 id="proof-title">
                    검증 가능한 범위만
                    <br />
                    말합니다.
                  </h2>
                  <p>
                    공개 가능한 경험과 역량의 범주입니다. 확인되지 않은 고객명,
                    로고, 성과 수치를 사용하지 않습니다.
                  </p>
                </div>

                <ol className={styles.proofList}>
                  {proofAreas.map((area, index) => (
                    <li key={area}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <p>{area}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.proofNote}>
                <span>OUR STANDARD</span>
                <p>
                  신뢰는 장식된 사례가 아니라, 문제를 구조화하고 운영 가능한 답을
                  만드는 방식에서 시작됩니다.
                </p>
              </div>
            </div>
          </section>

          <section
            className={styles.perspectiveSection}
            id="perspective"
            aria-labelledby="perspective-title"
          >
            <div className={styles.lightInner}>
              <div className={styles.sectionLabelDark}>
                <span>05</span>
                <p>1AI PERSPECTIVE</p>
              </div>
              <div className={styles.perspectiveIntro}>
                <h2 id="perspective-title">
                  AX를 판단하는
                  <br />
                  다섯 가지 원칙.
                </h2>
                <p>
                  기술의 새로움보다 조직에서 반복 가능한가를 묻습니다. 이 원칙이
                  1AI의 진단, 설계와 구현을 관통합니다.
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
                    <p className={styles.principleDescription}>
                      {principle.description}
                    </p>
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
              <p className={styles.contactLabel}>START THE CONVERSATION</p>
              <h2 id="contact-title">
                AI 도입이 아니라,
                <br />
                일하는 방식의 변화를 이야기해 보세요.
              </h2>
              <div className={styles.contactBottom}>
                <p>
                  어디서 시작할지보다 무엇이 막혀 있는지부터 보겠습니다.
                  <br />
                  현재의 업무 과제와 AX 전환 의제를 보내주세요.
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
              <Image
                src="/1ai-logo.svg"
                alt="1AI"
                width={100}
                height={40}
              />
              <p>
                Intelligence, operationalized.
                <br />
                AI로 일하는 회사를 설계합니다.
              </p>
            </div>

            <div className={styles.footerColumn}>
              <p>EXPLORE</p>
              <a href="#approach">Approach</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#perspective">Perspective</a>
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

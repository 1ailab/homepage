import { Fragment } from "react";
import Image from "next/image";
import type { SiteContent } from "../_i18n/types";
import styles from "./home-page.module.css";

const contactEmail = "hi@1ailab.com";

function Arrow() {
  return (
    <span aria-hidden="true" className={styles.arrow}>
      →
    </span>
  );
}

function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

const gapLabels = [
  "01 / USE ≠ OPERATION",
  "02 / PILOT ≠ SYSTEM",
  "03 / ACTIVITY ≠ IMPACT",
];

export function HomePage({ content: t }: { content: SiteContent }) {
  const isKorean = t.locale === "ko";
  const switchTo = t.languageSwitch;

  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        {t.skipLink}
      </a>

      <div className={styles.darkShell}>
        <header className={styles.siteHeader}>
          <div className={styles.headerInner}>
            <a className={styles.brand} href="#top" aria-label={t.brandAriaLabel}>
              <Image
                src="/1ai-logo.svg"
                alt="1AI"
                width={100}
                height={40}
                loading="eager"
                fetchPriority="high"
              />
            </a>

            <nav className={styles.navigation} aria-label={t.navAriaLabel}>
              <a href="#operating-model">Model</a>
              <a href="#approach">Loops</a>
              <a href="#harness">Harness</a>
              <a href="#capabilities">Offers</a>
              <a className={styles.navContact} href="#contact">
                Contact
              </a>
            </nav>

            <a
              className={styles.languageSwitch}
              href={switchTo.href}
              hrefLang={switchTo.hrefLang}
              lang={switchTo.hrefLang}
              aria-label={switchTo.ariaLabel}
            >
              {switchTo.label}
            </a>
          </div>
        </header>

        <main id="main-content">
          <section className={styles.hero} id="top" aria-labelledby="hero-title">
            <div className={styles.heroInner}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>1AI · AGENTIC OPERATING MODEL</p>
                <h1 id="hero-title">
                  <Lines lines={t.hero.title} />
                </h1>
                <p className={styles.heroSupport}>{t.hero.support}</p>
                <p className={styles.heroEnglish} lang={isKorean ? "en" : undefined}>
                  From business bottleneck to governed agentic operation.
                </p>

                <div className={styles.heroActions}>
                  <a className={styles.primaryAction} href="#contact">
                    {t.hero.primaryAction}
                    <Arrow />
                  </a>
                  <a className={styles.secondaryAction} href="#operating-model">
                    {t.hero.secondaryAction}
                  </a>
                </div>
              </div>

              <div className={styles.signalField} aria-label={t.hero.signalAriaLabel}>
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
                  <Lines lines={t.problem.title} />
                </h2>
                <div className={styles.problemCopy}>
                  <p className={styles.problemLead}>{t.problem.lead}</p>
                  <p>{t.problem.body}</p>
                </div>
              </div>

              <div className={styles.gapLine}>
                {t.problem.gaps.map((gap, index) => (
                  <div key={gapLabels[index]}>
                    <span>{gapLabels[index]}</span>
                    <p>{gap}</p>
                  </div>
                ))}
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
                  <Lines lines={t.model.title} />
                </h2>
                <p>{t.model.body}</p>
              </div>

              <ol className={styles.maturityRail} aria-label={t.model.maturityAriaLabel}>
                {t.model.stages.map((stage) => (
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
                <h3>{t.model.systemsTitle}</h3>
              </div>

              <div className={styles.systemMap}>
                <ol className={styles.systemList}>
                  {t.model.systems.map((system) => (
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
                  <p>{t.model.outcomeBody}</p>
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
                  <Lines lines={t.approach.title} />
                </h2>
                <p>{t.approach.body}</p>
              </div>

              <ol className={styles.loopTrack} aria-label={t.approach.loopsAriaLabel}>
                {t.approach.loops.map((loop) => (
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
                    <Lines lines={t.harness.title} />
                  </h2>
                </div>
                <div className={styles.harnessCopy}>
                  {t.harness.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <figure className={styles.harnessFigure}>
                <figcaption>
                  <span>SYSTEM FLOW</span>
                  <p>{t.harness.caption}</p>
                </figcaption>

                <ol className={styles.harnessFlow}>
                  {t.harness.layers.map((layer) => (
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
                  <Lines lines={t.measurement.title} />
                </h2>
                <div>
                  <p>{t.measurement.body}</p>
                  <p className={styles.measurementNote}>
                    BASELINE → EVALUATE → DECIDE → IMPROVE
                  </p>
                </div>
              </div>

              <ol className={styles.measurementList}>
                {t.measurement.dimensions.map((dimension) => (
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
                  <Lines lines={t.capabilities.title} />
                </h2>
                <p>{t.capabilities.body}</p>
              </div>

              <ol className={styles.capabilityList}>
                {t.capabilities.items.map((capability) => (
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
                  <Lines lines={t.proof.title} />
                </h2>
                <p>{t.proof.body}</p>
              </div>

              <ol className={styles.lineageList}>
                {t.proof.areas.map((area) => (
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
                <p>{t.proof.note}</p>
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
                <h2 id="perspective-title">{t.perspective.title}</h2>
                <p>{t.perspective.body}</p>
              </div>

              <ol className={styles.principleList}>
                {t.perspective.principles.map((principle) => (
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
                <Lines lines={t.contact.title} />
              </h2>
              <div className={styles.contactBottom}>
                <p>
                  <Lines lines={t.contact.body} />
                </p>
                <a className={styles.contactAction} href={`mailto:${contactEmail}`}>
                  <span>{contactEmail}</span>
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
                {t.footerTagline}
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
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <a
                href="https://1ailab.github.io/1ai-design/"
                target="_blank"
                rel="noreferrer"
              >
                Design system ↗
              </a>
              <a href={switchTo.href} hrefLang={switchTo.hrefLang} lang={switchTo.hrefLang}>
                {isKorean ? "English" : "한국어"}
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

import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  path: "/en",
  meta: {
    title: "1AI | We design companies that run on AI",
    description:
      "1AI starts from your business bottlenecks and connects work, agent and capability systems into an AI-native operating model where agent execution and human accountability work together.",
    ogLocale: "en_US",
  },
  languageSwitch: {
    label: "KO",
    href: "/?lang=ko",
    hrefLang: "ko",
    ariaLabel: "한국어 버전",
  },
  skipLink: "Skip to main content",
  brandAriaLabel: "Go to 1AI home",
  navAriaLabel: "Main menu",
  hero: {
    title: ["We design companies", "that run on AI."],
    support:
      "Agents execute repeatable work, while people own direction, standards, exceptions and accountability. Starting from your business bottleneck, 1AI designs the Work System, Agent System and Capability System as one operating model.",
    primaryAction: "Talk about your bottleneck",
    secondaryAction: "Explore the operating model",
    signalAriaLabel:
      "Operating signal running from a business bottleneck to governed agent execution and continuous evaluation",
  },
  problem: {
    title: ["Using AI is not the same", "as running on AI."],
    lead: "What holds transformation back is not a lack of tools. It is a gap in the operating model.",
    body: "Add AI while workflows and accountability stay the same, and usage goes up but results don't compound. Agents become part of real operations only when company context, execution rights, quality standards and exception paths are connected.",
    gaps: [
      "Individual tool use alone doesn't change how work flows across the company.",
      "Isolated automations can't manage context, controls or exceptions.",
      "Measure changes in bottlenecks and business results, not usage.",
    ],
  },
  model: {
    title: ["Beyond adoption,", "to a new operating model."],
    body: "1AI focuses on the last two stages. We build the agents that execute connected work, together with the system your organization uses to govern, evaluate and improve them.",
    maturityAriaLabel: "Stages of AI operating maturity",
    stages: [
      {
        number: "01",
        english: "AI Adoption",
        title: "Using AI tools",
        description:
          "Individuals learn tools and use AI for parts of their own work.",
        signal: "Individual use",
        focus: false,
      },
      {
        number: "02",
        english: "Workflow Automation",
        title: "Automating workflows",
        description:
          "AI is wired into defined workflow steps to cut repetitive and manual work.",
        signal: "Assisted steps",
        focus: false,
      },
      {
        number: "03",
        english: "Agentic Operation",
        title: "Agentic operation",
        description:
          "Agents execute connected work within the company's context and controls, and escalate exceptions.",
        signal: "Connected execution",
        focus: true,
      },
      {
        number: "04",
        english: "AI-native Operating Model",
        title: "AI-native operating model",
        description:
          "Agents run repeatable flows, while people own direction, standards, exceptions and accountability.",
        signal: "Human on the loop",
        focus: true,
      },
    ],
    systemsTitle: "The operating model changes only when all three systems change together.",
    systems: [
      {
        number: "01",
        english: "Work System",
        title: "How work is organized",
        items: "Business bottlenecks · Workflows · Roles · Exceptions · Operating cadence",
      },
      {
        number: "02",
        english: "Agent System",
        title: "How agents execute",
        items: "Context · Skills and tools · Orchestration · Permissions · Evaluation and feedback",
      },
      {
        number: "03",
        english: "Capability System",
        title: "How the organization grows",
        items: "Leadership alignment · Quality standards · Team learning · Ownership · Continuous improvement",
      },
    ],
    outcomeBody:
      "Agents execute repeatable work, and people run intent, standards, exceptions and accountability.",
  },
  approach: {
    title: ["Not a one-time build,", "but loops that keep improving."],
    body: "Five loops run from the bottleneck, through evaluating results, back into the system as learning. Feedback from the last loop becomes the input for finding the next bottleneck more precisely.",
    loopsAriaLabel: "1AI's five operating loops",
    loops: [
      {
        number: "01",
        english: "Find bottleneck",
        title: "Find the bottleneck",
        description:
          "We pick the core work where business value meets resource constraints, not where usage is highest.",
        output: "Value-linked priority",
      },
      {
        number: "02",
        english: "Redesign workflow",
        title: "Redesign the work",
        description:
          "We redraw the lines between agent execution, human intent and standards, review points and exception paths.",
        output: "Roles & exceptions",
      },
      {
        number: "03",
        english: "Build harness",
        title: "Build the harness",
        description:
          "We connect company context, skills and tools, and permissions and controls to your real systems.",
        output: "Governed execution",
      },
      {
        number: "04",
        english: "Evaluate outcome",
        title: "Evaluate the outcome",
        description:
          "We validate quality, cycle time, rework, output per resource and business impact together.",
        output: "Evidence, not activity",
      },
      {
        number: "05",
        english: "Compound system",
        title: "Compound it into the system",
        description:
          "We feed field feedback into shared skills, quality standards and the next operating cadence.",
        output: "Reusable capability",
      },
    ],
  },
  harness: {
    title: ["A model alone can't make", "an agent do your company's work."],
    body: [
      "Every company has its own data, policies, systems, quality standards and exceptions. The 1AI Agent Harness is a company-specific operating layer that turns this context into a structure agents can execute on.",
      "It is not a demo tied to one model or a single tool. We design a foundation that lets you evaluate and control change, and apply it again and again to real work.",
    ],
    caption: "Company context flows into governed execution, and the results feed back to improve the system.",
    layers: [
      {
        number: "01",
        english: "Context / Knowledge",
        title: "Context and knowledge",
        description: "We turn policies, data, documents and work status into context agents can act on.",
      },
      {
        number: "02",
        english: "Skills / Tools",
        title: "Skills and tools",
        description: "We connect reusable skills, internal APIs and business tools in a standard way.",
      },
      {
        number: "03",
        english: "Agents / Orchestration",
        title: "Agents and orchestration",
        description: "We split roles, manage state and sequence, and tie many executions into one flow.",
      },
      {
        number: "04",
        english: "Evals / Controls",
        title: "Evaluation and control",
        description: "We run online and offline evals, access permissions, guardrails and escalation.",
      },
      {
        number: "05",
        english: "Business Workflow",
        title: "Business workflow",
        description: "Results are used in real work, and people handle exceptions and final accountability.",
      },
    ],
  },
  measurement: {
    title: ["Before claiming results,", "we design what to measure."],
    body: "These are not achieved figures. They are the dimensions 1AI uses to design baselines and targets. Activity and model usage are reference signals only, and they never stand in for the outcome of an operating transformation.",
    dimensions: [
      {
        number: "D01",
        english: "Business impact",
        title: "Business impact",
        description:
          "We tie the work to the value it has to change: revenue, cost, risk or customer outcomes.",
        question: "What actually has to change?",
      },
      {
        number: "D02",
        english: "Cycle / decision time",
        title: "Cycle and decision time",
        description:
          "We look at the flow from start to finish, and at the time decisions spend waiting.",
        question: "How fast does value flow?",
      },
      {
        number: "D03",
        english: "Output / constrained resource",
        title: "Output per constrained resource",
        description:
          "We look at the useful output that scarce people, budget or system capacity produce.",
        question: "Where is your scarcest resource going?",
      },
      {
        number: "D04",
        english: "Quality / rework / exception",
        title: "Quality, rework and exceptions",
        description:
          "We track first-pass quality, rollbacks and fixes, and the kinds of exceptions that need a person.",
        question: "Does quality hold as speed goes up?",
      },
      {
        number: "D05",
        english: "Controlled repeatability / autonomy",
        title: "Governed repeatability and autonomy",
        description:
          "We assess whether work runs reliably within defined bounds and escalates to a person at the right moment.",
        question: "How much can you hand over, under control?",
      },
    ],
  },
  capabilities: {
    title: ["From diagnosis to operating infrastructure,", "at the depth you need."],
    body: "Each offer is not a separate product. Each is a way to implement the same operating model from a different starting point and scope.",
    items: [
      {
        number: "01",
        english: "AX Operating Diagnosis",
        title: "AX operating diagnosis",
        description:
          "We define your core bottlenecks, transformation hypotheses and impact baselines, and build a prioritized workflow portfolio.",
        includes: "Bottleneck map · Impact baseline · Workflow portfolio",
      },
      {
        number: "02",
        english: "Agentic Workflow Sprint",
        title: "Agentic workflow sprint",
        description:
          "We redesign one real workflow and implement the harness, evaluation and operating governance along with it.",
        includes: "Workflow redesign · Harness · Evals · Governance",
      },
      {
        number: "03",
        english: "AIX Operating System",
        title: "AIX operating system",
        description:
          "For AI transformation at scale, we design shared operating infrastructure that connects common context and knowledge, a skill registry, access controls, and evaluation and feedback.",
        includes: "Shared context · Skill registry · Access · Eval infrastructure",
      },
      {
        number: "04",
        english: "Leadership & Capability System",
        title: "Leadership and capability system",
        description:
          "We set up the executive decision model, team quality standards and operating cadence, and transfer the capability your organization needs to keep improving on its own.",
        includes: "Executive model · Quality standards · Operating cadence",
      },
      {
        number: "05",
        english: "Embedded AX Office",
        title: "Embedded AX office",
        description:
          "We work inside your organization as an execution partner, continuously steering the workflow portfolio, technical implementation and operating decisions.",
        includes: "Embedded delivery · Portfolio governance · System improvement",
      },
    ],
  },
  proof: {
    title: ["1AI's foundation", "didn't start with a single agent tool."],
    body: "The 1AI Agentic Operating Model rests on a perspective built across three areas together: enterprise capability systems, workflow transformation and technical architecture. We describe only what can be shared publicly, and we don't dress up credibility with unverified names or numbers.",
    areas: [
      {
        number: "01",
        english: "Enterprise Capability Systems",
        title: "Enterprise capability systems",
        description:
          "A perspective on embedding leadership and team capability, learning structures and quality standards into real work.",
      },
      {
        number: "02",
        english: "Workflow Transformation",
        title: "Workflow transformation",
        description:
          "A foundation in diagnosing how work, decisions and knowledge flow, and redesigning roles and operating cadence.",
      },
      {
        number: "03",
        english: "Technical Architecture",
        title: "Technical architecture",
        description:
          "A technical view on connecting ERP, knowledge stacks, data, RAG and agent layers to operating goals.",
      },
    ],
    note: "An operating model transformation isn't complete with technology alone, or with training alone. The structure of work, the execution system and the organization's capability have to move in the same direction.",
  },
  perspective: {
    title: "Three things we never lose sight of.",
    body: "We don't stop at explaining new technology. We make clear where to apply it, how to judge it and who is accountable.",
    principles: [
      {
        number: "01",
        english: "Bottleneck before model",
        title: "Bottleneck before model",
        description:
          "Before deciding which AI to use, we decide which constraint has to be removed for business value to move.",
      },
      {
        number: "02",
        english: "Evaluation is operating design",
        title: "Evaluation is part of the design",
        description:
          "We design evaluation from the start, so results can be judged and improved even as models, prompts and skills change.",
      },
      {
        number: "03",
        english: "Human on the loop",
        title: "Accountability stays with people",
        description:
          "We don't make people manual approvers at every step. We have them own direction, standards, exceptions and final accountability.",
      },
    ],
  },
  contact: {
    title: ["Skip the AI adoption plan.", "Tell us where work is stuck."],
    body: [
      "We'll start from your biggest work bottleneck and the business result you want to change.",
      "Send us a short note on your current challenge and operating environment.",
    ],
  },
  footerTagline: "We design companies that run on AI.",
};

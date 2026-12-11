import type { Faq } from "./site";

export interface Service {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  heading: string;
  /** One line for cards and lists. */
  short: string;
  /** Opening answer: what it is, for whom, with what result. Must stand alone. */
  answer: string;
  signs: string[];
  includes: { name: string; text: string }[];
  outcome: string;
  serviceType: string[];
  proof: string[];
  faqs: Faq[];
}

export const SERVICES: Service[] = [
  {
    slug: "ai-infrastructure",
    name: "AI infrastructure and model performance",
    seoTitle: "AI Infrastructure Consulting & GPU Performance",
    description:
      "AI infrastructure consulting for self-hosted open-source models: GPU sizing, storage and IOPS, caching, serving and monitoring for faster, cheaper outputs.",
    heading: "AI infrastructure that gets more from the models you already use",
    short: "GPU sizing, storage, caching and serving for self-hosted video, image, audio and language models.",
    answer:
      "XAVI AI designs and runs GPU infrastructure for companies that self-host open-source AI models. The work covers GPU sizing and utilisation, storage and IOPS, caching, job and database design, model serving and monitoring. The goal is faster, more consistent and cheaper outputs from the video, image, audio and language models a business already uses.",
    signs: [
      "Your GPU bill is growing faster than your usage.",
      "Generation is slow, and nobody can say which step is slow.",
      "Cold starts or restarts leave users waiting.",
      "You want to move from a paid API to a model you host yourself.",
    ],
    includes: [
      { name: "GPU sizing and utilisation", text: "Instance type, VRAM, batching and precision matched to the model and to real traffic." },
      { name: "Storage and IOPS", text: "Fast disks for model weights, and the right home for generated assets." },
      { name: "Caching", text: "Repeated prompts, embeddings and references served without computing them twice." },
      { name: "Queues and databases", text: "Long-running jobs that survive restarts, with their state tracked." },
      { name: "Serving and scaling", text: "A deployment that handles a spike and scales back down afterwards." },
      { name: "Monitoring", text: "Latency, throughput, GPU use and cost per output on one dashboard." },
    ],
    outcome: "A before-and-after comparison against your current setup, measured in speed, throughput, output quality and cost per output.",
    serviceType: ["AI infrastructure consulting", "GPU infrastructure design", "Inference optimization", "Self-hosted AI model deployment"],
    proof: ["open-source-model-infrastructure", "cloud-devops-platform-operations"],
    faqs: [
      {
        q: "Is it cheaper to self-host an open-source model than to use an API?",
        a: "It depends on volume. An API is usually cheaper at low or unpredictable volume, because you pay nothing while idle. Self-hosting starts to pay off when GPUs stay busy, when data can’t leave your environment, or when you need control an API doesn’t give. The honest comparison is cost per output at your real traffic, including the time to run it.",
      },
      {
        q: "Do you train or fine-tune models?",
        a: "No. XAVI AI’s infrastructure service improves how existing models run. The work is in the GPU, storage, caching, serving and configuration around the model, not in changing its weights.",
      },
      {
        q: "Which kinds of models do you work with?",
        a: "Open-source video, image, audio and language models. Each stresses infrastructure differently: video and image models are limited mainly by GPU compute and memory, while language models are often limited by memory bandwidth and by how requests are batched.",
      },
    ],
  },
  {
    slug: "ai-security",
    name: "AI security and governance",
    seoTitle: "AI Security Consulting: LLM, RAG & Agent Systems",
    description:
      "AI security consulting for LLM, RAG and agent systems: threat modelling, prompt-injection and data-leak defences, guardrails, agent access and governance.",
    heading: "AI security for systems that read, decide and act",
    short: "Threat modelling, guardrails and access control for LLM, RAG and agent systems.",
    answer:
      "XAVI AI’s AI security service helps companies find and close the security gaps in LLM, RAG and agent systems. It covers threat modelling, prompt-injection and data-leak defences, guardrail design, access control for AI agents and AI governance. Findings are mapped to the OWASP Top 10 for LLM Applications, so your own security team can follow and check them.",
    signs: [
      "Your assistant can read documents that the person asking shouldn’t see.",
      "An AI agent holds API keys with more access than its job needs.",
      "A customer’s security questionnaire now asks about your AI.",
      "Staff are using AI tools nobody has approved.",
    ],
    includes: [
      { name: "Threat modelling", text: "What could go wrong in your specific LLM, RAG or agent design, ranked by impact." },
      { name: "Prompt-injection defences", text: "Untrusted content kept apart from instructions, and limits on what a manipulated model can do." },
      { name: "Data-leak prevention", text: "Permissions applied at retrieval, sensitive data filtered, and logs that don’t leak it again." },
      { name: "Guardrail design", text: "Checks on inputs and outputs that suit the audience, from children to clinicians." },
      { name: "Agent access control", text: "A separate identity, least privilege and human approval for actions that can’t be undone." },
      { name: "AI governance", text: "Policies, risk records and ownership aligned with NIST AI RMF and ISO/IEC 42001." },
    ],
    outcome: "A ranked list of risks, the control chosen for each one, and a way to monitor that it keeps working.",
    serviceType: ["AI security consulting", "LLM security assessment", "Prompt injection protection", "AI governance consulting"],
    proof: ["ai-security-in-practice", "healthcare-rag-assistant", "security-automation-compliance"],
    faqs: [
      {
        q: "What is prompt injection?",
        a: "Prompt injection is an attack where text given to an AI model, directly or hidden inside a document or web page it reads, overrides what the model was told to do. It can’t be fully prevented with better prompts. The practical defence is to limit what the model can access and do, so a successful injection causes little harm.",
      },
      {
        q: "What does an AI security assessment include?",
        a: "An AI security assessment reviews the model, its prompts, the data it can retrieve, the tools it can call and the people who can use it. XAVI AI delivers a threat model, a list of findings ranked by impact and mapped to the OWASP Top 10 for LLM Applications, and recommended controls for each one.",
      },
      {
        q: "How is AI security different from normal application security?",
        a: "AI security adds to application security; it doesn’t replace it. Access control, encryption and patching still apply. The difference is that a language model can’t reliably tell instructions from data, so anything it reads could change its behaviour, and its output has to be treated as untrusted.",
      },
    ],
  },
  {
    slug: "ai-architecture",
    name: "AI solution architecture",
    seoTitle: "AI Solution Architecture: RAG, Agents & Private AI",
    description:
      "AI architecture advice for RAG, agents and private AI deployment: model selection, self-hosted or API, evaluation and guardrails, decided before you build.",
    heading: "AI architecture decisions, made before they get expensive",
    short: "RAG and agent design, model selection, and the self-hosted or API decision.",
    answer:
      "XAVI AI’s solution architecture service helps teams decide how an AI product should work before they build it. It covers RAG and agent design, model selection, the choice between a self-hosted model and an API, how quality will be evaluated and where guardrails belong. You get a design your engineers can build and a clear reason for each decision.",
    signs: [
      "A demo works, but nobody is sure it will hold up in production.",
      "You’re choosing between models and every benchmark says something different.",
      "Your RAG assistant gives confident answers from the wrong document.",
      "Your data can’t leave your own environment.",
    ],
    includes: [
      { name: "RAG architecture", text: "How documents are prepared, retrieved, permissioned and cited." },
      { name: "Agent design", text: "Which steps need an agent, which need plain code, and where a person approves." },
      { name: "Model selection", text: "Candidates compared on your own tasks for quality, speed and cost." },
      { name: "Self-hosted or API", text: "A cost and risk comparison at your expected volume." },
      { name: "Evaluation", text: "A test set and a pass mark, so a change can be judged before it ships." },
      { name: "Private AI deployment", text: "Models that run inside your own cloud account and network." },
    ],
    outcome: "An architecture diagram, a written decision for each major choice, and an evaluation plan.",
    serviceType: ["RAG architecture", "AI agent architecture", "Private AI deployment", "LLMOps consulting"],
    proof: ["healthcare-rag-assistant", "open-source-model-infrastructure"],
    faqs: [
      {
        q: "When does a product need RAG?",
        a: "A product needs retrieval-augmented generation (RAG) when answers must come from information the model wasn’t trained on, such as internal documents, or when every answer needs a source. If the information is small and rarely changes, putting it directly in the prompt is simpler and often works just as well.",
      },
      {
        q: "Should we use an AI agent or a fixed workflow?",
        a: "Use a fixed workflow when the steps are known in advance, because it is cheaper, easier to test and easier to secure. Use an AI agent when the steps depend on what it finds along the way. Many good designs are a fixed workflow with one or two agent steps inside it.",
      },
    ],
  },
  {
    slug: "cloud-devsecops",
    name: "Cloud, DevSecOps and managed operations",
    seoTitle: "Cloud Architecture, Kubernetes & DevSecOps Consulting",
    description:
      "AWS and Azure architecture, Kubernetes, infrastructure as code, CI/CD, GitOps, monitoring and cloud cost optimisation, designed and run by XAVI AI.",
    heading: "Cloud platforms that ship safely and stay up",
    short: "AWS and Azure architecture, Kubernetes, CI/CD, GitOps, monitoring and cost control.",
    answer:
      "XAVI AI designs and operates cloud platforms on AWS and Azure. The service covers cloud architecture, Kubernetes, infrastructure as code, CI/CD and GitOps, monitoring, maintenance and cost optimisation, with security checks built into the delivery pipeline. It suits companies that need a dependable platform without building a full platform team first.",
    signs: [
      "Releases are manual, slow or stressful.",
      "Nobody can rebuild an environment from scratch with confidence.",
      "The cloud bill rises and nobody knows which service caused it.",
      "You hear about outages from customers.",
    ],
    includes: [
      { name: "Cloud architecture", text: "AWS and Azure designs for availability, recovery and cost." },
      { name: "Kubernetes and containers", text: "Clusters, images and workloads that are set up to be maintained." },
      { name: "Infrastructure as code", text: "Environments you can review, repeat and rebuild." },
      { name: "CI/CD and GitOps", text: "Automated releases with security checks before production." },
      { name: "Monitoring and maintenance", text: "Alerts that mean something, plus patching and upkeep." },
      { name: "Cost optimisation", text: "Spend traced to the services that cause it, then reduced." },
    ],
    outcome: "A platform your team can deploy to, recover and explain, or one XAVI AI runs for you on a retainer.",
    serviceType: ["AWS cloud architecture", "Kubernetes consulting", "DevSecOps consulting", "Platform engineering", "Cloud cost optimization"],
    proof: ["cloud-devops-platform-operations", "enterprise-data-platform-migration", "security-automation-compliance"],
    faqs: [
      {
        q: "What is the difference between DevOps and DevSecOps?",
        a: "DevOps automates how software is built, tested and released. DevSecOps adds security to the same pipeline: image scanning, secret detection, policy checks and access control run automatically on every change, so problems are found before release instead of in a yearly review.",
      },
      {
        q: "Can XAVI AI run our infrastructure after it is built?",
        a: "Yes. XAVI AI offers a managed infrastructure retainer that covers monitoring, maintenance, security updates and cost reviews. If you would rather run it in-house, the handover includes the infrastructure code and documentation.",
      },
    ],
  },
  {
    slug: "security-compliance",
    name: "Cybersecurity and compliance",
    seoTitle: "ISO 27001, SOC 2 & PCI DSS Readiness Consulting",
    description:
      "Cloud security and compliance consulting: ISO 27001, SOC 2 and PCI DSS implementation, security reviews, hardening, zero trust and audit remediation.",
    heading: "Security controls that hold up in an audit and in production",
    short: "ISO 27001, SOC 2 and PCI DSS readiness, security reviews, hardening and zero trust.",
    answer:
      "XAVI AI helps companies prepare for ISO 27001, SOC 2 and PCI DSS, and strengthens the cloud systems behind them. The service covers security reviews, hardening, zero-trust access, control design, audit readiness and remediation. Controls are automated where possible, so evidence is collected as work happens and not in the weeks before an audit.",
    signs: [
      "An enterprise customer won’t sign without SOC 2 or ISO 27001.",
      "Audit evidence lives in screenshots and spreadsheets.",
      "Too many people have administrator access.",
      "The last review left findings that are still open.",
    ],
    includes: [
      { name: "Readiness review", text: "Where you stand against the standard, and what to fix first." },
      { name: "Control design", text: "Controls that fit how your team works, mapped to each requirement." },
      { name: "Cloud and infrastructure review", text: "Identity, network, encryption, secrets and logging checked for real gaps." },
      { name: "Hardening and zero trust", text: "Operating system baselines, MFA and access granted only where it is needed." },
      { name: "Security automation", text: "Scanning, monitoring and evidence collection built into daily work." },
      { name: "Remediation", text: "Audit findings closed, with proof that they stay closed." },
    ],
    outcome: "A prioritised gap list, working controls and the evidence to show an auditor.",
    serviceType: ["ISO 27001 implementation", "SOC 2 readiness", "PCI DSS compliance consulting", "Cloud security consulting"],
    proof: ["security-automation-compliance", "cloud-devops-platform-operations"],
    faqs: [
      {
        q: "Should we start with SOC 2 or ISO 27001?",
        a: "Let your customers decide. SOC 2 is most often requested by buyers in the United States, while ISO 27001 is recognised internationally. The two overlap heavily, so controls designed well for one cover much of the other.",
      },
      {
        q: "Does XAVI AI issue the certificate?",
        a: "No. ISO 27001 certificates come from accredited certification bodies, and SOC 2 reports come from licensed CPA firms. XAVI AI prepares your systems, controls and evidence, and helps you close what the auditor finds.",
      },
    ],
  },
  {
    slug: "product-strategy",
    name: "Product strategy and launch",
    seoTitle: "AI Product Strategy, Market Research & MVP Planning",
    description:
      "AI product strategy from a founder: ideation, market and competitor research, product-market fit, roadmap and launch, using the playbook behind Prajna.",
    heading: "AI product strategy, from first idea to live product",
    short: "Market research, competitor analysis, product-market fit, roadmap and launch.",
    answer:
      "XAVI AI’s product strategy service helps founders and companies decide whether an AI product is worth building, what it should do first and how to launch it. It covers ideation, market research, competitor analysis, market-fit analysis and roadmap. The same approach took XAVI AI’s own app, Prajna, from an idea to a live product on Google Play.",
    signs: [
      "You have an idea and no evidence yet that people want it.",
      "The feature list keeps growing and the launch keeps moving.",
      "You’ve launched, and usage isn’t where you hoped.",
      "You need a product story investors can test.",
    ],
    includes: [
      { name: "Market research", text: "Who has the problem, how they solve it now and what that costs them." },
      { name: "Competitor analysis", text: "What exists, where it falls short and where you can be different." },
      { name: "Market-fit analysis", text: "The signals that show demand, agreed before you build." },
      { name: "Product design and roadmap", text: "A first version small enough to launch, and what follows it." },
      { name: "Build and launch", text: "XAVI AI’s engineers build it, with product, architecture and security led by Manjunath P." },
      { name: "Enhancement planning", text: "What to add, fix or remove once real people are using it." },
    ],
    outcome: "A clear decision to build, change or stop, and a roadmap if the answer is build.",
    serviceType: ["AI product strategy", "Market and competitor research", "Product-market fit analysis", "MVP planning"],
    proof: ["prajna", "healthcare-os"],
    faqs: [
      {
        q: "What is a product discovery sprint?",
        a: "A product discovery sprint is a short, fixed-scope engagement that tests a product idea before money goes into building it. XAVI AI’s sprint covers market research, competitor analysis and market-fit questions, and ends with a recommendation to build, change or stop.",
      },
      {
        q: "Can XAVI AI build the product too?",
        a: "Yes. XAVI AI’s engineering team can take a product from idea to launch. Manjunath P leads product, architecture, security and infrastructure, and the team writes the code. You can also take the strategy and build with your own team.",
      },
    ],
  },
  {
    slug: "healthcare-ai",
    name: "Healthcare AI",
    seoTitle: "Healthcare AI: Clinical RAG & PHI-Safe Design",
    description:
      "Healthcare AI for hospitals: clinical RAG systems with cited answers, PHI-safe design and audit trails, plus a design-partner programme for a Healthcare OS.",
    heading: "Healthcare AI that shows its sources and protects patient data",
    short: "Clinical knowledge systems with cited answers, PHI-safe design and audit trails.",
    answer:
      "XAVI AI designs healthcare AI systems that answer from a hospital’s own documents and protocols and cite the source of every answer. The service covers retrieval-augmented generation (RAG) over clinical knowledge, protection of patient health information (PHI), audit trails and workflow design. Hospitals can also join the design-partner programme for XAVI AI’s Healthcare OS, which is in ideation.",
    signs: [
      "Staff lose time searching for the current protocol.",
      "You want to use AI, but patient data can’t leave your control.",
      "A pilot chatbot gave answers nobody could trace.",
      "Departments hold information that others need and can’t reach.",
    ],
    includes: [
      { name: "Clinical knowledge systems", text: "Answers grounded in your documents, with a citation each time." },
      { name: "PHI-safe design", text: "Patient data identified, restricted and kept out of places it doesn’t belong." },
      { name: "Access and audit", text: "Role-based access and a record of who asked what." },
      { name: "Evaluation", text: "Answers tested with clinicians before anyone relies on them." },
      { name: "Workflow design", text: "Documentation, discharge and administrative steps where AI can save time safely." },
      { name: "Design partnership", text: "Early input into what the Healthcare OS becomes." },
    ],
    outcome: "A system clinicians can check, and an architecture your security team can review.",
    serviceType: ["Healthcare AI consulting", "Clinical RAG", "AI for hospitals", "PHI-safe AI architecture"],
    proof: ["healthcare-os", "healthcare-rag-assistant", "ai-security-in-practice"],
    faqs: [
      {
        q: "What is clinical RAG?",
        a: "Clinical RAG is retrieval-augmented generation applied to medical documents. The system first finds the relevant passages in a hospital’s approved guidelines, protocols or records, then a language model writes an answer from those passages and cites them. Staff can open the source and check it.",
      },
      {
        q: "Does this replace a clinician’s judgement?",
        a: "No. XAVI AI designs healthcare AI to help staff find and check information faster. Clinical decisions stay with clinicians, which is why every answer carries its source.",
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)!;

export const ENGAGEMENTS = [
  { name: "AI infrastructure performance audit", text: "Find what limits your models’ speed, quality and cost.", format: "Fixed scope", service: "ai-infrastructure" },
  { name: "AI security assessment", text: "Threat model and ranked findings for an LLM, RAG or agent system.", format: "Fixed scope", service: "ai-security" },
  { name: "Cloud security and compliance readiness review", text: "Your gaps against ISO 27001, SOC 2 or PCI DSS, in priority order.", format: "Fixed scope", service: "security-compliance" },
  { name: "Product discovery sprint", text: "Evidence to build, change or stop.", format: "Fixed scope", service: "product-strategy" },
  { name: "Managed infrastructure retainer", text: "Monitoring, maintenance, security updates and cost reviews.", format: "Ongoing", service: "cloud-devsecops" },
  { name: "Fractional CTO support", text: "Roadmap, architecture, security and vendor decisions with a founder’s view.", format: "Ongoing, selected engagements", service: "ai-architecture" },
];

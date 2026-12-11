// Case studies. `kind: "product"` pages live under /products/, the rest under /work/.
// Array order is display order: founder products first, then infrastructure and security proof.
// CONFIRM: figures and tools come from Manjunath's resume, via the strategy document.

export interface Study {
  slug: string;
  kind: "product" | "project";
  name: string;
  seoTitle: string;
  description: string;
  updated: string;
  status?: string;
  /** Card text. */
  short: string;
  /** Opening answer. Must make sense when quoted on its own. */
  answer: string;
  role: string;
  credit: string;
  where?: string;
  results?: { value: string; label: string }[];
  resultsNote?: string;
  challenge: string[];
  flow?: { title: string; intro: string; steps: { name: string; text: string }[]; across: string };
  decisionsTitle: string;
  decisions: { title: string; text: string }[];
  security?: { title: string; items: { name: string; text: string; ref?: string }[]; note?: string };
  stack?: string[];
  links?: { label: string; href: string }[];
  next?: { title: string; text: string };
  service: string;
  cta: { title: string; text: string; label: string; topic: string };
}

export const STUDIES: Study[] = [
  {
    slug: "prajna",
    kind: "product",
    name: "Prajna",
    seoTitle: "Prajna: Founder-Built AI Storybook App for Kids",
    description:
      "How Manjunath P took Prajna, an AI storybook app for children, from idea to Google Play: research, market fit, architecture, child safety and launch.",
    updated: "2026-12-10",
    status: "Live on Google Play",
    short: "An AI storybook and creativity app for children, taken from an idea to a live product.",
    answer:
      "Prajna is an AI storybook and creativity app for children aged 3 to 12, made by XAVI AI and available on Google Play. Children read or listen to illustrated stories in English and Indian languages, star in their own pictures, and turn a drawing into finished art. Parents hold the account and control what happens in it.",
    role: "Founder and product owner. I conceived Prajna and led research, product design, platform direction, security and launch.",
    credit:
      "The app was engineered by XAVI AI’s founding engineer, Trilochanprasad B Hilli, supported by AI-assisted development, under my product direction.",
    challenge: [
      "Parents want screen time that gives something back. Most children’s apps ask them to choose between passive video and games built around ads.",
      "Generative AI makes personal stories possible, but it raises the stakes. Everything a child sees has to be safe, a child’s photo has to stay private, and each picture costs money to make.",
    ],
    flow: {
      title: "How Prajna went from idea to live product",
      intro: "The same founder playbook XAVI AI now offers clients.",
      steps: [
        { name: "Research", text: "What parents worry about, and where competing story apps stop." },
        { name: "Market fit", text: "Which problem was worth solving first." },
        { name: "Product design", text: "Stories, Create and the Parents Area." },
        { name: "Launch", text: "Released on Google Play." },
        { name: "Improve", text: "New features since launch, including a Learn tab with videos." },
      ],
      across: "Across every step: child safety, privacy and cost per story.",
    },
    decisionsTitle: "What we decided, and why",
    decisions: [
      { title: "The parent holds the account", text: "A parent signs up, sees what their child has made and read, and controls everything from an area behind a grown-ups-only check." },
      { title: "No ads, and no selling personal data", text: "Prajna earns from star packs and subscriptions. That keeps the product’s interests on the same side as the family’s." },
      { title: "Keep the photo only as long as it’s needed", text: "A child’s photo is used to draw an illustrated avatar, then the original is deleted. Photos are never used to train AI." },
      { title: "Measure the cost of a story, then cut it", text: "Every AI call is costed. The engineering work that followed brought the AI cost of one illustrated story down from $0.48 to $0.11." },
      { title: "Stories in Indian languages", text: "Read-aloud narration in English and Indian languages lets a family use the app in the language they speak at home." },
    ],
    security: {
      title: "Child safety and privacy",
      items: [
        { name: "Parental control", text: "A grown-ups-only check protects settings, purchases and the child’s history." },
        { name: "Data minimisation", text: "Original photos are deleted once the avatar is made." },
        { name: "Deletion on request", text: "A parent can delete one profile or the whole account at any time." },
        { name: "Families Policy", text: "The app is committed to the Google Play Families Policy." },
      ],
    },
    links: [
      { label: "Prajna on Google Play", href: "https://play.google.com/store/apps/details?id=org.prajnaai.xxavi" },
      { label: "Prajna website", href: "https://prajnaai.org/" },
      { label: "Engineering case study by Trilochanprasad B Hilli", href: "https://trilochanprasad.com/work/prajna/" },
    ],
    next: {
      title: "What’s next for Prajna",
      text: "We keep adding to the product and are in conversation with angel and venture investors. If you invest in children’s education or consumer AI, I’d be glad to share more.",
    },
    service: "product-strategy",
    cta: { title: "Talk to me about Prajna", text: "For investors, schools and partners who want to know more.", label: "Discuss Prajna", topic: "investment" },
  },
  {
    slug: "healthcare-os",
    kind: "product",
    name: "Healthcare OS",
    seoTitle: "Healthcare OS: An AI Operating System for Hospitals",
    description:
      "Healthcare OS is XAVI AI’s vision for a RAG-based operating system for hospitals: one intelligence layer with cited answers. Now seeking design partners.",
    updated: "2026-12-10",
    status: "In ideation and validation",
    short: "A RAG-based intelligence layer for hospitals, grounded in each hospital’s own data.",
    answer:
      "Healthcare OS is XAVI AI’s planned AI operating system for hospitals, built on retrieval-augmented generation (RAG). It is designed as one intelligence layer across a hospital’s clinical, operational and administrative work, grounded in that hospital’s own data and protocols. It is in ideation and validation, is not a live product, and is open to design partners.",
    role: "Founder. I lead product vision, market and competitor research, architecture, and security and compliance design.",
    credit: "No product code has shipped. XAVI AI’s engineers will build it once the design is validated with hospitals.",
    challenge: [
      "Hospital knowledge is spread across protocols, records, departments and systems that rarely talk to each other. Staff lose time looking for information that already exists.",
      "Most AI doctor assistants serve one person in one conversation. They don’t know the hospital’s own protocols, can’t see across departments, and often can’t show where an answer came from.",
    ],
    flow: {
      title: "How an answer would be produced",
      intro: "A simplified view of the planned architecture. It will change as hospitals test it.",
      steps: [
        { name: "Hospital sources", text: "Protocols, guidelines and records stay under the hospital’s control." },
        { name: "Permission check", text: "Each person’s role decides what can be searched for them." },
        { name: "Retrieval", text: "The relevant passages are found first." },
        { name: "Language model", text: "An answer is written only from those passages." },
        { name: "Cited answer", text: "Every statement links to its source." },
      ],
      across: "Across every step: PHI protection, access control and an audit trail.",
    },
    decisionsTitle: "How it differs from an AI doctor assistant",
    decisions: [
      { title: "Grounded in the hospital’s own data", text: "Answers come from that hospital’s documents and protocols, not a model’s general knowledge." },
      { title: "Connects departments", text: "One layer for clinical, operational and administrative teams, not a tool for a single user." },
      { title: "A source for every answer", text: "If there is no source, the system should say so." },
      { title: "Privacy and audit from the start", text: "Data protection shapes the architecture now, while it is still cheap to change." },
    ],
    security: {
      title: "Modules we want to validate with hospitals",
      items: [
        { name: "Clinical knowledge", text: "A protocol assistant for staff." },
        { name: "Patient journey", text: "Support for discharge summaries and handovers." },
        { name: "Documentation", text: "Less repeated typing." },
        { name: "Operations", text: "Insight into beds, staff and resources." },
        { name: "Administration", text: "Billing and back-office workflows." },
      ],
      note: "This list is a starting point. Design partners will decide what comes first.",
    },
    next: {
      title: "Who we’re looking for",
      text: "Hospitals willing to test ideas on real workflows, clinicians willing to tell us what’s wrong with them, and investors who understand that healthcare takes patience.",
    },
    service: "healthcare-ai",
    cta: { title: "Become a design partner", text: "Help decide what a hospital operating system should do first.", label: "Join as a design partner", topic: "healthcare" },
  },
  {
    slug: "open-source-model-infrastructure",
    kind: "project",
    name: "Open-source video, image and audio models on AWS GPUs",
    seoTitle: "Open-Source AI Model Infrastructure on AWS GPUs",
    description:
      "Open-source video, image and audio models on AWS GPU infrastructure, and the levers that improve speed, throughput, quality and cost per output.",
    updated: "2026-12-10",
    short: "How much better can an existing model perform through infrastructure alone?",
    answer:
      "This project deploys open-source video, image and audio models on AWS GPU infrastructure and tunes everything around the model for performance. It asks one question: how much better can an existing open-source model perform through efficient infrastructure alone? The model’s weights are not changed. The work is in GPU usage, storage, caching, databases and orchestration.",
    role: "Infrastructure lead. I study how each model works, find where the default setup holds it back, and design the infrastructure that removes the limit.",
    credit: "The models are open source and built by their own research teams. I did not train or modify them.",
    challenge: [
      "Open-source models usually arrive with sample code that proves they run. It rarely shows how to run them well.",
      "A default deployment can leave a costly GPU waiting for a disk, load the same weights twice, or process one request at a time. The model then gets blamed for being slow.",
    ],
    flow: {
      title: "Where a request spends its time",
      intro: "Each stage is a place to measure, and a place where performance is won or lost.",
      steps: [
        { name: "Queue", text: "Jobs wait here during a spike instead of failing." },
        { name: "Cache", text: "Repeated work is answered without using the GPU." },
        { name: "Weights on NVMe", text: "Disk type and IOPS decide how fast a model is ready." },
        { name: "GPU", text: "Instance type, VRAM, batching and precision." },
        { name: "Output storage", text: "Finished assets saved without holding up the next job." },
      ],
      across: "Across every step: GPU utilisation, latency and cost per output.",
    },
    decisionsTitle: "The levers",
    decisions: [
      { title: "GPU choice and usage", text: "Instance type, VRAM, batching, precision and utilisation, tested together because each one changes the others." },
      { title: "Disk type and IOPS", text: "Model weights are large. Slow storage turns every start and scale-up into idle GPU time." },
      { title: "Caching", text: "Repeated inputs and intermediate results are kept, so the GPU works only on what is new." },
      { title: "Databases for jobs and assets", text: "Job state and output records are stored separately from the GPU worker, so a restart doesn’t lose them." },
      { title: "Orchestration and monitoring", text: "Every stage is timed. The slowest one gets attention first." },
    ],
    security: {
      title: "Securing self-hosted models",
      items: [
        { name: "Network isolation", text: "Model servers are not exposed to the public internet." },
        { name: "Access control", text: "Every caller is identified." },
        { name: "Secrets", text: "Keys are kept out of code and images." },
        { name: "Logging and monitoring", text: "Usage can be traced, and unusual activity noticed." },
      ],
    },
    stack: ["AWS GPU instances", "Open-source video, image and audio models"],
    next: {
      title: "Benchmarks",
      text: "Before-and-after numbers will be published in the lab, with the baseline, method and cost of each run. I’d rather publish late than publish a number nobody can repeat.",
    },
    service: "ai-infrastructure",
    cta: { title: "Find out what is limiting your models", text: "An infrastructure performance audit starts with your real workload.", label: "Start a similar project", topic: "project" },
  },
  {
    slug: "ai-security-in-practice",
    kind: "project",
    name: "AI security in practice",
    seoTitle: "AI Security in Practice: LLM Threats and Controls",
    description:
      "How Manjunath P secures AI systems: child-safety guardrails in Prajna, PHI-safe healthcare RAG and isolated model servers, mapped to the OWASP LLM Top 10.",
    updated: "2026-12-10",
    short: "The threats considered and controls chosen in a children’s app, a healthcare assistant and self-hosted models.",
    answer:
      "This page collects the AI security work Manjunath P has led across three systems: child-safety guardrails in Prajna, PHI-safe guardrails in a healthcare RAG assistant, and the controls around self-hosted AI models. Each threat is mapped to the OWASP Top 10 for LLM Applications (2025), with the control chosen for it.",
    role: "Security lead and architect. I identified the threats, chose the controls and set how they are monitored.",
    credit: "Application-level controls were implemented by the engineers on each project.",
    challenge: [
      "A language model can’t reliably tell an instruction from a piece of data. Anything it reads could change what it does, and anything it writes could be wrong or unsafe.",
      "The three systems have very different audiences: children, clinical staff and internal services. The same four threats apply to all of them, but the right control depends on who could be harmed.",
    ],
    decisionsTitle: "Principles behind the controls",
    decisions: [
      { title: "Assume the prompt will fail", text: "Instructions to a model are guidance, not a security boundary. Real limits sit outside the model." },
      { title: "Check access before retrieval", text: "A model can’t leak a document it never received." },
      { title: "Match the guardrail to the audience", text: "What is acceptable for an adult professional may be wrong for a six-year-old." },
      { title: "Log enough to investigate, and no more", text: "Logs should explain an incident without becoming a second copy of private data." },
    ],
    security: {
      title: "Threats and controls",
      items: [
        { name: "Prompt injection", text: "Retrieved and user-supplied text is treated as data, and the model’s permissions are kept small enough that a manipulated answer does little harm.", ref: "LLM01:2025 Prompt Injection" },
        { name: "Data leakage", text: "PHI-safe guardrails in the healthcare assistant; data minimisation for children’s photos in Prajna.", ref: "LLM02:2025 Sensitive Information Disclosure" },
        { name: "Unsafe output", text: "Child-safety guardrails in Prajna; cited answers in the healthcare assistant so staff can check the source.", ref: "LLM05:2025 Improper Output Handling and LLM09:2025 Misinformation" },
        { name: "Over-privileged access", text: "Network isolation, identified callers and separate secrets for self-hosted model servers.", ref: "LLM06:2025 Excessive Agency" },
      ],
    },
    links: [{ label: "OWASP Top 10 for LLM Applications", href: "https://genai.owasp.org/llm-top-10/" }],
    service: "ai-security",
    cta: { title: "Check your own AI system", text: "An AI security assessment gives you ranked risks and a control for each.", label: "Request an assessment", topic: "project" },
  },
  {
    slug: "security-automation-compliance",
    kind: "project",
    name: "Security automation and compliance",
    seoTitle: "Security Automation for ISO 27001, SOC 2 & PCI DSS",
    description:
      "Compliance-focused security automation across PCI DSS, ISO 27001, SOC 2 and GDPR: hardening, MFA, encryption, monitoring and a secure delivery pipeline.",
    updated: "2026-12-10",
    where: "Coincrowd and Itilite",
    short: "Controls for PCI DSS, ISO 27001, SOC 2 and GDPR, built into delivery and daily operations.",
    answer:
      "At Coincrowd and Itilite, Manjunath P led security automation that supported PCI DSS, ISO 27001, SOC 2 and GDPR requirements. The work covered operating system hardening, multi-factor authentication, encryption, activity monitoring and a secure software delivery workflow, so that controls ran as part of daily operations and not as a separate audit exercise.",
    role: "Security and infrastructure lead. I designed the controls, automated them and prepared systems for audit.",
    credit: "Product code was written by the companies’ own development teams.",
    challenge: [
      "Four standards ask for many of the same things in different words. Handled one at a time, they create four sets of evidence and four rounds of work.",
      "Manual controls also fade. A server hardened by hand is only hardened until the next change.",
    ],
    flow: {
      title: "The secure delivery workflow",
      intro: "Simplified. Client configurations and audit evidence are confidential.",
      steps: [
        { name: "Change", text: "Every change starts in version control." },
        { name: "GitHub Actions", text: "Builds and checks run automatically." },
        { name: "Harbor", text: "Container images are stored in a private registry." },
        { name: "ArgoCD", text: "Approved versions are deployed from Git." },
        { name: "Hardened servers", text: "Patched, monitored and protected." },
      ],
      across: "Across every step: MFA, encryption and activity monitoring.",
    },
    decisionsTitle: "One control, several standards",
    decisions: [
      { title: "Operating system hardening", text: "A standard baseline for servers, with SanerNow used for vulnerability and patch management." },
      { title: "Multi-factor authentication", text: "A second factor for access to systems that matter." },
      { title: "Encryption", text: "Data protected in storage and in transit." },
      { title: "Activity monitoring", text: "Wazuh and Trend Micro used to watch for suspicious activity and protect servers." },
    ],
    stack: ["GitHub Actions", "Harbor", "ArgoCD", "SanerNow", "Trend Micro", "Wazuh"],
    service: "security-compliance",
    cta: { title: "Preparing for an audit?", text: "Start with a readiness review that shows what to fix first.", label: "Start a similar project", topic: "project" },
  },
  {
    slug: "cloud-devops-platform-operations",
    kind: "project",
    name: "Cloud architecture and platform operations",
    seoTitle: "Cloud Architecture, DevOps & Platform Operations",
    description:
      "Managing 100+ servers across AWS, Azure and DigitalOcean, with CI/CD automation, 40% faster deployments at phData and 20% lower cloud costs at Itilite.",
    updated: "2026-12-10",
    where: "Itilite and phData",
    short: "100+ servers across three clouds, faster deployments and a smaller bill.",
    answer:
      "Manjunath P managed more than 100 servers across AWS, Azure and DigitalOcean at Itilite, and automated software delivery there and at phData. Reported outcomes include 40% faster deployments at phData and a 20% reduction in cloud costs at Itilite, using Docker, Kubernetes, Jenkins, GitLab and Ansible.",
    role: "Cloud and DevOps lead. I designed the architecture, automated delivery and operated the platforms.",
    credit: "Application code was written by each company’s development teams.",
    results: [
      { value: "100+", label: "servers managed at Itilite" },
      { value: "40%", label: "faster deployments at phData" },
      { value: "20%", label: "lower cloud costs at Itilite" },
    ],
    challenge: [
      "Running servers across three cloud providers means three consoles, three sets of permissions and three bills. Without shared automation, small differences build up until no two servers match.",
      "Manual deployments slow everyone down, and they fail most often when there is least time to fix them.",
    ],
    flow: {
      title: "From commit to a monitored service",
      intro: "The general pattern. Tools varied between the two companies.",
      steps: [
        { name: "Commit", text: "Code and configuration are reviewed together." },
        { name: "Pipeline", text: "Jenkins or GitLab builds, tests and packages." },
        { name: "Image", text: "Docker gives every environment the same build." },
        { name: "Deploy", text: "Kubernetes runs it; Ansible configures servers." },
        { name: "Operate", text: "Monitoring, patching and cost reviews." },
      ],
      across: "Across every step: access control, secrets and cost.",
    },
    decisionsTitle: "What made the difference",
    decisions: [
      { title: "Automate the release", text: "CI/CD pipelines replaced manual steps, which made deployments faster and easier to repeat." },
      { title: "Configure servers from code", text: "One definition applied everywhere, so a server can be rebuilt and not just repaired." },
      { title: "Treat cost as something to monitor", text: "Reviewing usage alongside performance showed where capacity was being paid for and not used." },
    ],
    stack: ["AWS", "Azure", "DigitalOcean", "Docker", "Kubernetes", "Jenkins", "GitLab CI/CD", "Ansible"],
    service: "cloud-devsecops",
    cta: { title: "Need a platform that runs quietly?", text: "We can design it, run it, or both.", label: "Start a similar project", topic: "project" },
  },
  {
    slug: "enterprise-data-platform-migration",
    kind: "project",
    name: "Enterprise data platform migration",
    seoTitle: "Oracle and SQL Server to Snowflake Migration",
    description:
      "Migrating 15+ TB from Oracle and SQL Server to Snowflake at phData: 99.9% data accuracy, zero-downtime cutover and 35% lower infrastructure cost.",
    updated: "2026-12-10",
    where: "phData",
    short: "15+ TB from Oracle and SQL Server to Snowflake, with no downtime at cutover.",
    answer:
      "At phData, Manjunath P worked on the migration of Oracle and SQL Server workloads to Snowflake using AWS DMS, Fivetran and Snowpipe. Reported outcomes were more than 15 TB migrated, 99.9% data accuracy, a zero-downtime cutover and a 35% reduction in infrastructure cost.",
    role: "Infrastructure and migration. I worked on the migration architecture, cutover planning, validation and cost.",
    credit: "Delivered as part of a phData project team. The client’s name is confidential.",
    results: [
      { value: "15+ TB", label: "of data migrated" },
      { value: "99.9%", label: "data accuracy" },
      { value: "Zero", label: "downtime at cutover" },
      { value: "35%", label: "lower infrastructure cost" },
    ],
    challenge: [
      "The business could not stop while its data moved. Oracle and SQL Server had to stay in use until the new platform was proven.",
      "Moving the data is the visible part. Proving that it arrived complete and correct is what lets a company switch off the old system.",
    ],
    flow: {
      title: "From source to target",
      intro: "Simplified source-to-target architecture.",
      steps: [
        { name: "Oracle and SQL Server", text: "Source systems stay live." },
        { name: "AWS DMS and Fivetran", text: "Existing data is copied and changes are kept in sync." },
        { name: "Snowpipe", text: "Files are loaded continuously as they arrive." },
        { name: "Snowflake", text: "The new data platform." },
        { name: "Validation and cutover", text: "Source and target are compared, then users switch." },
      ],
      across: "Across every step: access control, data validation and cost.",
    },
    decisionsTitle: "How downtime was avoided",
    decisions: [
      { title: "Run both systems side by side", text: "Continuous replication kept the target current while the source stayed in use." },
      { title: "Validate before the switch", text: "Accuracy was checked before cutover, when a problem could still be fixed calmly." },
      { title: "Make cutover a small step", text: "With data already in sync, the final change was a switch of connection, not a bulk move." },
    ],
    stack: ["Oracle", "SQL Server", "AWS DMS", "Fivetran", "Snowpipe", "Snowflake"],
    service: "cloud-devsecops",
    cta: { title: "Planning a migration?", text: "Start with the cutover plan. Everything else follows from it.", label: "Start a similar project", topic: "project" },
  },
  {
    slug: "healthcare-rag-assistant",
    kind: "project",
    name: "Healthcare RAG assistant",
    seoTitle: "Healthcare RAG Assistant: PHI-Safe Architecture",
    description:
      "A healthcare RAG assistant with cited answers from clinical documents and PHI-safe guardrails on Azure: 35% fewer hallucinations, 50% faster lookups.",
    updated: "2026-12-10",
    short: "Cited answers from clinical documents, with guardrails for patient data.",
    answer:
      "This healthcare assistant answers questions from clinical documents and cites its sources, using retrieval-augmented generation (RAG) on Azure OpenAI and Azure Cognitive Search. Manjunath P led its solution architecture, deployment and data-protection design. Reported outcomes were a 35% reduction in hallucinations and a 50% reduction in document lookup time.",
    role: "Solution architect. I was responsible for architecture, deployment and data-protection design.",
    credit: "Application code was written by the project’s developers.",
    results: [
      { value: "35%", label: "fewer hallucinations" },
      { value: "50%", label: "less time spent finding documents" },
    ],
    challenge: [
      "Clinical documents are long, and the right answer is often one paragraph inside them. A general chatbot will answer anyway, whether or not it has read that paragraph.",
      "In healthcare, a confident wrong answer is worse than none, and patient information can’t be allowed to leak into prompts, logs or replies.",
    ],
    flow: {
      title: "How a question becomes a cited answer",
      intro: "Simplified retrieval flow.",
      steps: [
        { name: "Clinical documents", text: "Prepared and indexed." },
        { name: "Azure Cognitive Search", text: "Finds the passages that match the question." },
        { name: "LangChain", text: "Assembles the question and passages." },
        { name: "Azure OpenAI", text: "Writes an answer from those passages." },
        { name: "Cited answer", text: "Shown with its sources." },
      ],
      across: "Across every step: PHI-safe guardrails.",
    },
    decisionsTitle: "Design choices",
    decisions: [
      { title: "Retrieve first, then write", text: "The model works from selected passages, which leaves less room to invent." },
      { title: "Show the source", text: "A citation turns “trust me” into something staff can check in seconds." },
      { title: "Protect patient data by design", text: "PHI-safe guardrails were part of the architecture, not a filter added at the end." },
    ],
    stack: ["Azure OpenAI", "Azure Cognitive Search", "LangChain"],
    next: {
      title: "Where this leads",
      text: "This work is the groundwork for the Healthcare OS, which applies the same ideas across a whole hospital.",
    },
    service: "healthcare-ai",
    cta: { title: "Considering AI for your hospital?", text: "Bring one workflow. We’ll tell you honestly whether AI should be in it.", label: "Start a conversation", topic: "healthcare" },
  },
];

export const studyPath = (s: Study) => (s.kind === "product" ? `/products/${s.slug}/` : `/work/${s.slug}/`);
export const PRODUCTS = STUDIES.filter((s) => s.kind === "product");
export const PROJECTS = STUDIES.filter((s) => s.kind === "project");
export const getStudy = (slug: string) => STUDIES.find((s) => s.slug === slug)!;

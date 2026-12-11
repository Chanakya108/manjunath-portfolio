// Who the site is about. Every page, the structured data and llms.txt read from here.
// Items marked CONFIRM came from public pages or the strategy document and need
// Manjunath's approval before launch.

export const COMPANY = {
  name: "XAVI AI",
  legalName: "XAVI AI TECH LLP",
  url: "https://www.xxavi.com/",
  description:
    "XAVI AI is a venture studio that builds its own software products and partners with founders and companies to design, build and ship theirs.",
  locality: "Belagavi",
  region: "Karnataka",
  country: "IN",
  sameAs: [
    "https://www.linkedin.com/company/xavi-ai/",
    "https://x.com/xavi_ai_tech",
    "https://www.instagram.com/xavi_ai_tech/",
  ],
};

export const SITE = {
  name: "Manjunath P",
  // CONFIRM: the name used on xxavi.com and LinkedIn.
  alternateName: "Manjunath Terdal",
  jobTitle: "Founder & CEO",
  role: `Founder & CEO, ${COMPANY.name}`,
  title: `Manjunath P | Founder & CEO, ${COMPANY.name} | AI Infrastructure`,
  description: `Manjunath P, Founder & CEO of ${COMPANY.name}: secure AI and cloud infrastructure, open-source model performance, compliance, and AI products like Prajna.`,
  // The last real change to the site's main content (YYYY-MM-DD).
  updated: "2026-12-11",
  email: "contact@xxavi.com",
  linkedin: "https://www.linkedin.com/in/manjunath-terdal/",
  // A calendar link (Cal.com, Calendly). Empty: founder calls go through the enquiry form.
  bookingUrl: "",
  // Certifications held, e.g. { name: "AWS Certified Solutions Architect", issuer: "AWS" }.
  // The section on the About page appears once there is at least one.
  certifications: [] as { name: string; issuer: string }[],
  headline: "Secure, high-performance AI infrastructure. Products built to be trusted.",
  intro: `I’m Manjunath P, Founder & CEO of ${COMPANY.name}. We help businesses run AI in production: designing the GPU and cloud infrastructure, securing it, keeping it compliant, and getting the best performance out of video, image, audio and language models. We also build our own products, starting with Prajna.`,
  knowsAbout: [
    "AI infrastructure",
    "GPU infrastructure",
    "Inference optimization",
    "Open-source AI models",
    "AI security",
    "LLM security",
    "AI governance",
    "Retrieval-augmented generation architecture",
    "Cloud architecture",
    "DevSecOps",
    "Platform engineering",
    "Zero trust",
    "ISO 27001",
    "SOC 2",
    "PCI DSS",
    "Product strategy",
    "Product-market fit",
  ],
};

export const NAV = [
  { label: "Products", href: "/products/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
];

// CONFIRM: all figures come from Manjunath's resume, via the strategy document.
export const OUTCOMES = [
  { value: "100+", label: "servers managed across AWS, Azure and DigitalOcean", where: "Itilite", href: "/work/cloud-devops-platform-operations/" },
  { value: "15+ TB", label: "moved from Oracle and SQL Server to Snowflake with zero downtime", where: "phData", href: "/work/enterprise-data-platform-migration/" },
  { value: "40%", label: "faster deployments through CI/CD automation", where: "phData", href: "/work/cloud-devops-platform-operations/" },
  { value: "20%", label: "lower cloud costs", where: "Itilite", href: "/work/cloud-devops-platform-operations/" },
];

export const APPROACH = [
  { name: "Research", text: "Understand the users, the market and the problem before choosing any technology." },
  { name: "Design", text: "Decide what gets built and draw the architecture it runs on." },
  { name: "Secure", text: "Set access, data protection and guardrails while the design can still change." },
  { name: "Deploy", text: "Ship through automated, repeatable pipelines." },
  { name: "Monitor", text: "Watch performance, cost and security in one place." },
  { name: "Improve", text: "Use what the numbers show to decide the next change." },
];

export interface Faq {
  q: string;
  a: string;
}

export const HOME_FAQS: Faq[] = [
  {
    q: "Who is Manjunath P?",
    a: "Manjunath P is the Founder & CEO of XAVI AI, a venture studio based in Belagavi, India. With 8.5+ years of experience in cloud architecture, DevSecOps, cybersecurity and compliance, Manjunath now works on AI: GPU infrastructure, AI security and model performance. Manjunath is also the founder of Prajna, an AI storybook app for children.",
  },
  {
    q: "What does Manjunath P do for clients?",
    a: "Manjunath P and XAVI AI design, secure and run the infrastructure that AI products depend on. The work covers AI infrastructure and model performance, AI security and governance, AI solution architecture, cloud and DevSecOps, security compliance, and product strategy.",
  },
  {
    q: "Does Manjunath P write the code?",
    a: "No. Manjunath P leads on what to build, how it is architected, how it is secured and how it runs. XAVI AI’s engineers write the code under that direction, supported by AI-assisted development.",
  },
  {
    q: "What is Prajna?",
    a: "Prajna is an AI storybook and creativity app for children aged 3 to 12, available on Google Play. It has illustrated stories with read-aloud narration in English and Indian languages, and turns a child’s drawing into a finished picture. It has no ads, and a parent controls the account.",
  },
  {
    q: "Can infrastructure alone improve an open-source AI model’s results?",
    a: "Often, yes. The model’s weights stay the same, but GPU choice, batching, precision, storage speed and caching decide how fast it responds, how many requests it handles and what each output costs. Freed-up time and memory can also be spent on higher-quality settings, such as more steps or higher resolution.",
  },
  {
    q: "Why did XAVI AI choose Belagavi?",
    a: "XAVI AI is based in Belagavi to help tier 2 cities grow and to give skilled local people serious technology work close to home. The economics are better too: land, office space and hiring quality talent all cost less than in a metro, so more of each budget goes into the product. The choice is inspired by Sridhar Vembu, the Zoho co-founder who showed that world-class software can be built outside the big cities.",
  },
  {
    q: "How do I start a project with XAVI AI?",
    a: "Send the enquiry form on the contact page with the business problem, the outcome you want and your timeline, or email contact@xxavi.com. For investment, partnership or Healthcare OS pilot conversations, choose that topic on the same form.",
  },
];

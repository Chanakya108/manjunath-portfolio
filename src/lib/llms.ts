import { COMPANY, HOME_FAQS, SITE } from "@/data/site";
import { ENGAGEMENTS, SERVICES } from "@/data/services";
import { STUDIES, studyPath } from "@/data/work";
import { getInsights } from "@/lib/insights";
import { abs } from "@/lib/schema";

// Plain-text versions of the site for AI assistants (llmstxt.org), built from the
// same data as the pages so the two can't disagree.

const intro = [
  `# ${SITE.name}, ${SITE.role}`,
  "",
  `> ${SITE.description}`,
  "",
  HOME_FAQS[0].a,
  "",
  HOME_FAQS[2].a.replace(/^No\. /, ""),
];
const contact = ["## Contact", "", `- Email: ${SITE.email}`, `- LinkedIn: ${SITE.linkedin}`, `- Company: ${COMPANY.url}`, `- Enquiries: ${abs("/contact/")}`, ""];

export async function llms() {
  return [
    ...intro,
    "",
    "## About",
    "",
    `- [About ${SITE.name}](${abs("/about/")}): background, role and approach`,
    "",
    "## Products and case studies",
    "",
    ...STUDIES.map((s) => `- [${s.name}](${abs(studyPath(s))}): ${s.short}${s.status ? ` Status: ${s.status.toLowerCase().replace("google play", "Google Play")}.` : ""}`),
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.short}`),
    "",
    "## Articles",
    "",
    ...(await getInsights()).map((p) => `- [${p.data.title}](${abs(`/insights/${p.id}/`)}): ${p.data.description}`),
    "",
    "## Optional",
    "",
    `- [Full text](${abs("/llms-full.txt")}): every service, case study and article in one file`,
    "",
    ...contact,
  ].join("\n");
}

export async function llmsFull() {
  const faqs = (items: { q: string; a: string }[]) => items.flatMap((f) => [`**${f.q}** ${f.a}`, ""]);
  return [
    ...intro,
    "",
    "# Services",
    "",
    ...SERVICES.flatMap((s) => [
      `## ${s.name}`, "", `URL: ${abs(`/services/${s.slug}/`)}`, "", s.answer, "",
      ...s.includes.map((i) => `- ${i.name}: ${i.text}`), "", `What you have at the end: ${s.outcome}`, "", ...faqs(s.faqs),
    ]),
    "## Ways to work together", "",
    ...ENGAGEMENTS.map((e) => `- ${e.name} (${e.format.toLowerCase()}): ${e.text}`), "",
    "# Products and case studies", "",
    ...STUDIES.flatMap((s) => [
      `## ${s.name}`, "", `URL: ${abs(studyPath(s))}`, ...(s.status ? [`Status: ${s.status}`] : []), "", s.answer, "",
      `Role: ${s.role}`, "", `Who built it: ${s.credit}`, "",
      ...(s.results ? [...s.results.map((r) => `- ${r.value} ${r.label}`), ""] : []),
      ...s.challenge.flatMap((c) => [c, ""]),
      ...(s.flow ? [`### ${s.flow.title}`, "", ...s.flow.steps.map((f, i) => `${i + 1}. ${f.name}: ${f.text}`), "", s.flow.across, ""] : []),
      `### ${s.decisionsTitle}`, "", ...s.decisions.map((d) => `- ${d.title}: ${d.text}`), "",
      ...(s.security ? [`### ${s.security.title}`, "", ...s.security.items.map((i) => `- ${i.name}: ${i.text}${i.ref ? ` (${i.ref})` : ""}`), ""] : []),
    ]),
    "# Articles", "",
    ...(await getInsights()).flatMap((p) => [`## ${p.data.title}`, "", `URL: ${abs(`/insights/${p.id}/`)}`, "", (p.body ?? "").replace(/^## /gm, "### "), ""]),
    "# Common questions", "", ...faqs(HOME_FAQS),
    ...contact,
  ].join("\n");
}

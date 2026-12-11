import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { STUDIES, studyPath } from "@/data/work";
import { getInsights } from "@/lib/insights";

/** Every page meant for search, with the date its content last changed. Never the build time. */
export async function sitePages() {
  const posts = (await getInsights()).filter((p) => !p.data.draft).map((p) => ({ path: `/insights/${p.id}/`, date: p.data.updated ?? p.data.published }));
  const main = ["/", "/about/", "/products/", "/services/", "/work/", "/insights/", "/lab/", "/contact/"];
  return [
    ...main.map((path) => ({ path, date: SITE.updated })),
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}/`, date: SITE.updated })),
    ...STUDIES.map((s) => ({ path: studyPath(s), date: s.updated })),
    ...posts,
  ];
}

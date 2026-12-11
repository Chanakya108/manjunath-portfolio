import rss from "@astrojs/rss";
import { SITE } from "@/data/site";
import { getInsights } from "@/lib/insights";

export const GET = async () =>
  rss({
    title: `${SITE.name}: Insights`,
    description: "Practical writing on AI infrastructure, AI security and product building.",
    site: import.meta.env.SITE,
    items: (await getInsights()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(`${p.data.published}T00:00:00+05:30`),
      link: `/insights/${p.id}/`,
    })),
  });

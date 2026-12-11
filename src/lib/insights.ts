import { getCollection } from "astro:content";

/** Published articles, newest first. Drafts show only in `astro dev`. */
export const getInsights = async () =>
  (await getCollection("insights", ({ data }) => import.meta.env.DEV || !data.draft)).sort((a, b) =>
    b.data.published.localeCompare(a.data.published),
  );

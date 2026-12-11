import { abs } from "@/lib/schema";

// Search engines and AI assistants (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
// Google-Extended and the rest) may all read the site, so one rule covers everyone.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`);

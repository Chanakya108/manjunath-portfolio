# Manjunath P: portfolio website

Static Astro site. No UI framework; the only browser JavaScript is the homepage layer diagram and the enquiry form.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then build to dist/
npm run preview  # serve the build
```

## Where to edit

| What | Where |
| --- | --- |
| Name, title, email, links, booking link, certifications, homepage figures and questions | `src/data/site.ts` |
| Services and ways to work together | `src/data/services.ts` |
| Products and case studies | `src/data/work.ts` |
| Homepage layer diagram | `src/data/layers.ts` |
| Articles (add a `.md` file; `draft: true` hides it from the build) | `src/content/insights/` |
| Domain and form endpoint | `.env` (copy `.env.example`) |

Page text, structured data, `sitemap.xml`, `llms.txt` and preview images are all built from these files.
When content really changes, update its `updated` date. The sitemap and structured data use it.

## Before launch

- [ ] Set `SITE_URL` in `.env`. Until then canonical URLs use a placeholder.
- [ ] Set `PUBLIC_FORM_ENDPOINT`, or keep the form opening the visitor's email app.
- [ ] Manjunath approves every figure, employer name and tool in `site.ts` and `work.ts` (search for `CONFIRM`).
- [ ] Manjunath reviews the "Who built it" line on each case study and both articles, which carry their byline.
- [ ] Add certifications and a booking link in `site.ts`, if there are any.
- [ ] After launch: submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and link to the site from LinkedIn and xxavi.com.

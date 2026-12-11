import type { APIRoute, GetStaticPaths } from "astro";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { STUDIES } from "@/data/work";
import { getInsights } from "@/lib/insights";

// Link preview images (1200 x 630), drawn once at build time.

export const getStaticPaths: GetStaticPaths = async () => [
  { params: { slug: "default" }, props: { title: SITE.headline } },
  ...SERVICES.map((s) => ({ params: { slug: `services/${s.slug}` }, props: { title: s.heading } })),
  ...STUDIES.map((s) => ({ params: { slug: `${s.kind === "product" ? "products" : "work"}/${s.slug}` }, props: { title: s.seoTitle } })),
  ...(await getInsights()).map((p) => ({ params: { slug: `insights/${p.id}` }, props: { title: p.data.title } })),
];

const root = process.cwd();
const font = (weight: 400 | 700) => readFile(join(root, `node_modules/@fontsource/archivo/files/archivo-latin-${weight}-normal.woff`));
const assets = Promise.all([font(400), font(700), readFile(join(root, "public/manjunath-p.jpg"), "base64")]);

const el = (type: string, style: object, children?: unknown, rest: object = {}) => ({ type, props: { style, children, ...rest } });

export const GET: APIRoute = async ({ props }) => {
  const [regular, bold, photo] = await assets;
  const title = props.title as string;
  const tree = el("div", { width: 1200, height: 630, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 76px", background: "#101d42", color: "#fff", fontFamily: "Archivo" }, [
    el("div", { display: "flex", fontSize: title.length > 60 ? 64 : 74, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.025em", maxWidth: 1020 }, title),
    el("div", { display: "flex", alignItems: "center" }, [
      el("img", { width: 104, height: 104, borderRadius: 52, border: "4px solid #ffb938", marginRight: 28 }, undefined, { src: `data:image/jpeg;base64,${photo}`, width: 104, height: 104 }),
      el("div", { display: "flex", flexDirection: "column" }, [
        el("div", { display: "flex", fontSize: 34, fontWeight: 700 }, SITE.name),
        el("div", { display: "flex", fontSize: 27, color: "#c3cee6", marginTop: 4 }, SITE.role),
      ]),
    ]),
  ]);
  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Archivo", data: regular, weight: 400 },
      { name: "Archivo", data: bold, weight: 700 },
    ],
  });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { "Content-Type": "image/png" } });
};

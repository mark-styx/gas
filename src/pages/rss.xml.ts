import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const projects = await getCollection("projects", ({ data }) => !data.draft);
  const reviews = await getCollection("reviews", ({ data }) => !data.draft);

  const items = [
    ...projects.map(p => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: `/projects/${p.id}`,
      categories: ["project", ...p.data.tags],
    })),
    ...reviews.map(r => ({
      title: r.data.title,
      pubDate: r.data.date,
      description: r.data.summary,
      link: `/reviews/${r.id}`,
      categories: ["review", r.data.category].filter(Boolean) as string[],
    })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);

  return rss({
    title: "Glue It & Screw It",
    description: "Honest woodworking projects, free plans, and tool reviews.",
    site: context.site!,
    items,
    customData: `<language>en-us</language>`,
  });
}

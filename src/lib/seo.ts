type SeoInput = { title: string; description: string; type?: "website" | "article"; noindex?: boolean };

/** Per-route head metadata. Share images are left to hosting unless a route has an absolute one. */
export function seo({ title, description, type = "website", noindex = false }: SeoInput) {
  const text = description.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  const short = text.length > 158 ? `${text.slice(0, 155).trimEnd()}…` : text;
  return {
    meta: [
      { title },
      { name: "description", content: short },
      { property: "og:title", content: title },
      { property: "og:description", content: short },
      { property: "og:type", content: type },
      { name: "twitter:card", content: "summary_large_image" },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
  };
}
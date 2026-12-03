import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, RevealImage } from "@/components/site/motion";
import { Band, PageHero } from "@/components/site/sections";
import { post } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => seo({ title: "Blog | Crius Group", description: "Articles and insights from Crius Group." }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <Page>
      <PageHero title="Blog" eyebrow="Crius Group" crumbs={["Blog"]} />
      <Band>
        <article className="group relative grid items-center gap-8 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <RevealImage image={post.image} className="aspect-[5/3] rounded-lg" />
          <div data-reveal="">
            <time dateTime={post.isoDate} className="text-sm text-muted-foreground">
              {post.date}
            </time>
            <h2 className="h-sub mt-3 max-w-xl">
              <Link to="/crams-powering-the-future-of-pharma-with-agile-innovation" className="after:absolute after:inset-0 group-hover:text-primary">
                {post.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
          </div>
        </article>
      </Band>
    </Page>
  );
}
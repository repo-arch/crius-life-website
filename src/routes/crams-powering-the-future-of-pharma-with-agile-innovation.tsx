import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { Band, BulletList, CtaBand, PageHero, Paragraphs } from "@/components/site/sections";
import { media, post } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/crams-powering-the-future-of-pharma-with-agile-innovation")({
  head: () => seo({ title: `${post.title} | Crius Group`, description: post.excerpt, type: "article" }),
  component: PostPage,
});

function PostPage() {
  return (
    <Page>
      <PageHero title={post.title} eyebrow={post.date} crumbs={[<Link to="/blog">Blog</Link>, "Article"]} image={post.image} />
      <Band>
        <div className="mx-auto max-w-3xl">
          <Paragraphs items={post.intro} className="text-lg" />
          {post.blocks.map((b) => (
            <section key={b.title} className="mt-12">
              <h2 className="h-sub" data-reveal="">
                {b.title}
              </h2>
              <BulletList items={b.bullets} />
            </section>
          ))}
          <Paragraphs items={[post.outro]} className="mt-12 text-lg" />
        </div>
      </Band>
      <CtaBand title="Take your brand to the next level!" image={media.pwu2} />
    </Page>
  );
}
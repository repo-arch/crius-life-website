import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { ProductCard } from "@/components/site/ProductCard";
import { Band, CtaBand, PageHero, Paragraphs, RouteError, RouteNotFound } from "@/components/site/sections";
import { ButtonLink } from "@/components/site/ui";
import { loadCategory } from "@/content/load";
import { categoryName, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/private-label/$category/")({
  loader: async ({ params }) => {
    const category = await loadCategory(params.category);
    if (!category) throw notFound();
    return category;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${categoryName(loaderData.slug)} | Private Label | Crius Group`,
          description: loaderData.intro[0] ?? loaderData.title,
        })
      : seo({ title: "Category not found | Crius Group", description: "This private label category does not exist.", noindex: true }),
  component: CategoryPage,
  notFoundComponent: () => <RouteNotFound title="Category not found" text="We couldn’t find that private label category." />,
  errorComponent: RouteError,
});

function CategoryPage() {
  const c = Route.useLoaderData();
  const name = categoryName(c.slug);
  return (
    <Page key={c.slug}>
      <PageHero
        title={c.title}
        eyebrow="Private Label"
        lede={c.intro[0] ?? ""}
        crumbs={[<Link to="/private-label">Private Label</Link>, name]}
      >
        <ButtonLink to="/home/contact-us" search={{ form: "partnership", subject: name }}>
          Enquire now
        </ButtonLink>
      </PageHero>

      {c.intro.length > 1 || c.hero ? (
        <Band>
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <Paragraphs items={c.intro.slice(1)} className="text-lg" />
            {c.hero ? (
              <img
                src={c.hero.src}
                alt=""
                width={c.hero.w}
                height={c.hero.h}
                decoding="async"
                data-reveal=""
                className="mx-auto w-full max-w-md"
              />
            ) : null}
          </div>
        </Band>
      ) : null}

      <Band tone="mist">
        <div className="space-y-16">
          {c.groups.map((g) => (
            <section key={g.label || "products"} aria-label={g.label || "Products"}>
              {g.label ? (
                <h2 className="eyebrow border-t border-border pt-6" data-reveal="">
                  {g.label}
                </h2>
              ) : null}
              {g.intro.length ? <Paragraphs items={g.intro} className="mt-5 max-w-3xl" /> : null}
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4" data-reveal-group="">
                {g.products.map((p) => (
                  <ProductCard key={`${p.category}-${p.slug}`} product={p} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Band>

      <CtaBand eyebrow="Partner with Crius Life Sciences" title={c.cta.title.length > 90 ? "Expand your product portfolio" : c.cta.title} text={c.cta.title.length > 90 ? `${c.cta.title} ${c.cta.text}` : c.cta.text} image={media.formulation1} label="Enquire now" />
    </Page>
  );
}
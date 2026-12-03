import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { ProductCard } from "@/components/site/ProductCard";
import { Band, BulletList, CtaBand, FeatureGrid, PageHero, Paragraphs, RouteError, RouteNotFound, SectionHeading } from "@/components/site/sections";
import { ButtonLink, Rich } from "@/components/site/ui";
import { loadCategory, loadProduct } from "@/content/load";
import { categoryName, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/private-label/$category/$product")({
  loader: async ({ params }) => {
    const [product, category] = await Promise.all([loadProduct(params.category, params.product), loadCategory(params.category)]);
    if (!product || !category) throw notFound();
    const related = category.groups
      .flatMap((g) => g.products)
      .filter((p) => p.slug !== product.slug)
      .slice(0, 4);
    return { product, related };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${loaderData.product.name} – ${loaderData.product.headline} | Crius Group`,
          description: loaderData.product.intro[0] ?? loaderData.product.headline,
        })
      : seo({ title: "Product not found | Crius Group", description: "This private label product does not exist.", noindex: true }),
  component: ProductPage,
  notFoundComponent: () => <RouteNotFound title="Product not found" text="We couldn’t find that private label product." />,
  errorComponent: RouteError,
});

function ProductPage() {
  const { product: p, related } = Route.useLoaderData();
  const category = categoryName(p.category);

  return (
    <Page key={`${p.category}-${p.slug}`}>
      <section className="tone-dark relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
        <div aria-hidden="true" className="bg-glow-hero absolute inset-0 -z-10 opacity-70" />
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <PageHeroCrumbs category={p.category} categoryLabel={category} name={p.name} />
            <p className="eyebrow mt-8" data-reveal="">
              {p.name}
            </p>
            <h1 className="display mt-4 max-w-2xl text-balance" data-reveal="" data-delay="0.05">
              {p.headline}
            </h1>
            {p.intro[0] ? (
              <p className="lede mt-6 max-w-2xl" data-reveal="" data-delay="0.15">
                <Rich text={p.intro[0]} />
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3" data-reveal="" data-delay="0.25">
              <ButtonLink to="/home/contact-us" search={{ form: "quote", subject: p.name }}>
                Enquire about {p.name}
              </ButtonLink>
              <ButtonLink to="/home/contact-us" search={{ form: "sample", subject: p.name }} variant="outline" arrow={false}>
                Request a sample
              </ButtonLink>
            </div>
          </div>
          {p.image ? (
            <div className="relative mx-auto w-full max-w-xs" data-reveal="" data-delay="0.2">
              <img
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.w}
                height={p.image.h}
                fetchPriority="high"
                decoding="async"
                data-parallax="-5"
                className="w-full drop-shadow-2xl"
              />
            </div>
          ) : null}
        </div>
      </section>

      {p.intro.length > 1 ? (
        <Band>
          <Paragraphs items={p.intro.slice(1)} className="max-w-3xl text-lg" />
        </Band>
      ) : null}

      {p.who.lead || p.who.bullets.length ? (
        <Band>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow={p.name} title="Who is it for?" />
            <div>
              {p.who.lead ? (
                <p className="text-lg leading-relaxed text-muted-foreground" data-reveal="">
                  <Rich text={p.who.lead} />
                </p>
              ) : null}
              {p.who.bullets.length ? <BulletList items={p.who.bullets} /> : null}
            </div>
          </div>
        </Band>
      ) : null}

      {p.helps.length ? (
        <Band tone="mist">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="Benefits" title="How it helps" />
            </div>
            <FeatureGrid items={p.helps} />
          </div>
        </Band>
      ) : null}

      {p.ingredients.length ? (
        <Band tone="dark">
          <SectionHeading eyebrow="Formulation" title="Key Ingredients & Benefits" />
          <dl className="mt-12 border-t border-border" data-reveal-group="">
            {p.ingredients.map((item, i) => (
              <div key={`${item.title}-${i}`} className="grid gap-2 border-b border-border py-5 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                <dt className="font-medium">
                  <Rich text={item.title} />
                </dt>
                <dd className="leading-relaxed text-muted-foreground">{item.text ? <Rich text={item.text} /> : null}</dd>
              </div>
            ))}
          </dl>
        </Band>
      ) : null}

      {p.why.length ? (
        <Band>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow={p.name} title="Why Choose This?" />
            <Paragraphs items={p.why} className="text-lg" />
          </div>
        </Band>
      ) : null}

      {related.length ? (
        <Band tone="mist">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={category} title="More in this range" />
            <div data-reveal="">
              <ButtonLink to="/private-label/$category" params={{ category: p.category }} variant="outline">
                View all
              </ButtonLink>
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4" data-reveal-group="">
            {related.map((r) => (
              <ProductCard key={`${r.category}-${r.slug}`} product={r} />
            ))}
          </ul>
        </Band>
      ) : null}

      <CtaBand
        eyebrow={p.partner?.title ?? "Partner with Crius Life Sciences"}
        title={`Bring ${p.name} to market under your brand`}
        {...(p.partner?.text ? { text: p.partner.text } : {})}
        image={media.formulation1}
        label="Enquire now"
      />
    </Page>
  );
}

function PageHeroCrumbs({ category, categoryLabel, name }: { category: string; categoryLabel: string; name: string }) {
  return (
    <nav aria-label="Breadcrumb" data-reveal="">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground [&_a:hover]:text-foreground">
        <li>
          <Link to="/" className="link-line">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/private-label" className="link-line">
            Private Label
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/private-label/$category" params={{ category }} className="link-line">
            {categoryLabel}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-foreground">{name}</li>
      </ol>
    </nav>
  );
}
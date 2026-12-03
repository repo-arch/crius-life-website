import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Page } from "@/components/site/motion";
import { Band, CtaBand, FaqList, FeatureGrid, PageHero, Paragraphs, RouteError, RouteNotFound, SectionHeading } from "@/components/site/sections";
import { ButtonLink } from "@/components/site/ui";
import { loadTechnology } from "@/content/load";
import { technologies } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/innovative-technologies/$slug")({
  loader: async ({ params }) => {
    const technology = await loadTechnology(params.slug);
    if (!technology) throw notFound();
    return technology;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${loaderData.title} – ${loaderData.tagline} | Crius Group`,
          description: loaderData.intro[0] ?? loaderData.tagline,
        })
      : seo({ title: "Technology not found | Crius Group", description: "This technology page does not exist.", noindex: true }),
  component: TechnologyPage,
  notFoundComponent: () => <RouteNotFound title="Technology not found" text="We couldn’t find that technology. Browse all of our innovative technologies instead." />,
  errorComponent: RouteError,
});

function TechnologyPage() {
  const t = Route.useLoaderData();
  const index = technologies.findIndex((x) => x.slug === t.slug);
  const prev = technologies[(index - 1 + technologies.length) % technologies.length];
  const next = technologies[(index + 1) % technologies.length];

  return (
    <Page key={t.slug}>
      <PageHero
        title={t.tagline}
        eyebrow={t.title}
        lede={t.intro[0] ?? ""}
        crumbs={[<Link to="/innovative-technologies">Innovative Technologies</Link>, t.title]}
        image={t.image}
      >
        <ButtonLink to="/home/contact-us" search={{ form: "sample", subject: t.title }}>
          Request a sample
        </ButtonLink>
      </PageHero>

      {t.intro.length > 1 ? (
        <Band>
          <Paragraphs items={t.intro.slice(1)} className="max-w-3xl text-lg" />
        </Band>
      ) : null}

      <Band>
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow={t.title} title="Advantages" />
          <FeatureGrid items={t.advantages} columns={3} />
        </div>
      </Band>

      {t.benefits.length ? (
        <Band tone="dark">
          <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
            <SectionHeading eyebrow="For the people who take it" title="Benefits for Consumers" />
            <FeatureGrid items={t.benefits} columns={3} />
          </div>
        </Band>
      ) : null}

      <FaqList faqs={t.faqs} />

      <Band>
        <nav aria-label="More technologies" className="grid gap-6 border-y border-border py-8 sm:grid-cols-2">
          {prev ? (
            <Link to="/innovative-technologies/$slug" params={{ slug: prev.slug }} className="group flex items-center gap-4">
              <ArrowLeft aria-hidden="true" className="size-5 text-muted-foreground transition-transform duration-500 group-hover:-translate-x-1 group-hover:text-primary" />
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Previous</span>
                <span className="h-sub block">{prev.title}</span>
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link to="/innovative-technologies/$slug" params={{ slug: next.slug }} className="group flex items-center justify-end gap-4 text-right">
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Next</span>
                <span className="h-sub block">{next.title}</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 text-muted-foreground transition-transform duration-500 group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ) : null}
        </nav>
      </Band>

      <CtaBand eyebrow={t.title} title={t.cta.title} text={t.cta.text} {...(t.image ? { image: t.image } : {})} />
    </Page>
  );
}
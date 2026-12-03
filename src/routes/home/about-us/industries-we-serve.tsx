import * as Tabs from "@radix-ui/react-tabs";
import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { Band, CtaBand, FeatureGrid, PageHero, Paragraphs, SectionHeading } from "@/components/site/sections";
import { Rich } from "@/components/site/ui";
import page from "@/content/pages/industries.json";
import { media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/industries-we-serve")({
  head: () =>
    seo({
      title: "Industries We Serve | Crius Group",
      description:
        "Crius delivers scientifically backed formulations for pharmaceuticals, nutraceuticals, functional foods and cosmeceuticals.",
    }),
  component: IndustriesPage,
});

function IndustriesPage() {
  const first = page.industries[0]?.name ?? "";
  return (
    <Page>
      <PageHero title="Industries We Serve" eyebrow="At Crius" lede={page.intro[1] ?? page.intro[0] ?? ""} crumbs={["About Us", "Industries We Serve"]} image={page.image} />

      <Band>
        <Paragraphs items={page.intro.slice(0, 1)} className="max-w-3xl text-lg" />
        <Tabs.Root defaultValue={first} className="mt-14">
          <Tabs.List aria-label="Industries" className="no-scrollbar flex gap-8 overflow-x-auto border-b border-border" data-reveal="">
            {page.industries.map((ind) => (
              <Tabs.Trigger
                key={ind.name}
                value={ind.name}
                className="relative -mb-px shrink-0 border-b-2 border-transparent pb-4 text-lg font-medium text-muted-foreground transition-colors hover:text-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
              >
                {ind.name}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {page.industries.map((ind) => (
            <Tabs.Content key={ind.name} value={ind.name} className="pt-12 outline-hidden data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-700">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="eyebrow">{ind.name}</p>
                  <h2 className="h-section mt-3 text-balance">{ind.subtitle}</h2>
                  <Paragraphs items={ind.body} className="mt-6" animate={false} />
                </div>
                {ind.image ? (
                  <img
                    src={ind.image.src}
                    alt={ind.image.alt}
                    width={ind.image.w}
                    height={ind.image.h}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/3] w-full rounded-lg object-cover"
                  />
                ) : null}
              </div>
              <h3 className="h-sub mt-16">Key Offerings</h3>
              <div className="mt-6">
                <FeatureGrid items={ind.offerings} columns={3} animate={false} />
              </div>
              <h3 className="h-sub mt-12">Why Crius?</h3>
              <div className="mt-6">
                <FeatureGrid items={ind.why} columns={3} animate={false} />
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </Band>

      <Band tone="mist">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title={page.partner.title} />
            <p className="mt-6 leading-relaxed text-muted-foreground" data-reveal="">
              <Rich text={page.partner.closing} />
            </p>
          </div>
          <FeatureGrid items={page.partner.items} />
        </div>
      </Band>

      <CtaBand title="Take your brand to the next level!" image={media.pwu2} />
    </Page>
  );
}
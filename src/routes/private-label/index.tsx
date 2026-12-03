import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Page } from "@/components/site/motion";
import { Band, CtaBand, FeatureGrid, PageHero, SectionHeading } from "@/components/site/sections";
import { categories, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/private-label/")({
  head: () =>
    seo({
      title: "Private Label | Market-Ready Products | Crius Group",
      description:
        "Market-ready private label products for diverse health goals: bone and joint health, women’s health, beauty, essential nutrients, cognition and more.",
    }),
  component: PrivateLabelPage,
});

const why = [
  { title: "Uncompromising Quality", text: "Adherence to GMP and global regulatory standards guarantees product safety and efficacy." },
  { title: "Advanced R&D Capabilities", text: "We stay at the forefront of innovation to develop cutting-edge solutions." },
  { title: "Custom Formulations", text: "Tailored product development to suit unique brand goals and consumer preferences." },
  { title: "Global Manufacturing Excellence", text: "State-of-the-art facilities ensure reliable supply and superior quality." },
  { title: "Speed to Market", text: "Our extensive library of market-ready formulas helps you launch faster and scale seamlessly." },
];

function PrivateLabelPage() {
  return (
    <Page>
      <PageHero
        title="Market-Ready Products for Diverse Health Goals"
        eyebrow="Private Label"
        lede="Our expertise in research, evidence-based validation, and formulation enables us to deliver targeted solutions for key health categories, allowing you to widen or refresh your product portfolio and launch innovative food supplements under your own brand."
        crumbs={["Private Label"]}
        image={media.privateLabel}
      />

      <Band>
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug} className="group relative" data-reveal="">
              <div className="aspect-square overflow-hidden rounded-lg bg-surface p-6">
                {c.hero ? (
                  <img
                    src={c.hero.src}
                    alt=""
                    width={c.hero.w}
                    height={c.hero.h}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="h-sub">
                    <Link to="/private-label/$category" params={{ category: c.slug }} className="after:absolute after:inset-0 group-hover:text-primary">
                      {c.name}
                    </Link>
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{c.blurb}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.count} products</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-16 max-w-3xl border-t border-border pt-8 text-xl leading-relaxed" data-reveal="">
          Whether you’re targeting specific therapeutic needs or enhancing general well-being, Crius provides products that are
          validated by science and crafted with care.
        </p>
      </Band>

      <Band tone="mist">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="At Crius Lifesciences" title="Why Choose Crius Lifesciences?" />
            <p className="mt-6 leading-relaxed text-muted-foreground" data-reveal="">
              We don’t just create supplements – we create opportunities for growth and success. Partner with us to bring your
              vision to life and redefine the future of wellness.
            </p>
          </div>
          <FeatureGrid items={why} />
        </div>
      </Band>

      <CtaBand
        title="Take your brand to the next level!"
        text="A seamless **end-to-end** production ecosystem allows us to offer **scalable, compliant, and high-quality** manufacturing solutions across various therapeutic categories."
        image={media.formulation1}
      />
    </Page>
  );
}
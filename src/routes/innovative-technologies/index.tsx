import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Page, RevealImage } from "@/components/site/motion";
import { Band, CtaBand, PageHero } from "@/components/site/sections";
import { media, technologies } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/innovative-technologies/")({
  head: () =>
    seo({
      title: "Innovative Technologies | Crius Group",
      description:
        "Advancing drug delivery for better health outcomes: liposomal technology, vege softgels, gummies, effervescent and mouth-melt sachets, and more.",
    }),
  component: TechnologiesPage,
});

function TechnologiesPage() {
  return (
    <Page>
      <PageHero
        title="Advancing Drug Delivery for Better Health Outcomes"
        eyebrow="Innovative Technologies"
        lede="With consumer preferences shifting towards convenience, effectiveness, and better-tasting supplements, pharmaceutical and nutraceutical companies are developing cutting-edge dosage technologies. These advancements enhance bioavailability, increase compliance, and improve overall patient experience."
        crumbs={["Innovative Technologies"]}
      />
      <Band>
        <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <li key={t.slug} className="group relative">
              {t.image ? (
                <RevealImage
                  image={t.image}
                  className="aspect-[5/3] rounded-lg bg-surface"
                  imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  priority={i === 0}
                />
              ) : null}
              <div data-reveal="">
                <p className="mt-5 text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="h-sub mt-1">
                  <Link to="/innovative-technologies/$slug" params={{ slug: t.slug }} className="after:absolute after:inset-0 group-hover:text-primary">
                    {t.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm font-medium text-primary">{t.tagline}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{t.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm">
                  Read more <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Band>
      <CtaBand
        title="Take your brand to the next level!"
        text="A seamless **end-to-end** production ecosystem allows us to offer **scalable, compliant, and high-quality** manufacturing solutions across various therapeutic categories."
        image={media.pwu2}
        label="Explore more"
      />
    </Page>
  );
}
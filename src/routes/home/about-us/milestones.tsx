import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { Band, CtaBand, PageHero } from "@/components/site/sections";
import { media, milestones } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/milestones")({
  head: () =>
    seo({
      title: "Milestones | Crius Group",
      description:
        "Crius Group milestones: Chimak Healthcare in 2005, Chiros Pharma in 2010, the nutraceutical plant in Baddi in 2017 and Welzo Research in 2023.",
    }),
  component: MilestonesPage,
});

function MilestonesPage() {
  return (
    <Page>
      <PageHero title="Milestones" eyebrow="About Crius" crumbs={["About Us", "Milestones"]} />
      <Band>
        <ol className="relative mx-auto max-w-4xl">
          <span aria-hidden="true" className="absolute bottom-0 left-[0.4375rem] top-0 w-px bg-border md:left-1/2" />
          {milestones.map((m, i) => (
            <li key={m.year} className="relative grid gap-6 pb-16 pl-10 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-3 size-[0.9375rem] rounded-full border-4 border-background bg-primary md:left-1/2 md:-translate-x-1/2" />
              <div className={i % 2 ? "md:order-last md:pl-4" : "md:pr-4 md:text-right"} data-reveal="">
                <p className="display tabular-nums text-primary">{m.year}</p>
                <p className="h-sub mt-3">{m.text}</p>
              </div>
              <div className={i % 2 ? "md:flex md:justify-end md:pr-4" : "md:pl-4"} data-reveal="" data-delay="0.1">
                <div className="flex h-32 w-52 items-center justify-center rounded-lg bg-frame p-5 ring-1 ring-border">
                  <img src={m.logo.src} alt={m.logo.alt} width={m.logo.w} height={m.logo.h} loading="lazy" className="max-h-full w-auto object-contain" />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Band>
      <CtaBand title="Take your brand to the next level!" image={media.pwu4} />
    </Page>
  );
}
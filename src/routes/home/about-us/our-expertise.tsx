import { createFileRoute } from "@tanstack/react-router";
import { Page, RevealImage, Split } from "@/components/site/motion";
import { Band, CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { Eyebrow } from "@/components/site/ui";
import { accreditations, media, stats } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/our-expertise")({
  head: () =>
    seo({
      title: "Our Expertise | Crius Group",
      description:
        "Crius Lifesciences advances healthcare innovation through Contract Research and Manufacturing Services, with end-to-end, regulatory-compliant solutions.",
    }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <Page>
      <PageHero
        title="Our Expertise"
        eyebrow="At Crius Lifesciences"
        lede="We are committed to advancing healthcare innovation through cutting-edge Contract Research and Manufacturing Services (CRAMS). As a global leader in pharmaceutical and nutraceutical development, we offer end-to-end solutions to bring high-quality, regulatory-compliant products to market."
        crumbs={["About Us", "Our Expertise"]}
        image={media.api}
      />

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title="Global Leader in Pharmaceutical Innovation & Manufacturing" />
            <p className="lede mt-6" data-reveal="">
              With over 20 years of expertise, a global presence in 35+ countries, and a portfolio of 1700+ formulations, we
              empower businesses with state-of-the-art R&D, world-class manufacturing, and strategic partnerships.
            </p>
            <p className="mt-10 flex items-baseline gap-4" data-reveal="">
              <span className="display tabular-nums text-primary">20</span>
              <span>
                <span className="block font-medium">Years Of Expertise</span>
                <span className="block text-sm text-muted-foreground">Since 2005</span>
              </span>
            </p>
          </div>
          <RevealImage image={media.cramsHome3} parallax={6} className="aspect-[5/3] rounded-lg" />
        </div>
      </Band>

      <Band tone="mist">
        <SectionHeading eyebrow="Compliance" title="Our Certifications & Approvals" />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" data-reveal-group="">
          {accreditations.map((a) => (
            <li key={a.label} className="flex flex-col items-center gap-4 rounded-lg bg-frame p-6 ring-1 ring-border">
              <img src={a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} loading="lazy" className="h-20 w-auto object-contain" />
              <span className="text-center text-sm font-medium">{a.label}</span>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="dark">
        <Eyebrow>Driving innovation</Eyebrow>
        <Split
          text="Driving innovation from concept to commercialization through cutting-edge Contract Research and Manufacturing Services, delivering quality, compliance, and custom solutions at scale."
          className="h-section mt-5 max-w-4xl text-balance"
        />
        <ul className="mt-14 grid grid-cols-2 border-t border-border lg:grid-cols-4" data-reveal-group="">
          {stats.map((s) => (
            <li key={s.label} className="border-b border-border py-8 pr-6 lg:border-b-0">
              <p className="display tabular-nums">
                <span data-counter={s.value}>{s.value.toLocaleString("en-US")}</span>
                <span className="text-primary">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </li>
          ))}
        </ul>
      </Band>

      <CtaBand title="Take your brand to the next level!" image={media.pwu2} />
    </Page>
  );
}
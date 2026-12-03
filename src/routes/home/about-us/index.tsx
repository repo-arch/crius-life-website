import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Page, RevealImage, Split } from "@/components/site/motion";
import { Band, CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { aboutLinks, leaders, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/")({
  head: () =>
    seo({
      title: "About Us | Crius Group",
      description:
        "Crius LifeSciences transforms ideas into high-quality health and wellness solutions through research, advanced manufacturing and regulatory excellence.",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Page>
      <PageHero
        title="About Us"
        eyebrow="At Crius LifeSciences"
        lede="We transform ideas into high-quality health and wellness solutions through cutting-edge research, advanced manufacturing, and regulatory excellence. With 19+ years of expertise and a presence in 35+ countries, we specialize in end-to-end product development for pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals."
        crumbs={["About Us"]}
        image={media.slide3}
      />

      <Band>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Vision</Eyebrow>
            <Split
              as="p"
              text="To be a global leader in innovative healthcare solutions, setting new benchmarks in product development, quality, and regulatory excellence."
              className="h-sub mt-5"
            />
            <p className="mt-5 leading-relaxed text-muted-foreground" data-reveal="">
              We aspire to transform the health and wellness industry by delivering cutting-edge formulations that improve lives,
              empower brands, and shape the future of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals
              worldwide.
            </p>
          </div>
          <div>
            <Eyebrow>Mission</Eyebrow>
            <Split
              as="p"
              text="Our mission is to deliver innovative, customized, and globally compliant formulations that empower brands to succeed in a competitive market."
              className="h-sub mt-5"
            />
            <p className="mt-5 leading-relaxed text-muted-foreground" data-reveal="">
              Through our commitment to quality, collaboration, and scientific integrity, we ensure a seamless journey from
              concept to commercialization—helping our partners create products that enhance lives worldwide.
            </p>
          </div>
        </div>
      </Band>

      <Band tone="mist">
        <SectionHeading eyebrow="Explore" title="More about Crius" />
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2" data-reveal-group="">
          {aboutLinks.map((item) => (
            <li key={item.to} className="border-t border-border">
              <Link to={item.to} className="group flex items-center justify-between gap-6 py-6 text-xl font-medium">
                <span className="transition-colors duration-300 group-hover:text-primary">{item.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-5 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="People" title="Our Leadership" />
          <div data-reveal="">
            <ButtonLink to="/home/about-us/our-leadership" variant="outline">
              Read their stories
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:max-w-4xl">
          {leaders.map((l) => (
            <li key={l.name}>
              <RevealImage image={l.image} className="aspect-[4/5] rounded-lg bg-surface" imgClassName="object-top" />
              <h3 className="h-sub mt-5">{l.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{l.role}</p>
            </li>
          ))}
        </ul>
      </Band>

      <CtaBand
        eyebrow="Contact Us Today!"
        title="Experience innovation, quality, and a seamless product journey"
        text="Partner with Crius LifeSciences and experience innovation, quality, and a seamless product journey from concept to commercialization. Let us help you succeed in the competitive landscape of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals."
        image={media.business}
      />
    </Page>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { Page, RevealImage, Split } from "@/components/site/motion";
import { Band, BulletList, CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { ButtonAnchor, ButtonLink, Eyebrow, Rich } from "@/components/site/ui";
import { company, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () =>
    seo({
      title: "Careers | Crius Group",
      description:
        "Discover your next breakthrough career at Crius: a community of innovators dedicated to pharmaceuticals, nutraceuticals and healthcare solutions.",
    }),
  component: CareersPage,
});

const reasons = [
  "**Real Innovation, Real Purpose:** We don't just talk about innovation; we live it. Our teams are empowered to challenge the status quo and develop solutions that can literally save and improve lives.",
  "**Growth That Goes Beyond a Title:** When we say we invest in our people, we mean it. Our commitment to your professional development isn't a one-time training session—it's a continuous journey of learning, mentorship, and personal advancement.",
  "**A Truly Collaborative Ecosystem** Here, your ideas matter. Whether you're just starting your career or you're a seasoned expert, your perspective is valuable. We break down hierarchical barriers and create spaces where collaboration thrives.",
];

const domains = [
  "Research & Development",
  "Regulatory & Compliance",
  "Quality Assurance",
  "Manufacturing & Operations",
  "Sales & Marketing",
  "Supply Chain & Logistics",
  "Corporate & Support Functions",
];

function CareersPage() {
  return (
    <Page>
      <PageHero
        title="Discover Your Next Breakthrough Career at Crius"
        eyebrow="Careers"
        lede="Imagine being part of a team that’s not just changing an industry, but transforming lives. At Crius, that’s exactly what we do every single day."
        crumbs={["Careers"]}
        image={media.careers4}
      >
        <ButtonLink to="/vacancy">Browse our current openings</ButtonLink>
      </PageHero>

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our Mission is More Than Work" title="It’s a Calling" />
            <p className="lede mt-6" data-reveal="">
              We’re not just another healthcare company. We’re a community of innovators, thinkers, and changemakers dedicated
              to pushing the boundaries of what’s possible in pharmaceuticals, nutraceuticals, and healthcare solutions.
            </p>
          </div>
          <RevealImage image={media.careers5} parallax={6} className="aspect-[5/3] rounded-lg" />
        </div>
      </Band>

      <Band tone="mist">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Why Professionals Choose Crius" title="Our culture isn’t about corporate buzzwords—it’s about genuine human connection and meaningful impact" />
            <RevealImage image={media.careers3} parallax={6} className="mt-10 aspect-[5/3] rounded-lg" />
          </div>
          <BulletList items={reasons} />
        </div>
      </Band>

      <Band>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Where Can You Make Your Mark?" title="We have exciting opportunities across multiple domains" />
            <RevealImage image={media.careers1} parallax={6} className="mt-10 aspect-[5/3] rounded-lg" />
          </div>
          <BulletList items={domains} />
        </div>
      </Band>

      <Band tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>More Than a Job</Eyebrow>
            <Split text="A Place to Belong" className="h-section mt-4" />
            <p className="lede mt-6" data-reveal="">
              At Crius, diversity isn’t just a checkbox. We cultivate an inclusive environment where different backgrounds,
              perspectives, and experiences are not just welcomed—they’re celebrated. Our global reach means you’ll be working
              on projects that have real-world impact across multiple markets.
            </p>
          </div>
          <div>
            <Eyebrow>Your Next Chapter Starts Here</Eyebrow>
            <p className="lede mt-6" data-reveal="">
              Are you driven by more than just a paycheck? Do you want to be part of something larger than yourself? We want to
              hear from you.
            </p>
            <p className="mt-8 text-sm text-muted-foreground" data-reveal="">
              Interested professionals can reach us at
            </p>
            <div className="mt-3 flex flex-wrap gap-3" data-reveal="">
              <ButtonAnchor href={`mailto:${company.emails.careers}`}>{company.emails.careers}</ButtonAnchor>
              <ButtonLink to="/vacancy" variant="outline">
                Current openings
              </ButtonLink>
            </div>
            <p className="mt-10 text-lg" data-reveal="">
              <Rich text="**Crius:** Where Passion Meets Purpose" />
            </p>
          </div>
        </div>
      </Band>

      <CtaBand
        eyebrow="Partner with Crius LifeSciences"
        title="Experience innovation, quality, and a seamless product journey"
        text="Experience innovation, quality, and a seamless product journey from concept to commercialization. Let us help you succeed in the competitive landscape of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals."
        image={media.pwu1}
        label="Explore more"
      />
    </Page>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { Film } from "@/components/home/HomeSections";
import { Page } from "@/components/site/motion";
import { CtaBand, PageHero, SectionList } from "@/components/site/sections";
import page from "@/content/pages/who-we-are.json";
import { media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/who-we-are")({
  head: () =>
    seo({
      title: "Who We Are | Crius Group",
      description:
        "What sets Crius LifeSciences apart: end-to-end solutions spanning the entire product development journey, from concept to commercialization.",
    }),
  component: WhoWeArePage,
});

function WhoWeArePage() {
  const [intro, ...rest] = page.sections;
  return (
    <Page>
      <PageHero
        title={intro?.title ?? "Who We Are"}
        eyebrow="Who we are"
        lede={intro?.body[0] ?? ""}
        crumbs={["About Us", "Who We Are"]}
      />
      <Film />
      <SectionList sections={rest.slice(1)} />
      <CtaBand
        eyebrow="Contact Us Today!"
        title="A seamless product journey from concept to commercialization"
        text="Partner with Crius LifeSciences and experience innovation, quality, and a seamless product journey from concept to commercialization. Let us help you succeed in the competitive landscape of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals."
        image={media.business}
      />
    </Page>
  );
}
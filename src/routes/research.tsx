import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { CtaBand, PageHero, SectionList } from "@/components/site/sections";
import page from "@/content/pages/research.json";
import { media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/research")({
  head: () =>
    seo({
      title: "Research Capabilities | Crius Group",
      description:
        "Research and innovation at Crius LifeSciences: formulation development, analytical and bioactive research, clinical support and regulatory compliance.",
    }),
  component: ResearchPage,
});

function ResearchPage() {
  const [intro, ...rest] = page.sections;
  return (
    <Page>
      <PageHero
        title={intro?.title ?? "Research"}
        eyebrow="Research"
        lede={intro?.body[0] ?? ""}
        crumbs={["Research"]}
        image={media.imgit}
      />
      <SectionList sections={rest} />
      <CtaBand
        eyebrow="Partner with Crius"
        title="Where Research Meets Excellence"
        text="Partner with Crius LifeSciences and experience innovation, quality, and a seamless product journey from concept to commercialization. Let us help you succeed in the competitive landscape of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals."
        image={media.pwu4}
        label="Explore more"
      />
    </Page>
  );
}
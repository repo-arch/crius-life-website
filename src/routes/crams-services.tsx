import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { CtaBand, PageHero, SectionList } from "@/components/site/sections";
import { ButtonLink } from "@/components/site/ui";
import page from "@/content/pages/crams.json";
import { media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/crams-services")({
  head: () =>
    seo({
      title: "CRAMS Services | Contract Research and Manufacturing | Crius Group",
      description:
        "Accelerate drug development with end-to-end research, formulation, and production solutions—cost-effective, compliant, and scalable.",
    }),
  component: CramsPage,
});

function CramsPage() {
  return (
    <Page>
      <PageHero
        title="CRAMS Services"
        eyebrow="Contract Research and Manufacturing Services"
        lede="Accelerate drug development with end-to-end research, formulation, and production solutions—cost-effective, compliant, and scalable."
        crumbs={["CRAMS Services"]}
        image={media.cramsHome2}
      >
        <ButtonLink to="/home/contact-us" search={{ form: "expert" }}>
          Connect with an expert
        </ButtonLink>
      </PageHero>
      <SectionList sections={page.sections} />
      <CtaBand
        title="Take your brand to the next level!"
        text="A seamless **end-to-end** production ecosystem allows us to offer **scalable, compliant, and high-quality** manufacturing solutions across various therapeutic categories."
        image={media.pwu2}
        label="Explore more"
      />
    </Page>
  );
}
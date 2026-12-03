import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import {
  Accreditations,
  Clients,
  Companies,
  Film,
  FunctionalNutrition,
  GlobalReach,
  Message,
  PrivateLabel,
  Stats,
} from "@/components/home/HomeSections";
import { Process } from "@/components/home/Process";
import { TechShowcase } from "@/components/home/TechShowcase";
import { Page } from "@/components/site/motion";
import { CtaBand } from "@/components/site/sections";
import { company, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "Crius Group | Contract Research and Manufacturing Services",
      description:
        "From concept to commercialization: contract research and manufacturing for pharmaceuticals, nutraceuticals, functional foods and cosmeceuticals.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: company.name,
          address: company.address,
          email: company.emails.exports,
          telephone: company.phones[0],
          sameAs: company.social.map((s) => s.href),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Page>
      <Hero />
      <Stats />
      <TechShowcase />
      <Process />
      <Film />
      <Companies />
      <Message />
      <Accreditations />
      <GlobalReach />
      <PrivateLabel />
      <FunctionalNutrition />
      <Clients />
      <CtaBand
        title="Take your brand to the next level!"
        text="A seamless **end-to-end** production ecosystem allows us to offer **scalable, compliant, and high-quality** manufacturing solutions across various therapeutic categories."
        image={media.pwu2}
      />
    </Page>
  );
}
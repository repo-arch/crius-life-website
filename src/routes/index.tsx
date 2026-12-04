import { createFileRoute } from "@tanstack/react-router";
import { CriusHomepage } from "@/components/home/CriusHomepage";
import "@/components/home/crius-home.css";
import { company } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "Crius Lifesciences | Contract Research and Manufacturing Services",
      description: "Explore Crius Lifesciences: innovative technologies, research, manufacturing, private label and the Crius Group of Companies.",
    }),
    scripts: [{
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
    }],
  }),
  component: CriusHomepage,
});

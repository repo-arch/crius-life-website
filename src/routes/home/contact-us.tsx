import { createFileRoute } from "@tanstack/react-router";
import { ContactForms } from "@/components/site/ContactForms";
import { Page } from "@/components/site/motion";
import { Band, FaqList, PageHero, SectionHeading } from "@/components/site/sections";
import { MissingAsset } from "@/components/site/ui";
import faqs from "@/content/pages/contact-faqs.json";
import { company, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/contact-us")({
  validateSearch: (search: Record<string, unknown>): { form?: string; subject?: string } => {
    const form = search["form"];
    const subject = search["subject"];
    return {
      ...(typeof form === "string" ? { form: form.slice(0, 24) } : {}),
      ...(typeof subject === "string" ? { subject: subject.slice(0, 80) } : {}),
    };
  },
  head: () =>
    seo({
      title: "Contact Us | Crius Group",
      description:
        "Get in touch with Crius Life Sciences: request a quote, a sample, a private-label partnership or speak with an expert.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { form, subject } = Route.useSearch();
  return (
    <Page>
      <PageHero
        title="Contact Us"
        eyebrow="At Crius LifeSciences"
        lede="We go beyond traditional contract manufacturing by providing end-to-end solutions that span the entire product development journey. With over 19 years of experience, a presence in over 35 countries, and a proven track record of 1,700+ successful formulations, we are your trusted partner for innovation, quality, and regulatory excellence."
        crumbs={["Contact Us"]}
        image={media.rd}
      />

      <Band>
        <SectionHeading eyebrow="Enquiries" title="Tell us what you need" className="mb-12" />
        <div data-reveal="">
          <ContactForms key={form ?? "touch"} initialForm={form ?? "touch"} subject={subject} />
        </div>
        {form === "catalogue" ? (
          <MissingAsset
            className="mt-12"
            label="The product catalogue file is not available on the current site (it sits behind a form). Supply the PDF to offer a direct download here."
          />
        ) : null}
      </Band>

      <Band tone="dark">
        <div className="grid gap-12 lg:grid-cols-3">
          <div data-reveal="">
            <p className="eyebrow">Address</p>
            <address className="mt-4 max-w-xs text-lg not-italic leading-relaxed">{company.address}</address>
          </div>
          <div data-reveal="">
            <p className="eyebrow">Phone</p>
            <ul className="mt-4 space-y-1 text-lg">
              {company.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="link-line">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="">
            <p className="eyebrow">Email</p>
            <ul className="mt-4 space-y-1 text-lg">
              <li>
                <a href={`mailto:${company.emails.domestic}`} className="link-line">
                  {company.emails.domestic}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.emails.exports}`} className="link-line">
                  {company.emails.exports}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Band>

      <FaqList faqs={faqs.faqs} title="General Business Development FAQs" />
    </Page>
  );
}
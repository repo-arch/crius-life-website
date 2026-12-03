import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/site/motion";
import { Band, PageHero } from "@/components/site/sections";
import { ButtonAnchor } from "@/components/site/ui";
import { company, vacancies } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/vacancy")({
  head: () =>
    seo({
      title: "Vacancy | Current Openings | Crius Group",
      description: "Current openings at Crius Group, with the experience and qualifications required for each role.",
    }),
  component: VacancyPage,
});

function VacancyPage() {
  return (
    <Page>
      <PageHero
        title="Vacancy"
        eyebrow="Careers"
        lede="Current openings as listed on the Crius site. Applications open in your email app, addressed to our careers team."
        crumbs={[<Link to="/careers">Careers</Link>, "Vacancy"]}
      />
      <Band>
        <ul className="border-t border-border" data-reveal-group="">
          {vacancies.map((v) => (
            <li key={v.department} className="grid gap-6 border-b border-border py-8 md:grid-cols-[1.1fr_1.6fr_auto] md:items-center md:gap-10">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Department</p>
                <h2 className="h-sub mt-1">{v.department}</h2>
              </div>
              <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
                <dt className="text-muted-foreground">No. of vacancy</dt>
                <dd>{v.openings}</dd>
                <dt className="text-muted-foreground">Experience</dt>
                <dd>{v.experience}</dd>
                <dt className="text-muted-foreground">Qualification</dt>
                <dd>{v.qualification}</dd>
              </dl>
              <ButtonAnchor
                href={`mailto:${company.emails.careers}?subject=${encodeURIComponent(`Application: ${v.department}`)}`}
                variant="outline"
                aria-label={`Apply for ${v.department} by email`}
              >
                Apply now
              </ButtonAnchor>
            </li>
          ))}
        </ul>
      </Band>
    </Page>
  );
}
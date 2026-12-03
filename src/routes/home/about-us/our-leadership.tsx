import { createFileRoute } from "@tanstack/react-router";
import { Page, RevealImage, Split } from "@/components/site/motion";
import { Band, CtaBand, PageHero } from "@/components/site/sections";
import { MissingAsset } from "@/components/site/ui";
import { leaders, media } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/our-leadership")({
  head: () =>
    seo({
      title: "Our Leadership | Crius Group",
      description:
        "Meet the founders of Crius Group: Mr. Venkata Subbarao Chinni, Founder & Managing Director, and Dr. Rajani Chinni, Founder & Head of Medical Affairs.",
    }),
  component: LeadershipPage,
});

function LeadershipPage() {
  return (
    <Page>
      <PageHero title="Our Leadership" eyebrow="About Crius" crumbs={["About Us", "Our Leadership"]} />
      {leaders.map((l, i) => (
        <Band key={l.name} tone={i % 2 ? "mist" : "light"}>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div className={i % 2 ? "lg:order-last" : undefined}>
              <RevealImage image={l.image} className="aspect-[4/5] rounded-lg bg-surface lg:sticky lg:top-28" imgClassName="object-top" />
            </div>
            <div>
              <Split text={l.name} className="h-section" />
              <p className="mt-2 text-primary" data-reveal="">
                {l.role}
              </p>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground" data-reveal-group="">
                {l.bio.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              {l.name.startsWith("Dr. Rajani") ? (
                <MissingAsset
                  className="mt-10"
                  label="The current site embeds a video of Dr. Rajani Chinni, but the video file no longer loads from its source. Supply the original video to show it here."
                />
              ) : null}
            </div>
          </div>
        </Band>
      ))}
      <CtaBand title="Take your brand to the next level!" image={media.pwu1} />
    </Page>
  );
}
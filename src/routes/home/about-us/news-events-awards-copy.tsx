import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Page, RevealImage } from "@/components/site/motion";
import { Band, CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { media, post } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/home/about-us/news-events-awards-copy")({
  head: () =>
    seo({
      title: "News, Events & Awards | Crius Group",
      description: "News, events, awards and recognition from Crius Group.",
    }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <Page>
      <PageHero title="News, Events & Awards" eyebrow="Crius Group" crumbs={["News, Events & Awards"]} />

      <Band>
        <SectionHeading eyebrow="Latest" title="News" />
        <article className="group relative mt-12 grid items-center gap-8 border-t border-border pt-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <RevealImage image={post.image} className="aspect-[5/3] rounded-lg" imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
          <div data-reveal="">
            <time dateTime={post.isoDate} className="text-sm text-muted-foreground">
              {post.date}
            </time>
            <h3 className="h-sub mt-3 max-w-xl">
              <Link to="/crams-powering-the-future-of-pharma-with-agile-innovation" className="after:absolute after:inset-0 group-hover:text-primary">
                {post.title}
              </Link>
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
          </div>
        </article>
      </Band>

      <Band tone="mist">
        <SectionHeading eyebrow="Calendar" title="Events" />
        <p className="mt-8 border-t border-border pt-6 text-lg" data-reveal="">
          <Link to="/crams-powering-the-future-of-pharma-with-agile-innovation" className="link-line font-medium">
            {post.title}
          </Link>
        </p>
      </Band>

      <Band>
        <SectionHeading eyebrow="Recognition" title="Awards & Recognition" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {media.awards.map((award) => (
            <li key={award.src}>
              <Dialog.Root>
                <Dialog.Trigger className="group block w-full text-left" aria-label={`Enlarge: ${award.alt}`}>
                  <RevealImage image={award} className="aspect-[4/3] rounded-lg bg-surface ring-1 ring-border" imgClassName="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-[60] bg-charcoal/90" />
                  <Dialog.Content className="fixed inset-0 z-[61] flex items-center justify-center p-4 outline-hidden md:p-12" aria-describedby={undefined} data-lenis-prevent="">
                    <Dialog.Title className="sr-only">{award.alt}</Dialog.Title>
                    <img src={award.src} alt={award.alt} width={award.w} height={award.h} className="max-h-full w-auto rounded-lg object-contain" />
                    <Dialog.Close className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-on-charcoal px-4 py-2 text-sm text-charcoal">
                      <X aria-hidden="true" className="size-4" /> Close
                    </Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </li>
          ))}
        </ul>
      </Band>

      <CtaBand title="Take your brand to the next level!" image={media.pwu4} />
    </Page>
  );
}
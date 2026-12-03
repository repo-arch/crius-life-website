import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { media } from "@/content/site";
import type { Faq, Img, Item, Section } from "@/content/types";
import { cn } from "@/lib/utils";
import { RevealImage, Split } from "./motion";
import { ButtonLink, Eyebrow, Rich } from "./ui";

export function PageHero({
  title,
  eyebrow,
  lede,
  crumbs = [],
  image,
  children,
}: {
  title: string;
  eyebrow?: string;
  lede?: string;
  crumbs?: ReactNode[];
  image?: Img | null;
  children?: ReactNode;
}) {
  return (
    <section className="tone-dark relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
      <img
        src={media.markC.src}
        alt=""
        width={51}
        height={50}
        aria-hidden="true"
        data-parallax="14"
        className="pointer-events-none absolute -right-24 top-10 -z-10 w-[26rem] opacity-[0.07] md:w-[34rem]"
      />
      <div className={cn("shell grid items-end gap-12", image ? "lg:grid-cols-[1.05fr_0.95fr]" : undefined)}>
        <div>
          <nav aria-label="Breadcrumb" data-reveal="">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="link-line hover:text-foreground">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb, i) => (
                <Fragment key={i}>
                  <li aria-hidden="true">/</li>
                  <li className={i === crumbs.length - 1 ? "text-foreground" : "[&_a]:link-line [&_a:hover]:text-foreground"}>{crumb}</li>
                </Fragment>
              ))}
            </ol>
          </nav>
          {eyebrow ? <Eyebrow className="mt-8">{eyebrow}</Eyebrow> : null}
          <Split as="h1" text={title} className={cn("display max-w-3xl text-balance", eyebrow ? "mt-4" : "mt-8")} />
          {lede ? (
            <p className="lede mt-6 max-w-2xl" data-reveal="" data-delay="0.15">
              <Rich text={lede} />
            </p>
          ) : null}
          {children ? (
            <div className="mt-8 flex flex-wrap gap-3" data-reveal="" data-delay="0.25">
              {children}
            </div>
          ) : null}
        </div>
        {image ? <RevealImage image={image} priority parallax={6} className="aspect-[5/3] rounded-lg" delay={0.2} /> : null}
      </div>
    </section>
  );
}

export function Band({ tone = "light", className, children, id }: { tone?: "light" | "mist" | "dark"; className?: string; children: ReactNode; id?: string }) {
  return (
    <section
      id={id}
      className={cn("py-20 md:py-28", tone === "dark" ? "tone-dark" : tone === "mist" ? "tone-mist" : "bg-background", className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function Paragraphs({ items, className, animate = true }: { items: string[]; className?: string; animate?: boolean }) {
  return (
    <div className={cn("space-y-5 leading-relaxed text-muted-foreground", className)} {...(animate ? { "data-reveal-group": "" } : {})}>
      {items.map((p, i) => (
        <p key={i}>
          <Rich text={p} />
        </p>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 border-t border-border" data-reveal-group="">
      {items.map((b, i) => (
        <li key={i} className="flex gap-4 border-b border-border py-4 leading-relaxed">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <Rich text={b} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered, hairline-divided feature rows: editorial rather than card-like. */
export function FeatureGrid({ items, columns = 2, animate = true }: { items: Item[]; columns?: 2 | 3; animate?: boolean }) {
  return (
    <ol className={cn("grid gap-x-12", columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2")} {...(animate ? { "data-reveal-group": "" } : {})}>
      {items.map((item, i) => (
        <li key={`${item.title}-${i}`} className="group border-t border-border py-7">
          <div className="flex gap-5">
            <span className="pt-1 text-xs font-medium tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-lg font-medium leading-snug">
                <Rich text={item.title} />
              </h3>
              {item.text ? (
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  <Rich text={item.text} />
                </p>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SectionHeading({ eyebrow, title, className }: { eyebrow?: string; title: string; className?: string }) {
  return (
    <div className={className}>
      {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
      <Split text={title} className="h-section max-w-2xl text-balance" />
    </div>
  );
}

const toneCycle = ["light", "mist", "light", "dark"] as const;

/** Renders the structured sections extracted from a source page, alternating section tones. */
export function SectionList({ sections, startTone = 0 }: { sections: Section[]; startTone?: number }) {
  return (
    <>
      {sections.map((s, i) => {
        const tone = toneCycle[(i + startTone) % toneCycle.length] ?? "light";
        if (s.kind === "features") {
          return (
            <Band key={s.title} tone={tone}>
              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <SectionHeading eyebrow={s.eyebrow} title={s.title} />
                  {s.body.length ? <Paragraphs items={s.body} className="mt-6" /> : null}
                </div>
                <FeatureGrid items={s.items} columns={2} />
              </div>
            </Band>
          );
        }
        return (
          <Band key={s.title} tone={tone}>
            <div className={cn("grid gap-10 lg:gap-16", s.image ? "items-center lg:grid-cols-2" : "lg:grid-cols-[0.8fr_1.2fr]")}>
              <div className={s.image ? undefined : "lg:sticky lg:top-28 lg:self-start"}>
                <SectionHeading eyebrow={s.eyebrow} title={s.title} />
                {s.image ? (
                  <>
                    <Paragraphs items={s.body} className="mt-6" />
                    {s.bullets.length ? <BulletList items={s.bullets} /> : null}
                  </>
                ) : null}
              </div>
              {s.image ? (
                <RevealImage image={s.image} parallax={6} className="aspect-[5/3] rounded-lg" />
              ) : (
                <div>
                  <Paragraphs items={s.body} className="text-lg" />
                  {s.bullets.length ? <BulletList items={s.bullets} /> : null}
                </div>
              )}
            </div>
          </Band>
        );
      })}
    </>
  );
}

export function FaqList({ faqs, title = "FAQs" }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <Band tone="mist">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading eyebrow="Questions" title={title} />
        <Accordion type="single" collapsible className="border-t border-border" data-reveal="">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-medium md:text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Band>
  );
}

/** Closing call to action. Leads to the contact page; no enquiry is sent from here. */
export function CtaBand({
  eyebrow = "Partner with us",
  title,
  text,
  image = media.pwu2,
  label = "Contact us",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  image?: Img;
  label?: string;
}) {
  return (
    <section className="tone-dark overflow-hidden">
      <div className="shell grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Split text={title} className="h-section mt-4 max-w-xl text-balance" />
          {text ? (
            <p className="lede mt-6 max-w-xl" data-reveal="">
              <Rich text={text} />
            </p>
          ) : null}
          <div className="mt-9" data-reveal="">
            <ButtonLink to="/home/contact-us">{label}</ButtonLink>
          </div>
        </div>
        <RevealImage image={image} parallax={7} className="aspect-[7/4] rounded-lg" />
      </div>
    </section>
  );
}

export function RouteNotFound({ title = "Page not found", text = "The page you’re looking for doesn’t exist or has been moved." }: { title?: string; text?: string }) {
  return (
    <main id="content" className="tone-dark flex min-h-[80svh] items-center pt-28">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1 className="display mt-4">{title}</h1>
        <p className="lede mt-5 max-w-xl">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/">Go home</ButtonLink>
          <ButtonLink to="/private-label" variant="outline">
            Private label
          </ButtonLink>
          <ButtonLink to="/innovative-technologies" variant="outline">
            Technologies
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return (
    <main id="content" className="tone-dark flex min-h-[80svh] items-center pt-28">
      <div className="shell">
        <h1 className="display">This page didn’t load</h1>
        <p className="lede mt-5 max-w-xl">Something went wrong on our end. You can try again or head back home.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <ButtonLink to="/" variant="outline">
            Go home
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
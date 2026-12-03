import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { RevealImage, Split } from "@/components/site/motion";
import { Band, SectionHeading } from "@/components/site/sections";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import {
  accreditations,
  categories,
  chairmanMessage,
  companies,
  company,
  leaders,
  media,
  regions,
  stats,
} from "@/content/site";

export function Stats() {
  return (
    <Band>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <Eyebrow>Driving innovation</Eyebrow>
          <Split
            text="From concept to commercialization through cutting-edge Contract Research and Manufacturing Services, delivering quality, compliance, and custom solutions at scale."
            className="h-section mt-5 text-balance"
          />
        </div>
        <ul className="grid grid-cols-2 self-end border-t border-border" data-reveal-group="">
          {stats.map((s) => (
            <li key={s.label} className="border-b border-border py-7 odd:pr-6 even:border-l even:pl-6">
              <p className="display tabular-nums">
                <span data-counter={s.value}>{s.value.toLocaleString("en-US")}</span>
                <span className="text-primary">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

/** Crius's own "Who we are" film. The player loads only when the visitor asks for it. */
export function Film() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="tone-dark pb-20 pt-20 md:pb-28 md:pt-28" aria-labelledby="film-heading">
      <div className="shell mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <Split text="From Concept to Commercialization – Working Together" className="h-section mt-4 max-w-2xl text-balance" />
          <span id="film-heading" className="sr-only">
            Crius – Who we are, video
          </span>
        </div>
        <p className="max-w-md leading-relaxed text-muted-foreground" data-reveal="">
          We’re proud of our state-of-the-art infrastructure, spanning research, manufacturing, and packaging capabilities,
          allowing us to offer a robust and reliable service to clients globally.
        </p>
      </div>
      <div className="relative mx-auto aspect-video w-full max-w-[110rem] overflow-hidden bg-charcoal-raised" data-expand="">
        {playing ? (
          <iframe
            title="Crius – Who we are"
            src={`https://www.youtube-nocookie.com/embed/${company.videoId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <>
            <img
              src={media.videoPoster.src}
              alt=""
              width={media.videoPoster.w}
              height={media.videoPoster.h}
              loading="lazy"
              decoding="async"
              data-parallax="5"
              className="absolute inset-0 size-full scale-110 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-charcoal/35" />
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex items-center justify-center focus-visible:outline-hidden"
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-on-charcoal md:size-24">
                <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
              </span>
              <span className="sr-only">Play the video “Crius – Who we are” (loads from YouTube)</span>
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export function Companies() {
  return (
    <Band>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="The group" title="Crius Group of Companies" />
        <div data-reveal="">
          <ButtonLink to="/home/about-us/milestones" variant="outline">
            Milestones
          </ButtonLink>
        </div>
      </div>
      <ul className="mt-14">
        {companies.map((c) => (
          <li key={c.name} className="grid items-center gap-8 border-t border-border py-10 last:border-b md:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr_22rem] lg:gap-14">
            <div data-reveal="">
              <div className="flex h-28 w-44 items-center justify-center rounded-lg bg-frame p-4 ring-1 ring-border">
                <img src={c.logo.src} alt={c.logo.alt} width={c.logo.w} height={c.logo.h} loading="lazy" className="max-h-full w-auto object-contain" />
              </div>
            </div>
            <div data-reveal="">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Since {c.since}</p>
              <h3 className="h-sub mt-2">{c.name}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{c.summary}</p>
              {c.points.length ? (
                <ul className="mt-4 max-w-xl space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <RevealImage image={c.photo} parallax={6} className="hidden aspect-[5/3] rounded-lg lg:block" />
          </li>
        ))}
      </ul>
    </Band>
  );
}

export function Message() {
  const founder = leaders[0];
  if (!founder) return null;
  return (
    <section className="tone-dark overflow-hidden">
      <div className="shell grid items-end gap-10 pt-20 md:pt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative order-last mx-auto w-full max-w-sm lg:order-none lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[18%] rounded-t-lg bg-charcoal-raised" />
          <img
            src={founder.image.src}
            alt={founder.image.alt}
            width={founder.image.w}
            height={founder.image.h}
            loading="lazy"
            decoding="async"
            className="relative w-full"
            data-reveal=""
          />
        </div>
        <div className="pb-20 md:pb-28">
          <Eyebrow>Leadership</Eyebrow>
          <blockquote className="mt-6">
            <Split as="p" text={`“${chairmanMessage.quote}”`} className="h-section text-balance" />
            <p className="lede mt-7 max-w-2xl" data-reveal="">
              {chairmanMessage.text}
            </p>
            <footer className="mt-8" data-reveal="">
              <p className="font-medium">{founder.name}</p>
              <p className="text-sm text-muted-foreground">{founder.role}</p>
            </footer>
          </blockquote>
          <div className="mt-9" data-reveal="">
            <ButtonLink to="/home/about-us/our-leadership" variant="outline">
              Our leadership
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Accreditations() {
  return (
    <Band tone="mist">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Accreditations" title="Strict International Standards" />
          <p className="lede mt-6" data-reveal="">
            Our products meet the criteria of the strict international standards, guaranteeing the highest level of confidence
            when it comes to products integrity and patient safety.
          </p>
          <div className="mt-8" data-reveal="">
            <ButtonLink to="/home/about-us/our-expertise" variant="outline">
              Our expertise
            </ButtonLink>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3" data-reveal-group="">
          {accreditations.map((a) => (
            <li key={a.label} className="flex flex-col items-center gap-4 rounded-lg bg-frame p-6 ring-1 ring-border">
              <img src={a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} loading="lazy" className="h-24 w-auto object-contain" />
              <span className="text-center text-sm font-medium">{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

export function GlobalReach() {
  return (
    <Band id="reach" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Global Reach" title="A truly global player in health and wellness" />
          <p className="lede mt-6" data-reveal="">
            Our products are enjoyed by customers across USA, Europe, Middle East, Latin America, South East Asia, and Africa,
            making us a truly global player in the health and wellness market.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2" data-reveal-group="">
            {regions.map((r) => (
              <li key={r} className="rounded-full border border-border px-4 py-1.5 text-sm">
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-9" data-reveal="">
            <ButtonLink to="/home/contact-us">Connect with us</ButtonLink>
          </div>
        </div>
        <div data-reveal="">
          <img
            src={media.worldMap.src}
            alt={media.worldMap.alt}
            width={media.worldMap.w}
            height={media.worldMap.h}
            loading="lazy"
            decoding="async"
            data-parallax="-4"
            className="w-full mix-blend-multiply"
          />
        </div>
      </div>
      <ul className="mt-14 grid grid-cols-5 gap-x-4 gap-y-6 border-t border-border pt-10 sm:grid-cols-6 md:grid-cols-10" data-reveal-group="" aria-label="Markets shown on the current Crius site">
        {media.flags.map((f) => (
          <li key={f.name} className="flex flex-col items-center gap-2 text-center">
            <img src={f.image.src} alt="" width={f.image.w} height={f.image.h} loading="lazy" className="h-7 w-auto rounded-sm ring-1 ring-border" />
            <span className="text-[0.6875rem] leading-tight text-muted-foreground">{f.name}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}

export function PrivateLabel() {
  const packs = media.showcase.filter((img, i, all) => all.findIndex((x) => x.src === img.src) === i);
  return (
    <section className="tone-dark overflow-hidden py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Private label</Eyebrow>
          <Split text="Your One-Stop Private Label Solution" className="h-section mt-4 text-balance" />
        </div>
        <div>
          <p className="lede" data-reveal="">
            At Crius Lifesciences, we empower brands to deliver exceptional nutritional supplements that promote health,
            well-being, and a better quality of life. As a trusted partner in product development, delivery, and supply, we
            offer end-to-end solutions to help you launch innovative products faster, with superior quality and efficacy.
          </p>
          <div className="mt-8" data-reveal="">
            <ButtonLink to="/private-label">Explore private label</ButtonLink>
          </div>
        </div>
      </div>

      <div className="mt-16 overflow-hidden" aria-hidden="true">
        <div className="flex w-max items-end gap-6 pl-shell md:gap-10" data-drift="28">
          {packs.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt=""
              width={img.w}
              height={img.h}
              loading="lazy"
              decoding="async"
              className="h-56 w-auto shrink-0 md:h-80"
            />
          ))}
        </div>
      </div>

      <div className="shell mt-16">
        <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3" data-reveal-group="">
          {categories.map((c) => (
            <li key={c.slug} className="border-t border-border">
              <Link
                to="/private-label/$category"
                params={{ category: c.slug }}
                className="group flex items-start justify-between gap-6 py-6"
              >
                <span>
                  <span className="block text-lg font-medium transition-colors duration-300 group-hover:text-primary">{c.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{c.blurb}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FunctionalNutrition() {
  return (
    <Band>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading eyebrow="Functional Nutrition" title="What makes Crius Life Sciences your preferred destination for private label." />
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground" data-reveal-group="">
          <p>
            Functional nutrition is at the core of our product development philosophy. Unlike conventional approaches, it
            focuses on addressing the root causes of health concerns by considering individual biochemistry, lifestyle, and
            genetics.
          </p>
          <p>
            By understanding how nutrients impact cellular functions, immunity, digestion, inflammation, and overall health, we
            create personalized solutions that go beyond treating symptoms. Our goal is to empower consumers with nutrition
            that works for their unique needs, enabling a healthier, more vibrant life.
          </p>
        </div>
      </div>
    </Band>
  );
}

export function Clients() {
  return (
    <Band tone="mist">
      <SectionHeading eyebrow="Trusted by" title="Our Clients" />
      <ul className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-border ring-1 ring-border sm:grid-cols-4 lg:grid-cols-6" data-reveal="">
        {media.clients.map((logo, i) => (
          <li key={logo.src} className="flex aspect-[3/2] items-center justify-center bg-frame p-5">
            <img
              src={logo.src}
              alt={`Client logo ${i + 1}`}
              width={logo.w}
              height={logo.h}
              loading="lazy"
              className="max-h-full w-auto object-contain opacity-80 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </Band>
  );
}
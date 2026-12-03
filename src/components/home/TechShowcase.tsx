import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { gsap, motionEnabled, Split } from "@/components/site/motion";
import { pauseScroll, resumeScroll } from "@/components/site/SmoothScroll";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { technologies } from "@/content/site";

/**
 * Desktop with motion: the section pins and vertical scroll drives the track sideways.
 * Phones, tablets and reduced motion: the same track is a native swipeable, snap-scrolling row.
 */
export function TechShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    const row = track.current;
    if (!el || !row || !motionEnabled()) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const distance = () => Math.max(0, row.scrollWidth - window.innerWidth);
      const tween = gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Keyboard users: bring a focused panel into view by scrolling the page to its position.
      const onFocus = (event: FocusEvent) => {
        const st = tween.scrollTrigger;
        const panel = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-panel]");
        if (!st || !panel || distance() === 0) return;
        const centred = panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2;
        const progress = Math.min(1, Math.max(0, centred / distance()));
        pauseScroll();
        window.scrollTo({ top: st.start + progress * (st.end - st.start) });
        resumeScroll();
      };
      row.addEventListener("focusin", onFocus);
      return () => row.removeEventListener("focusin", onFocus);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="tone-dark overflow-hidden" aria-labelledby="tech-heading">
      <div className="flex flex-col justify-center py-20 lg:h-screen lg:min-h-[44rem] lg:py-0">
        <div className="shell flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Innovative Technologies</Eyebrow>
            <Split text="Advancing Drug Delivery for Better Health Outcomes" className="h-section mt-4 max-w-2xl text-balance" />
            <span id="tech-heading" className="sr-only">
              Innovative Technologies
            </span>
          </div>
          <div data-reveal="">
            <ButtonLink to="/innovative-technologies" variant="outline">
              All technologies
            </ButtonLink>
          </div>
        </div>

        <div
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Technologies, scroll sideways to see all twelve"
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pl-shell pr-[clamp(1.25rem,4vw,3rem)] pb-2 scroll-pl-5 motion-safe:lg:w-max motion-safe:lg:snap-none motion-safe:lg:overflow-visible motion-safe:lg:pr-[12vw] lg:gap-8"
        >
          {technologies.map((t, i) => (
            <article
              key={t.slug}
              data-panel=""
              className="group relative w-[80vw] shrink-0 snap-start sm:w-[26rem] lg:w-[30rem]"
            >
              <div className="relative aspect-[5/3] overflow-hidden rounded-lg bg-charcoal-raised">
                {t.image ? (
                  <img
                    src={t.image.src}
                    alt={t.image.alt}
                    width={t.image.w}
                    height={t.image.h}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-border pt-5">
                <h3 className="h-sub">
                  <Link
                    to="/innovative-technologies/$slug"
                    params={{ slug: t.slug }}
                    className="after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-ring"
                  >
                    {t.title}
                  </Link>
                </h3>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} / {technologies.length}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-primary">{t.tagline}</p>
              <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-foreground">
                Read more
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </article>
          ))}
        </div>

        <div className="shell mt-10 hidden motion-safe:lg:block" aria-hidden="true">
          <span className="block h-px w-full bg-border">
            <span ref={bar} className="block h-px origin-left scale-x-0 bg-primary" />
          </span>
        </div>
      </div>
    </section>
  );
}
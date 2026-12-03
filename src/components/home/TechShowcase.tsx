import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motionEnabled, Split } from "@/components/site/motion";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { technologies } from "@/content/site";

/** Native horizontal carousel; vertical document scrolling is never pinned. */
export function TechShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      const value = max > 0 ? Math.min(1, Math.max(0, row.scrollLeft / max)) : 1;
      setProgress(value);
      if (bar.current) bar.current.style.transform = `scaleX(${value})`;
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); row.removeEventListener("scroll", update); };
  }, []);
  const move = (direction: number) => {
    const row = track.current;
    const panel = row?.querySelector<HTMLElement>("[data-panel]");
    if (!row || !panel) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 20;
    row.scrollBy({ left: direction * (panel.offsetWidth + gap), behavior: motionEnabled() ? "smooth" : "auto" });
  };

  return (
    <section ref={section} className="tone-dark overflow-hidden" aria-labelledby="tech-heading">
      <div className="flex flex-col justify-center py-20 lg:py-28">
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
          aria-label="Technologies, scroll sideways or use the navigation buttons"
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pl-shell pr-[clamp(1.25rem,4vw,3rem)] pb-2 scroll-pl-5 lg:pr-[12vw] lg:gap-8"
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

        <div className="shell mt-10"><div className="mb-5 flex justify-end gap-3"><button type="button" aria-label="Previous technology" disabled={progress < 0.005} onClick={() => move(-1)} className="rounded-full border border-border p-3 transition-colors hover:bg-primary hover:text-charcoal disabled:opacity-30"><ChevronLeft /></button><button type="button" aria-label="Next technology" disabled={progress > 0.995} onClick={() => move(1)} className="rounded-full border border-border p-3 transition-colors hover:bg-primary hover:text-charcoal disabled:opacity-30"><ChevronRight /></button></div>
          <span className="block h-px w-full bg-border">
            <span ref={bar} className="block h-px origin-left scale-x-0 bg-primary" />
          </span>
        </div>
      </div>
    </section>
  );
}
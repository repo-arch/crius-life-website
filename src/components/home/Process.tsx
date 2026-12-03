import { useEffect, useRef, useState } from "react";
import { Split } from "@/components/site/motion";
import { Eyebrow } from "@/components/site/ui";
import { whyUs } from "@/content/site";
import { cn } from "@/lib/utils";

/** Development to delivery: the image on the left follows whichever step is being read. */
export function Process() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = steps.current.indexOf(entry.target as HTMLLIElement);
          if (i >= 0) setActive(i);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tone-mist py-20 md:py-28">
      <div className="shell">
        <div className="max-w-3xl">
          <Eyebrow>Why Us</Eyebrow>
          <Split text="A strategic partner, from development to delivery" className="h-section mt-4 text-balance" />
          <p className="lede mt-6" data-reveal="">
            With Crius, you gain a strategic partner committed to quality, innovation, and consumer well-being, ensuring success in
            the competitive pharmaceutical, nutraceutical, functional food, and cosmeceutical markets.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[5/4] overflow-hidden rounded-lg bg-surface" data-reveal="">
              {whyUs.map((step, i) => (
                <img
                  key={step.title}
                  src={step.image.src}
                  alt={step.image.alt}
                  width={step.image.w}
                  height={step.image.h}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-[opacity,transform,filter] duration-[900ms] ease-out motion-reduce:transition-none",
                    i === active ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-sm",
                  )}
                />
              ))}
              <span className="absolute bottom-5 left-5 rounded-full bg-background/90 px-3 py-1 text-xs tabular-nums text-foreground">
                {String(active + 1).padStart(2, "0")} / {String(whyUs.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <ol>
            {whyUs.map((step, i) => (
              <li
                key={step.title}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                className="border-t border-border py-10 last:border-b lg:flex lg:min-h-[46vh] lg:flex-col lg:justify-center"
              >
                <div data-reveal="">
                  <span className={cn("text-xs font-medium tabular-nums transition-colors duration-500", i === active ? "text-primary" : "text-muted-foreground")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="h-sub mt-3">{step.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{step.text}</p>
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.w}
                    height={step.image.h}
                    loading="lazy"
                    decoding="async"
                    className="mt-6 aspect-[5/3] w-full rounded-lg object-cover lg:hidden"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
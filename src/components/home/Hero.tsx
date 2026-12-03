import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap, motionEnabled } from "@/components/site/motion";
import { ButtonLink } from "@/components/site/ui";
import { heroSlides, techImage } from "@/content/site";
import { cn } from "@/lib/utils";

const INTERVAL = 6500;

// Three depth layers; each holds one image per slide and cross-fades between them.
const layers = [
  { box: "left-[8%] top-[10%] w-[78%] aspect-[5/3] z-20", depth: 14, parallax: 6 },
  { box: "left-0 bottom-[4%] w-[44%] aspect-[5/3] z-30", depth: 30, parallax: -10 },
  { box: "right-0 top-0 w-[36%] aspect-[5/3] z-10", depth: -22, parallax: 16 },
] as const;

const fade = "transition-[opacity,transform,filter] duration-[1100ms] ease-out motion-reduce:transition-none";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const slide = heroSlides[index] ?? heroSlides[0];

  // Autoplay is decided after mount: it never starts for visitors who prefer reduced motion.
  useEffect(() => {
    setPlaying(motionEnabled());
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [playing, index]);

  // Pointer-driven depth on the image layers (mouse only).
  useEffect(() => {
    const el = stage.current;
    if (!el || !motionEnabled() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ctx = gsap.context(() => {
      const movers = gsap.utils.toArray<HTMLElement>("[data-depth]", el).map((node) => ({
        depth: Number(node.dataset["depth"] ?? 0),
        x: gsap.quickTo(node, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(node, "y", { duration: 0.9, ease: "power3.out" }),
      }));
      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => {
          m.x(nx * m.depth);
          m.y(ny * m.depth);
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="tone-dark relative isolate overflow-hidden" aria-roledescription="carousel" aria-label="Crius highlights">
      <div aria-hidden="true" className="bg-glow-hero absolute inset-0 -z-10" />
      <div className="shell grid min-h-[100svh] items-center gap-12 pb-24 pt-32 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:pb-28 lg:pt-36">
        <div>
          <p className="eyebrow flex items-center gap-3" data-reveal="">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            Crius Group
          </p>

          <div className="mt-6 grid" aria-live={playing ? "off" : "polite"}>
            {heroSlides.map((s, i) => {
              const active = i === index;
              return (
                <div
                  key={s.title}
                  aria-hidden={!active}
                  className={cn("col-start-1 row-start-1", fade, active ? "opacity-100 blur-0" : "pointer-events-none translate-y-3 opacity-0 blur-sm")}
                >
                  <p className="text-sm font-medium text-primary">{s.kicker}</p>
                  {i === 0 ? (
                    <h1 className="display mt-3 max-w-xl text-balance">{s.title}</h1>
                  ) : (
                    <p className="display mt-3 max-w-xl text-balance">{s.title}</p>
                  )}
                  <p className="lede mt-6 max-w-lg">{s.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4" data-reveal="" data-delay="0.2">
            <ButtonLink to={slide.to}>{slide.cta}</ButtonLink>
            <ButtonLink to="/home/about-us" variant="outline" arrow={false}>
              About Crius
            </ButtonLink>
          </div>

          <div className="mt-14 flex items-center gap-5" data-reveal="" data-delay="0.3">
            <div className="flex items-center gap-2" role="group" aria-label="Choose a highlight">
              {heroSlides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Show highlight ${i + 1} of ${heroSlides.length}: ${s.kicker}`}
                  aria-current={i === index}
                  onClick={() => {
                    setIndex(i);
                    setPlaying(false);
                  }}
                  className="group flex h-8 items-center"
                >
                  <span className={cn("relative block h-0.5 overflow-hidden rounded-full bg-foreground/25 transition-[width] duration-500", i === index ? "w-14" : "w-7 group-hover:w-10")}>
                    <span
                      key={`${index}-${playing}`}
                      className={cn("absolute inset-0 origin-left bg-primary", i === index ? "scale-x-100" : "scale-x-0")}
                      style={i === index && playing ? { animation: `hero-progress ${INTERVAL}ms linear both` } : undefined}
                    />
                  </span>
                </button>
              ))}
            </div>
            <span className="text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {playing ? <Pause aria-hidden="true" className="size-3.5" /> : <Play aria-hidden="true" className="size-3.5" />}
              <span className="sr-only">{playing ? "Pause highlights" : "Play highlights"}</span>
            </button>
          </div>
        </div>

        <div ref={stage} className="relative mx-auto aspect-[10/9] w-full max-w-[44rem]" aria-hidden="true">
          {layers.map((layer, li) => (
            <div key={li} className={cn("absolute", layer.box)} data-parallax={layer.parallax}>
              <div data-depth={layer.depth} className="size-full">
                <div className="relative size-full overflow-hidden rounded-lg bg-charcoal-raised shadow-2xl shadow-black/40 ring-1 ring-white/10" data-img-reveal="" data-delay={0.15 + li * 0.15}>
                  {heroSlides.map((s, si) => {
                    const image = techImage(s.images[li] ?? "");
                    if (!image) return null;
                    const first = li === 0 && si === 0;
                    return (
                      <img
                        key={s.title}
                        src={image.src}
                        alt=""
                        width={image.w}
                        height={image.h}
                        fetchPriority={first ? "high" : "low"}
                        decoding="async"
                        className={cn("absolute inset-0 size-full object-cover", fade, "duration-[1400ms]", si === index ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-md")}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
          <div className="bg-brand-line absolute -bottom-2 left-[8%] h-px w-[60%] opacity-70" />
        </div>
      </div>
    </section>
  );
}
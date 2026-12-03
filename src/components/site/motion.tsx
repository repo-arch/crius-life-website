import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ElementType, type PointerEvent, type ReactNode } from "react";
import type { Img } from "@/content/types";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/** True when the pre-paint script in the root shell enabled motion (no reduced-motion preference). */
export function motionEnabled(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("js-motion");
}

function num(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return value !== undefined && value !== "" && Number.isFinite(n) ? n : fallback;
}

/**
 * Wires every data-* motion hook inside `root` and returns the cleanup.
 * One gsap.context per page keeps ScrollTriggers from leaking across routes.
 */
export function initPageMotion(root: HTMLElement): () => void {
  const wide = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
  const blur = (px: number) => (wide ? `blur(${px}px)` : "blur(0px)");

  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll(".split-i"),
        { yPercent: 105, y: 0, opacity: 0, filter: blur(8) },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.03,
          delay: num(el.dataset["delay"], 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26, filter: blur(10) },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          delay: num(el.dataset["delay"], 0),
          clearProps: "filter,transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((el) => {
      gsap.fromTo(
        el.children,
        { opacity: 0, y: 24, filter: blur(8) },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          clearProps: "filter,transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-img-reveal]").forEach((el) => {
      const tl = gsap.timeline({
        delay: num(el.dataset["delay"], 0),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
      tl.fromTo(
        el,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out" },
      );
      const inner = el.querySelector("img");
      if (inner) {
        tl.fromTo(
          inner,
          { scale: 1.18, filter: blur(12) },
          { scale: 1, filter: "blur(0px)", duration: 1.5, ease: "expo.out", clearProps: "filter" },
          0,
        );
      }
    });

    if (wide) {
      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = num(el.dataset["parallax"], 8);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }

    root.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
      gsap.fromTo(
        el,
        { xPercent: 0 },
        {
          xPercent: -num(el.dataset["drift"], 20),
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-expand]").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: wide ? "inset(12% 14% 12% 14% round 18px)" : "inset(6% 6% 6% 6% round 14px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 12%", scrub: true },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
      const target = num(el.dataset["counter"], 0);
      const state = { v: 0 };
      el.textContent = "0";
      gsap.to(state, {
        v: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.round(state.v).toLocaleString("en-US");
        },
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });
  }, root);

  ScrollTrigger.sort();
  const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);
  void document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("load", onLoad);
    ctx.revert();
  };
}

/** Page wrapper: owns the motion lifecycle for one route render. Give it a key when params change. */
export function Page({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) return;
    try {
      const cleanup = initPageMotion(el);
      window.__motionReady = true;
      return cleanup;
    } catch (error) {
      // Never leave content hidden if an animation fails to set up.
      document.documentElement.classList.remove("js-motion");
      console.error(error);
      return;
    }
  }, []);

  return (
    <main ref={ref} id="content" tabIndex={-1} className="outline-hidden">
      {children}
    </main>
  );
}

/** Heading text split into masked words that rise into place. */
export function Split({
  text,
  as: Tag = "h2",
  className,
  delay,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} data-split="" data-delay={delay}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="split-w">
            <span className="split-i">{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Image with a masked, blur-to-sharp reveal and optional scroll parallax. Space is always reserved. */
export function RevealImage({
  image,
  className,
  imgClassName,
  priority = false,
  parallax,
  delay,
}: {
  image: Img;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  parallax?: number;
  delay?: number;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)} data-img-reveal="" data-delay={delay}>
      <div className={cn("size-full", parallax ? "scale-[1.16]" : undefined)} data-parallax={parallax || undefined}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.w}
          height={image.h}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          decoding="async"
          className={cn("size-full object-cover", imgClassName)}
        />
      </div>
    </div>
  );
}

/** Pointer handlers that pull an element slightly toward the cursor (mouse only, motion permitting). */
export function magnetic(strength = 0.28) {
  return {
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (event.pointerType !== "mouse" || !motionEnabled()) return;
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      gsap.to(el, {
        x: (event.clientX - (rect.left + rect.width / 2)) * strength,
        y: (event.clientY - (rect.top + rect.height / 2)) * strength,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      if (!motionEnabled()) return;
      gsap.to(event.currentTarget, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
    },
  };
}
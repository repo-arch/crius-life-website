import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { aboutLinks, categories, company, media, primaryNav, technologies } from "@/content/site";
import { cn } from "@/lib/utils";
import { gsap, motionEnabled } from "./motion";
import { pauseScroll, resumeScroll } from "./SmoothScroll";
import { ButtonLink } from "./ui";

function useHeaderState() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while reading downward, return on the first upward movement.
      if (y > 320 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 320) setHidden(false);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, hidden };
}

const menuLink = "link-line inline-block py-1 text-on-charcoal/80 transition-colors hover:text-on-charcoal";

function MenuOverlay({ onNavigate }: { onNavigate: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.out" });
      gsap.fromTo(
        el.querySelectorAll("[data-menu-item]"),
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.045, delay: 0.15 },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="tone-dark flex h-full flex-col overflow-y-auto" data-lenis-prevent="">
      <div className="shell flex h-20 shrink-0 items-center justify-between">
        <Link to="/" onClick={onNavigate} aria-label="Crius Group home">
          <img src="https://criuslife.com/wp-content/uploads/2024/09/crius-logo-white.png" alt="Crius Group" width={media.logoWhite.w} height={media.logoWhite.h} className="h-12 w-auto" />
        </Link>
        <Dialog.Close className="inline-flex items-center gap-2 rounded-full border border-on-charcoal/30 px-4 py-2 text-sm text-on-charcoal transition-colors hover:bg-on-charcoal hover:text-charcoal">
          <X aria-hidden="true" className="size-4" /> Close
        </Dialog.Close>
      </div>

      <nav aria-label="All pages" className="shell grid flex-1 gap-x-10 gap-y-10 pb-16 pt-6 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.2fr_1.2fr]">
        <ul className="space-y-1">
          {[{ to: "/", label: "Home" } as const, ...primaryNav, { to: "/careers", label: "Careers" } as const, { to: "/blog", label: "Blog" } as const, { to: "/home/contact-us", label: "Contact Us" } as const].map((item) => (
            <li key={item.to} data-menu-item="">
              <Link
                to={item.to}
                onClick={onNavigate}
                activeOptions={{ exact: true }}
                className="link-line inline-block py-1.5 text-2xl font-medium tracking-tight text-on-charcoal data-[status=active]:text-primary md:text-[1.75rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div data-menu-item="">
          <p className="eyebrow mb-4">About Crius</p>
          <ul className="space-y-1.5">
            {aboutLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onNavigate} className={menuLink}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/vacancy" onClick={onNavigate} className={menuLink}>
                Vacancies
              </Link>
            </li>
          </ul>
          <p className="eyebrow mb-4 mt-10">Get in touch</p>
          <ul className="space-y-1.5 text-sm text-on-charcoal/80">
            {company.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className={menuLink}>
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${company.emails.exports}`} className={menuLink}>
                {company.emails.exports}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.emails.domestic}`} className={menuLink}>
                {company.emails.domestic}
              </a>
            </li>
          </ul>
        </div>

        <div data-menu-item="">
          <p className="eyebrow mb-4">Private Label</p>
          <ul className="space-y-1.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/private-label/$category" params={{ category: c.slug }} onClick={onNavigate} className={menuLink}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-menu-item="">
          <p className="eyebrow mb-4">Innovative Technologies</p>
          <ul className="space-y-1.5">
            {technologies.map((t) => (
              <li key={t.slug}>
                <Link to="/innovative-technologies/$slug" params={{ slug: t.slug }} onClick={onNavigate} className={menuLink}>
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export function Header() {
  const { scrolled, hidden } = useHeaderState();
  const [open, setOpen] = useState(false);
  const onHome = typeof window !== "undefined" && window.location.pathname === "/";

  useEffect(() => {
    if (open) pauseScroll();
    else resumeScroll();
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-on-charcoal transition-[transform,background-color,border-color] duration-500 ease-out",
        scrolled ? "border-b border-on-charcoal/10 bg-charcoal/90 backdrop-blur-md" : onHome ? "border-b border-on-charcoal/10 bg-[#090b0e]/70 backdrop-blur-sm" : "border-b border-transparent bg-transparent",
        hidden && !open && !onHome ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="Crius Group home" className="shrink-0">
          <img
            src="https://criuslife.com/wp-content/uploads/2024/09/crius-logo-white.png"
            alt="Crius Group"
            width={media.logoWhite.w}
            height={media.logoWhite.h}
            className="h-12 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7 text-[0.9375rem]">
            {onHome ? [
              { href: "#introduction", label: "About Us" },
              { href: "#technologies", label: "Technologies" },
              { href: "#services", label: "Services" },
              { href: "#group", label: "Our Group" },
              { href: "#accreditations", label: "Accreditations" },
              { href: "#enquiry", label: "Contact Us" },
            ].map((item) => <li key={item.href}><a href={item.href} className="link-line py-1 text-on-charcoal/85 hover:text-on-charcoal">{item.label}</a></li>) : primaryNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: item.to === "/home/about-us" }} className="link-line py-1 text-on-charcoal/85 transition-colors hover:text-on-charcoal data-[status=active]:text-on-charcoal">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {onHome ? <a href="#enquiry" className="hidden rounded-full border border-on-charcoal/60 px-6 py-2.5 text-sm text-on-charcoal transition-colors hover:bg-on-charcoal hover:text-charcoal sm:inline-flex">Enquire</a> : <ButtonLink to="/home/contact-us" className="hidden px-5 py-2.5 sm:inline-flex">Contact Us</ButtonLink>}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="inline-flex items-center gap-2 rounded-full border border-on-charcoal/30 px-4 py-2.5 text-sm text-on-charcoal transition-colors hover:bg-on-charcoal hover:text-charcoal">
              <Menu aria-hidden="true" className="size-4" /> Menu
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content className="fixed inset-0 z-[60] outline-hidden" aria-describedby={undefined}>
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <MenuOverlay onNavigate={() => setOpen(false)} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

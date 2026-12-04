import { Link } from "@tanstack/react-router";
import { aboutLinks, categories, company, media } from "@/content/site";
import { ButtonLink } from "./ui";

const link = "link-line inline-block py-0.5 text-on-charcoal/75 transition-colors hover:text-on-charcoal";

export function Footer() {
  return (
    <footer className="tone-dark border-t border-border">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.1fr]">
        <div>
          <Link to="/" aria-label="Crius Group home" className="inline-block">
            <img
              src="https://criuslife.com/wp-content/uploads/2024/09/crius-logo-white.png"
              alt="Crius Group"
              width={media.logoWhite.w}
              height={media.logoWhite.h}
              loading="lazy"
              className="h-20 w-auto"
            />
          </Link>
          <address className="mt-6 max-w-xs text-sm not-italic leading-relaxed text-muted-foreground">{company.address}</address>
          <p className="eyebrow mt-8">Follow us on</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {company.social.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer noopener" className={link}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <p className="eyebrow">Quick links</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              <Link to="/home/about-us" className={link}>
                About Us
              </Link>
            </li>
            {aboutLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/innovative-technologies" className={link}>
                Innovative Technologies
              </Link>
            </li>
            <li>
              <Link to="/crams-services" className={link}>
                CRAMS Services
              </Link>
            </li>
            <li>
              <Link to="/research" className={link}>
                Research
              </Link>
            </li>
            <li>
              <Link to="/careers" className={link}>
                Careers
              </Link>
            </li>
            <li>
              <Link to="/blog" className={link}>
                Blogs
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Private label">
          <p className="eyebrow">Private Label</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/private-label/$category" params={{ category: c.slug }} className={link}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Get in touch</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {company.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className={link}>
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${company.emails.domestic}`} className={link}>
                {company.emails.domestic}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.emails.exports}`} className={link}>
                {company.emails.exports}
              </a>
            </li>
          </ul>
          <ButtonLink to="/home/contact-us" search={{ form: "catalogue" }} variant="outline" className="mt-7">
            Request product catalogue
          </ButtonLink>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="shell py-6 text-xs text-muted-foreground">Copyright © {new Date().getFullYear()} Crius Group. All rights reserved.</p>
      </div>
    </footer>
  );
}

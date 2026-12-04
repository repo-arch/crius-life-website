import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mail, Minus, Plus } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Page } from "@/components/site/motion";
import { accreditations, chairmanMessage, companies, company, leaders, media, regions, technologies, whyUs } from "@/content/site";
import { accreditationImages, clientImages, facilityImages, globalMapImage, groupLogos, technologyImages } from "./homeAssets";

const questions = [
  {
    question: "What does CRAMS mean at Crius?",
    answer: "Contract Research and Manufacturing Services. Crius supports product development from concept to commercialization with research, manufacturing, and packaging capabilities.",
  },
  {
    question: "Which delivery formats does Crius offer?",
    answer: "Crius presents softgels, tablets, capsules, sachets, chewing gums, gummies, premixes, and liquid-filled capsules among its innovative technologies.",
  },
  {
    question: "Does Crius offer private label solutions?",
    answer: "Yes. Crius describes its private label offering as support for product development, delivery, and supply, with manufacturing and customized packaging options.",
  },
  {
    question: "Where does Crius have a presence?",
    answer: "Crius lists customers across the USA, Europe, the Middle East, Latin America, South East Asia, and Africa.",
  },
];

const serviceItems = [
  ...whyUs,
  {
    title: "CRAMS",
    text: "Contract Research and Manufacturing Services: from concept to commercialization through quality, compliance, and custom solutions at scale.",
    image: media.cramsHome1,
  },
  {
    title: "Private Label",
    text: "End-to-end product development, delivery, and supply for brands creating nutritional supplements.",
    image: media.privateLabel,
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="ch-label"><span className="ch-label-line" />{children}</span>;
}

function TechGallery() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  function choose(index: number) {
    setActive(index);
    const panel = track.current?.children[index] as HTMLElement | undefined;
    panel?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "nearest" });
  }
  return (
    <section className="ch-section ch-tech" id="technologies" aria-labelledby="technologies-title">
      <div className="ch-shell ch-section-head">
        <div data-reveal=""><SectionLabel>Explore the possibilities</SectionLabel><h2 id="technologies-title">Innovative<br /><em>technologies.</em></h2></div>
        <div className="ch-section-side" data-reveal=""><p>Different formats. New possibilities for delivery. Explore the technologies featured by Crius Lifesciences.</p><div className="ch-gallery-controls"><button type="button" aria-label="Previous technology" onClick={() => choose((active - 1 + technologies.length) % technologies.length)}><ChevronLeft /></button><span>{String(active + 1).padStart(2, "0")} / {technologies.length}</span><button type="button" aria-label="Next technology" onClick={() => choose((active + 1) % technologies.length)}><ChevronRight /></button></div></div>
      </div>
      <div className="ch-tech-viewport"><div className="ch-tech-track" ref={track} aria-label="Crius innovative technologies">
        {technologies.map((tech, index) => <article className={`ch-tech-card ${active === index ? "is-active" : ""}`} key={tech.slug} onMouseEnter={() => { if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(index); }}>
          <img src={technologyImages[tech.slug] ?? tech.image?.src} alt="" loading="lazy" width={tech.image?.w} height={tech.image?.h} onError={(event) => { event.currentTarget.style.display = "none"; }} />
          <div className="ch-card-shade" />
          <button type="button" onClick={() => choose(index)} className="ch-card-select" aria-label={`Show ${tech.title}`} aria-expanded={active === index}><span>{String(index + 1).padStart(2, "0")}</span><strong>{tech.title}</strong><Plus size={17} /></button>
          <div className="ch-card-copy"><span>{tech.tagline}</span><p>{tech.summary.replaceAll("**", "")}</p><a href={`https://criuslife.com/innovative-technologies/${tech.slug}/`} target="_blank" rel="noreferrer">Explore technology <ArrowUpRight size={17} /></a></div>
        </article>)}
      </div></div>
      <div className="ch-shell ch-swipe-note">Swipe to explore <ArrowRight size={16} /></div>
    </section>
  );
}

function Enquiry() {
  const [ready, setReady] = useState(false);
  const [mailto, setMailto] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = ["name", "company", "email", "phone", "interest", "message"] as const;
    const values = Object.fromEntries(fields.map((field) => [field, String(data.get(field) ?? "").trim()]));
    if (fields.some((field) => !values[field])) { form.reportValidity(); return; }
    const body = `Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\nPhone: ${values.phone}\nArea of interest: ${values.interest}\n\nMessage:\n${values.message}`;
    const url = `mailto:${company.emails.exports}?subject=${encodeURIComponent(`Website enquiry: ${values.interest}`)}&body=${encodeURIComponent(body)}`;
    setMailto(url);
    setReady(true);
    window.location.href = url;
  }
  return <section className="ch-section ch-enquiry" id="enquiry" aria-labelledby="enquiry-title"><div className="ch-shell ch-enquiry-grid">
    <div data-reveal=""><SectionLabel>Start a conversation</SectionLabel><h2 id="enquiry-title">Let’s make<br /><em>something</em><br />remarkable.</h2><p>Tell us what you are working on. Your email application will open with the details ready for you to send.</p><div className="ch-contact-lines"><a href={`mailto:${company.emails.exports}`}><Mail size={17} />{company.emails.exports}</a><a href={`tel:${company.phones[0]?.replaceAll(" ", "") ?? ""}`}>{company.phones[0]}</a><address>{company.address}</address></div></div>
    <form onSubmit={submit} className="ch-form" data-reveal=""><div className="ch-form-grid"><label>Your name *<input required name="name" autoComplete="name" maxLength={100} placeholder="Your name" /></label><label>Company *<input required name="company" autoComplete="organization" maxLength={120} placeholder="Company name" /></label><label>Email address *<input required type="email" name="email" autoComplete="email" maxLength={254} placeholder="name@company.com" /></label><label>Phone number *<input required type="tel" name="phone" autoComplete="tel" pattern="[+0-9().\-\s]{7,25}" title="Enter a phone number (7 to 25 characters)" placeholder="Your phone number" /></label></div><label>Area of interest *<select required name="interest" defaultValue=""><option value="" disabled>Select an area</option><option>CRAMS</option><option>Research & Development</option><option>Production & Packaging</option><option>Innovative Technologies</option><option>Private Label</option><option>Other</option></select></label><label>Your message *<textarea required name="message" rows={4} maxLength={1500} placeholder="Tell us about your project" /></label><button type="submit" className="ch-send">Prepare email <ArrowUpRight size={19} /></button><p className="ch-form-note">Submitting opens your email app. Your message is sent only after you press Send there.</p>{ready && <p role="status" className="ch-form-ready">Your enquiry is ready in your email app. If it did not open, <a href={mailto}>open the prepared email here</a>.</p>}</form>
  </div></section>;
}

export function CriusHomepage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return <Page><div className="crius-home">
    <section className="ch-hero" aria-labelledby="hero-title"><div className="ch-hero-picture"><img src={facilityImages[0]} alt="Crius group facility" fetchPriority="high" /></div><div className="ch-hero-grain" /><div className="ch-shell ch-hero-content"><SectionLabel>Crius Lifesciences · India</SectionLabel><h1 id="hero-title">Science moves.<br /><em>We move with it.</em></h1><div className="ch-hero-bottom"><div><p className="ch-hero-overline">CRAMS · Contract Research and Manufacturing Services</p><p>Accelerating drug development with scalable, compliant, end-to-end solutions.</p><a href="#enquiry" className="ch-pill">Connect with us <ArrowUpRight size={18} /></a></div><a href="#introduction" className="ch-scroll" aria-label="Scroll to introduction">Scroll to explore <ArrowDown size={18} /></a></div></div><div className="ch-hero-index">01 / CRIUS</div></section>

    <section id="introduction" className="ch-section ch-intro"><div className="ch-shell"><div className="ch-intro-heading" data-reveal=""><SectionLabel>A few words about us</SectionLabel><h2>From concept<br />to <em>commercialization.</em></h2><p>Crius brings together research, formulation, manufacturing, and packaging to support products through development and delivery.</p></div><div className="ch-intro-media"><figure data-img-reveal=""><img src={facilityImages[1]} alt="Crius group manufacturing facility" loading="lazy" /><figcaption>Research, development and manufacturing</figcaption></figure><div className="ch-intro-details" data-reveal=""><p>Driving innovation through Contract Research and Manufacturing Services, with quality, compliance, and custom solutions at scale.</p><ul><li><span>01</span> Research & Development</li><li><span>02</span> Production & Packaging</li><li><span>03</span> Quality Control</li><li><span>04</span> Supply Chain Management</li></ul></div></div></div></section>

    <TechGallery />

    <section className="ch-section ch-services" id="services"><div className="ch-shell"><div className="ch-section-head" data-reveal=""><div><SectionLabel>What we do</SectionLabel><h2>From development<br />to <em>delivery.</em></h2></div><p className="ch-section-side">From initial formulation through manufacturing and supply, explore the capabilities described by Crius.</p></div><div className="ch-service-list">{serviceItems.map((s, i) => <article className="ch-service" key={s.title}><div className="ch-service-media" data-img-reveal=""><img src={s.image.src} alt={s.image.alt} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = facilityImages[i % facilityImages.length] ?? ""; }} /></div><div className="ch-service-info" data-reveal=""><span>0{i + 1} / {String(serviceItems.length).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p><a href="#enquiry">Discuss your project <ArrowUpRight size={16} /></a></div></article>)}</div></div></section>

    <section className="ch-leader ch-section" id="leadership"><div className="ch-shell ch-leader-grid"><div className="ch-leader-image" data-img-reveal=""><img src="https://criuslife.com/wp-content/uploads/2025/02/chairman-img.webp" alt={leaders[0]?.image.alt ?? "Mr. Venkata Subbarao Chinni"} loading="lazy" /></div><div className="ch-leader-copy" data-reveal=""><SectionLabel>A message from our leadership</SectionLabel><h2>“{chairmanMessage.quote}”</h2><p>{chairmanMessage.text}</p><div className="ch-signature"><strong>{leaders[0]?.name}</strong><span>{leaders[0]?.role}</span></div></div></div></section>

    <section className="ch-section ch-group" id="group"><div className="ch-shell"><div className="ch-section-head" data-reveal=""><div><SectionLabel>One group, connected expertise</SectionLabel><h2>Crius Group<br /><em>of Companies.</em></h2></div><p className="ch-section-side">Research, nutraceutical manufacturing, and pharmaceutical production across the Crius group.</p></div><div className="ch-company-list">{companies.map((c, i) => <article className="ch-company" key={c.name} data-reveal=""><div className="ch-company-photo"><img src={facilityImages[i]} alt={`${c.name} facility`} loading="lazy" /></div><div className="ch-company-main"><span>0{i + 1} / GROUP</span><div className="ch-company-logo"><img src={groupLogos[i]} alt={c.logo.alt} loading="lazy" /></div><h3>{c.name}</h3><p>{c.summary}</p></div></article>)}</div></div></section>

    <section className="ch-section ch-standards" id="accreditations"><div className="ch-shell ch-standards-grid"><div data-reveal=""><SectionLabel>Accreditations</SectionLabel><h2>Quality is<br /><em>built in.</em></h2><p>Our products meet strict international standards. The marks below are presented on the Crius website; facility approvals and registrations vary by group company.</p></div><div className="ch-marks" data-reveal="">{accreditations.map(a => <div className="ch-mark" key={a.label}><img src={accreditationImages[a.label] ?? a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} loading="lazy" /><span>{a.label}</span></div>)}</div></div></section>

    <section className="ch-section ch-global" id="global-reach"><div className="ch-shell"><div className="ch-section-head" data-reveal=""><div><SectionLabel>Global reach</SectionLabel><h2>Made here.<br /><em>Experienced worldwide.</em></h2></div><p className="ch-section-side">Crius lists customers across the USA, Europe, the Middle East, Latin America, South East Asia, and Africa.</p></div><div className="ch-map" data-img-reveal=""><img src={globalMapImage} width={media.worldMap.w} height={media.worldMap.h} alt={media.worldMap.alt} loading="lazy" /></div><ul className="ch-regions">{regions.map(r => <li key={r}>{r}<ArrowUpRight size={14} /></li>)}</ul></div></section>

    <Enquiry />

    <section className="ch-section ch-faq" id="faq"><div className="ch-shell ch-faq-grid"><div data-reveal=""><SectionLabel>Questions & answers</SectionLabel><h2>Good questions.<br /><em>Clear answers.</em></h2></div><div className="ch-faq-list">{questions.map((item, i) => <div className="ch-faq-item" key={item.question} data-reveal=""><button type="button" aria-expanded={openFaq === i} aria-controls={`ch-faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{String(i + 1).padStart(2, "0")}</span>{item.question}{openFaq === i ? <Minus size={19} /> : <Plus size={19} />}</button><div id={`ch-faq-${i}`} hidden={openFaq !== i}><p>{item.answer}</p></div></div>)}</div></div></section>

    <section className="ch-section ch-clients" id="clients"><div className="ch-shell" data-reveal=""><SectionLabel>Our clients</SectionLabel><h2>In good <em>company.</em></h2><p>Client logos shown on the Crius website.</p></div><div className="ch-client-mask"><div className="ch-client-track">{[0, 1].map(loop => <div className="ch-client-set" key={loop} aria-hidden={loop === 1}>{media.clients.map((logo, i) => <div className="ch-client-logo" key={`${loop}-${i}`}><img src={clientImages[i] ?? logo.src} alt={loop === 0 ? `Crius client logo ${i + 1}` : ""} loading="lazy" width={logo.w} height={logo.h} /></div>)}</div>)}</div></div></section>
  </div></Page>;
}

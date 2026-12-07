import { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles.css";

const SITE_BASE = import.meta.env.BASE_URL;
const asset = (path) => SITE_BASE + path.replace(/^\//, "");

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, CustomEase);
const products=["W8.webp","W2.webp","vitamins3.webp"].map((name)=>`https://criuslife.com/wp-content/uploads/2025/03/${name}`);

const innovationStats = [
  { value: 594, suffix: "+", label: "Satisfied Clients", images: ["https://criuslife.com/wp-content/uploads/2025/03/Subsidaries-1.webp", "https://criuslife.com/wp-content/uploads/2025/02/crams-home-04.webp"] },
  { value: 34, suffix: "+", label: "Countries Presence", images: ["https://criuslife.com/wp-content/uploads/2025/02/crams-home-03.webp", "https://criuslife.com/wp-content/uploads/2025/03/Subsidaries-1.webp"] },
  { value: 19, suffix: "+", label: "Years of Experience", images: ["https://criuslife.com/wp-content/uploads/2025/02/crams-home-04.webp", "https://criuslife.com/wp-content/uploads/2025/02/crams-home-03.webp"] },
  { value: 2, suffix: "+", label: "Manufacturing R&D cum F&D", images: ["https://criuslife.com/wp-content/uploads/2025/03/Subsidaries-4.webp", "https://criuslife.com/wp-content/uploads/2025/02/crams-home-03.webp"] },
];

function DrivingInnovationSection() {
  const [active, setActive] = useState(1);
  const sectionRef = useRef(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".innovation-counter").forEach((el) => {
        const target = Number(el.dataset.target);
        if (reduced) { el.textContent = target.toLocaleString("en-IN"); return; }
        const count = { value: 0 };
        gsap.to(count, { value: target, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none", once: true }, onUpdate: () => { el.textContent = Math.round(count.value).toLocaleString("en-IN"); } });
      });
      if (reduced) return;
      const q = gsap.utils.selector(sectionRef);
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 78%", toggleActions: "play none none none", once: true, invalidateOnRefresh: true }, defaults: { ease: "power3.out" } })
        .from(q(".innovation-eyebrow"), { y: 25, duration: .6 })
        .from(q(".innovation-heading"), { y: 40, duration: .9 }, "-=.35")
        .from(q(".innovation-card"), { y: 45, duration: .85, stagger: .12 }, "-=.4")
        .from(q(".innovation-description"), { y: 30, duration: .8 }, "-=.2")
        .from(q(".innovation-about-button"), { y: 20, duration: .6 }, "-=.3");
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return <section className="crius-innovation" ref={sectionRef} id="about"><div className="crius-innovation-container">
    <p className="innovation-eyebrow">A Few Words About Us</p><h2 className="innovation-heading">Driving Innovation</h2>
    <div className="innovation-cards">{innovationStats.map((stat, i) => <button key={stat.label} className={`innovation-card ${active === i ? "is-active" : ""}`} aria-pressed={active === i} onMouseEnter={() => matchMedia("(hover: hover)").matches && setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
      <span className="innovation-card-content"><span className="innovation-card-icon" aria-hidden="true">{["✦", "◎", "◷", "⌬"][i]}</span><span className="innovation-stat-number"><span className="innovation-counter" data-target={stat.value}>0</span>{stat.suffix}</span><span className="innovation-stat-label">{stat.label}</span></span>
      <span className="innovation-card-images" aria-hidden="true"><span className="innovation-image-small"><img src={stat.images[0]} alt="" loading="lazy"/></span><span className="innovation-image-large"><img src={stat.images[1]} alt="" loading="lazy"/></span></span>
    </button>)}</div>
    <div className="innovation-description"><h3>From concept to commercialization through cutting-edge Contract Research and Manufacturing Services.</h3><p>We deliver quality, compliance, and custom solutions at scale, helping bring innovative health and wellness products to life.</p><a className="innovation-about-button" href={`${SITE_BASE}about-us/`}>More About Us <span aria-hidden="true">↗</span></a></div>
  </div></section>;
}

const technologies = [
  { name: "Liposomal Technology", description: "Liposomal technology encapsulates active ingredients in phospholipid bilayers, protecting them from digestive enzymes and stomach acid.", image: asset("/images/technologies/liposomal-technology.webp"), link: "https://criuslife.com/innovative-technologies/liposomal-technology/" },
  { name: "Vege Softgels", description: "Vege softgels are plant-based alternatives to gelatin capsules, using ingredients like starch, carrageenan, or cellulose for an ethical, sustainable solution.", image: asset("/images/technologies/vege-softgels.webp"), link: "https://criuslife.com/innovative-technologies/vege-softgels/" },
  { name: "Enteric Coated Softgels", description: "A pH-sensitive polymer coating ensures that active ingredients bypass stomach acid and are released in the intestine, where they can be better absorbed.", image: asset("/images/technologies/enteric-coated-softgels.webp"), link: "https://criuslife.com/innovative-technologies/enteric-coated-softgels/" },
  { name: "Chewable Softgels", description: "These softgels have a soft, chewable outer shell with a liquid or semi-solid core, offering a delicious and easy-to-consume alternative to regular softgels.", image: asset("/images/technologies/chewable-softgels.webp"), link: "https://criuslife.com/innovative-technologies/chewable-softgels/" },
  { name: "Mouth Melt Sachet", description: "These sachets contain fine granules that dissolve instantly on the tongue, allowing direct absorption through oral mucosa.", image: asset("/images/technologies/mouth-melt-sachet.webp"), link: "https://criuslife.com/innovative-technologies/mouth-melt-sachets/" },
  { name: "Effervescent Sachet", description: "Effervescent sachets dissolve in water to create a refreshing, fizzy drink that improves nutrient solubility and absorption—ideal for fast, effective hydration and delivery.", image: asset("/images/technologies/effervescent-sachet.webp"), link: "https://criuslife.com/innovative-technologies/effervescent-sachets/" },
  { name: "Chewing Gums", description: "Active ingredients are released as the gum is chewed, providing gradual absorption through the buccal mucosa.", image: asset("/images/technologies/chewing-gums.webp"), link: "https://criuslife.com/innovative-technologies/chewing-gums/" },
  { name: "Gummies", description: "Gummies provide a flavored, chewable supplement, making daily nutrition enjoyable.", image: asset("/images/technologies/gummies.webp"), link: "https://criuslife.com/innovative-technologies/gummies/" },
  { name: "Bi – Layer Tablets", description: "Bi-layer tablets combine immediate and sustained-release formulations, delivering fast and prolonged effects.", image: asset("/images/technologies/bi-layer-tablets.webp"), link: "https://criuslife.com/innovative-technologies/bi-layer-tablets/" },
  { name: "Acti Fiz", description: "Acti Fiz products are effervescent tablets or sachets that dissolve quickly in water, releasing active ingredients in a fizzy solution that aids in faster nutrient absorption.", image: asset("/images/technologies/acti-fiz.webp"), link: "https://criuslife.com/innovative-technologies/acti-fiz-instant-hydration-nutrient-delivery/" },
  { name: "Premixes", description: "Premixes are pre-formulated nutrient blends that combine essential vitamins, minerals, and other active ingredients into one easy-to-use product for food and beverage manufacturing or direct consumer use.", image: asset("/images/technologies/premixes.webp"), link: "https://criuslife.com/innovative-technologies/premixes/" },
  { name: "Liquid Filled Capsules", description: "Liquid-filled capsules offer better solubility and absorption than traditional powder-filled capsules.", image: asset("/images/technologies/liquid-filled-capsules.webp"), link: "https://criuslife.com/innovative-technologies/liquid-filled-capsules/" },
];

function TechnologyAccordionSection() {
  const [active, setActive] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(() => window.innerWidth <= 767 ? 2 : window.innerWidth <= 1024 ? 3 : 6);
  const [touchStart, setTouchStart] = useState(null);
  const sectionRef = useRef(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      const q = gsap.utils.selector(sectionRef);
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 92%", end: "top 48%", scrub: 1.1 }, defaults: { ease: "none" } })
        .fromTo(q(".tech-transition"), { scaleX: 0 }, { scaleX: 1 }, 0)
        .fromTo(q(".tech-transition span"), { left: "18%" }, { left: "82%" }, 0);
      gsap.from(q(".tech-heading"), { y: 22, duration: .75, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 88%", once: true } });
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 62%", toggleActions: "play none none none", once: true }, defaults: { ease: "power3.out" } })
        .from(q(".tech-card"), { y: 42, stagger: .1, duration: .85 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const updateCardsPerPage = () => {
      const nextCardsPerPage = window.innerWidth <= 767 ? 2 : window.innerWidth <= 1024 ? 3 : 6;
      setCardsPerPage(nextCardsPerPage);
    };
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);
  const page = Math.floor(active / cardsPerPage);
  const pageCount = Math.ceil(technologies.length / cardsPerPage);
  const visibleTechnologies = technologies.slice(page * cardsPerPage, (page + 1) * cardsPerPage);
  const movePage = (direction) => setActive((current) => Math.max(0, Math.min(pageCount - 1, Math.floor(current / cardsPerPage) + direction)) * cardsPerPage);
  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActive(page * cardsPerPage + index); }
  };
  return <section className="crius-technologies" ref={sectionRef} id="innovative-technologies" aria-labelledby="technology-heading"><div className="tech-container">
    <div className="tech-transition" aria-hidden="true"><span/></div>
    <div className="tech-heading"><div className="tech-title"><span className="tech-eyebrow">Our Manufacturing Range</span><h2 id="technology-heading">Innovative Technologies</h2></div><div className="tech-description"><p>Explore our innovative pharmaceutical and nutraceutical manufacturing technologies, from product development to delivery.</p></div></div>
    <div className="tech-page-frame" key={`${cardsPerPage}-${page}`}><div className="tech-accordion" id="technologyAccordion" onTouchStart={(event) => setTouchStart(event.changedTouches[0].clientX)} onTouchEnd={(event) => { if (touchStart === null) return; const distance = touchStart - event.changedTouches[0].clientX; if (distance > 55) movePage(1); else if (distance < -55) movePage(-1); setTouchStart(null); }}>
      {visibleTechnologies.map((technology, index) => <article key={technology.name} className={`tech-card${active === page * cardsPerPage + index ? " is-active" : ""}`} tabIndex={0} aria-label={technology.name} aria-expanded={active === page * cardsPerPage + index} onMouseEnter={() => matchMedia("(hover: hover)").matches && setActive(page * cardsPerPage + index)} onFocus={() => setActive(page * cardsPerPage + index)} onClick={() => setActive(page * cardsPerPage + index)} onKeyDown={(event) => handleKeyDown(event, index)}>
        <div className="tech-card-image"><img src={technology.image} alt={technology.description} loading={index === 0 ? "eager" : "lazy"}/></div>
        <a className="tech-card-arrow" href={technology.link} tabIndex={active === page * cardsPerPage + index ? 0 : -1} aria-label={`Read about ${technology.name}`} onClick={(event) => event.stopPropagation()}><span aria-hidden="true">→</span></a>
        <div className="tech-card-content"><h3>{technology.name}</h3><p>{technology.description}</p></div>
      </article>)}
    </div></div>
    <div className="tech-navigation"><button type="button" onClick={() => movePage(-1)} disabled={page === 0} aria-label="Previous technologies">←</button><span id="techCounter" aria-live="polite">{String(page + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}</span><button type="button" onClick={() => movePage(1)} disabled={page === pageCount - 1} aria-label="Next technologies">→</button></div>
  </div></section>;
}

const services = [
  { number: "01", title: "Why Us", description: "With Crius, you gain a strategic partner committed to quality, innovation, and consumer well-being, ensuring success in the competitive pharmaceutical, nutraceutical, functional food, and cosmeceutical markets.", image: asset("/images/services/why-us.webp") },
  { number: "02", title: "Research & Development", description: "Leverage our robust R&D capabilities to innovate and upgrade your product lines. From concept to formulation, we partner with you to turn ideas into market-ready solutions.", image: asset("/images/services/research-development.webp") },
  { number: "03", title: "Production & Packaging", description: "Our comprehensive manufacturing services offer a vast array of dosage forms, paired with innovative and customized packaging options that meet your branding and functional needs.", image: asset("/images/services/production-packaging.webp") },
  { number: "04", title: "Quality Control", description: "Quality is at the core of everything we do. Our stringent GMP-compliant processes ensure top-tier quality control throughout the entire product lifecycle, from inception to commercial delivery.", image: asset("/images/services/quality-control.webp") },
  { number: "05", title: "Supply Chain Management", description: "We bridge the gap between clients and upstream vendors, providing seamless supply chain management that ensures timely delivery and symbiotic relationships with all stakeholders.", image: asset("/images/services/supply-chain-management.webp") },
];

function ServicesSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const backgroundRef = useRef(null);
  const progressRef = useRef(null);
  const triggerRef = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const background = backgroundRef.current;
    const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    const getCardOffset = (index) => {
      const cards = track.querySelectorAll(".crius-service-item");
      return Math.max(0, (cards[index]?.offsetLeft || 0) - (cards[0]?.offsetLeft || 0));
    };
    const updatePosition = (progress) => {
      const safeProgress = Math.max(0, Math.min(1, progress));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${safeProgress})`;
      const position = getDistance() * safeProgress;
      let nearest = 0;
      let bestDistance = Infinity;
      services.forEach((_, index) => {
        const difference = Math.abs(getCardOffset(index) - position);
        if (difference < bestDistance) { bestDistance = difference; nearest = index; }
      });
      if (safeProgress >= .995) nearest = services.length - 1;
      setCurrent((value) => value === nearest ? value : nearest);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.timeline({ scrollTrigger: { trigger: section, start: "top 96%", end: "top 38%", scrub: 1.1 }, defaults: { ease: "none" } })
          .fromTo(section.querySelector(".services-transition-rule span"), { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo(section.querySelector(".services-transition-brand"), { y: 14 }, { y: 0 }, .05)
          .fromTo(section.querySelector(".services-transition-caption"), { y: 10 }, { y: 0 }, .08);
        gsap.from(section.querySelector(".services-heading"), { y: 20, duration: .75, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 82%", once: true } });
      }

      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        viewport.style.overflowX = "hidden";
        gsap.set([track, background], { x: 0 });
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top+=80px",
            end: () => `+=${Math.max(900, getDistance() * 1.12)}`,
            pin: true,
            pinSpacing: true,
            scrub: .55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updatePosition(self.progress),
          },
        });
        timeline.to(track, { x: () => -getDistance(), duration: 1 }, 0)
          .to(background, { x: () => -getDistance() * .24, duration: 1 }, 0);
        triggerRef.current = timeline.scrollTrigger;
        return () => {
          triggerRef.current = null;
          viewport.style.overflowX = "auto";
        };
      });

      media.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
        viewport.style.overflowX = "auto";
        const handleScroll = () => {
          const distance = getDistance();
          updatePosition(distance > 0 ? viewport.scrollLeft / distance : 0);
        };
        viewport.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => viewport.removeEventListener("scroll", handleScroll);
      });
    }, section);
    return () => { media.revert(); ctx.revert(); };
  }, []);

  const goToService = (index) => {
    const targetIndex = Math.max(0, Math.min(services.length - 1, index));
    const cards = trackRef.current.querySelectorAll(".crius-service-item");
    const target = Math.max(0, (cards[targetIndex]?.offsetLeft || 0) - (cards[0]?.offsetLeft || 0));
    const distance = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (triggerRef.current && distance > 0) {
      const trigger = triggerRef.current;
      window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * target / distance, behavior });
    } else {
      viewportRef.current.scrollTo({ left: target, behavior });
    }
  };

  return <section className="crius-services" id="criusServices" ref={sectionRef} aria-labelledby="services-title">
    <div className="services-inner">
      <div className="services-header">
        <div className="services-transition" aria-label="Crius Lifesciences, connecting innovation to manufacturing"><span className="services-transition-brand">CRIUS LIFESCIENCES</span><span className="services-transition-rule" aria-hidden="true"><span/></span><span className="services-transition-caption">INNOVATION THROUGH DELIVERY</span></div>
        <div className="services-heading"><span>Our Manufacturing Services</span><h2 id="services-title">From Development to Delivery</h2></div>
      </div>
      <div className="services-stage">
        <div className="services-background" ref={backgroundRef} aria-hidden="true">Our Services</div>
        <div className="services-viewport" ref={viewportRef}>
          <div className="services-track" id="servicesTrack" ref={trackRef}>
            {services.map((service, index) => <article className={`crius-service-item${current === index ? " is-current" : ""}`} key={service.number}>
              <div className="crius-service-content"><span className="crius-service-number">Service {service.number}</span><h3>{service.title}</h3><p>{service.description}</p></div>
              <div className="crius-service-image"><img src={service.image} alt={`${service.title} at Crius Lifesciences`} loading={index > 1 ? "lazy" : "eager"} decoding="async"/></div>
            </article>)}
          </div>
        </div>
      </div>
      <div className="services-controls"><button type="button" onClick={() => goToService(current - 1)} disabled={current === 0} aria-label="Previous service">←</button><div className="services-progress" aria-hidden="true"><div ref={progressRef} id="servicesProgressBar"/></div><span id="serviceCounter">{String(current + 1).padStart(2, "0")} / 05</span><button type="button" onClick={() => goToService(current + 1)} disabled={current === services.length - 1} aria-label="Next service">→</button></div>
    </div>
  </section>;
}

const criusFaqs = [
  { question: "How can I partner with Crius Life Sciences for product development?", answer: "Crius Life Sciences welcomes collaborations and partnerships for product development. We offer custom formulations, product design, and private labeling. Contact our business development team to discuss your requirements and explore partnership opportunities." },
  { question: "Do you provide white-label or co-branding opportunities?", answer: "Yes. Crius offers white-label and co-branding options and can help develop products that align with your brand identity while maintaining quality and efficacy." },
  { question: "Can I get a free sample or trial run of your products for evaluation?", answer: "Crius Life Sciences offers samples and trial runs so you can evaluate product quality and performance. Contact the team to request samples for your business needs." },
  { question: "How can I request a custom formulation for my brand?", answer: "Crius specializes in customized formulations. Share your product requirements with the business development team to discuss a formulation tailored to your brand." },
  { question: "Can I collaborate with Crius on research and development projects?", answer: "Yes. Crius is open to R&D collaborations, including developing new products, improving existing products, and advancing innovation in the wellness sector." },
];

const enquiryCountries = ["India", "United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates", "Saudi Arabia", "Singapore", "South Africa", "Other"];
const enquiryCategories = ["Liposomal Technology", "Softgels", "Sachets", "Chewing Gums", "Gummies", "Tablets", "Premixes", "Liquid Filled Capsules", "Pharmaceuticals", "Other"];

function BusinessEnquirySection() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const openedAt = useRef(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 78%", toggleActions: "play none none none", once: true }, defaults: { ease: "power3.out" } })
        .from(".enquiry-contact", { y: 50, duration: .9 })
        .from(".enquiry-main h2", { y: 34, duration: .85 }, "-=.55")
        .from(".enquiry-field", { y: 30, duration: .7, stagger: .08 }, "-=.45")
        .from(".enquiry-submit", { y: 20, duration: .6 }, "-=.25");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const submitEnquiry = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    if (fields.get("website") || Date.now() - openedAt.current < 2500) {
      setStatus({ type: "error", message: "Please wait a moment and try again." });
      return;
    }
    fields.set("_form_loaded_at", String(openedAt.current));
    const config = window.criusHomepageConfig || {};
    if (typeof config.submitEnquiry !== "function") {
      setStatus({ type: "error", message: "Online submission is not connected yet. Please contact us by phone or email." });
      return;
    }
    setSubmitting(true);
    setStatus({ type: "", message: "Sending your enquiry…" });
    try {
      const result = await config.submitEnquiry(fields);
      if (!result || result.success !== true) throw new Error("Submission failed");
      setStatus({ type: "success", message: "Thank you. Your enquiry has been submitted." });
      form.reset();
      openedAt.current = Date.now();
    } catch {
      setStatus({ type: "error", message: "We could not send your enquiry. Please try again or contact us directly." });
    } finally {
      setSubmitting(false);
    }
  };

  return <section className="crius-enquiry" id="business-enquiry" ref={sectionRef} aria-labelledby="enquiry-heading">
    <div className="enquiry-container">
      <aside className="enquiry-contact"><span className="section-label">LET’S CONNECT</span><div className="contact-panel">
        <div className="contact-group"><h3>PHONE</h3><a href="tel:+917888493321">+91 78884 93321</a><a href="tel:+916283491835">+91 6283 491835</a></div>
        <div className="contact-group"><h3>EMAIL</h3><a href="mailto:domestic@criuslife.com">domestic@criuslife.com</a><a href="mailto:exports@criuslife.com">exports@criuslife.com</a></div>
        <div className="contact-group"><h3>ADDRESS</h3><p>Plot No. 50, Sector-82, JLPL Industrial Area, Airport Road, Mohali 160055 (PB), India</p></div>
      </div></aside>
      <div className="enquiry-main"><h2 id="enquiry-heading">Build Your Brand With Crius — Get Started Today</h2>
        <form id="criusEnquiryForm" ref={formRef} onSubmit={submitEnquiry} noValidate>
          <div className="enquiry-fields">
            <div className="enquiry-field"><input type="text" name="name" id="enquiryName" placeholder=" " autoComplete="name" required/><label htmlFor="enquiryName">YOUR NAME</label></div>
            <div className="enquiry-field"><input type="email" name="email" id="enquiryEmail" placeholder=" " autoComplete="email" required/><label htmlFor="enquiryEmail">EMAIL ADDRESS</label></div>
            <div className="enquiry-field"><input type="text" name="city" id="enquiryCity" placeholder=" " autoComplete="address-level2" required/><label htmlFor="enquiryCity">CITY</label></div>
            <div className="enquiry-field"><select name="country" id="enquiryCountry" aria-label="Country" defaultValue="" required><option value="" disabled>SELECT COUNTRY</option>{enquiryCountries.map((country) => <option key={country}>{country}</option>)}</select></div>
            <div className="enquiry-field"><input type="tel" name="phone" id="enquiryPhone" placeholder=" " autoComplete="tel" pattern="[+0-9 ()-]{7,}" title="Enter a valid phone number" required/><label htmlFor="enquiryPhone">PHONE NUMBER</label></div>
            <div className="enquiry-field"><select name="category" id="enquiryCategory" aria-label="Product category" defaultValue="" required><option value="" disabled>SELECT PRODUCT CATEGORY</option>{enquiryCategories.map((category) => <option key={category}>{category}</option>)}</select></div>
            <div className="enquiry-field full-width"><textarea name="message" id="enquiryMessage" placeholder=" " rows="5" required/><label htmlFor="enquiryMessage">YOUR MESSAGE…</label></div>
            <div className="enquiry-honeypot" aria-hidden="true"><label htmlFor="enquiryWebsite">Leave this field empty</label><input id="enquiryWebsite" name="website" tabIndex={-1} autoComplete="off"/></div>
          </div>
          <div className="enquiry-submit"><button type="submit" className="send-circle" disabled={submitting}><span>{submitting ? "SENDING" : "SEND"}</span><span className="send-arrow" aria-hidden="true">↗</span></button></div>
          <p id="enquiryStatus" className={status.type ? `is-${status.type}` : ""} role="status" aria-live="polite">{status.message}</p>
        </form>
      </div>
    </div>
  </section>;
}

function FrequentlyAskedQuestionsSection() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const left = sectionRef.current.querySelector(".faq-visual-left");
      const right = sectionRef.current.querySelector(".faq-visual-right");
      const leftMask = left.querySelector(".faq-image-mask");
      const rightMask = right.querySelector(".faq-image-mask");
      const leftImage = left.querySelector("img");
      const rightImage = right.querySelector("img");
      gsap.from(".faq-heading", { y: 34, duration: .9, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none", once: true } });
      gsap.from(".faq-item", { y: 24, duration: .65, stagger: .09, ease: "power2.out", scrollTrigger: { trigger: ".faq-accordion", start: "top 82%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(leftMask, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)", duration: .85, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true } });
      gsap.fromTo(rightMask, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)", duration: .85, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true } });
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(left, { y: 170, rotation: -5 }, { y: -110, rotation: 2, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.3 } });
        gsap.fromTo(right, { y: -130, rotation: 5 }, { y: 125, rotation: -2, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.3 } });
        gsap.fromTo(leftImage, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.3 } });
        gsap.fromTo(rightImage, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.3 } });
      });
      media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(left, { y: 36, rotation: -1.5 }, { y: -24, rotation: 0, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.fromTo(right, { y: -28, rotation: 1.5 }, { y: 34, rotation: 0, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    }, sectionRef);
    return () => { media.revert(); ctx.revert(); };
  }, []);

  return <section className="crius-faq" id="criusFaq" ref={sectionRef} aria-labelledby="faq-title"><div className="faq-layout">
    <div className="faq-visual faq-visual-left"><div className="faq-image-mask"><img src={asset("/images/services/research-development.webp")} alt="Crius research and product development" loading="lazy"/></div></div>
    <div className="faq-main"><div className="faq-heading"><span className="faq-eyebrow">Questions &amp; Answers</span><h2 id="faq-title"><strong>Frequently</strong> Asked<br/>Questions</h2></div>
      <div className="faq-accordion" id="criusFaqAccordion">{criusFaqs.map((item, index) => <article className={`faq-item${openIndex === index ? " is-open" : ""}`} key={item.question}>
        <button type="button" className="faq-question" id={`faq-question-${index}`} aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex((current) => current === index ? -1 : index)}><span>{item.question}</span><span className="faq-icon" aria-hidden="true"/></button>
        <div className="faq-answer" id={`faq-answer-${index}`} aria-labelledby={`faq-question-${index}`}><div className="faq-answer-inner"><p>{item.answer}</p></div></div>
      </article>)}</div>
    </div>
    <div className="faq-visual faq-visual-right"><div className="faq-image-mask"><img src={asset("/images/services/production-packaging.webp")} alt="Crius manufacturing and packaging operations" loading="lazy"/></div></div>
  </div></section>;
}

function LatestBlogsSection() {
  const sectionRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [feedState, setFeedState] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://criuslife.com/wp-json/wp/v2/posts?per_page=3&_embed=1", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Crius blog feed returned ${response.status}`);
        return response.json();
      })
      .then((items) => {
        const latest = (Array.isArray(items) ? items : []).map((post) => {
          const media = post?._embedded?.["wp:featuredmedia"]?.[0];
          const terms = post?._embedded?.["wp:term"]?.flat() ?? [];
          const category = terms.find((term) => term.taxonomy === "category");
          const plainTitle = post?.title?.rendered?.replace(/<[^>]*>/g, " ").replace(/&#8217;|&#039;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#8211;/g, "–").replace(/&#8212;/g, "—").replace(/\s+/g, " ").trim();
          return {
            id: post.id,
            title: plainTitle,
            url: post.link,
            date: post.date,
            image: media?.source_url,
            alt: media?.alt_text || plainTitle,
            category: category?.name || "Insights",
          };
        }).filter((post) => post.title && post.url && post.image && post.date)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3);
        setPosts(latest);
        setFeedState("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setFeedState("error");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (feedState !== "ready" || !posts.length || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      const words = section.querySelectorAll(".insight-word");
      const featured = section.querySelector(".insight-article.featured");
      const secondary = section.querySelectorAll(".insight-article.secondary");
      const ease = CustomEase.create("criusInsightsEase", "0.22,1,0.36,1");
      gsap.from(words, { yPercent: 110, duration: 1, stagger: .065, ease, scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none none", once: true } });
      if (featured) {
        const mask = featured.querySelector(".insight-image-mask");
        const image = featured.querySelector(".insight-image-parallax");
        const content = featured.querySelector(".insight-content");
        gsap.fromTo(mask, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.4, ease, scrollTrigger: { trigger: featured, start: "top 76%", toggleActions: "play none none none", once: true } });
        gsap.from(content, { y: 36, duration: .85, ease, scrollTrigger: { trigger: content, start: "top 84%", toggleActions: "play none none none", once: true } });
        gsap.fromTo(image, { yPercent: 10 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: featured, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      }
      secondary.forEach((article, index) => {
        const mask = article.querySelector(".insight-image-mask");
        const image = article.querySelector(".insight-image-parallax");
        const content = article.querySelector(".insight-content");
        const delay = index * .18;
        gsap.from(article, { x: 52, duration: .85, delay, ease, scrollTrigger: { trigger: article, start: "top 84%", toggleActions: "play none none none", once: true } });
        gsap.fromTo(mask, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.15, delay, ease, scrollTrigger: { trigger: article, start: "top 82%", toggleActions: "play none none none", once: true } });
        gsap.from(content, { y: 22, duration: .75, delay: delay + .12, ease, scrollTrigger: { trigger: article, start: "top 82%", toggleActions: "play none none none", once: true } });
        gsap.fromTo(image, { yPercent: 8 }, { yPercent: -7, ease: "none", scrollTrigger: { trigger: article, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      });
    }, section);
    return () => ctx.revert();
  }, [feedState, posts]);

  const renderPost = (post, featured = false) => <article className={`insight-article ${featured ? "featured" : "secondary"}`} key={post.id}>
    <a className="insight-image-link" href={post.url} aria-label={`Read ${post.title}`}>
      <div className="insight-image-mask"><div className="insight-image-parallax"><img src={post.image} alt={post.alt} loading="lazy" decoding="async"/></div></div>
    </a>
    <div className="insight-content">
      <div className="insight-meta"><span className="insight-category">{post.category}</span><time className="insight-date" dateTime={post.date}>{new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date(post.date))}</time></div>
      <h3 className="insight-title"><a href={post.url}>{post.title}</a></h3>
      <a className="insight-read-more" href={post.url}><span>Read More</span><span className="insight-arrow" aria-hidden="true">↗</span></a>
    </div>
  </article>;

  const heading = "Pharmaceutical & Nutraceutical Insights — Latest Blogs";
  return <section className="crius-insights" id="criusInsights" ref={sectionRef} aria-labelledby="insights-title">
    <div className="insights-container">
      <div className="insights-heading"><h2 id="insights-title" aria-label={heading}>{heading.split(" ").map((word, index) => <span className="insight-word-mask" key={`${word}-${index}`} aria-hidden="true"><span className="insight-word">{word}{index < heading.split(" ").length - 1 ? " " : ""}</span></span>)}</h2></div>
      {posts.length ? <div className="insights-grid">
        <div className="insights-featured">{renderPost(posts[0], true)}</div>
        <div className="insights-secondary">{posts.slice(1).map((post) => renderPost(post))}</div>
      </div> : <p className="insights-empty" role="status">{feedState === "loading" ? "Loading the latest Crius insights…" : feedState === "error" ? "Crius insights are temporarily unavailable." : "New insights coming soon."}</p>}
    </div>
  </section>;
}

const criusMedia = (file, year = "2025/03") => `https://criuslife.com/wp-content/uploads/${year}/${file}`;

const criusAdvantages = [
  { title: "Research-led development", copy: "From concept to formulation, Crius’s research and development capabilities help shape products for market needs." },
  { title: "Flexible product formats", copy: "A broad range of dosage forms and customized packaging options support each product’s intended use and brand." },
  { title: "Quality at every stage", copy: "GMP-compliant processes and quality controls support the product lifecycle from development through delivery." },
  { title: "Ready for global markets", copy: "Regulatory filing and documentation support helps partners address Indian and international requirements." },
];

function WhyPartnerWithCriusSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const mask = ref.current.querySelector(".partner-image-mask");
      const image = mask.querySelector("img");
      const productTile = ref.current.querySelector(".partner-product-float");
      gsap.fromTo(mask, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)", duration: 1.2, ease: "power4.inOut", scrollTrigger: { trigger: ref.current, start: "top 78%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(image, { scale: 1.18, yPercent: 8 }, { scale: 1.02, yPercent: -7, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      gsap.from(productTile, { x: 48, duration: .85, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 72%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(productTile, { yPercent: 15, rotation: 5 }, { yPercent: -12, rotation: -3, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.25 } });
      gsap.from(ref.current.querySelectorAll(".partner-copy > *"), { x: 36, stagger: .13, duration: .82, ease: CustomEase.create("partnerEase", "0.22,1,0.36,1"), scrollTrigger: { trigger: ref.current, start: "top 77%", toggleActions: "play none none none", once: true } });
      gsap.from(ref.current.querySelectorAll(".partner-pillar"), { x: 42, stagger: .12, duration: .75, ease: "power3.out", scrollTrigger: { trigger: ref.current.querySelector(".partner-pillars"), start: "top 86%", toggleActions: "play none none none", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-partner" id="why-crius" ref={ref} aria-labelledby="partner-title"><div className="partner-layout"><div className="partner-visual"><div className="partner-image-mask"><img src={asset("/images/services/production-packaging.webp")} alt="Crius manufacturing team preparing nutraceutical products" loading="lazy"/><span className="partner-image-wash"/><span className="partner-image-index">CRIUS / 01</span></div><div className="partner-product-float"><img src={asset("/images/technologies/gummies.webp")} alt="Crius gummy supplement format" loading="lazy"/><span>Product innovation</span></div><span className="partner-image-caption">Science · Production · Delivery</span></div><div className="partner-copy"><p className="homepage-eyebrow">A connected partner for your next product</p><h2 id="partner-title">Good ideas deserve a clear path to market.</h2><p className="partner-intro">Crius brings research, manufacturing, quality and regulatory support together to help partners take products from concept to commercialization.</p><div className="partner-pillars">{criusAdvantages.map((item, i) => <article className="partner-pillar" key={item.title}><span className="partner-number">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><span className="partner-arrow" aria-hidden="true">↗</span></article>)}</div><a className="partner-cta" href="#business-enquiry">Discuss your product <span aria-hidden="true">↗</span></a></div></div></section>;
}

function ManagementMessageSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const image = ref.current.querySelector(".management-portrait");
      gsap.fromTo(image, { clipPath: "inset(100% 0 0 0)", y: 45 }, { clipPath: "inset(0% 0 0 0)", y: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 78%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(image.querySelector("img"), { scale: 1.2, yPercent: 8 }, { scale: 1.04, yPercent: -5, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.15 } });
      gsap.from(ref.current.querySelectorAll(".management-copy > *"), { y: 28, stagger: .14, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(ref.current.querySelector("blockquote"), { clipPath: "inset(100% 0 0 0)", y: 22 }, { clipPath: "inset(0)", y: 0, duration: 1.05, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 56%", toggleActions: "play none none none", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-management" id="managementMessage" ref={ref} aria-labelledby="management-title">
    <div className="management-layout"><div className="management-portrait"><img src={criusMedia("chairman-img.webp", "2025/02")} alt="Mr. Venkata Subbarao Chinni, Chairman of Crius Lifesciences" loading="lazy"/></div>
      <div className="management-copy"><p className="homepage-eyebrow">A message from our leadership</p><h2 id="management-title">Building a healthier future, together.</h2><p>At Crius Lifesciences, our mission is to transform health and wellness through innovative, high-quality, and personalized solutions. We create advanced nutraceuticals and pharmaceuticals that address unique health needs and promote well-being. Guided by cutting-edge research and sustainable practices, we strive to set new standards in healthcare.</p><blockquote>“Together, let’s build a healthier, happier future.”</blockquote><span className="management-name">Mr. Venkata Subbarao Chinni</span></div>
    </div>
  </section>;
}

const groupFacilities = [
  { brand: "Crius Lifesciences", image: criusMedia("crams-home-04.webp", "2025/02"), description: "A WHO-GMP and Health Canada approved facility with an extensive range of nutraceutical products and dosage forms." },
  { brand: "Chimak", image: criusMedia("crams-home-03.webp", "2025/02"), description: "A GMP certified non-beta-lactam OSD facility for general pharmaceutical tablets, capsules and powders." },
  { brand: "R&D and F&D", image: criusMedia("Subsidaries-1.webp"), description: "A state-of-the-art R&D and F&D facility for formulation development, analytical method development and microbiological testing." },
  { brand: "Chiros", image: criusMedia("Subsidaries-4.webp"), description: "A WHO-GMP certified beta-lactam OSD facility manufacturing cephalosporin and penicillin tablets, capsules and dry syrup." },
];

function GroupCompaniesSection() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const panels = ref.current.querySelectorAll(".facility-panel");
      panels.forEach((panel, i) => {
        const image = panel.querySelector(".facility-image-motion");
        const revealFrom = i % 2 ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)";
        gsap.fromTo(panel, { clipPath: revealFrom, x: i % 2 ? 24 : -24 }, { clipPath: "inset(0)", x: 0, duration: 1.05, delay: i * .1, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 78%", toggleActions: "play none none none", once: true } });
        gsap.fromTo(image, { yPercent: i % 2 ? 12 : -10 }, { yPercent: i % 2 ? -10 : 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.25 } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-group" id="groupCompanies" ref={ref} aria-labelledby="group-title"><div className="group-inner"><p className="homepage-eyebrow">One group. Connected expertise.</p><h2 id="group-title">Crius Group of Companies</h2><div className="facility-panels" role="group" aria-label="Crius group facilities">{groupFacilities.map((facility, i) => <button type="button" aria-pressed={active === i} className={`facility-panel${active === i ? " is-active" : ""}`} key={facility.brand} onClick={() => setActive(i)}><div className="facility-image-motion"><img src={facility.image} alt="" loading="lazy"/></div><span className="facility-shade"/><span className="facility-label"><small>0{i + 1}</small><strong>{facility.brand}</strong><span className="facility-details">{facility.description}</span></span></button>)}</div></div></section>;
}

const complianceMarks = [
  { name: "ISO Standards", note: "Quality standards" },
  { name: "WHO-GMP", note: "Good manufacturing practice" },
  { name: "EU GMP", note: "Regulatory framework" },
  { name: "US FDA", note: "Registered facility", image: asset("/images/accreditations/fda1logo.jpg") },
  { name: "Health Canada", note: "Approved facility", image: asset("/images/accreditations/hcnlogo1.jpg") },
];
function AccreditationsSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".accreditations-copy > *", { y: 28, stagger: .12, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 82%", toggleActions: "play none none none", once: true } });
      gsap.from(".compliance-viewport", { clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: ref.current, start: "top 78%", toggleActions: "play none none none", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const marks = (copy = false) => <div className="compliance-group" aria-hidden={copy || undefined}>{complianceMarks.map((mark) => <div className="compliance-mark" key={mark.name}>{mark.image ? <img src={mark.image} alt={mark.name} loading="lazy"/> : <div className="compliance-wordmark"><span aria-hidden="true">✳</span><strong>{mark.name}</strong><small>{mark.note}</small></div>}</div>)}</div>;
  return <section className="crius-accreditations" id="accreditations" ref={ref} aria-labelledby="accreditation-title"><div className="accreditations-inner"><div className="accreditations-copy"><p className="homepage-eyebrow">Accreditations</p><div className="accreditations-heading-row"><h2 id="accreditation-title">Strict International<br/>Standards</h2><p>Our products meet the criteria of strict international standards, supporting product integrity and patient safety.</p></div></div><div className="compliance-viewport" aria-label="Crius quality frameworks and accreditations">{marks()} {marks(true)}</div></div></section>;
}

const globalFlags = [
  ["cambodia-flag.webp", "Cambodia"], ["chile-flag.webp", "Chile"], ["congo.webp", "Congo"], ["dominican-flag.webp", "Dominican Republic"], ["ecuador-flag.webp", "Ecuador"], ["french-west-africa-flag.webp", "French West Africa"], ["germany-flag.webp", "Germany"], ["ghana-flag.webp", "Ghana"], ["guatemala-flag.webp", "Guatemala"], ["honduras-flag.webp", "Honduras"], ["india-falg.webp", "India"], ["iti-flag.webp", "International destination"], ["kenya-flag.webp", "Kenya"], ["kuwait-flag.webp", "Kuwait"], ["malaysia-flag.webp", "Malaysia"], ["myanmar-flag.webp", "Myanmar"], ["nicaragua-flag.webp", "Nicaragua"], ["nigeria-flag.webp", "Nigeria"], ["oman-flag.webp", "Oman"], ["peru-flag.webp", "Peru"], ["philippines-flag.webp", "Philippines"], ["salvador-flag.webp", "El Salvador"], ["southafrica-flag.webp", "South Africa"], ["srilanka-flag.webp", "Sri Lanka"], ["tanzania-flag.webp", "Tanzania"], ["uae-flag.webp", "UAE"], ["uganda-flag.webp", "Uganda"], ["usa-flag.webp", "USA"], ["uzbekistan-flag.webp", "Uzbekistan"], ["zimbabwe-flag.webp", "Zimbabwe"],
].map(([file, country]) => ({ src: criusMedia(file, "2025/06"), country }));

function GlobalReachSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const map = ref.current.querySelector(".reach-map");
      const mapImage = map.querySelector("img");
      const line = ref.current.querySelector(".reach-route-path");
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(line, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: map, start: "top 72%", toggleActions: "play none none none", once: true } });
      gsap.from(map, { clipPath: "inset(0 100% 0 0)", duration: 1.25, ease: "power4.inOut", scrollTrigger: { trigger: map, start: "top 80%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(mapImage, { scale: 1.14, xPercent: 3 }, { scale: 1.02, xPercent: -2, ease: "none", scrollTrigger: { trigger: map, start: "top bottom", end: "bottom top", scrub: 1.35 } });
      gsap.from(ref.current.querySelectorAll(".reach-point"), { scale: 0, stagger: .12, duration: .65, ease: "back.out(2.2)", scrollTrigger: { trigger: map, start: "top 72%", toggleActions: "play none none none", once: true } });
      gsap.from(ref.current.querySelector(".reach-copy"), { x: -36, duration: .85, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none none", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const flagGroup = (duplicate = false) => <div className="reach-flag-group" aria-hidden={duplicate ? "true" : undefined}>{globalFlags.map((flag) => <div className="reach-flag" key={`${duplicate ? "copy-" : ""}${flag.country}`}><img src={flag.src} alt={duplicate ? "" : flag.country} loading="lazy"/><span>{flag.country}</span></div>)}</div>;
  return <section className="crius-reach" id="globalReach" ref={ref} aria-labelledby="reach-title"><div className="reach-inner"><div className="reach-copy"><p className="homepage-eyebrow">Connecting markets worldwide</p><h2 id="reach-title">Global Reach</h2><p>Our products are enjoyed by customers across the USA, Europe, Middle East, Latin America, South East Asia and Africa, making Crius a truly global health and wellness partner.</p><a href="#business-enquiry">Connect with us <span aria-hidden="true">↗</span></a></div><div className="reach-visual"><div className="reach-map"><img src={criusMedia("world-map-NEW.webp", "2025/05")} alt="Crius global reach map" loading="lazy"/><svg viewBox="0 0 1000 490" aria-hidden="true"><path className="reach-route-path" d="M522 244 Q433 184 318 180 M522 244 Q582 143 692 125 M522 244 Q616 306 754 304 M522 244 Q427 336 311 344 M522 244 Q543 122 540 82"/></svg><i className="reach-point point-india"/><i className="reach-point point-americas"/><i className="reach-point point-europe"/><i className="reach-point point-africa"/><i className="reach-point point-asia"/></div></div></div><div className="reach-flags" aria-label="Crius markets and destinations">{flagGroup()}{flagGroup(true)}</div></section>;
}

const privateProducts = ["W8.webp", "W2.webp", "vitamins3.webp", "vitamins-1.webp", "M7.webp", "M2.webp", "K6.webp", "B4.webp", "B6.webp", "I2.webp", "J3.webp", "K7.webp", "s11.webp", "vitamins5.webp"];
function PrivateLabelSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const imgs = ref.current.querySelectorAll(".private-product");
      gsap.from(imgs, { x: (i) => i % 2 ? 34 : -34, rotation: (i) => i % 2 ? 2.4 : -2.4, stagger: .08, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 76%", toggleActions: "play none none none", once: true } });
      imgs.forEach((tile, i) => {
        const image = tile.querySelector("img");
        gsap.fromTo(image, { clipPath: i % 2 ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)" }, { clipPath: "inset(0)", duration: 1.05, delay: i * .055, ease: "power4.out", scrollTrigger: { trigger: tile, start: "top 88%", toggleActions: "play none none none", once: true } });
        gsap.fromTo(tile, { y: i % 2 ? -16 : 20 }, { y: i % 2 ? 20 : -16, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      });
      gsap.from(ref.current.querySelectorAll(".private-copy > *"), { y: 25, stagger: .12, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 76%", toggleActions: "play none none none", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-private" id="privateLabel" ref={ref} aria-labelledby="private-title"><div className="private-inner"><div className="private-copy"><p className="homepage-eyebrow">Crius Lifesciences</p><h2 id="private-title">Your One-Stop Private Label Solution</h2><p>At Crius Lifesciences, we empower brands to deliver exceptional nutritional supplements that promote health, well-being, and a better quality of life. As a trusted partner in product development, delivery and supply, we offer end-to-end solutions to help you launch innovative products faster, with superior quality and efficacy.</p><a className="private-explore" href="#business-enquiry">Explore private label <span aria-hidden="true">↗</span></a></div><div className="private-gallery" aria-label="Crius private label product portfolio">{privateProducts.map((file, i) => <div className={`private-product product-${i + 1}`} key={file}><img src={criusMedia(file)} alt={`Crius private label product ${i + 1}`} loading="lazy"/></div>)}</div></div></section>;
}

function FunctionalNutritionSection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const mask = ref.current.querySelector(".nutrition-image-mask");
      const image = mask.querySelector("img");
      gsap.fromTo(mask, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)", duration: 1.25, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none none", once: true } });
      gsap.from(ref.current.querySelectorAll(".nutrition-copy > *"), { y: 28, stagger: .13, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(image, { scale: 1.18, yPercent: 9 }, { scale: 1.02, yPercent: -8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.25 } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-nutrition" id="functionalNutrition" ref={ref} aria-labelledby="nutrition-title"><div className="nutrition-layout"><div className="nutrition-image-mask"><img src={asset("/images/services/research-development.webp")} alt="Crius research and development for functional nutrition" loading="lazy"/></div><div className="nutrition-copy"><p className="homepage-eyebrow">Science shaped around people</p><h2 id="nutrition-title">Functional Nutrition</h2><h3>What makes Crius Life Sciences your preferred destination for private label.</h3><p>Functional nutrition is at the core of our product development philosophy. Unlike conventional approaches, it focuses on addressing the root causes of health concerns by considering individual biochemistry, lifestyle and genetics.</p><p>By understanding how nutrients impact cellular functions, immunity, digestion, inflammation and overall health, we create personalized solutions that go beyond treating symptoms. Our goal is to empower consumers with nutrition that works for their unique needs, enabling a healthier, more vibrant life.</p></div></div></section>;
}

const criusClientFiles = [
  "6b5afe042df5a5f8d3595ebdbc16023a-1024x1024-1.png", "186843-fourrts-logo-removebg-preview.png", "1533893123Lupin_Ltd-removebg-preview.png", "Alniche-Lifesciences-launches-awareness-campaign-GutHealthAwareness-removebg-preview.png", "Caplin_Point_Laboratories_Limited_Logo_3-removebg-preview.png", "Cirus-Web-Mockup-05-1024x1024-1.png", "Elder-Logo.png", "eris-1.png", "Glenmark.png", "HeathHKart.png", "images-removebg-preview.png", "images-removebg-preview-3.png", "ipca_labs_logo-1024x396-1.png", "Jagsonpal-Pharmaceuticals-Pvt-Ltd-200x200-removebg-preview.png", "JUBLFOOD.NS_BIG-bb4effec-removebg-preview.png", "logo-removebg-preview-2.png", "Oalnet-hc-logo-sm.png", "PHarmed.png", "Screenshot_2024-01-03_at_4.43.13_PM-removebg-preview.png", "Screenshot_2024-01-03_at_4.47.28_PM-removebg-preview-1.png", "Sheild-Logo-500.png", "Sun-Pharma-Logo-Vector-removebg-preview.png", "talesinfia.png", "wallace-removebg-preview.png", "ZYDUSLIFE.NS_BIG-d6d82914-1024x558-1.png",
].map((file) => ({ src: criusMedia(file), alt: file.split(".")[0].replace(/[-_]/g, " ") }));

function OurClientsSection() {
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const configuredClients = typeof window !== "undefined" ? window.criusHomepageConfig?.clients : null;
  const clients = Array.isArray(configuredClients) && configuredClients.length
    ? configuredClients.map((client, index) => ({ src: client.src || client.image || client.url, alt: client.alt || client.name || `Crius client ${index + 1}` })).filter((client) => client.src)
    : criusClientFiles;
  useEffect(() => {
    const section = ref.current;
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = section.querySelector(".clients-track");
    const group = section.querySelector(".clients-logo-group");
    const updateSpeed = () => { if (group) track.style.setProperty("--logo-duration", `${Math.max(15, group.getBoundingClientRect().width / 55)}s`); };
    updateSpeed();
    const observer = "ResizeObserver" in window ? new ResizeObserver(updateSpeed) : null;
    if (observer && group) observer.observe(group);
    const ctx = gsap.context(() => {
      gsap.from(section.querySelector(".clients-heading"), { y: 28, duration: .8, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 82%", toggleActions: "play none none none", once: true } });
      gsap.fromTo(section.querySelector(".clients-viewport"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none none", once: true } });
      gsap.from(section.querySelector(".clients-description"), { y: 24, duration: .8, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 65%", toggleActions: "play none none none", once: true } });
    }, section);
    return () => { observer?.disconnect(); ctx.revert(); };
  }, []);
  const group = (duplicate) => <div className="clients-logo-group" aria-hidden={duplicate ? "true" : undefined}>{clients.map((client, index) => <div className="client-logo" key={`${duplicate ? "copy-" : ""}${client.src}-${index}`}><img src={client.src} alt={duplicate ? "" : client.alt} loading="lazy"/></div>)}</div>;
  return <section className="crius-clients" id="criusClients" ref={ref} aria-labelledby="clients-title"><div className="clients-container"><h2 className="clients-heading" id="clients-title">GLOBAL BRANDS TRUST CRIUS — OUR CLIENTS</h2><div className="clients-viewport" tabIndex="0" aria-label="Original Crius client logos"><div className="clients-track">{group(false)}{group(true)}</div></div><div className="clients-description"><p>{window.criusHomepageConfig?.clientsDescription || "From product development to manufacturing and delivery, Crius Lifesciences supports its partners through innovative pharmaceutical and nutraceutical solutions."}</p><div className={`clients-extra${expanded ? " is-open" : ""}`} id="clientsExtra" aria-hidden={!expanded}><div className="clients-extra-inner"><p>Crius develops a broad portfolio of dosage forms, including tablets, capsules, softgels, sachets, chewing gums, gummies and premixes, and supports partners across markets in the USA, Middle East, Latin America, South East Asia, Africa and Europe.</p></div></div><button className="clients-read-more" type="button" aria-expanded={expanded} aria-controls="clientsExtra" onClick={() => setExpanded((value) => !value)}>{expanded ? "Read Less" : "Read More..."}</button></div></div></section>;
}

function CreateCTASection() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const section = ref.current;
      const timeline = gsap.timeline({ defaults: { ease: "power3.out", duration: .85 }, scrollTrigger: { trigger: section, start: "top 82%", once: true } });
      timeline.from(section.querySelector(".create-lets"), { x: -65, y: 18 }, 0)
        .from(section.querySelector(".create-word"), { x: 65, y: 18 }, .1)
        .from(section.querySelector(".create-arrow"), { x: 24, y: 24, duration: .7 }, .22)
        .from(section.querySelector(".create-contact"), { y: 24, duration: .7 }, .3);
      gsap.fromTo(section, { backgroundColor: "#000000" }, { backgroundColor: "#171717", ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 45%", scrub: 1 } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <section className="crius-create" id="criusCreate" ref={ref} aria-label="Let's create together"><div className="create-container"><div className="create-typography"><div className="create-line"><span className="create-lets">Let's</span></div><div className="create-line create-line-second"><span className="create-word">create</span></div><a href="#business-enquiry" className="create-arrow" aria-label="Contact Crius"><svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M10 90 90 10M10 10h80v80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></a></div><div className="create-contact"><p>Have a project or question? <a href="#business-enquiry">Contact Us</a></p></div></div></section>;
}

function SiteFooter({ isAboutPage }) {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => gsap.from(ref.current.querySelectorAll(".footer-column, .footer-bottom"), { y: 26, stagger: .1, duration: .75, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none", once: true } }), ref);
    return () => ctx.revert();
  }, []);
  return <footer className="site-footer" id="siteFooter" ref={ref}><div className="footer-inner"><div className="footer-column footer-brand"><a className="footer-wordmark" href={isAboutPage ? SITE_BASE + "#home" : "#home"} aria-label="Crius Group home"><img className="crius-brand-logo" src={asset("/images/crius-group-logo.png")} alt="Crius Group"/></a><p>Thoughtful health, made possible through science, quality and collaboration.</p><a className="footer-top" href={isAboutPage ? SITE_BASE + "#home" : "#home"}>Back to top ↑</a></div><div className="footer-column"><h2>Explore</h2><a href={isAboutPage ? SITE_BASE + "#about" : "#about"}>About Crius</a><a href={isAboutPage ? SITE_BASE + "#innovative-technologies" : "#innovative-technologies"}>Innovative Technologies</a><a href={isAboutPage ? SITE_BASE + "#criusServices" : "#criusServices"}>Manufacturing Services</a><a href={isAboutPage ? SITE_BASE + "#privateLabel" : "#privateLabel"}>Private Label</a></div><div className="footer-column"><h2>Discover</h2><a href={isAboutPage ? SITE_BASE + "#globalReach" : "#globalReach"}>Global Reach</a><a href={isAboutPage ? SITE_BASE + "#accreditations" : "#accreditations"}>Accreditations</a><a href={isAboutPage ? SITE_BASE + "#criusInsights" : "#criusInsights"}>Latest Blogs</a><a href={isAboutPage ? SITE_BASE + "#criusFaq" : "#criusFaq"}>FAQs</a></div><div className="footer-column"><h2>Contact</h2><a href="tel:+917888493321">+91 78884 93321</a><a href="mailto:domestic@criuslife.com">domestic@criuslife.com</a><a href="mailto:exports@criuslife.com">exports@criuslife.com</a><p>Plot No. 50, Sector-82, JLPL Industrial Area, Airport Road, Mohali 160055 (PB), India</p><div className="footer-social"><a href="https://www.linkedin.com/company/crius-group-of-companies" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://linktr.ee/criusgroup" target="_blank" rel="noreferrer">Social channels ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Crius Lifesciences</span><span><a href="https://criuslife.com/privacy-policy/">Privacy Policy</a><a href="https://criuslife.com/terms-and-conditions/">Terms &amp; Conditions</a></span></div></div></footer>;
}

const aboutStatistics = [
  { value: 19, suffix: "+", label: "Years of Expertise" },
  { value: 35, suffix: "+", label: "Countries" },
  { value: 1700, suffix: "+", label: "Commercialized Formulations" },
  { value: 40, suffix: "+", label: "Branded Ingredients" },
];

function AboutOpeningSection() {
  const ref = useRef(null);
  const movePurposePanel = (event) => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--spot-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 4}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
  };
  const resetPurposePanel = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = ref.current;
    if (!section) return;
    const counters = section.querySelectorAll(".about-stat-number");
    if (reduced) {
      counters.forEach((node, i) => { node.textContent = `${aboutStatistics[i].value.toLocaleString("en-IN")}${aboutStatistics[i].suffix}`; });
      return;
    }
    const ctx = gsap.context(() => {
      const reveal = { trigger: section, start: "top 78%", toggleActions: "play reverse play reverse" };
      gsap.from(".purpose-background", { x: 100, autoAlpha: .08, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.5 } });
      gsap.from(".purpose-image-mask", { clipPath: "inset(0 100% 0 0)", duration: 1.5, ease: "power3.inOut", scrollTrigger: reveal });
      gsap.fromTo(".purpose-lab-image", { scale: 1.08, y: 35 }, { scale: 1, y: -25, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.3 } });
      gsap.from(".purpose-intro-panel", { x: -85, autoAlpha: 0, duration: 1.2, delay: .18, ease: "power3.out", scrollTrigger: reveal });
      gsap.from(".purpose-copy-reveal", { x: -22, y: 16, autoAlpha: 0, duration: .72, stagger: .12, delay: .35, ease: "power3.out", scrollTrigger: reveal });
      gsap.from(".vision-card", { x: 90, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: reveal });
      gsap.from(".mission-card", { y: 80, autoAlpha: 0, duration: 1.2, delay: .2, ease: "power3.out", scrollTrigger: reveal });
      gsap.from(".purpose-icon", { rotation: -18, scale: .72, duration: .85, stagger: .18, delay: .3, ease: "back.out(1.5)", scrollTrigger: reveal });
      section.querySelectorAll(".purpose-stat-number").forEach((node, i) => {
        const counter = { value: 0 };
        gsap.to(counter, { value: aboutStatistics[i].value, duration: 2, ease: "power2.out", onUpdate: () => { node.textContent = `${Math.round(counter.value).toLocaleString("en-IN")}${aboutStatistics[i].suffix}`; }, scrollTrigger: { trigger: node, start: "top 90%", toggleActions: "play reverse play reverse" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return <section className="about-opening-page crius-purpose" id="criusPurpose" ref={ref} aria-labelledby="about-opening-title">
    <div className="purpose-background" aria-hidden="true">INNOVATION</div>
    <div className="purpose-container">
      <div className="purpose-intro">
        <div className="purpose-image-mask"><img className="purpose-lab-image" src={asset("/images/services/research-development.webp")} alt="Crius Lifesciences research laboratory" decoding="async"/><span className="purpose-image-caption">Research · Formulation · Discovery</span></div>
        <div className="purpose-intro-panel">
          <span className="purpose-eyebrow purpose-copy-reveal">About Us · Who We Are</span>
          <h1 id="about-opening-title" className="purpose-copy-reveal">At Crius LifeSciences</h1>
          <p className="purpose-copy-reveal">We transform ideas into high-quality health and wellness solutions through cutting-edge research, advanced manufacturing, and regulatory excellence. With 19+ years of expertise and a presence in 35+ countries, we specialize in end-to-end product development for pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals.</p>
          <div className="purpose-stats">{aboutStatistics.map((stat) => <div className="purpose-stat" key={stat.label}><strong className="purpose-stat-number">0+</strong><span>{stat.label}</span></div>)}</div>
        </div>
      </div>
      <div className="purpose-values">
        <div className="purpose-values-heading"><span>Our Purpose</span><span aria-hidden="true">Vision <i>↗</i> Mission</span></div>
        <article className="purpose-card vision-card" onPointerMove={movePurposePanel} onPointerLeave={resetPurposePanel}><span className="purpose-card-glow" aria-hidden="true"/><div className="purpose-card-header"><div className="purpose-icon"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M4 24C12 10 36 10 44 24C36 38 12 38 4 24Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.8"/><circle cx="24" cy="24" r="2" fill="currentColor"/></svg></div><span className="purpose-index">Our Vision</span></div><h2>Vision</h2><p>To be a global leader in innovative healthcare solutions, setting new benchmarks in product development, quality, and regulatory excellence. We aspire to transform the health and wellness industry by delivering cutting-edge formulations that improve lives, empower brands, and shape the future of pharmaceuticals, nutraceuticals, functional foods, and cosmeceuticals worldwide.</p></article>
        <article className="purpose-card mission-card" onPointerMove={movePurposePanel} onPointerLeave={resetPurposePanel}><span className="purpose-card-glow" aria-hidden="true"/><div className="purpose-card-header"><div className="purpose-icon"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="23" cy="25" r="18" stroke="currentColor" strokeWidth="1.8"/><circle cx="23" cy="25" r="11" stroke="currentColor" strokeWidth="1.8"/><circle cx="23" cy="25" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M23 25L42 6M33 6H42V15" stroke="currentColor" strokeWidth="2"/></svg></div><span className="purpose-index">Our Mission</span></div><h2>Mission</h2><p>Our mission is to deliver innovative, customized, and globally compliant formulations that empower brands to succeed in a competitive market. Through our commitment to quality, collaboration, and scientific integrity, we ensure a seamless journey from concept to commercialization—helping our partners create products that enhance lives worldwide.</p></article>
      </div>
    </div>
  </section>;
}

const criusLeaders = [
  {
    name: "Mr. Venkata Subbarao Chinni",
    designation: "Founder & Managing Director, Crius Group",
    image: asset("/images/leadership/venkata-subbarao-chinni.webp"),
    alt: "Mr. Venkata Subbarao Chinni, Founder and Managing Director",
    biography: "Mr. Venkata Subbarao Chinni is the visionary Founder and Managing Director of Crius Group. A pharmacy graduate with over two decades of experience in pharmaceutical and nutraceutical contract manufacturing, he has been instrumental in driving the company’s growth and innovation.\n\nUnder his dynamic leadership, Crius Group has expanded significantly, establishing three dedicated manufacturing facilities along with a state-of-the-art R&D cum F&D center. His strategic vision and commitment to excellence have earned Crius Group prestigious accolades, including the Pharma Ratan-2022 Award (Nutra Manufacturer of the Year) and the ET Health Award for Excellence in Nutraceutical Manufacturing and Innovations.\n\nBeyond overseeing corporate operations, Mr. Subbarao plays a key role in shaping strategic decisions and driving the company’s expansion. His expertise spans corporate services, marketing, production, finance, legal affairs, and indirect taxation.\n\nWith his entrepreneurial mindset, strong leadership, and deep industry knowledge, Mr. Subbarao continues to propel Crius Group forward, positioning it as a global leader in the pharmaceutical and nutraceutical sectors."
  },
  {
    name: "Dr. Rajani Chinni",
    designation: "Founder & Head of Medical Affairs",
    image: asset("/images/leadership/rajani-chinni.webp"),
    alt: "Dr. Rajani Chinni, Founder and Head of Medical Affairs",
    biography: "Dr. Rajani Chinni is the Founder and Head of Medical Affairs at Crius Group. A highly skilled dental surgeon with a strong foundation in clinical nutrition, she has been instrumental in shaping the company’s vision and product innovation.\n\nWith her deep expertise in medical science and clinical nutrition, Dr. Rajani has played a pivotal role in the development of numerous groundbreaking products at Crius Group. Her commitment to scientific research and innovation has helped create solutions that enhance health and well-being.\n\nA firm believer in agile business models, disruptive technologies, and data-driven analytics, she is dedicated to fostering a future-ready workforce that drives meaningful advancements in healthcare. Through her leadership, Crius Group continues to pioneer transformative solutions that make a lasting impact on people’s lives."
  }
];

function LeadershipSection() {
  const sectionRef = useRef(null);
  const dialogRef = useRef(null);
  const [activeLeader, setActiveLeader] = useState(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      media.add("(min-width: 768px)", () => {
        const stage = section.querySelector(".leadership-stage");
        const circle = section.querySelector(".leadership-circle");
        const intro = section.querySelector(".leadership-intro");
        const panels = section.querySelectorAll(".leader-panel");
        const images = section.querySelectorAll(".leader-image-mask img");
        const headings = section.querySelectorAll(".leader-heading");
        section.classList.add("has-animation");
        gsap.set(panels[0], { xPercent: -118, autoAlpha: 0 });
        gsap.set(panels[1], { xPercent: 118, autoAlpha: 0 });
        gsap.set(headings, { y: 28, autoAlpha: 0 });
        gsap.set(images, { scale: 1.15 });
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.8)}`,
            pin: stage,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: (self) => stage.classList.toggle("leadership-pinned", self.isActive)
          }
        });
        timeline
          .to(circle, { scale: () => Math.hypot(stage.clientWidth, stage.clientHeight) / circle.offsetWidth * 1.12, duration: .64, ease: "none" }, 0)
          .to(intro, { autoAlpha: 0, scale: .92, duration: .16, ease: "power2.out" }, .36)
          .to(panels[0], { xPercent: 0, autoAlpha: 1, duration: .44, ease: "power3.out" }, .40)
          .to(panels[1], { xPercent: 0, autoAlpha: 1, duration: .44, ease: "power3.out" }, .44)
          .to(headings, { y: 0, autoAlpha: 1, duration: .25, stagger: .04, ease: "power2.out" }, .68)
          .to(images, { scale: 1, duration: .48, ease: "power2.out" }, .52)
          .to({}, { duration: .24 });
        const refreshOnLoad = () => ScrollTrigger.refresh();
        images.forEach((image) => { if (!image.complete) image.addEventListener("load", refreshOnLoad, { once: true }); });
        return () => { images.forEach((image) => image.removeEventListener("load", refreshOnLoad)); section.classList.remove("has-animation"); stage.classList.remove("leadership-pinned"); };
      });
      media.add("(max-width: 767px)", () => {
        const circle = section.querySelector(".leadership-circle");
        section.classList.add("has-mobile-animation");
        gsap.fromTo(circle, { scale: .72, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 90%", once: true } });
        section.querySelectorAll(".leader-panel").forEach((panel, index) => {
          gsap.from(panel, { x: index === 0 ? -38 : 38, autoAlpha: 0, duration: .85, ease: "power3.out", scrollTrigger: { trigger: panel, start: "top 88%", once: true } });
        });
        return () => section.classList.remove("has-mobile-animation");
      });
    }
    return () => media.revert();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeLeader === null || !dialog || dialog.open) return;
    dialog.showModal();
  }, [activeLeader]);

  const closeBiography = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setActiveLeader(null);
  };

  return <section className="crius-leadership" id="criusLeadership" ref={sectionRef} aria-label="Our Leadership">
    <div className="leadership-stage">
      <div className="leadership-circle" aria-hidden="true"/>
      <div className="leadership-intro"><img className="leadership-logo" src={asset("/images/leadership/crius-logo-white.png")} alt="Crius Lifesciences"/><h2>Meet Our Leadership</h2></div>
      <div className="leadership-grid">
        {criusLeaders.map((leader, index) => <article className={`leader-panel ${index === 0 ? "leader-left" : "leader-right"}`} key={leader.name}>
          <div className="leader-heading"><h3>{leader.name}</h3><p>{leader.designation}</p></div>
          <div className="leader-image-mask"><img src={leader.image} alt={leader.alt} loading="eager" decoding="async"/></div>
          <button className="leader-biography" type="button" onClick={() => setActiveLeader(index)}><span>Read Biography</span><span className="leader-arrow" aria-hidden="true">↗</span></button>
        </article>)}
      </div>
    </div>
    <dialog className="leadership-dialog" ref={dialogRef} aria-labelledby="biographyName" onClose={() => setActiveLeader(null)}>
      <button type="button" className="biography-close" onClick={closeBiography} aria-label="Close biography">×</button>
      {activeLeader !== null && <div className="biography-layout"><img src={criusLeaders[activeLeader].image} alt={criusLeaders[activeLeader].alt}/><div className="biography-content"><span>Our Leadership</span><h2 id="biographyName">{criusLeaders[activeLeader].name}</h2><p className="biography-designation">{criusLeaders[activeLeader].designation}</p><div className="biography-text">{criusLeaders[activeLeader].biography}</div></div></div>}
    </dialog>
  </section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen,setSearchOpen]=useState(false); const heroRef=useRef(null);
  const isAboutPage = window.location.pathname.replace(/\/+$/, "") === (SITE_BASE + "about-us").replace(/\/+$/, "");
  useLayoutEffect(() => {
    if (isAboutPage || matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)").matches) return;
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    const smoother = ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: .65, smoothTouch: 0, effects: false });
    // Large mouse-wheel bursts can cross several reveals before they become readable.
    // Keep each wheel step bounded while leaving touch, keyboard and nested scrollers native.
    let wheelTarget = window.scrollY;
    const handleWheel = (event) => {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      let element = event.target;
      while (element && element !== document.body) {
        const style = getComputedStyle(element);
        if (element.scrollHeight > element.clientHeight + 1 && /auto|scroll/.test(style.overflowY)) return;
        element = element.parentElement;
      }
      event.preventDefault();
      const pixels = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1);
      const step = Math.sign(pixels) * Math.min(Math.abs(pixels) * .65, 230);
      wheelTarget = Math.max(0, Math.min(ScrollTrigger.maxScroll(window), wheelTarget + step));
      window.scrollTo(0, wheelTarget);
    };
    const syncWheelTarget = () => { wheelTarget = window.scrollY; };
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", syncWheelTarget, { passive: true });
    const handleAnchor = (event) => {
      const link = event.target.closest('a[href^="#"]');
      const hash = link?.getAttribute("href");
      const target = hash?.length > 1 && document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", hash);
      smoother.scrollTo(target, true, "top 76px");
    };
    document.addEventListener("click", handleAnchor);
    if (window.location.hash) smoother.scrollTo(window.location.hash, false, "top 76px");
    ScrollTrigger.refresh();
    return () => { document.removeEventListener("click", handleAnchor); window.removeEventListener("wheel", handleWheel); window.removeEventListener("scroll", syncWheelTarget); smoother.kill(); document.documentElement.style.scrollBehavior = previousBehavior; };
  }, [isAboutPage]);
  useEffect(()=>{ if(isAboutPage)return; const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches; const ctx=gsap.context(()=>{ const slides=gsap.utils.toArray(".hero-product-slide"); gsap.set(slides,{autoAlpha:0,x:0,y:0}); if(slides[0]) gsap.set(slides[0],{autoAlpha:1}); if(!reduced){ const intro=gsap.timeline({defaults:{ease:"power3.out"}}); intro.from(".site-header",{y:-24,autoAlpha:0,duration:.65}).from(".hero-label",{y:18,autoAlpha:0,duration:.5},"-=.25").from(".hero-intro",{y:20,autoAlpha:0,duration:.55},"-=.3").from(".hero-title-line span",{yPercent:110,autoAlpha:0,duration:.75,stagger:.12},"-=.25").from(".hero-products",{x:48,autoAlpha:0,duration:.8},"-=.55").from(".hero-description",{y:18,autoAlpha:0,duration:.55},"-=.4"); gsap.to(".hero-content",{y:-25,scrollTrigger:{trigger:".hero-section",start:"top top",end:"bottom top",scrub:1.2}}); gsap.to(".hero-products",{y:-70,scrollTrigger:{trigger:".hero-section",start:"top top",end:"bottom top",scrub:1.5}}); gsap.to(".hero-decoration",{y:-28,scrollTrigger:{trigger:".hero-section",start:"top top",end:"bottom top",scrub:2}}); } if(slides.length>1){const car=gsap.timeline({repeat:-1});slides.forEach((a,i)=>{const b=slides[(i+1)%slides.length];car.to({}, {duration:2.6}).to(a,{x:-58,y:-20,autoAlpha:0,duration:.72,ease:"power2.inOut"}).to(a.querySelector("img"),{scale:.92,rotation:-1.5,y:-14,duration:.55,ease:"power2.in"},"<").fromTo(b,{x:72,y:30,autoAlpha:0},{x:0,y:0,autoAlpha:1,duration:.55,ease:"power3.out",immediateRender:false},"<").fromTo(b.querySelector("img"),{scale:.84,rotation:3.5,y:28},{scale:1,rotation:0,y:0,duration:.68,ease:"power3.out",immediateRender:false},"<")}); const trigger=ScrollTrigger.create({trigger:heroRef.current,start:"top bottom",end:"bottom top",onEnter:()=>car.play(),onEnterBack:()=>car.play(),onLeave:()=>car.pause(),onLeaveBack:()=>car.pause()}); if(trigger.isActive)car.play(); else if(window.scrollY < heroRef.current.offsetTop + heroRef.current.offsetHeight)car.play()} },heroRef); return()=>ctx.revert()},[]);

  return (
    <main className={isAboutPage ? "about-page" : "home-page"}>
      <header className="site-header"><div className="header-container"><a className="wordmark" href={isAboutPage ? SITE_BASE + "#home" : "#home"} aria-label="Crius Group home"><img className="crius-brand-logo" src={asset(isAboutPage ? "/images/crius-group-logo.png" : "/images/leadership/crius-logo-white.png")} alt="Crius Group"/></a><nav className={menuOpen?"main-navigation is-open":"main-navigation"} aria-label="Main navigation"><a href={isAboutPage ? SITE_BASE + "#home" : "#home"}>Home</a><a href={SITE_BASE + "about-us/"}>About Us</a><div className="nav-dropdown"><a href={isAboutPage ? SITE_BASE + "#innovative-technologies" : "#innovative-technologies"}>Our Products <span>⌄</span></a><div className="dropdown-panel"><a href={isAboutPage ? SITE_BASE + "#innovative-technologies" : "#innovative-technologies"}>Product Technologies</a><a href={isAboutPage ? SITE_BASE + "#privateLabel" : "#privateLabel"}>Private Label</a></div></div><a href={isAboutPage ? SITE_BASE + "#accreditations" : "#accreditations"}>Certifications</a><a href={isAboutPage ? SITE_BASE + "#criusServices" : "#criusServices"}>Infrastructure</a><a href={isAboutPage ? SITE_BASE + "#business-enquiry" : "#business-enquiry"}>Contact Us</a></nav><div className="header-actions"><a className="catalogue-button" href={isAboutPage ? SITE_BASE + "#innovative-technologies" : "#innovative-technologies"}>Catalogue ↗</a><button className="icon-button" onClick={()=>setSearchOpen(true)} aria-label="Open search">⌕</button><button className={`menu-toggle ${menuOpen?"active":""}`} onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}><span/><span/></button></div></div>{searchOpen&&<div className="search-overlay"><form onSubmit={e=>{e.preventDefault();setSearchOpen(false)}}><input autoFocus placeholder="Search Crius Life" aria-label="Search Crius Life"/><button>Search ↗</button></form><button className="search-close" onClick={()=>setSearchOpen(false)} aria-label="Close search">×</button></div>}</header>
      {isAboutPage ? <><AboutOpeningSection /><LeadershipSection /><SiteFooter isAboutPage /></> : <div id="smooth-wrapper"><div id="smooth-content">
        <section className="hero-section" id="home" ref={heroRef}><i className="hero-decoration floating-dot-small"/><i className="hero-decoration floating-dot-large"/><i className="hero-decoration rotating-ring"><span className="rotating-ring-orbit"/></i><div className="hero-container"><div className="hero-content"><p className="hero-label">Innovative health and wellness solutions</p><p className="hero-intro">Crius Lifesciences</p><h1 className="hero-title"><span className="hero-title-line"><span>Transforming health</span></span><span className="hero-title-line hero-title-second"><i className="hero-capsule"/><span>and wellness</span></span></h1><p className="hero-description">At Crius Lifesciences, our mission is to transform health and wellness through innovative, high-quality, and personalized solutions. We create advanced nutraceuticals and pharmaceuticals that address unique health needs and promote well-being.</p></div><div className="hero-products" aria-label="Crius Life product images">{products.map((src,i)=><div className="hero-product-slide" key={src}><img src={src} alt="Crius Lifesciences nutraceutical products" loading={i?"lazy":"eager"}/></div>)}</div></div></section>
        <DrivingInnovationSection />
        <TechnologyAccordionSection />
        <GroupCompaniesSection />
        <ServicesSection />
        <GlobalReachSection />
        <PrivateLabelSection />
        <BusinessEnquirySection />
        <FrequentlyAskedQuestionsSection />
        <WhyPartnerWithCriusSection />
        <OurClientsSection />
        <CreateCTASection />
        <AccreditationsSection />
        <SiteFooter isAboutPage={false} />
      </div></div>}
    </main>
  );
}

export default App;














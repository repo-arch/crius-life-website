// All copy here is taken from https://www.criuslife.com/ as published.
// Do not add figures, certifications or claims that are not on the source site.
import catalog from "./catalog.json";
import media from "./media.json";
import type { Img, Item } from "./types";

export { media };

export const company = {
  name: "Crius Group",
  legal: "Crius Life Sciences",
  address: "Plot No. 50, Sector-82, JLPL Industrial Area, Airport Road, Mohali 160055 (PB), India",
  phones: ["+91 6283 491835", "+91 78884 93321"],
  emails: { domestic: "domestic@criuslife.com", exports: "exports@criuslife.com", careers: "careers@criuslife.com" },
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/crius-group-of-companies/" },
    { name: "YouTube", href: "https://www.youtube.com/@criusgroupofcompanies" },
    { name: "Instagram", href: "https://www.instagram.com/criusgroup/" },
    { name: "Facebook", href: "https://www.facebook.com/share/18nHNXNwpp/?mibextid=wwXIfr" },
  ],
  videoId: "tKCy7-1Z5yk",
} as const;

const techOrder = [
  "liposomal-technology",
  "vege-softgels",
  "enteric-coated-softgels",
  "chewable-softgels",
  "mouth-melt-sachets",
  "effervescent-sachets",
  "chewing-gums",
  "gummies",
  "bi-layer-tablets",
  "acti-fiz-instant-hydration-nutrient-delivery",
  "premixes",
  "liquid-filled-capsules",
];

export const technologies = techOrder.flatMap((slug) => {
  const t = catalog.technologies.find((x) => x.slug === slug);
  return t ? [t] : [];
});

export function techImage(slug: string): Img | null {
  return catalog.technologies.find((t) => t.slug === slug)?.image ?? null;
}

const categoryMeta: Record<string, { name: string; blurb: string }> = {
  "bone-health": { name: "Bone Health", blurb: "Products that strengthen and support mobility" },
  "joint-health": { name: "Joint Health", blurb: "Long-term comfort and flexibility for an active lifestyle" },
  "womens-health": { name: "Women’s Health", blurb: "Supplements tailored for hormonal balance and reproductive health" },
  infertility: { name: "Infertility", blurb: "Enhancing fertility outcomes for both men and women" },
  "beauty-hair-skin-nails": { name: "Beauty (Hair, Skin, & Nails)", blurb: "Nutraceuticals that promote radiant beauty from within" },
  "essential-nutrients": { name: "Essential Nutrients", blurb: "Clinically validated ingredients to address key concerns related to essential nutrient intake" },
  "chronic-disease-management": { name: "Chronic Diseases (Diabetes, Cardiac, Liver Health)", blurb: "Holistic approaches to managing lifestyle diseases" },
  "cognition-memory-sleep": { name: "Cognition, Memory & Sleep", blurb: "Formulations that enhance cognition and improve rest" },
  "other-segments": { name: "Other Segments", blurb: "Specialized nutraceutical formulations across diverse wellness segments" },
};

export const categories = catalog.categories.map((c) => ({
  slug: c.slug,
  hero: c.hero,
  count: c.count,
  name: categoryMeta[c.slug]?.name ?? c.title,
  blurb: categoryMeta[c.slug]?.blurb ?? "",
}));

export function categoryName(slug: string): string {
  return categoryMeta[slug]?.name ?? slug;
}

export const aboutLinks = [
  { to: "/home/about-us/who-we-are", label: "Who We Are" },
  { to: "/home/about-us/our-leadership", label: "Our Leadership" },
  { to: "/home/about-us/our-expertise", label: "Our Expertise" },
  { to: "/home/about-us/industries-we-serve", label: "Industries We Serve" },
  { to: "/home/about-us/milestones", label: "Milestones" },
] as const;

export const primaryNav = [
  { to: "/home/about-us", label: "About Us" },
  { to: "/crams-services", label: "CRAMS Services" },
  { to: "/research", label: "Research" },
  { to: "/private-label", label: "Private Label" },
  { to: "/innovative-technologies", label: "Innovative Technologies" },
  { to: "/home/about-us/news-events-awards-copy", label: "News, Events & Awards" },
] as const;

// Figures exactly as published on criuslife.com (home counters, Our Expertise, Who We Are).
export const stats = [
  { value: 600, suffix: "+", label: "Satisfied clients" },
  { value: 35, suffix: "+", label: "Countries presence" },
  { value: 20, suffix: "+", label: "Years of experience" },
  { value: 1700, suffix: "+", label: "Formulations" },
] as const;

export const heroSlides = [
  {
    kicker: "CRAMS",
    title: "Contract Research and Manufacturing Services",
    text: "Accelerating drug development with scalable, compliant, end-to-end solutions",
    to: "/crams-services",
    cta: "Explore CRAMS services",
    images: ["liquid-filled-capsules", "vege-softgels", "bi-layer-tablets"],
  },
  {
    kicker: "Innovative Technologies",
    title: "Liposomal Technology",
    text: "Liposomal technology enhances nutrient delivery by encapsulating active ingredients in phospholipid bilayers for better absorption and bioavailability.",
    to: "/innovative-technologies",
    cta: "Discover liposomal technology",
    images: ["liposomal-technology", "enteric-coated-softgels", "chewable-softgels"],
  },
  {
    kicker: "Global Reach",
    title: "A truly global player in health and wellness",
    text: "Our products are enjoyed by customers across USA, Europe, Middle East, Latin America, South East Asia, and Africa, making us a truly global player in the health and wellness market.",
    to: "/home/contact-us",
    cta: "Connect with us",
    images: ["gummies", "mouth-melt-sachets", "effervescent-sachets"],
  },
] as const;

export const whyUs: (Item & { image: Img })[] = [
  {
    title: "Research & Development",
    text: "Leverage our robust R&D capabilities to innovate and upgrade your product lines. From concept to formulation, we partner with you to turn ideas into market-ready solutions",
    image: media.rd,
  },
  {
    title: "Production & Packaging",
    text: "Our comprehensive manufacturing services offer a vast array of dosage forms, paired with innovative and customized packaging options that meet your branding and functional needs",
    image: media.production,
  },
  {
    title: "Quality Control",
    text: "Quality is at the core of everything we do. Our stringent GMP-compliant processes ensure top-tier quality control throughout the entire product lifecycle, from inception to commercial delivery.",
    image: media.qc,
  },
  {
    title: "Supply Chain Management",
    text: "We bridge the gap between clients and upstream vendors, providing seamless supply chain management that ensures timely delivery and symbiotic relationships with all stakeholders.",
    image: media.supply,
  },
];

export const companies = [
  {
    name: "Crius Life Sciences",
    since: "2017",
    logo: media.companies.crius,
    photo: media.subs1,
    summary:
      "A WHO-GMP & Health Canada Approved facility with an extensive range of nutraceutical products of various segments and dosage forms.",
    points: [
      "Tablets: Effervescent, Film Coated, Enteric-Coated, Sustained Release, Bi-Layered, & Chewable Tablets",
      "Capsules: Veg HPMC Capsules, Regular Gelatin Capsules",
      "Softgels: Vege Softgels (Innovative Technology), Regular Softgels, Enteric-Coated Softgels & Chewable Softgels",
      "Sachet: Mouth Melt, Effervescent, Regular & Sugar free Sachets",
      "The plant is approved by Health Canada and registered with US FDA. It complies to EU GMP norms & is also WHO-GMP certified.",
    ],
  },
  {
    name: "Chimak Healthcare",
    since: "2005",
    logo: media.companies.chimak,
    photo: media.cramsHome4,
    summary:
      "A GMP certified Non-Beta Lactam OSD Facility for general pharmaceutical products in various dosage forms like Tablets, Capsules & Powder.",
    points: [
      "Manufacturer of various tablets and hard gelatin capsules and ready to use powders catering to various markets.",
      "Unique combinations with sustained release tablets & capsules, tablets in a capsule, micro pellets in capsule, GRS technology & many more.",
    ],
  },
  {
    name: "Welzo Research",
    since: "2023",
    logo: media.companies.welzo,
    photo: media.cramsHome3,
    summary:
      "A state-of-the-art R&D cum F&D facility for Formulation Development, Analytical Method Development, Microbiological testing etc.",
    points: [],
  },
  {
    name: "Chiros Pharma",
    since: "2010",
    logo: media.companies.chiros,
    photo: media.subs4,
    summary:
      "A WHO-GMP Certified Beta Lactam OSD Facility Involved in the Manufacturing of Cephalosporins & Penicillin range Tablets, Capsules & Dry Syrup.",
    points: [],
  },
];

export const milestones = [
  { year: "2005", text: "First facility Chimak Healthcare setup in Solan H.P.", logo: media.companies.chimak },
  { year: "2010", text: "Chiros Pharma, An exclusive Beta Lactam facility setup in 2010", logo: media.companies.chiros },
  { year: "2017", text: "Exclusive Nutraceutical plant setup in Baddi", logo: media.companies.crius },
  { year: "2023", text: "Inauguration of Welzo Research", logo: media.companies.welzo },
];

// Marks shown in the Accreditations block of the current site. Certificate copies are not on the site.
export const accreditations = [
  { label: "WHO-GMP", image: media.certs.who },
  { label: "US FDA", image: media.certs.fda },
  { label: "Health Canada", image: media.certs.hc },
  { label: "ISO 9001:2015", image: media.certs.iso },
  { label: "HACCP", image: media.certs.haccp },
  { label: "Halal India", image: media.certs.halal },
];

export const leaders = [
  {
    name: "Mr. Venkata Subbarao Chinni",
    role: "Founder & Managing Director, Crius Group",
    image: media.chairman,
    bio: [
      "Mr. Venkata Subbarao Chinni is the visionary Founder and Managing Director of Crius Group. A pharmacy graduate with over two decades of experience in pharmaceutical and nutraceutical contract manufacturing, he has been instrumental in driving the company’s growth and innovation.",
      "Under his dynamic leadership, Crius Group has expanded significantly, establishing three dedicated manufacturing facilities along with a state-of-the-art R&D cum F&D center. His strategic vision and commitment to excellence have earned Crius Group prestigious accolades, including the Pharma Ratan-2022 Award (Nutra Manufacturer of the Year) and the ET Health Award for Excellence in Nutraceutical Manufacturing and Innovations.",
      "Beyond overseeing corporate operations, Mr. Subbarao plays a key role in shaping strategic decisions and driving the company’s expansion. His expertise spans corporate services, marketing, production, finance, legal affairs, and indirect taxation.",
      "With his entrepreneurial mindset, strong leadership, and deep industry knowledge, Mr. Subbarao continues to propel Crius Group forward, positioning it as a global leader in the pharmaceutical and nutraceutical sectors.",
    ],
  },
  {
    name: "Dr. Rajani Chinni",
    role: "Founder & Head of Medical Affairs",
    image: media.rajani,
    bio: [
      "Dr. Rajani Chinni is the Founder and Head of Medical Affairs at Crius Group. A highly skilled dental surgeon with a strong foundation in clinical nutrition, she has been instrumental in shaping the company’s vision and product innovation.",
      "With her deep expertise in medical science and clinical nutrition, Dr. Rajani has played a pivotal role in the development of numerous groundbreaking products at Crius Group. Her commitment to scientific research and innovation has helped create solutions that enhance health and well-being.",
      "A firm believer in agile business models, disruptive technologies, and data-driven analytics, she is dedicated to fostering a future-ready workforce that drives meaningful advancements in healthcare. Through her leadership, Crius Group continues to pioneer transformative solutions that make a lasting impact on people’s lives.",
    ],
  },
];

export const chairmanMessage = {
  text: "At Crius Lifesciences, our mission is to transform health and wellness through innovative, high-quality, and personalized solutions. We create advanced nutraceuticals and pharmaceuticals that address unique health needs and promote well-being. Guided by cutting-edge research and sustainable practices, we strive to set new standards in healthcare.",
  quote: "Together, let’s build a healthier, happier future.",
};

export const regions = ["USA", "Europe", "Middle East", "Latin America", "South East Asia", "Africa"];

export const vacancies = [
  { department: "DRA", openings: "1", experience: "4 to 7 Years", qualification: "B.Pharma/M.Pharma" },
  { department: "DME", openings: "1", experience: "2 to 4 Years", qualification: "Graduate in related field" },
  { department: "Costing", openings: "1", experience: "4 to 5 Years", qualification: "Graduate in related field" },
  {
    department: "Market research analyst",
    openings: "1",
    experience: "4 to 8 Years",
    qualification:
      "Bachelor’s or Master’s degree in Pharmaceutical Sciences, Life Sciences, Business Analytics, Nutraceuticals Marketing, or a related field.",
  },
  { department: "Purchase miscellaneous", openings: "1", experience: "2 to 4 Years", qualification: "Graduation" },
  {
    department: "Regulatory documentation",
    openings: "1",
    experience: "Fresher",
    qualification: "MBA in Pharmaceutical Management / M. Pharma / M.Sc",
  },
];

export const post = {
  slug: "crams-powering-the-future-of-pharma-with-agile-innovation",
  title: "CRAMS – Powering the Future of Pharma with Agile Innovation",
  date: "May 30, 2025",
  isoDate: "2025-05-30",
  excerpt:
    "In the fast-paced world of pharmaceuticals, speed, precision, and compliance are everything. This is where Contract Research and Manufacturing Services (CRAMS) have emerged as a game-changer.",
  image: media.formulation,
  intro: [
    "**In the fast-paced world of pharmaceuticals, speed, precision, and compliance are everything.** This is where **Contract Research and Manufacturing Services (CRAMS)** have emerged as a game-changer—helping pharma companies reduce time-to-market, control costs, and scale efficiently.",
    "At **Crius Life Sciences**, we specialize in delivering integrated CRAMS solutions—from formulation development to large-scale GMP manufacturing of APIs and finished products. Our strength lies in combining scientific expertise with regulatory excellence and a deep understanding of global market dynamics.",
  ],
  blocks: [
    {
      title: "Why CRAMS Matters",
      bullets: [
        "**Faster Development**: Accelerate R&D and scale-up with expert-led processes.",
        "**Cost Efficiency**: Avoid high infrastructure investments by outsourcing to a trusted partner.",
        "**Regulatory Confidence**: Navigate complex compliance landscapes with ease.",
        "**Flexibility**: From early-stage trials to commercial manufacturing, CRAMS adapts to your needs.",
      ],
    },
    {
      title: "The Crius Advantage",
      bullets: [
        "End-to-end CRAMS capabilities under one roof",
        "State-of-the-art facilities and global quality standards",
        "Experienced teams across multiple therapeutic areas",
        "Client-centric approach for long-term partnerships",
      ],
    },
  ],
  outro:
    "As innovation drives the next wave of pharma growth, CRAMS is the engine behind it. With Crius Life Sciences, you gain more than a vendor—you gain a committed partner in success.",
};
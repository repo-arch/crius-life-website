export type Img = { src: string; w: number; h: number; alt: string };
export type Item = { title: string; text: string };
export type Faq = { q: string; a: string };

export type Technology = {
  slug: string;
  title: string;
  tagline: string;
  intro: string[];
  image: Img | null;
  advantages: Item[];
  benefits: Item[];
  faqs: Faq[];
  cta: { title: string; text: string };
};

export type ProductRef = {
  slug: string;
  category: string;
  name: string;
  image: Img | null;
  logo: Img | null;
};

export type Category = {
  slug: string;
  title: string;
  intro: string[];
  hero: Img | null;
  groups: { label: string; intro: string[]; products: ProductRef[] }[];
  cta: { title: string; text: string };
};

export type Product = {
  slug: string;
  category: string;
  name: string;
  headline: string;
  intro: string[];
  image: Img | null;
  who: { lead: string; bullets: string[] };
  helps: Item[];
  ingredients: Item[];
  why: string[];
  partner: Item | null;
};

export type Section = {
  kind: string;
  eyebrow: string;
  title: string;
  body: string[];
  bullets: string[];
  items: Item[];
  image: Img | null;
};
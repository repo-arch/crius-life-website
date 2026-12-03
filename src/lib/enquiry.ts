import { z } from "zod";

// Enquiry forms mirror the six forms (plus the catalogue request) on the current Crius contact page.
// Nothing here sends anything: the site prepares an email in the visitor's own mail app until a
// delivery backend is connected.

export type FieldKind = "text" | "email" | "tel" | "textarea" | "select" | "date";
export type Field = { name: string; label: string; kind: FieldKind; required?: boolean; options?: string[]; autoComplete?: string };
export type FormDef = { id: string; title: string; submit: string; fields: Field[] };

const person: Field[] = [
  { name: "fullName", label: "Full Name", kind: "text", required: true, autoComplete: "name" },
  { name: "company", label: "Company Name", kind: "text", autoComplete: "organization" },
  { name: "email", label: "Email Address", kind: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone Number", kind: "tel", required: true, autoComplete: "tel" },
  { name: "location", label: "Location", kind: "text", autoComplete: "address-level2" },
];

const contactMethod = ["Email", "Phone", "Virtual Meeting"];
const dayPart = ["Morning", "Afternoon", "Evening"];

export const forms: FormDef[] = [
  {
    id: "touch",
    title: "Get in Touch with Crius Life Sciences",
    submit: "Send Inquiry",
    fields: [
      ...person,
      { name: "interest", label: "Area of Interest", kind: "select", options: ["Product Development", "Custom Formulation", "Strategic Partnership", "Co-Branding", "White-labeling", "Other"] },
      { name: "message", label: "Message", kind: "textarea", required: true },
      { name: "contactMethod", label: "Preferred Contact Method", kind: "select", options: contactMethod },
      { name: "followUp", label: "Preferred Time for Follow-Up", kind: "select", options: dayPart },
    ],
  },
  {
    id: "quote",
    title: "Request a Quote for Custom Products",
    submit: "Request Quote",
    fields: [
      ...person,
      { name: "category", label: "Product Category", kind: "select", options: ["Custom Formulation", "White-label", "Co-Branding", "Branded Products", "Other"] },
      { name: "volume", label: "Quantity/Order Volume", kind: "text" },
      { name: "requirements", label: "Specific Requirements/Customization Needs", kind: "textarea" },
      { name: "delivery", label: "Target Delivery Date", kind: "date" },
      { name: "notes", label: "Additional Notes", kind: "textarea" },
    ],
  },
  {
    id: "expert",
    title: "Connect with an Expert for Partnership or Customization",
    submit: "Connect with an Expert",
    fields: [
      ...person,
      { name: "interest", label: "Interest Area", kind: "select", options: ["Product Development", "Strategic Partnership", "Research & Development", "Custom Formulation", "Market Entry Strategy", "Other"] },
      { name: "message", label: "Detailed Inquiry", kind: "textarea", required: true },
      { name: "contactMethod", label: "Preferred Contact Method", kind: "select", options: contactMethod },
      { name: "consultation", label: "Preferred Time for Consultation", kind: "select", options: dayPart },
    ],
  },
  {
    id: "locations",
    title: "Locations and Global Offices",
    submit: "Submit Inquiry",
    fields: [
      ...person.filter((f) => f.name !== "company"),
      { name: "office", label: "Office Location of Interest", kind: "select", options: ["Global Offices", "India", "United States", "Europe", "Other"] },
      { name: "message", label: "Specific Inquiry About Locations", kind: "textarea" },
    ],
  },
  {
    id: "sample",
    title: "Request for sample",
    submit: "Request Sample",
    fields: [
      ...person,
      { name: "product", label: "Product of Interest", kind: "select", options: ["Vege Softgels", "Liposomal Technology", "Gummies", "Effervescent Sachets", "Custom Formulation", "Other"] },
      { name: "quantity", label: "Quantity Requested", kind: "text" },
      { name: "reason", label: "Reason for Request", kind: "textarea" },
      { name: "notes", label: "Additional Notes", kind: "textarea" },
    ],
  },
  {
    id: "partnership",
    title: "Explore White-Label & Private-Label",
    submit: "Submit Partnership Request",
    fields: [
      ...person,
      { name: "partnership", label: "Type of Brand Partnership", kind: "select", options: ["White-labeling", "Co-Branding", "Private Labeling", "Other"] },
      { name: "category", label: "Product Category of Interest", kind: "select", options: ["Nutraceuticals", "Dietary Supplements", "Functional Foods", "Other"] },
      { name: "volume", label: "Quantity/Order Volume", kind: "text" },
      { name: "requirements", label: "Additional Specifications/Custom Requirements", kind: "textarea" },
    ],
  },
  {
    id: "catalogue",
    title: "Request the Product Catalogue",
    submit: "Request Catalogue",
    fields: [
      { name: "fullName", label: "Your Name", kind: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Your Email", kind: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Mobile Number", kind: "tel", required: true, autoComplete: "tel" },
      { name: "company", label: "Organization", kind: "text", autoComplete: "organization" },
      { name: "location", label: "Location", kind: "text", autoComplete: "address-level2" },
    ],
  },
];

export function findForm(id: string | undefined): FormDef {
  return forms.find((f) => f.id === id) ?? (forms[0] as FormDef);
}

const rules: Record<FieldKind, z.ZodString> = {
  text: z.string().max(120, "Please keep this under 120 characters"),
  email: z.string().max(254, "This email address is too long").email("Enter a valid email address"),
  tel: z.string().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number, digits only"),
  textarea: z.string().max(1000, "Please keep this under 1,000 characters"),
  select: z.string().max(120),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
};

export type Values = Record<string, string>;
export type Validation = { ok: true; data: Values } | { ok: false; errors: Values };

export function validateEnquiry(form: FormDef, raw: Values): Validation {
  const data: Values = {};
  const errors: Values = {};
  for (const field of form.fields) {
    const value = (raw[field.name] ?? "").trim();
    if (!value) {
      if (field.required) errors[field.name] = `${field.label} is required`;
      continue;
    }
    if (field.kind === "select" && field.options && !field.options.includes(value)) {
      errors[field.name] = "Choose one of the listed options";
      continue;
    }
    const result = rules[field.kind].safeParse(value);
    if (!result.success) errors[field.name] = result.error.issues[0]?.message ?? "Check this field";
    else data[field.name] = value;
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

/** Plain-text enquiry, one "Label: value" line per answered field. */
export function enquiryText(form: FormDef, data: Values, subject?: string): string {
  const lines = form.fields.flatMap((f) => (data[f.name] ? [`${f.label}: ${data[f.name]}`] : []));
  return [form.title, ...(subject ? [`Regarding: ${subject}`] : []), "", ...lines].join("\n");
}

export function enquiryMailto(to: string, form: FormDef, data: Values, subject?: string): string {
  const title = [form.title, subject, data["fullName"]].filter(Boolean).join(" – ");
  return `mailto:${to}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(enquiryText(form, data, subject))}`;
}
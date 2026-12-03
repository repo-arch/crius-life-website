import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { company } from "@/content/site";
import { enquiryMailto, enquiryText, forms, validateEnquiry, type Field, type FormDef, type Values } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { Button, ButtonAnchor } from "./ui";

const control =
  "mt-2 w-full rounded-md border border-input bg-frame px-3.5 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring aria-[invalid=true]:border-destructive";

function FieldControl({ field, formId, error, value, onChange }: { field: Field; formId: string; error: string | undefined; value: string; onChange: (v: string) => void }) {
  const id = `${formId}-${field.name}`;
  const shared = {
    id,
    name: field.name,
    value,
    required: field.required ?? false,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div className={field.kind === "textarea" ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="text-sm font-medium">
        {field.label}
        {field.required ? <span className="text-primary"> *</span> : <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {field.kind === "textarea" ? (
        <textarea {...shared} rows={4} maxLength={1000} onChange={(e) => onChange(e.target.value)} className={control} />
      ) : field.kind === "select" ? (
        <select {...shared} onChange={(e) => onChange(e.target.value)} className={control}>
          <option value="">Select…</option>
          {(field.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={field.kind}
          autoComplete={field.autoComplete ?? "off"}
          maxLength={field.kind === "email" ? 254 : 120}
          onChange={(e) => onChange(e.target.value)}
          className={control}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type Prepared = { mailto: string; text: string; to: string };

export function ContactForms({ initialForm, subject }: { initialForm: string; subject: string | undefined }) {
  const uid = useId();
  const [formId, setFormId] = useState(() => forms.find((f) => f.id === initialForm)?.id ?? "touch");
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [mailbox, setMailbox] = useState<"exports" | "domestic">("exports");
  const [prepared, setPrepared] = useState<Prepared | null>(null);
  const [copied, setCopied] = useState(false);
  const status = useRef<HTMLDivElement>(null);
  const form: FormDef = forms.find((f) => f.id === formId) ?? (forms[0] as FormDef);

  useEffect(() => {
    if (prepared) status.current?.focus();
  }, [prepared]);

  function choose(id: string) {
    setFormId(id);
    setErrors({});
    setPrepared(null);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateEnquiry(form, values);
    if (!result.ok) {
      setErrors(result.errors);
      setPrepared(null);
      const first = form.fields.find((f) => result.errors[f.name]);
      if (first) document.getElementById(`${uid}-${first.name}`)?.focus();
      return;
    }
    setErrors({});
    const to = company.emails[mailbox];
    const next = { to, mailto: enquiryMailto(to, form, result.data, subject), text: enquiryText(form, result.data, subject) };
    setPrepared(next);
    setCopied(false);
    window.location.href = next.mailto;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
      <div role="tablist" aria-label="Type of enquiry" aria-orientation="vertical" className="flex flex-col border-t border-border">
        {forms.map((f) => {
          const selected = f.id === form.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`${uid}-tab-${f.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              onClick={() => choose(f.id)}
              className={cn(
                "flex items-center gap-3 border-b border-border py-4 text-left text-[0.9375rem] transition-colors",
                selected ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full transition-colors", selected ? "bg-primary" : "bg-border")} />
              {f.title}
            </button>
          );
        })}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${form.id}`}>
        <h3 className="h-sub">{form.title}</h3>
        {subject ? <p className="mt-2 text-sm text-muted-foreground">Regarding: {subject}</p> : null}
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Online delivery for this form is not connected yet. Submitting opens your own email app with the enquiry filled in,
          addressed to Crius — it is sent only when you press send there.
        </p>

        <form noValidate onSubmit={submit} className="mt-8">
          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {form.fields.map((field) => (
              <FieldControl
                key={`${form.id}-${field.name}`}
                field={field}
                formId={uid}
                error={errors[field.name]}
                value={values[field.name] ?? ""}
                onChange={(v) => setValues((prev) => ({ ...prev, [field.name]: v }))}
              />
            ))}
          </div>

          <fieldset className="mt-7">
            <legend className="text-sm font-medium">Send to</legend>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {(["exports", "domestic"] as const).map((key) => (
                <label key={key} className="flex cursor-pointer items-center gap-2.5">
                  <input type="radio" name="mailbox" value={key} checked={mailbox === key} onChange={() => setMailbox(key)} className="size-4 accent-primary" />
                  <span>
                    {key === "exports" ? "Exports enquiries" : "Domestic enquiries"}{" "}
                    <span className="text-muted-foreground">({company.emails[key]})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8">
            <Button type="submit" arrow>
              {form.submit}
            </Button>
          </div>
        </form>

        <div ref={status} tabIndex={-1} role="status" aria-live="polite" className="mt-8 outline-hidden">
          {prepared ? (
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-medium">Your enquiry is ready in your email app — it has not been sent yet.</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Press send in your email app to deliver it to {prepared.to}. If nothing opened, use the buttons below.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonAnchor href={prepared.mailto} variant="outline">
                  Open email app again
                </ButtonAnchor>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    void navigator.clipboard?.writeText(prepared.text).then(() => setCopied(true));
                  }}
                >
                  {copied ? "Enquiry text copied" : "Copy enquiry text"}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
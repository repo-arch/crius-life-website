import { createLink } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { magnetic } from "./motion";

type Variant = "primary" | "outline" | "ghost";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 will-change-transform";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-foreground hover:text-background",
  outline: "border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  ghost: "text-foreground hover:text-primary px-0",
};

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className="size-4 transition-transform duration-500 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
    />
  );
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; arrow?: boolean };

const MagneticAnchor = forwardRef<HTMLAnchorElement, AnchorProps>(function MagneticAnchor(
  { variant = "primary", arrow = true, className, children, ...rest },
  ref,
) {
  return (
    <a ref={ref} {...rest} {...magnetic()} className={cn(base, variants[variant], className)}>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </a>
  );
});

/** Magnetic pill link, typed against the route tree. */
export const ButtonLink = createLink(MagneticAnchor);

/** Same look for external links, mailto: and tel:. */
export function ButtonAnchor(props: AnchorProps) {
  return <MagneticAnchor {...props} />;
}

export function Button({
  variant = "primary",
  arrow = false,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button {...rest} {...magnetic()} className={cn(base, variants[variant], "disabled:opacity-60", className)}>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </button>
  );
}

/** Renders **bold** runs from the source copy without injecting HTML. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-foreground">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)} data-reveal="">
      <span aria-hidden="true" className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

/** Visible, clearly labelled gap for an original asset that could not be retrieved. */
export function MissingAsset({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-foreground/35 bg-surface p-6 text-center",
        className,
      )}
    >
      <span className="eyebrow">Asset to be supplied</span>
      <span className="max-w-sm text-sm text-muted-foreground">{label}</span>
    </div>
  );
}
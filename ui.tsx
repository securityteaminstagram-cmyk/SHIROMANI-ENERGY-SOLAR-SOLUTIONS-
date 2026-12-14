import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ArrowRightIcon } from "./Icons";

type Variant = "primary" | "solar" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-700 text-white hover:bg-forest-800 shadow-soft hover:shadow-lg hover:-translate-y-0.5",
  solar:
    "bg-solar-400 text-forest-950 hover:bg-solar-300 shadow-glow-solar hover:-translate-y-0.5",
  outline:
    "border border-forest-200 bg-white/70 text-forest-800 hover:border-forest-400 hover:bg-forest-50",
  ghost: "text-forest-800 hover:bg-forest-50",
  dark: "bg-forest-950 text-white hover:bg-forest-900 ring-1 ring-white/10",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm gap-2",
  md: "h-12 px-6 text-sm gap-2.5",
  lg: "h-14 px-7 text-base gap-3",
};

const baseClasses =
  "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function ButtonInner({
  children,
  withArrow,
  shine = true,
}: {
  children: ReactNode;
  withArrow?: boolean;
  shine?: boolean;
}) {
  return (
    <>
      {shine && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
      )}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
      {withArrow && (
        <ArrowRightIcon className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </>
  );
}

type ButtonAsLink = {
  href: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

type ButtonAsButton = {
  href?: undefined;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  shine?: boolean;
  children: ReactNode;
} & (ButtonAsLink | ButtonAsButton);

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  shine = true,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(baseClasses, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <a href={href} className={classes} {...anchorRest}>
        <ButtonInner withArrow={withArrow} shine={shine}>
          {children}
        </ButtonInner>
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      <ButtonInner withArrow={withArrow} shine={shine}>
        {children}
      </ButtonInner>
    </button>
  );
}

export function Eyebrow({
  children,
  className,
  tone = "green",
}: {
  children: ReactNode;
  className?: string;
  tone?: "green" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em]",
        tone === "green"
          ? "border-forest-200 bg-forest-50 text-forest-700"
          : "border-white/20 bg-white/10 text-forest-100",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "green" ? "bg-solar-500" : "bg-solar-400"
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone === "light" ? "light" : "green"}>{eyebrow}</Eyebrow>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.7rem]",
          tone === "light" ? "text-white" : "text-forest-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "light" ? "text-forest-100/85" : "text-ink-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

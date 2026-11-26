import { type ReactNode, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SurfaceTone } from "./SectionLabel";

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  tone?: SurfaceTone;
  size?: ButtonSize;
  withArrow?: boolean;
  typographyClassName?: string;
  children: ReactNode;
  className?: string;
}

type RouterLinkProps = BaseButtonProps & {
  to: string;
  href?: never;
  "aria-label"?: string;
  onClick?: () => void;
};

type ExternalLinkProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    to?: never;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = RouterLinkProps | ExternalLinkProps | NativeButtonProps;

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 gap-2",
  md: "px-5 py-3 gap-2.5",
  lg: "px-6 py-3.5 gap-3",
};

const SIZE_TEXT_CLASSES: Record<ButtonSize, string> = {
  sm: "text-[11px]",
  md: "text-xs",
  lg: "text-xs",
};

function getVariantClasses(variant: ButtonVariant, tone: SurfaceTone): string {
  if (variant === "primary") {
    return "bg-brand-blue text-white border border-brand-blue hover:bg-white hover:text-brand-blue";
  }

  if (variant === "outline") {
    return tone === "dark"
      ? "bg-transparent text-white border border-line-dark hover:border-white hover:bg-white hover:text-blue-950"
      : "bg-transparent text-ink border border-line-light hover:border-ink hover:bg-ink hover:text-cream";
  }

  // ghost
  return tone === "dark"
    ? "bg-transparent text-blue-300 border border-transparent hover:text-white px-1"
    : "bg-transparent text-ink border border-transparent hover:text-brand-blue px-1";
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    tone = "light",
    size = "md",
    withArrow = variant !== "ghost" ? true : false,
    typographyClassName,
    children,
    className,
  } = props;

  const typographyClasses =
    typographyClassName ??
    cn("font-mono uppercase tracking-[0.08em] font-medium", SIZE_TEXT_CLASSES[size]);

  const sharedClasses = cn(
    "group inline-flex items-center justify-center rounded-xs whitespace-nowrap transition-colors duration-200 motion-safe:active:scale-[0.98] cursor-pointer select-none",
    typographyClasses,
    SIZE_CLASSES[size],
    getVariantClasses(variant, tone),
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  if ("to" in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        aria-label={props["aria-label"]}
        onClick={props.onClick}
        className={sharedClasses}
      >
        {content}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    const {
      variant: _v,
      tone: _t,
      size: _s,
      withArrow: _w,
      typographyClassName: _tc,
      children: _c,
      className: _cl,
      href,
      ...anchorRest
    } = props;
    return (
      <a href={href} className={sharedClasses} {...anchorRest}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    tone: _t,
    size: _s,
    withArrow: _w,
    typographyClassName: _tc,
    children: _c,
    className: _cl,
    type = "button",
    ...buttonRest
  } = props;

  return (
    <button type={type} className={sharedClasses} {...buttonRest}>
      {content}
    </button>
  );
}

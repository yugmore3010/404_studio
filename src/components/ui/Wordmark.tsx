import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { AGENCY_NAME } from "@/data/content";
import { cn } from "@/lib/cn";

interface WordmarkProps {
  variant?: "button" | "plain";
  transparentOverHero?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Wordmark({
  variant = "button",
  transparentOverHero = false,
  onClick,
  className,
}: WordmarkProps) {
  if (variant === "plain") {
    return (
      <Link
        to="/"
        aria-label={`${AGENCY_NAME}, home`}
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-2.5 font-brand text-base font-bold tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-brand-blue",
          className,
        )}
      >
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-blue" />
        <span>{AGENCY_NAME}</span>
      </Link>
    );
  }

  return (
    <Button
      to="/"
      variant="primary"
      size="sm"
      withArrow={false}
      typographyClassName="font-brand text-sm font-bold normal-case tracking-[-0.02em]"
      aria-label={`${AGENCY_NAME}, home`}
      onClick={onClick}
      className={cn(
        "min-h-[44px] md:min-h-0 focus-visible:bg-white focus-visible:text-brand-blue",
        transparentOverHero &&
          "ring-1 ring-white/20 hover:ring-0 focus-visible:ring-0",
        className,
      )}
    >
      {AGENCY_NAME}
    </Button>
  );
}

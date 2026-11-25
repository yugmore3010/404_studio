import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SurfaceTone } from "@/components/ui/SectionLabel";

interface ContainerProps {
  children: ReactNode;
  tone?: SurfaceTone;
  guides?: boolean;
  className?: string;
  innerClassName?: string;
}

export function Container({
  children,
  tone = "light",
  guides = true,
  className,
  innerClassName,
}: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8", className)}>
      <div
        className={cn(
          guides && "border-x",
          guides && (tone === "dark" ? "border-line-dark" : "border-line-light"),
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

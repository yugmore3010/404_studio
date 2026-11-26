import { Github, Linkedin, Twitter } from "lucide-react";
import type { TeamMemberPlaceholder, TeamMemberSocial } from "@/data/content";
import { cn } from "@/lib/cn";

const SOCIAL_ICONS: Record<TeamMemberSocial["platform"], typeof Github> = {
  github: Github,
  x: Twitter,
  linkedin: Linkedin,
};

const SOCIAL_LABELS: Record<TeamMemberSocial["platform"], string> = {
  github: "GitHub",
  x: "X / Twitter",
  linkedin: "LinkedIn",
};

export function MemberPortrait({
  member,
  className,
}: {
  member: TeamMemberPlaceholder;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${member.name} portrait placeholder`}
      className={cn(
        "relative aspect-square w-full overflow-hidden border border-line-light bg-blue-950 grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-within:grayscale-0",
        className,
      )}
    >
      {/* Colour-rich studio lighting underneath grayscale filter */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            member.portraitSeed === "a"
              ? "radial-gradient(circle at 50% 35%, var(--color-brand-blue) 0%, var(--color-blue-900) 58%, var(--color-blue-950) 100%)"
              : member.portraitSeed === "b"
                ? "radial-gradient(circle at 65% 30%, var(--color-blue-300) 0%, var(--color-brand-blue) 42%, var(--color-blue-950) 92%)"
                : member.portraitSeed === "c"
                  ? "radial-gradient(circle at 35% 40%, var(--color-brand-blue) 0%, var(--color-blue-700) 48%, var(--color-blue-950) 95%)"
                  : member.portraitSeed === "d"
                    ? "radial-gradient(circle at 50% 65%, var(--color-brand-blue) 0%, var(--color-blue-900) 55%, var(--color-blue-950) 100%)"
                    : "radial-gradient(circle at 30% 65%, var(--color-blue-300) 0%, var(--color-brand-blue) 45%, var(--color-blue-950) 96%)",
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div aria-hidden="true" className="gradient-grid-overlay absolute inset-0" />

      {/* Minimalist portrait silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="relative z-10 h-full w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
      >
        <circle
          cx="100"
          cy="76"
          r="28"
          className="fill-blue-100/90 stroke-brand-blue"
          strokeWidth="1.5"
        />
        <path
          d="M46 184 C46 138, 154 138, 154 184 Z"
          className="fill-blue-300/35 stroke-blue-100/80"
          strokeWidth="1.5"
        />
        <rect
          x="16"
          y="16"
          width="168"
          height="168"
          fill="none"
          className="stroke-white/20"
          strokeWidth="1"
        />
      </svg>

      {/* Top-right monogram */}
      <span
        aria-hidden="true"
        className="absolute right-3 top-3 z-20 border border-line-dark bg-blue-950/75 px-2 py-0.5 font-dot text-sm text-blue-300"
      >
        {member.initials}
      </span>
    </div>
  );
}

export function MemberSocialLinks({
  member,
  className,
}: {
  member: TeamMemberPlaceholder;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {member.socials.map((social) => {
        const SocialIcon = SOCIAL_ICONS[social.platform];
        return (
          <a
            key={social.platform}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${member.name} on ${SOCIAL_LABELS[social.platform]}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-line-light bg-white text-ink/75 transition-colors duration-150 hover:border-brand-blue hover:bg-brand-blue hover:text-white"
          >
            <SocialIcon aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        );
      })}
    </div>
  );
}

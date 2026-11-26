import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function NotFoundPage() {
  return (
    <GradientBackdrop variant="hero" className="-mt-16 pt-16">
      <Container tone="dark">
        <div className="px-6 py-24 sm:px-10 sm:py-32">
          <SectionLabel tone="dark" index="404">
            not found
          </SectionLabel>
          <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl">
            <span className="font-light">Requested route</span>{" "}
            <span className="font-dot font-normal text-blue-300">was not</span>{" "}
            <span className="font-bold">located.</span>
          </h1>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/75">
            The project or page you requested does not exist in this archive. Browse selected work
            or return to the studio overview.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" variant="primary" size="md">
              Back to Home
            </Button>
            <Button to="/work" variant="outline" tone="dark" size="md">
              Browse Work
            </Button>
          </div>
        </div>
      </Container>
    </GradientBackdrop>
  );
}

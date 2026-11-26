import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePageMeta } from "@/lib/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "404 — Route Not Found",
    description: "The requested page or case study could not be located.",
    path: "/404",
  });

  return (
    <GradientBackdrop variant="hero" className="-mt-16 pt-16">
      <Container tone="dark">
        <div className="px-6 py-24 sm:px-10 sm:py-32">
          <SectionLabel tone="dark" index="ERR">
            route not found
          </SectionLabel>

          <p
            aria-hidden="true"
            className="mt-8 font-dot text-7xl leading-none text-blue-300 sm:text-9xl"
          >
            404
          </p>

          <h1 className="mt-4 max-w-2xl font-display text-3xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            <span className="font-light">Requested route</span>{" "}
            <span className="font-bold">was not located.</span>
          </h1>

          <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-[0.08em] leading-relaxed text-white/70">
            [ status: 404 ] // the requested path does not exist or has moved.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/" variant="primary" size="lg">
              Back home
            </Button>
            <Button to="/work" variant="outline" tone="dark" size="lg">
              Browse work
            </Button>
          </div>
        </div>
      </Container>
    </GradientBackdrop>
  );
}

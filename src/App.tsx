import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HomePage } from "@/pages/HomePage";
import { StyleguidePage } from "@/pages/StyleguidePage";

function RoutePlaceholder404() {
  return (
    <GradientBackdrop variant="hero" className="-mt-16 pt-16">
      <Container tone="dark">
        <div className="px-6 py-24 sm:px-10 sm:py-32">
          <SectionLabel tone="dark" index="404">
            route pending
          </SectionLabel>
          <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl">
            <span className="font-light">This page</span>{" "}
            <span className="font-dot font-normal text-blue-300">arrives</span>{" "}
            <span className="font-bold">in a later stage.</span>
          </h1>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/75">
            Case studies, team, studio, and contact pages are scheduled for upcoming build stages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" variant="primary" size="md">
              Back to Home
            </Button>
            <Button to="/styleguide" variant="outline" tone="dark" size="md">
              View Styleguide
            </Button>
          </div>
        </div>
      </Container>
    </GradientBackdrop>
  );
}

function AppShell() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-ink">
      <Navbar tone="dark" />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/styleguide" element={<StyleguidePage />} />
              <Route path="*" element={<RoutePlaceholder404 />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

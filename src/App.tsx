import { useEffect } from 'react';
import { useRoute } from './lib/route';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Dock } from './components/Dock';
import { ProofStrip } from './components/ProofStrip';
import { Pillars } from './components/Pillars';
import { FillText } from './components/FillText';
import { BuildPage, MotionPage, MusicPage } from './components/Pages';
import { CommandPalette } from './components/CommandPalette';
import { HeyBio } from './components/HeyBio';
import { Credentials } from './components/Credentials';
import { FooterCTA } from './components/FooterCTA';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { getLenis, gsap, ScrollTrigger, installRevealSafetyNet, prefersReducedMotion, useSmoothScroll } from './lib/scroll';
import { splitWords } from './lib/scrollFx';
import { registerVelocitySource } from './sound';


/* framer-motion's whileInView ships no fallback of its own; without this the
   case studies and credentials render blank if its observer never delivers. */
const WHILE_IN_VIEW = [
  '.case-phase',
  '.case-panel',
  '.case-hero',
  '.cert-card',
  '.tl-entry',
  '.proof-cell',
  '.hey-title',
  '.hey-col-1',
  '.hey-col-2',
  '.hey-col-3',
  '.cta-title',
  '.section-title .word',
  // Switched from `animate` to `whileInView` so tiles resolve as they arrive;
  // that made 41 tiles — most of the creative evidence — observer-dependent.
  '.studio-tile',
];

function App() {
  useSmoothScroll();
  const route = useRoute();

  /* Section titles rise word by word out of a mask. Split is done over text
     nodes only, so the <em> that carries the serif accent survives. */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('.section-title').forEach(title => {
        splitWords(title);
        const words = title.querySelectorAll('.word');
        if (!words.length) return;
        gsap.fromTo(
          words,
          { yPercent: 118, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            stagger: 0.04,
            scrollTrigger: { trigger: title, start: 'top 88%', once: true },
          }
        );
      });
    });
    return () => ctx.revert();
  }, [route]);

  /* The nav sits over whatever is behind it, so it has to know when the dark
     chapter is under it. Watch only the strip of viewport the nav occupies. */
  useEffect(() => {
    const els = document.querySelectorAll('.screening');
    if (!els.length) return;
    const on = new Set<Element>();
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
        document.documentElement.toggleAttribute('data-chapter-dark', on.size > 0);
      },
      { rootMargin: '0px 0px -92% 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => {
      io.disconnect();
      document.documentElement.removeAttribute('data-chapter-dark');
    };
  }, [route]);

  // A new page means new triggers and new reveal targets.
  useEffect(() => {
    installRevealSafetyNet(WHILE_IN_VIEW);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [route]);

  useEffect(() => {
    // Polled only while sound is enabled, not for the life of the page.
    registerVelocitySource(() => (getLenis() as unknown as { velocity?: number })?.velocity ?? 0);
  }, []);

  return (
    <>
      <div className="grain-overlay" aria-hidden />
      <ScrollProgress />
      <Navigation route={route} />

      <main key={`page-${route}`}>
        {route === 'build' && <BuildPage />}
        {route === 'motion' && <MotionPage />}
        {route === 'music' && <MusicPage />}
        {route === 'home' && (
          <>
            {/* The pitch, in about ten screens: claim → numbers → the three
                jobs, each one click from its full page → person → contact. */}
            <Hero />
            <ProofStrip />
            <FillText
              lines={[
                [{ text: 'Most people build the product' }, { text: 'or', em: true }, { text: 'make the ad.' }],
                [{ text: 'I do both, and' }, { text: 'ship them together.', em: true }],
              ]}
            />
            <Pillars />
            <HeyBio />
            <Credentials />
          </>
        )}
      </main>

      <FooterCTA />
      <Footer />
      <CommandPalette />
      <Dock key={`dock-${route}`} />
    </>
  );
}

export default App;

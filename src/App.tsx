import { useCallback, useRef, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { ImpactBand } from "./components/ImpactBand";
import { DirectorsSection } from "./components/DirectorsSection";
import { Approach } from "./components/Approach";
import { Footer } from "./components/Footer";
import { ChatWidget } from "./components/ChatWidget";
import { FloatCta } from "./components/FloatCta";
import { SplashScreen } from "./components/SplashScreen";
import { useHomeReveal } from "./hooks/useHomeReveal";
import { useSectionReveal } from "./hooks/useSectionReveal";
import { scrollToPageTop, useFreshStart } from "./hooks/useFreshStart";
import { useLenis } from "./hooks/useLenis";

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appReady, setAppReady] = useState(false);
  const irisDoneRef = useRef(false);
  const heroVisibleRef = useRef(false);

  useFreshStart();
  useLenis(!showSplash);
  const { rootRef, playReveal } = useHomeReveal();
  useSectionReveal(appReady);

  const tryDismissSplash = useCallback(() => {
    if (!irisDoneRef.current || !heroVisibleRef.current) return;
    setShowSplash(false);
    scrollToPageTop();
  }, []);

  const handleSplashRevealStart = useCallback(() => {
    scrollToPageTop();
    playReveal({
      onHeroComplete: () => {
        heroVisibleRef.current = true;
        tryDismissSplash();
      },
      onPageReady: () => {
        setAppReady(true);
      },
    });
  }, [playReveal, tryDismissSplash]);

  const handleSplashIrisComplete = useCallback(() => {
    irisDoneRef.current = true;
    tryDismissSplash();
  }, [tryDismissSplash]);

  return (
    <>
      <div ref={rootRef} className="app-shell">
        <Nav />
        <main>
          <Hero />
          <ImpactBand />
          <DirectorsSection />
          <Approach />
          <section className="cta-band">
            <div className="cta-band__inner">
              <h2>Every question answered with a clear path forward</h2>
              <p>
                This site replaces separate write-ups with one reference — each
                person&apos;s full questions and my approach, presented with the
                care of a conversation rather than a stack of documents.
              </p>
            </div>
          </section>
        </main>
        <Footer />
        {appReady && <FloatCta />}
      </div>
      {appReady && <ChatWidget />}
      {showSplash && (
        <SplashScreen
          onRevealStart={handleSplashRevealStart}
          onComplete={handleSplashIrisComplete}
        />
      )}
    </>
  );
}

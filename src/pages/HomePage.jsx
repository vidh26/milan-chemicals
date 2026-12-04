import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import Reveal from '../components/Reveal';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProductsSection from '../components/ProductsSection';
import FaqSection from '../components/FaqSection';
import LogosSection from '../components/LogosSection';
import BottomCta from '../components/BottomCta';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';

const HomePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior,
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [hash]);

  return (
    <PageTransition>
      <div className="home">
        <HeroSection />
        <Reveal yOffset={30}>
          <AboutSection />
        </Reveal>
        <Reveal yOffset={40}>
          <ProductsSection />
        </Reveal>
        <Reveal yOffset={40}>
          <FaqSection />
        </Reveal>
        <Reveal yOffset={30}>
          <LogosSection />
        </Reveal>
        <Reveal yOffset={30}>
          <BottomCta />
        </Reveal>
        <Reveal yOffset={40}>
          <TestimonialsSection />
        </Reveal>
        <Reveal yOffset={30}>
          <ContactSection />
        </Reveal>
      </div>
    </PageTransition>
  );
};

export default HomePage;

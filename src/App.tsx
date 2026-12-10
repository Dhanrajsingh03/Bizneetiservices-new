import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Manifesto from '@/components/Manifesto';
import Cursor from '@/components/Cursor';
import Travel from '@/components/Travel';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useRevealAll } from '@/hooks/useScrollAnimation';

export default function App() {
  useRevealAll();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Process />
        <Stats />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Travel />
      <Cursor />
    </>
  );
}

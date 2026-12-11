import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Offers from '@/components/Offers';
import Cursor from '@/components/Cursor';
import Travel from '@/components/Travel';
import Process from '@/components/Process';
import About from '@/components/About';
import AboutPage from '@/pages/AboutPage';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import { useRevealAll } from '@/hooks/useScrollAnimation';

export default function App({ pathname = '/' }: { pathname?: string }) {
  useRevealAll();
  const route = pathname.replace(/\/+$/, '') || '/';
  const isAboutPage = route === '/about';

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
        {isAboutPage ? (
          <AboutPage />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Offers />
            <Process />
            <About />
            <Faq />
          </>
        )}
      </main>
      <Footer />
      {!isAboutPage && <Travel />}
      <Cursor />
    </>
  );
}

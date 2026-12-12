import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OurPurpose } from '@/components/sections/OurPurpose/OurPurpose';
import { OurTeam } from '@/components/sections/OurTeam/OurTeam';
import { BackToTopButton } from '@/components/ui/BackToTopButton';

export function AboutPage() {
  return (
    <>
      <Header />
      <main id="top">
        <OurPurpose />
        <OurTeam />
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}

import type { Metadata } from 'next';
import { Nav } from '@/components/en/Nav';
import { Footer } from '@/components/en/Footer';
import { Hero } from '@/components/en/Hero';
import { PainPoints } from '@/components/en/PainPoints';
import { PlanShiftt } from '@/components/en/PlanShiftt';
import { Complementarios } from '@/components/en/Complementarios';
import { FAQ } from '@/components/en/FAQ';
import { CTAFinal } from '@/components/en/CTAFinal';

export const metadata: Metadata = {
  title: 'SHIFTT Coaching | Career coaching and personal branding',
  description:
    'Career coaching and personal brand positioning with an INCAE Business School method. ATS resume, LinkedIn SSI and a 3-month action plan. Prices in US dollars.',
};

export default function HomeEn() {
  return (
    <>
      <Nav />
      <main lang="en">
        <Hero />
        <PainPoints />
        <PlanShiftt />
        <Complementarios />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}

import { useReveal } from '../hooks/useReveal';
import Hero from './Hero';
import Package from './Package';
import Guarantee from './Guarantee';
import Industries from './Industries';
import Portfolio from './Portfolio';
import FAQ from './FAQ';

export default function LandingPage() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <Hero />
      <Package />
      <Guarantee />
      <Industries />
      <Portfolio />
      <FAQ />
    </div>
  );
}

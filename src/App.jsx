import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Pricing from './components/Pricing';
import TrustStrip from './components/TrustStrip';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <WhyUs />
      <Services />
      <Pricing />
      <TrustStrip />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

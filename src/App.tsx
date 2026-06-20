/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import EditorialSplit from './components/EditorialSplit';
import Services from './components/Services';
import Showcase from './components/Showcase';
import Collections from './components/Collections';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Appointment from './components/Appointment';
import Journal from './components/Journal';
import FooterContact from './components/FooterContact';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-matte-black selection:bg-champagne/30 selection:text-matte-black font-sans">
      <Navigation />
      <main>
        <Hero />
        <EditorialSplit />
        <Services />
        <Showcase />
        <Collections />
        <Gallery />
        <Pricing />
        <Team />
        <Testimonials />
        <Journal />
        <Appointment />
      </main>
      <FooterContact />
    </div>
  );
}

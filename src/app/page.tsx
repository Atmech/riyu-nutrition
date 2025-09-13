'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import BestPractices from '@/components/BestPractices';
import Blog from '@/components/Blog';
import CalendlyEmbed from '@/components/CalendlyEmbed';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <BestPractices />
      <Blog />
      
      {/* Consultation Section */}
      <section id="consultation" className="py-16 md:py-24 bg-gradient-to-br from-peach-100 to-lavender-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalendlyEmbed />
        </div>
      </section>
      
      <Contact />
      <Footer />
    </div>
  );
}

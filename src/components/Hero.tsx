'use client';

import React from 'react';
import FoodIllustrations from './FoodIllustrations';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"></div>
      
      {/* Food Illustrations Background */}
      <FoodIllustrations variant="mixed" intensity="medium" />
      
      {/* Enhanced Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-peach-300 to-carrot-300 rounded-full animate-float opacity-30"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-mint-300 to-lime-300 rounded-full animate-float opacity-30" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-lavender-300 to-grape-300 rounded-full animate-float opacity-30" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-10 w-18 h-18 bg-gradient-to-br from-sky-300 to-mint-300 rounded-full animate-float opacity-30" style={{ animationDelay: '0.5s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900">
            <span className="gradient-text-sunset">
              Riyu Nutrition
            </span>
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 mb-4">
            Dr. Ayesha Ansari
          </h2>
          
          {/* Tagline */}
          <p className="text-lg md:text-xl text-slate-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in achieving optimal health through personalized nutrition and evidence-based wellness strategies
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('consultation')}
              className="bg-gradient-to-r from-mint-500 to-sky-500 hover:from-mint-600 hover:to-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-slide-up"
            >
              Book Free Consultation
            </button>
            
            <button
              onClick={() => scrollToSection('about')}
              className="bg-white hover:bg-gray-50 text-slate-700 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-slide-up border-2 border-slate-300 hover:border-slate-400"
              style={{ animationDelay: '0.2s' }}
            >
              Learn More About Me
            </button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-2xl md:text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm md:text-base text-slate-600">Clients Helped</div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <div className="text-2xl md:text-3xl font-bold text-indigo-600">8+</div>
              <div className="text-sm md:text-base text-slate-600">Years Experience</div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.8s' }}>
              <div className="text-2xl md:text-3xl font-bold text-emerald-600">95%</div>
              <div className="text-sm md:text-base text-slate-600">Success Rate</div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '1s' }}>
              <div className="text-2xl md:text-3xl font-bold text-purple-600">24/7</div>
              <div className="text-sm md:text-base text-slate-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection('about')}
          className="text-slate-600 hover:text-blue-600 transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;

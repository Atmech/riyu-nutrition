'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import ServiceCard from './ServiceCard';
import FoodIllustrations from './FoodIllustrations';
import { servicesData } from '@/data/services';

const Services: React.FC = () => {
  return (
    <SectionWrapper id="services" background="gradient-cool">
      <div className="relative">
        {/* Subtle fruit illustrations */}
        <FoodIllustrations variant="fruits" intensity="low" />
        
        <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Our <span className="gradient-text-cool">
            Services
          </span>
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Comprehensive nutrition services tailored to your unique health goals and lifestyle needs
        </p>
      </div>
      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            features={service.features}
            index={index}
          />
        ))}
      </div>
      
        {/* CTA Section */}
        <div className="text-center mt-16 relative z-10">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Your Health Journey?
          </h3>
          <p className="text-gray-700 mb-6">
            Book a consultation to discuss your goals and create a personalized plan
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('consultation');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-gradient-to-r from-mint-500 to-sky-500 hover:from-mint-600 hover:to-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Book Your Consultation
          </button>
        </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Services;

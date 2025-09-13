'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import FoodIllustrations from './FoodIllustrations';
import { bestPracticesData } from '@/data/bestPractices';

const BestPractices: React.FC = () => {
  return (
    <SectionWrapper id="best-practices" background="white">
      <div className="relative">
        {/* Subtle mixed food illustrations */}
        <FoodIllustrations variant="mixed" intensity="low" />
        
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Nutrition <span className="gradient-text-nature">
              Best Practices
            </span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Evidence-based nutrition tips to help you build healthy habits and achieve your wellness goals
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {bestPracticesData.map((practice, index) => (
            <div 
              key={practice.id}
              className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-slide-up border border-mint-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-3xl mb-4 text-center">{practice.icon}</div>
              
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
                {practice.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed text-center">
                {practice.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Additional Info */}
        <div className="mt-16 text-center relative z-10">
          <div className="bg-gradient-to-r from-mint-100 to-sky-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Want Personalized Guidance?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              These tips are just the beginning. Get personalized nutrition advice tailored to your specific needs, 
              health conditions, and lifestyle goals.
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
              Get Personalized Plan
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default BestPractices;
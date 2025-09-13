'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import FoodIllustrations from './FoodIllustrations';
import { aboutData } from '@/data/about';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" background="white">
      <div className="relative">
        {/* Subtle food illustrations */}
        <FoodIllustrations variant="vegetables" intensity="low" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Content */}
        <div className="animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Meet <span className="gradient-text-warm">
            Dr. Ayesha Ansari
          </span>
        </h2>
          
          <p className="text-lg text-slate-700 mb-6 leading-relaxed">
            {aboutData.description}
          </p>
          
          {/* Credentials */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Credentials & Certifications</h3>
            <ul className="space-y-2">
              {aboutData.credentials.map((credential, index) => (
                <li key={index} className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3"></span>
                  {credential}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {aboutData.stats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                <div className="text-2xl md:text-3xl font-bold text-peach-600">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Image */}
        <div className="animate-slide-up">
          <div className="relative">
            {/* Placeholder for doctor image */}
            <div className="aspect-square bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 rounded-2xl shadow-xl overflow-hidden border border-blue-200">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white/50 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl">👩‍⚕️</span>
                  </div>
                  <p className="text-slate-700 font-medium">Dr. Ayesha Ansari</p>
                  <p className="text-sm text-slate-600">Clinical Nutritionist</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full animate-float opacity-40"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;

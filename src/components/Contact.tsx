'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import ContactForm from './ContactForm';
import FoodIllustrations from './FoodIllustrations';
import { contactData } from '@/data/contact';

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" background="gradient-warm">
      <div className="relative">
        {/* Subtle mixed food illustrations */}
        <FoodIllustrations variant="mixed" intensity="low" />
        
        <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Get In <span className="gradient-text-lavender">
            Touch
          </span>
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Ready to start your health journey? Have questions about nutrition? We&apos;re here to help!
        </p>
      </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {/* Contact Form */}
        <div className="animate-fade-in">
          <div className="bg-white/90 rounded-2xl p-8 shadow-xl border border-peach-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h3>
            <ContactForm />
          </div>
        </div>

        {/* Contact Information */}
        <div className="animate-slide-up">
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white/80 rounded-2xl p-6 shadow-lg border border-peach-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📧</span>
                  <div>
                    <div className="font-semibold text-gray-700">Email</div>
                    <a href={`mailto:${contactData.email}`} className="text-peach-600 hover:text-peach-700 transition-colors">
                      {contactData.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📞</span>
                  <div>
                    <div className="font-semibold text-gray-700">Phone</div>
                    <a href={`tel:${contactData.phone}`} className="text-peach-600 hover:text-peach-700 transition-colors">
                      {contactData.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📍</span>
                  <div>
                    <div className="font-semibold text-gray-700">Address</div>
                    <div className="text-gray-600">{contactData.address}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white/80 rounded-2xl p-6 shadow-lg border border-lavender-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Business Hours</h3>
              <div className="space-y-2">
                {contactData.businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between text-gray-600">
                    <span>{schedule.day}</span>
                    <span className="font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white/80 rounded-2xl p-6 shadow-lg border border-sky-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {contactData.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-peach-500 to-lavender-500 hover:from-peach-600 hover:to-lavender-600 text-white rounded-full transition-all duration-300 transform hover:scale-110"
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Consultation Info */}
            <div className="bg-gradient-to-r from-peach-100 to-lavender-100 rounded-2xl p-6 border border-peach-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Consultation Details</h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-semibold">{contactData.consultationInfo.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Price:</span>
                  <span className="font-semibold">{contactData.consultationInfo.price}</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">Includes:</div>
                <ul className="text-sm text-gray-600 space-y-1">
                  {contactData.consultationInfo.includes.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-gradient-to-r from-peach-500 to-lavender-500 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;

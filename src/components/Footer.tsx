'use client';

import React from 'react';
import { contactData } from '@/data/contact';

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Best Practices', id: 'best-practices' },
    { name: 'Blog', id: 'blog' },
    { name: 'Book Consultation', id: 'consultation' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold gradient-text-sunset mb-4">
              Riyu Nutrition
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner in achieving optimal health through personalized nutrition and evidence-based wellness strategies.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {contactData.socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-r from-peach-500 to-lavender-500 hover:from-peach-600 hover:to-lavender-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  title={social.name}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-peach-400 transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Personalized Nutrition Plans</li>
              <li>Chronic Disease Management</li>
              <li>Weight Management</li>
              <li>Sports Nutrition</li>
              <li>Health Assessments</li>
              <li>Follow-up Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <span className="mr-2">📧</span>
                <a href={`mailto:${contactData.email}`} className="hover:text-peach-400 transition-colors">
                  {contactData.email}
                </a>
              </div>
              <div className="flex items-start">
                <span className="mr-2">📞</span>
                <a href={`tel:${contactData.phone}`} className="hover:text-peach-400 transition-colors">
                  {contactData.phone}
                </a>
              </div>
              <div className="flex items-start">
                <span className="mr-2">📍</span>
                <span>{contactData.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Riyu Nutrition. All rights reserved.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-peach-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-peach-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-peach-400 transition-colors">
                Disclaimer
              </a>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>
              Dr. Ayesha Ansari is a licensed Clinical Nutritionist. This website is for informational purposes only and does not replace professional medical advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

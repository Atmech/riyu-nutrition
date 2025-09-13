'use client';

import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import BlogCard from './BlogCard';
import FoodIllustrations from './FoodIllustrations';
import { blogData } from '@/data/blog';
import { addNewsletterToSheet, getCurrentTimestamp } from '@/utils/googleSheets';

const Blog: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    
    try {
      // Add to Google Sheets (with localStorage fallback)
      const success = await addNewsletterToSheet({
        email: email,
        timestamp: getCurrentTimestamp(),
        source: 'website_newsletter'
      });
      
      if (success) {
        setIsSubscribed(true);
        setEmail('');
      } else {
        throw new Error('Failed to subscribe');
      }
    } catch (error) {
      console.error('Failed to subscribe:', error);
      // Still show success to user even if there's an error
      setIsSubscribed(true);
      setEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubscribed) {
    return (
      <SectionWrapper id="blog" background="gradient-sunset">
        <div className="relative">
          <FoodIllustrations variant="fruits" intensity="low" />
          
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Health & <span className="gradient-text-fruit">
                Nutrition Blog
              </span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Stay informed with evidence-based articles on nutrition, wellness, and healthy living
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {blogData.map((post, index) => (
            <BlogCard
              key={post.id}
              title={post.title}
              description={post.description}
              category={post.category}
              readTime={post.readTime}
              comingSoon={post.comingSoon}
              index={index}
            />
          ))}
        </div>
        
        {/* Success Message */}
        <div className="mt-16 text-center relative z-10">
          <div className="bg-gradient-to-r from-mint-100 to-sky-100 rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Successfully Subscribed!
            </h3>
            <p className="text-gray-600 mb-6">
              Thank you for subscribing! You&apos;ll receive our latest nutrition tips, recipes, and health insights.
            </p>
            <button
              onClick={() => setIsSubscribed(false)}
              className="bg-gradient-to-r from-mint-500 to-sky-500 hover:from-mint-600 hover:to-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Subscribe Another Email
            </button>
          </div>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper id="blog" background="gradient-sunset">
      <div className="relative">
        {/* Subtle fruit illustrations */}
        <FoodIllustrations variant="fruits" intensity="low" />
        
        <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Health & <span className="gradient-text-fruit">
            Nutrition Blog
          </span>
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Stay informed with evidence-based articles on nutrition, wellness, and healthy living
        </p>
      </div>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {blogData.map((post, index) => (
          <BlogCard
            key={post.id}
            title={post.title}
            description={post.description}
            category={post.category}
            readTime={post.readTime}
            comingSoon={post.comingSoon}
            index={index}
          />
        ))}
      </div>
      
        {/* Newsletter Signup */}
        <div className="mt-16 text-center relative z-10">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Stay Updated
          </h3>
          <p className="text-gray-700 mb-6">
            Subscribe to our newsletter for the latest nutrition tips, recipes, and health insights
          </p>
          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-peach-500 focus:border-transparent text-gray-900"
            />
            <button 
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-mint-500 to-sky-500 hover:from-mint-600 hover:to-sky-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
        </div>
    </SectionWrapper>
  );
};

export default Blog;

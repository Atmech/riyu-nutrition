'use client';

import React, { useEffect } from 'react';

const CalendlyEmbed: React.FC = () => {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  // const openCalendly = () => {
  //   // Open Calendly popup
  //   if (typeof window !== 'undefined' && (window as any).Calendly) {
  //     (window as any).Calendly.initPopupWidget({
  //       url: 'https://calendly.com/dr-ayesha-ansari/initial-consultation' // TODO: Update with actual Calendly URL
  //     });
  //   } else {
  //     // Fallback: show alert if Calendly is not loaded
  //     alert('Calendly integration is being set up. Please contact Dr. Ansari directly to schedule your consultation.');
  //   }
  // };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Book Your <span className="gradient-text-peach">
            Consultation
          </span>
        </h3>
        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
          Schedule a personalized nutrition consultation with Dr. Ayesha Ansari. 
          Choose a time that works for you and start your journey to better health.
        </p>
      </div>

      {/* Consultation Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-peach-600 mb-2">60 min</div>
          <div className="text-sm text-gray-700">Session Duration</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-mint-600 mb-2">Online</div>
          <div className="text-sm text-gray-700">Available</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-lavender-600 mb-2">Free</div>
          <div className="text-sm text-gray-700">Initial Consultation</div>
        </div>
      </div>

      {/* What's Included */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">What&apos;s Included:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Comprehensive health assessment',
            'Personalized nutrition plan',
            'Follow-up support materials',
            '30-day email support'
          ].map((item, index) => (
            <div key={index} className="flex items-center text-gray-800">
              <span className="w-2 h-2 bg-gradient-to-r from-peach-500 to-lavender-500 rounded-full mr-3"></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Calendly Button */}
      <div className="text-center">
        {/* <button
          onClick={openCalendly}
          className="bg-gradient-to-r from-mint-500 to-sky-500 hover:from-mint-600 hover:to-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          Schedule Your Consultation
        </button> */}
        
        {/* Alternative: Direct iframe embed */}
        <div className="mt-8">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-4 text-center">
              Or use the calendar below to book directly:
            </p>
            <div className="calendly-inline-widget" 
                 data-url="https://calendly.com/dr-ayesha-ansari/initial-consultation" 
                 style={{ minWidth: '320px', height: '630px' }}>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              * Calendly integration is being configured. If the calendar doesn&apos;t load, please contact Dr. Ansari directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendlyEmbed;

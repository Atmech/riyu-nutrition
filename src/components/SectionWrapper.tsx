import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'gradient-peach' | 'gradient-mint' | 'gradient-lavender' | 'gradient-sky' | 'gradient-warm' | 'gradient-cool' | 'gradient-sunset';
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ 
  children, 
  className = '', 
  id,
  background = 'white' 
}) => {
  const backgroundClasses = {
    'white': 'bg-white',
    'gradient-peach': 'bg-gradient-peach',
    'gradient-mint': 'bg-gradient-mint',
    'gradient-lavender': 'bg-gradient-lavender',
    'gradient-sky': 'bg-gradient-sky',
    'gradient-warm': 'bg-gradient-warm',
    'gradient-cool': 'bg-gradient-cool',
    'gradient-sunset': 'bg-gradient-sunset',
  };

  return (
    <section 
      id={id}
      className={`
        py-16 md:py-24
        ${backgroundClasses[background]}
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;

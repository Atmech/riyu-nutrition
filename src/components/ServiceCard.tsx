import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, features, index }) => {
  const gradientClasses = [
    'from-peach-100 to-lavender-100',
    'from-mint-100 to-sky-100',
    'from-lavender-100 to-peach-100',
    'from-sky-100 to-mint-100'
  ];

  const hoverGradientClasses = [
    'hover:from-peach-200 hover:to-lavender-200',
    'hover:from-mint-200 hover:to-sky-200',
    'hover:from-lavender-200 hover:to-peach-200',
    'hover:from-sky-200 hover:to-mint-200'
  ];

  return (
    <div 
      className={`
        bg-gradient-to-br ${gradientClasses[index % gradientClasses.length]} 
        ${hoverGradientClasses[index % hoverGradientClasses.length]}
        p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 
        transition-all duration-300 animate-slide-up border border-white/50
      `}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Icon */}
      <div className="text-4xl mb-4">{icon}</div>
      
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      
      {/* Description */}
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      
      {/* Features */}
      <ul className="space-y-2">
        {features.map((feature, featureIndex) => (
          <li key={featureIndex} className="flex items-center text-sm text-gray-700">
            <span className="w-1.5 h-1.5 bg-gradient-to-r from-peach-500 to-lavender-500 rounded-full mr-3"></span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceCard;

'use client';

import React from 'react';

interface FoodIllustrationsProps {
  variant?: 'fruits' | 'vegetables' | 'mixed' | 'minimal';
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

const FoodIllustrations: React.FC<FoodIllustrationsProps> = ({ 
  variant = 'mixed', 
  intensity = 'medium',
  className = '' 
}) => {
  const getOpacity = () => {
    switch (intensity) {
      case 'low': return 'opacity-10';
      case 'medium': return 'opacity-20';
      case 'high': return 'opacity-30';
      default: return 'opacity-20';
    }
  };

  const getFoodItems = () => {
    switch (variant) {
      case 'fruits':
        return ['🍎', '🍊', '🍌', '🍇', '🍓', '🥝', '🍑', '🍒', '🥭', '🍍'];
      case 'vegetables':
        return ['🥕', '🥒', '🍅', '🥬', '🥦', '🌽', '🥔', '🧅', '🧄', '🌶️'];
      case 'mixed':
        return ['🍎', '🥕', '🍊', '🥒', '🍌', '🍅', '🍇', '🥬', '🍓', '🥦', '🥝', '🌽', '🍑', '🥔', '🍒', '🧅'];
      case 'minimal':
        return ['🍎', '🥕', '🍊', '🥒'];
      default:
        return ['🍎', '🥕', '🍊', '🥒'];
    }
  };

  const foodItems = getFoodItems();

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Randomly positioned food items */}
      {foodItems.map((item, index) => {
        const positions = [
          { top: '10%', left: '5%', transform: 'rotate(15deg)' },
          { top: '20%', right: '10%', transform: 'rotate(-20deg)' },
          { top: '35%', left: '8%', transform: 'rotate(30deg)' },
          { top: '45%', right: '15%', transform: 'rotate(-15deg)' },
          { top: '60%', left: '12%', transform: 'rotate(25deg)' },
          { top: '70%', right: '8%', transform: 'rotate(-30deg)' },
          { top: '80%', left: '20%', transform: 'rotate(10deg)' },
          { top: '15%', left: '50%', transform: 'rotate(-25deg)' },
          { top: '40%', left: '70%', transform: 'rotate(20deg)' },
          { top: '65%', left: '60%', transform: 'rotate(-10deg)' },
          { top: '25%', left: '30%', transform: 'rotate(35deg)' },
          { top: '55%', left: '40%', transform: 'rotate(-20deg)' },
          { top: '75%', left: '80%', transform: 'rotate(15deg)' },
          { top: '30%', right: '25%', transform: 'rotate(-35deg)' },
          { top: '50%', right: '35%', transform: 'rotate(25deg)' },
          { top: '85%', right: '20%', transform: 'rotate(-15deg)' },
        ];

        const position = positions[index % positions.length];
        const size = Math.random() * 20 + 20; // Random size between 20-40px
        const animationDelay = Math.random() * 3; // Random animation delay

        return (
          <div
            key={index}
            className={`absolute text-2xl md:text-3xl ${getOpacity()} animate-float`}
            style={{
              ...position,
              fontSize: `${size}px`,
              animationDelay: `${animationDelay}s`,
              animationDuration: `${3 + Math.random() * 2}s`, // Random duration 3-5s
            }}
          >
            {item}
          </div>
        );
      })}
      
      {/* Additional decorative elements */}
      <div className={`absolute top-1/4 left-1/4 w-16 h-16 ${getOpacity()} animate-float`} style={{ animationDelay: '1s' }}>
        <div className="w-full h-full bg-gradient-to-br from-peach-300 to-carrot-300 rounded-full blur-sm"></div>
      </div>
      
      <div className={`absolute top-3/4 right-1/4 w-12 h-12 ${getOpacity()} animate-float`} style={{ animationDelay: '2s' }}>
        <div className="w-full h-full bg-gradient-to-br from-mint-300 to-lime-300 rounded-full blur-sm"></div>
      </div>
      
      <div className={`absolute top-1/2 left-1/6 w-8 h-8 ${getOpacity()} animate-float`} style={{ animationDelay: '0.5s' }}>
        <div className="w-full h-full bg-gradient-to-br from-lavender-300 to-grape-300 rounded-full blur-sm"></div>
      </div>
    </div>
  );
};

export default FoodIllustrations;

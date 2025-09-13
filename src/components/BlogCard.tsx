import React from 'react';

interface BlogCardProps {
  title: string;
  description: string;
  category: string;
  readTime: string;
  comingSoon: boolean;
  index: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, description, category, readTime, comingSoon, index }) => {
  const gradientClasses = [
    'from-peach-100 to-lavender-100',
    'from-mint-100 to-sky-100',
    'from-lavender-100 to-peach-100'
  ];

  return (
    <div 
      className={`
        bg-gradient-to-br ${gradientClasses[index % gradientClasses.length]}
        p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 
        transition-all duration-300 animate-slide-up relative overflow-hidden border border-white/50
      `}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Coming Soon Badge */}
      {comingSoon && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-peach-500 to-lavender-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          Coming Soon
        </div>
      )}
      
      {/* Category */}
      <div className="mb-4">
        <span className="bg-white/50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
          {category}
        </span>
      </div>
      
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
        {description}
      </p>
      
      {/* Read Time */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{readTime}</span>
        
        {/* Placeholder for read more button */}
        <div className="text-sm text-gray-500">
          {comingSoon ? 'Stay tuned!' : 'Read more →'}
        </div>
      </div>
      
      {/* Placeholder Image Area */}
      <div className="mt-4 h-32 bg-white/30 rounded-lg flex items-center justify-center">
        <span className="text-gray-500 text-sm">Article Preview</span>
      </div>
    </div>
  );
};

export default BlogCard;

import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mock';

const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in ARROW's house lifting services.");
    window.open(`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-float-luxury">
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-luxury flex items-center justify-center hover:scale-110 transition-all duration-500 animate-glow-pulse"
      >
        <MessageCircle className="h-8 w-8 text-white" />
        <span className="absolute inset-0 rounded-full bg-green-400 opacity-75 animate-ping"></span>
        
        {isHovered && (
          <div className="absolute right-full mr-4 px-5 py-3 glass-premium text-gray-900 text-sm rounded-xl whitespace-nowrap shadow-luxury-xl animate-fadeInUp-luxury">
            <span className="font-semibold">Chat on WhatsApp</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default WhatsAppButton;

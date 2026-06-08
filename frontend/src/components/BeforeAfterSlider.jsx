import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BeforeAfterSlider = ({ beforeImage, afterImage, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <div className="w-full group">
      {title && <h3 className="text-2xl font-bold mb-6 text-center text-premium">{title}</h3>}
      <div
        className="relative w-full aspect-[16/10] overflow-hidden rounded-3xl shadow-luxury-xl cursor-col-resize select-none"
        onMouseMove={handleMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={afterImage}
            alt="After"
            className="w-full h-full object-cover"
            draggable="false"
            style={{ mixBlendMode: 'normal' }}
          />
          <div className="absolute top-6 right-6 px-6 py-3 gradient-luxury-orange text-white rounded-2xl font-bold text-lg shadow-luxury">
            AFTER
          </div>
        </div>

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt="Before"
            className="w-full h-full object-cover"
            draggable="false"
          />
          <div className="absolute top-6 left-6 px-6 py-3 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-luxury">
            BEFORE
          </div>
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-luxury-xl z-10"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 glass-premium rounded-full shadow-luxury-xl flex items-center justify-center border-4 border-white group-hover:scale-110 transition-transform duration-300">
            <ChevronLeft className="h-6 w-6 text-orange-600 absolute left-2" />
            <ChevronRight className="h-6 w-6 text-orange-600 absolute right-2" />
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-gray-600 mt-4 font-semibold">
        Drag the slider to compare • Premium ARROW transformation
      </p>
    </div>
  );
};

export default BeforeAfterSlider;

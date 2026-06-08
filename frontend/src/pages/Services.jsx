import React, { useState, useEffect } from 'react';
import { Home, MoveHorizontal, Wrench, TrendingUp, CheckCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { services } from '../data/mock';

const testingImages = [
  {
    id: 1,
    title: "Soil Testing",
    image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/xg1n2sc4_WhatsApp%20Image%202026-04-29%20at%2014.13.11.jpeg",
    description: "Comprehensive soil analysis for foundation strength and stability assessment"
  },
  {
    id: 2,
    title: "Rebound Hammer Test",
    image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/ylykjf3x_WhatsApp%20Image%202026-04-29%20at%2014.13.12%20%281%29.jpeg",
    description: "Non-destructive concrete strength testing for structural integrity evaluation"
  },
  {
    id: 3,
    title: "Soil Testing",
    image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/ex8wn5hz_WhatsApp%20Image%202026-04-29%20at%2014.13.12.jpeg",
    description: "Advanced geotechnical testing for load-bearing capacity determination"
  },
  {
    id: 4,
    title: "Rebound Hammer Test",
    image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/zhcqfmr0_WhatsApp%20Image%202026-04-29%20at%2014.13.13.jpeg",
    description: "Precise surface hardness testing for concrete quality verification"
  }
];

const TestingCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testingImages.length);
      setIsTransitioning(false);
    }, 500);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testingImages.length) % testingImages.length);
      setIsTransitioning(false);
    }, 500);
  };

  const currentTest = testingImages[currentIndex];

  return (
    <div className="relative max-w-6xl mx-auto px-4">
      {/* Main Image Container */}
      <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
        {/* Image with Fade Effect */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img
            src={currentTest.image}
            alt={currentTest.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          {/* Information Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <h3 className="text-4xl font-bold mb-3">{currentTest.title}</h3>
            <p className="text-lg text-gray-200 mb-6">{currentTest.description}</p>
            
            {/* Progress Indicators */}
            <div className="flex gap-2">
              {testingImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-12 bg-luxury' : 'w-6 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

const iconComponents = {
  Home,
  MoveHorizontal,
  Wrench,
  TrendingUp
};

const ServiceCard = ({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = iconComponents[service.icon];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}>

      {/* Card Background with Glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-md border border-white/30 rounded-2xl shadow-luxury"></div>
      
      {/* Image Section */}
      <div className="relative h-72 overflow-hidden rounded-t-2xl">
        <img
          src={service.image}
          alt={service.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        
        {/* Icon Badge */}
        <div className="absolute top-6 left-6 w-16 h-16 bg-luxury-gradient rounded-xl flex items-center justify-center shadow-lg">
          <IconComponent className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Content Section */}
      <div className="relative p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-luxury transition-colors">
          {service.title}
        </h3>
        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          {service.shortDescription}
        </p>

        {/* Benefits List */}
        <div className="space-y-2 mb-6">
          {service.benefits.slice(0, 3).map((benefit, idx) =>
          <div key={idx} className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-luxury flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700">{benefit}</span>
            </div>
          )}
        </div>

        {/* Learn More Button */}
        <button className="flex items-center gap-2 text-luxury font-semibold group/btn">
          Learn More
          <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Hover Accent */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-luxury-gradient transition-transform duration-300 origin-left ${isHovered ? 'scale-x-100' : 'scale-x-0'}`} />

    </div>);

};


const Services = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50 -z-10"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-luxury/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury mb-6">
            Our Services
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive structural solutions backed by 15+ years of expertise. From house lifting to advanced structural testing, we deliver excellence with precision engineering and complete safety.
          </p>
        </div>

        {/* Core Services Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Core Services
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Professional house lifting, building shifting, and foundation solutions for residential and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) =>
            <ServiceCard key={service.id} service={service} index={index} />
            )}
          </div>
        </div>

        {/* Structural Testing Section - Carousel */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Structural Testing & Analysis
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              State-of-the-art laboratory testing and on-site structural assessments to ensure safety, compliance, and durability.
            </p>
          </div>

          {/* Testing Carousel */}
          <TestingCarousel />
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-luxury via-orange-600 to-orange-700 p-12 text-center shadow-luxury-lg">
          <div className="absolute inset-0 bg-grid-white/5"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 !text-[#FE7C02]">
              Ready to Start Your Project?
            </h2>
            <p className="max-w-2xl text-lg mb-8 mx-auto !text-[rgba(0,0,0,0.9)]">
              Get a free consultation and detailed quote for your structural project. Our experts are ready to help.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-luxury px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all">

              Get Free Quote
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>);

};

export default Services;
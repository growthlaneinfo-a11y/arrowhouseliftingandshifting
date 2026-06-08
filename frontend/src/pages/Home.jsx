import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Phone, MessageCircle, FileText, ArrowRight, Shield, Award, CheckCircle2, Star, Home as HomeIcon, MoveHorizontal, Wrench, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyInfo, services, testimonials, projects } from '../data/mock';

const showcaseImages = [
  { id: 1, title: "House Lifting", image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/k46hn5qo_WhatsApp%20Image%202026-04-29%20at%2015.00.17.jpeg", description: "Professional house elevation with precision engineering for flood protection" },
  { id: 2, title: "House Shifting", image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/yqyzny8t_WhatsApp%20Image%202026-04-29%20at%2015.00.18.jpeg", description: "Complete building relocation with advanced hydraulic systems" },
  { id: 3, title: "Foundation Work", image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/a9itu9eb_WhatsApp%20Image%202026-04-29%20at%2015.00.19.jpeg", description: "Expert foundation strengthening and structural support" },
  { id: 4, title: "Soil Testing", image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/xg1n2sc4_WhatsApp%20Image%202026-04-29%20at%2014.13.11.jpeg", description: "Comprehensive soil analysis for foundation strength assessment" },
  { id: 5, title: "Rebound Hammer Test", image: "https://customer-assets.emergentagent.com/job_precision-shift/artifacts/g4pu4u08_WhatsApp%20Image%202026-04-29%20at%2014.13.13.jpeg", description: "Non-destructive concrete strength testing for quality verification" }
];

const ShowcaseCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  useEffect(() => { const timer = setInterval(() => { setIsTransitioning(true); setTimeout(() => { setCurrentIndex((prev) => (prev + 1) % showcaseImages.length); setIsTransitioning(false); }, 500); }, 4000); return () => clearInterval(timer); }, [currentIndex]);
  const current = showcaseImages[currentIndex];
  return (<div className="relative max-w-6xl mx-auto px-4"><div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"><div className={`absolute inset-0 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}><img src={current.image} alt={current.title} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div><div className="absolute bottom-0 left-0 right-0 p-8 text-white"><h3 className="text-4xl font-bold mb-3">{current.title}</h3><p className="text-lg text-gray-200 mb-6">{current.description}</p><div className="flex gap-2">{showcaseImages.map((_, index) => (<button key={index} onClick={() => setCurrentIndex(index)} className={`h-1 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-12 bg-luxury' : 'w-6 bg-white/50'}`} />))}</div></div></div><button onClick={() => { setIsTransitioning(true); setTimeout(() => { setCurrentIndex((prev) => (prev - 1 + showcaseImages.length) % showcaseImages.length); setIsTransitioning(false); }, 500); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all"><ChevronLeft className="w-6 h-6 text-white" /></button><button onClick={() => { setIsTransitioning(true); setTimeout(() => { setCurrentIndex((prev) => (prev + 1) % showcaseImages.length); setIsTransitioning(false); }, 500); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all"><ChevronRight className="w-6 h-6 text-white" /></button></div></div>);
};

const Home = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to get a free quote.");
    window.open(`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  const serviceIcons = {
    'House Lifting': HomeIcon,
    'Building Shifting': MoveHorizontal,
    'Foundation Repair': Wrench,
    'Structural Elevation': TrendingUp
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1629642971893-1f46ed9be126"
            alt="Construction"
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl animate-float-luxury"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block glass-gold animate-fadeInDown-luxury mb-8 px-6 py-3 !rounded-[98px] !opacity-[0%]">
              <span className="text-orange-400 text-sm font-bold">
                ✓ {companyInfo.yearsOfExperience}+ Years Excellence | {companyInfo.projectsCompleted}+ Projects
              </span>
            </div>
            
            <h1 className="animate-fadeInUp-luxury text-6xl md:text-8xl font-bold leading-tight mb-8 !text-[#EA630D]">
              Expert House Lifting &<br />
              <span className="text-luxury">Shifting Services</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 mb-12 leading-relaxed animate-fadeInUp-luxury delay-200">
              Precision engineering • Complete safety • Trusted excellence
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-16 animate-fadeInUp-luxury delay-300">
              <Link to="/contact">
                <Button className="gradient-luxury-orange text-white text-lg px-10 py-8 rounded-2xl shadow-luxury-xl hover-lift-luxury font-bold">
                  <FileText className="mr-2 h-6 w-6" />
                  Get Free Quote
                </Button>
              </Link>
              <a href={`tel:${companyInfo.phone}`}>
                <Button className="glass-premium text-white text-lg px-10 py-8 rounded-2xl hover-lift-luxury font-bold border-2 border-white/30">
                  <Phone className="mr-2 h-6 w-6" />
                  Call Now
                </Button>
              </a>
              <Button onClick={handleWhatsApp} className="bg-green-600 hover:bg-green-700 text-white text-lg px-10 py-8 rounded-2xl hover-lift-luxury font-bold">
                <MessageCircle className="mr-2 h-6 w-6" />
                WhatsApp
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 animate-fadeInUp-luxury delay-400">
              <div className="flex items-center space-x-3 glass-luxury px-6 py-3 rounded-full">
                <Shield className="h-6 w-6 text-green-400" />
                <span className="text-white font-semibold">100% Safety</span>
              </div>
              <div className="flex items-center space-x-3 glass-luxury px-6 py-3 rounded-full">
                <Award className="h-6 w-6 text-orange-400" />
                <span className="text-white font-semibold">Certified Engineers</span>
              </div>
              <div className="flex items-center space-x-3 glass-luxury px-6 py-3 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-blue-400" />
                <span className="text-white font-semibold">50+ Years Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* House Lifting/Shifting Showcase Carousel */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Expertise in Action</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional house lifting and shifting solutions with proven results across Andhra Pradesh, Karnataka, and Telangana
            </p>
          </div>
          <ShowcaseCarousel />
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-3xl glass-premium hover-lift-luxury animate-scaleIn-luxury">
              <h3 className="text-5xl font-bold text-luxury mb-3">10+</h3>
              <p className="text-gray-700 font-semibold text-lg">Years Experience</p>
            </div>
            <div className="text-center p-8 rounded-3xl glass-premium hover-lift-luxury animate-scaleIn-luxury delay-100">
              <h3 className="text-5xl font-bold text-luxury mb-3">200+</h3>
              <p className="text-gray-700 font-semibold text-lg">Projects Done</p>
            </div>
            <div className="text-center p-8 rounded-3xl glass-premium hover-lift-luxury animate-scaleIn-luxury delay-200">
              <h3 className="text-5xl font-bold text-luxury mb-3">100%</h3>
              <p className="text-gray-700 font-semibold text-lg">Safety Record</p>
            </div>
            <div className="text-center p-8 rounded-3xl glass-premium hover-lift-luxury animate-scaleIn-luxury delay-300">
              <h3 className="text-5xl font-bold text-luxury mb-3">50+</h3>
              <p className="text-gray-700 font-semibold text-lg">Years Warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp-luxury">
            <h2 className="text-5xl md:text-6xl font-bold text-premium mb-6">
              Our Premium <span className="text-luxury">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive structural solutions backed by engineering excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 4).map((service, idx) => {
              const Icon = serviceIcons[service.title] || HomeIcon;
              return (
                <div
                  key={service.id}
                  className="group card-luxury glass-premium p-8 rounded-3xl hover-lift-luxury animate-fadeInUp-luxury">

                  <div className="w-16 h-16 gradient-luxury-orange rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-luxury">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-luxury transition-colors">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.shortDescription}</p>
                  <Link to="/services">
                    <Button className="gradient-luxury-orange text-white px-6 py-3 rounded-xl hover-lift-luxury">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>);

            })}
          </div>
        </div>
      </section>

      {/* Before/After Projects Section - YOUR REAL PROJECTS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp-luxury">
            <h2 className="text-5xl md:text-6xl font-bold text-premium mb-6">
              See The <span className="text-luxury">Transformation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real ARROW projects. Drag the slider to see before and after results!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {projects.slice(0, 2).map((project, idx) =>
            <div key={project.id} className="space-y-6 animate-fadeInUp-luxury">
                <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                title={project.title} />

                <div className="glass-premium p-8 rounded-3xl hover-lift-luxury">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-2 gradient-luxury-orange text-white text-sm font-bold rounded-full">
                      {project.type}
                    </span>
                    <span className="text-gray-600 font-semibold">{project.location}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                </div>
              </div>
            )}
          </div>

          <div className="text-center">
            <Link to="/projects">
              <Button className="gradient-luxury-orange text-white text-xl px-12 py-8 rounded-2xl shadow-luxury-xl hover-lift-luxury font-bold">
                View All Projects
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-premium mb-6">
              Client <span className="text-luxury">Testimonials</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((test, idx) =>
            <div key={test.id} className="glass-premium p-8 rounded-3xl hover-lift-luxury animate-fadeInUp-luxury">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) =>
                <Star key={i} className="h-5 w-5 text-orange-500 fill-current" />
                )}
                </div>
                <p className="text-gray-700 mb-6 italic">"{test.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 gradient-luxury-orange rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{test.name}</h4>
                    <p className="text-sm text-gray-600">{test.location}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Founder Blog Preview */}
      <section className="py-24 bg-gradient-to-br from-white via-orange-50 to-sky-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="relative flex justify-center">
              <div className="absolute top-8 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"></div>
              <div className="relative h-80 w-80 overflow-hidden rounded-full bg-gradient-to-br from-orange-500 via-white to-sky-700 p-2 shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-white via-orange-50 to-sky-100">
                  <img
                    src="/images/ashok-kumar-founder-cutout.png"
                    alt="Ashok Kumar, Founder of Arrow House Lifting and Shifting Services"
                    className="absolute inset-x-1/2 bottom-[-10%] h-[112%] w-[112%] -translate-x-1/2 object-contain drop-shadow-[0_22px_26px_rgba(15,23,42,0.35)]"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-700 shadow-sm">
                <FileText className="h-4 w-4" />
                Founder Blog
              </div>
              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-premium leading-tight">
                Meet Ashok Kumar, the engineer behind every safe lift.
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                Read the founder story of Arrow House Lifting & Shifting Services,
                built on civil engineering expertise, careful structural assessment,
                and a simple promise: lifting structures, building trust.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-gray-950 px-5 py-3 text-sm font-semibold text-white">
                  Civil Engineer
                </span>
                <span className="rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white">
                  5+ Years Experience
                </span>
                <span className="rounded-full bg-sky-700 px-5 py-3 text-sm font-semibold text-white">
                  Structural Specialist
                </span>
              </div>
              <Link to="/blog" className="mt-9 inline-flex">
                <Button className="gradient-luxury-orange text-white text-lg px-9 py-7 rounded-2xl shadow-luxury-xl hover-lift-luxury font-bold">
                  Read Founder Blog
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-luxury-orange relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 text-premium">
              Ready to Elevate Your Property?
            </h2>
            <p className="text-2xl text-orange-100 mb-12">
              Get free inspection & quote. Limited slots available!
            </p>
            <Link to="/contact">
              <Button className="glass-premium hover:bg-white hover:text-orange-600 text-white text-xl px-12 py-8 rounded-2xl shadow-luxury-xl hover-lift-luxury font-bold">
                Request Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>);

};

export default Home;

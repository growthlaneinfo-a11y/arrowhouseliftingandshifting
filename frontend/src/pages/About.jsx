import React from 'react';
import { Award, Target, Eye, Shield, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { companyInfo } from '../data/mock';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-32 gradient-luxury-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-premium">About <span className="text-white">ARROW</span></h1>
          <p className="text-2xl max-w-3xl mx-auto">Premier house lifting and structural solutions across South India</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-premium mb-6">
                Your Trusted Partner in <span className="text-luxury">Structural Excellence</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  ARROW is South India's premier provider of house lifting, building relocation, and structural repair services. 
                  With over <strong>{companyInfo.yearsOfExperience} years</strong> of engineering excellence and <strong>{companyInfo.projectsCompleted}+ successfully completed projects</strong>, 
                  we've earned our reputation as the most reliable name in structural engineering.
                </p>
                <p>
                  Our team of certified engineers and skilled technicians uses state-of-the-art hydraulic systems 
                  and proven methodologies to ensure every project is completed safely, on time, and to the highest standards.
                </p>
                <p>
                  From flood protection and foundation repairs to complete building relocations, ARROW delivers 
                  comprehensive solutions backed by engineering expertise, cutting-edge technology, and an unwavering 
                  commitment to safety and quality.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://customer-assets.emergentagent.com/job_precision-shift/artifacts/ciyjihfu_ChatGPT%20Image%20Apr%2012%2C%202026%20at%2006_20_57%20PM.png"
                alt="ARROW Excellence"
                className="rounded-3xl shadow-luxury-xl w-full" />

            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-premium p-12 rounded-3xl hover-lift-luxury">
              <div className="w-20 h-20 gradient-luxury-orange rounded-2xl flex items-center justify-center mb-6">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-premium mb-6">Our Mission</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To provide world-class structural engineering solutions that protect properties, enhance safety, 
                and deliver lasting value to our clients across Andhra Pradesh, Karnataka, and Telangana.
              </p>
            </div>

            <div className="glass-premium p-12 rounded-3xl hover-lift-luxury">
              <div className="w-20 h-20 gradient-luxury-orange rounded-2xl flex items-center justify-center mb-6">
                <Eye className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-premium mb-6">Our Vision</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To revolutionize the structural engineering industry through innovation, safety, and excellence. 
                Making premium structural solutions accessible to every property owner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-premium mb-6">
              Our Core <span className="text-luxury">Values</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
            { icon: Shield, title: 'Safety First', desc: '100% safety record with zero accidents' },
            { icon: Award, title: 'Excellence', desc: 'Premium quality backed by certified engineers' },
            { icon: Users, title: 'Client Focus', desc: 'Your satisfaction is our priority' },
            { icon: TrendingUp, title: 'Innovation', desc: 'Cutting-edge technology and methods' }].
            map((value, idx) =>
            <div key={idx} className="glass-premium p-8 text-center rounded-3xl hover-lift-luxury">
                <div className="w-16 h-16 gradient-luxury-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose ARROW */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-premium mb-6">
              Why Choose <span className="text-luxury">ARROW</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
            { num: '15+', title: 'Years Experience', desc: 'Proven expertise in structural engineering' },
            { num: '500+', title: 'Projects Done', desc: 'Zero failures, 100% success rate' },
            { num: '100%', title: 'Safety Record', desc: 'Perfect safety with no accidents' },
            { num: '10', title: 'Year Warranty', desc: 'Comprehensive structural warranty' },
            { num: '24/7', title: 'Support', desc: 'Round-the-clock customer service' },
            { num: '3', title: 'States Served', desc: 'AP, Karnataka & Telangana' }].
            map((stat, idx) =>
            <div key={idx} className="glass-premium p-10 rounded-3xl hover-lift-luxury text-center">
                <div className="text-6xl font-bold text-luxury mb-4">{stat.num}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{stat.title}</h3>
                <p className="text-gray-600">{stat.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Certifications with Real Images */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-premium mb-6">
              Certificate of <span className="text-luxury">Excellence</span>
            </h2>
            <p className="text-xl text-gray-600">Recognized for outstanding expertise and safety standards</p>
          </div>

          <div className="max-w-4xl mx-auto mb-20">
            <img
              src="https://customer-assets.emergentagent.com/job_precision-shift/artifacts/4h4adryi_WhatsApp%20Image%202026-04-11%20at%2012.41.19.jpeg"
              alt="ARROW Certificate of Excellence"
              className="w-full rounded-3xl shadow-luxury-xl hover-lift-luxury" />

          </div>

          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-premium mb-4">
              Certifications & <span className="text-luxury">Standards</span>
            </h3>
          </div>

          <div className="max-w-5xl mx-auto">
            <img
              src="https://customer-assets.emergentagent.com/job_precision-shift/artifacts/5ow9mms4_WhatsApp%20Image%202026-04-11%20at%2012.41.21.jpeg"
              alt="ARROW Certifications and Standards"
              className="w-full hover-lift-luxury rounded-3xl !opacity-[0%] !shadow-luxury-xl" />

          </div>
        </div>
      </section>
    </div>);

};

export default About;
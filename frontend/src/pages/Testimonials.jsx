import React from 'react';
import { Card } from '../components/ui/card';
import { Star } from 'lucide-react';
import { testimonials } from '../data/mock';

const Testimonials = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-32 gradient-luxury-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-premium">
            Client <span className="text-white">Testimonials</span>
          </h1>
          <p className="text-2xl max-w-3xl mx-auto">
            Hear from our satisfied customers across South India
          </p>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass-premium p-12 text-center rounded-3xl shadow-luxury-xl">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-12 w-12 text-orange-500 fill-current mx-1" />
              ))}
            </div>
            <div className="text-6xl font-bold text-luxury mb-4">5.0 / 5.0</div>
            <p className="text-xl text-gray-600 mb-6">Based on 500+ verified reviews</p>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-12">
              <div>
                <div className="text-4xl font-bold text-luxury mb-2">98%</div>
                <div className="text-gray-600">Would Recommend</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-luxury mb-2">100%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-luxury mb-2">500+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((test, idx) => (
              <div key={test.id} className="glass-premium p-10 rounded-3xl hover-lift-luxury">
                <div className="flex mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-orange-500 fill-current" />
                  ))}
                </div>

                <div className="mb-6">
                  <span className="px-4 py-2 gradient-luxury-orange text-white text-sm font-bold rounded-full">
                    {test.service}
                  </span>
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  "{test.text}"
                </p>

                <div className="flex items-center pt-6 border-t border-gray-200">
                  <div className="w-14 h-14 gradient-luxury-orange rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-luxury">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{test.name}</h4>
                    <p className="text-gray-600">{test.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;

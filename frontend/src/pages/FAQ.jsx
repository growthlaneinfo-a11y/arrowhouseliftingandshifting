import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { faqs } from '../data/mock';

const FAQItem = ({ faq, isOpen, toggleOpen }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
      <button
        onClick={toggleOpen}
        className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start gap-4 flex-1">
          <HelpCircle className="w-6 h-6 text-luxury flex-shrink-0 mt-1" />
          <h3 className="text-lg font-bold text-gray-900 pr-4">
            {faq.question}
          </h3>
        </div>
        {isOpen ? (
          <ChevronUp className="w-6 h-6 text-luxury flex-shrink-0" />
        ) : (
          <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
        )}
      </button>
      
      {isOpen && (
        <div className="px-8 pb-6 pt-2">
          <div className="pl-10">
            <p className="text-gray-700 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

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
            Frequently Asked Questions
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Got questions about house lifting, foundation repair, or structural services? 
            Find answers to the most common questions our clients ask.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openIndex === index}
              toggleOpen={() => toggleFAQ(index)}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-block bg-gradient-to-br from-luxury via-orange-600 to-orange-700 rounded-3xl p-12 shadow-luxury-lg">
            <h2 className="text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-white/90 mb-6 max-w-2xl">
              Our team is here to help! Contact us for personalized answers and a free consultation.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-luxury px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

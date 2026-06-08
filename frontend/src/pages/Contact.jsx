import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { companyInfo } from '../data/mock';
import { toast } from 'sonner';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      await axios.post(`${API_BASE_URL}/api/contact`, formData);
      toast.success('Thank you! We will contact you within 24 hours.');
      setFormData({ name: '', phone: '', email: '', location: '', service: '', message: '' });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      toast.error('Unable to send right now. Please call or WhatsApp us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-32 gradient-luxury-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white">
            Contact Us
          </h1>
          <p className="text-2xl max-w-3xl mx-auto text-white">
            Get a free consultation and quote. We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 -mt-20 relative z-10">
            <div className="glass-premium p-10 text-center rounded-3xl hover-lift-luxury shadow-luxury-xl">
              <div className="w-20 h-20 gradient-luxury-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Call Us</h3>
              <a href={`tel:${companyInfo.phone}`} className="text-orange-600 hover:text-orange-700 font-semibold text-xl">
                {companyInfo.phone}
              </a>
              <p className="text-gray-600 mt-2">Available 24/7</p>
            </div>

            <div className="glass-premium p-10 text-center rounded-3xl hover-lift-luxury shadow-luxury-xl">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp</h3>
              <a 
                href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-semibold text-xl"
              >
                Chat with Us
              </a>
              <p className="text-gray-600 mt-2">Quick Response</p>
            </div>

            <div className="glass-premium p-10 text-center rounded-3xl hover-lift-luxury shadow-luxury-xl">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Email Us</h3>
              <a href={`mailto:${companyInfo.email}`} className="text-blue-600 hover:text-blue-700 font-semibold text-xl">
                {companyInfo.email}
              </a>
              <p className="text-gray-600 mt-2">24 Hour Response</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-5xl font-bold text-premium mb-6">
                Get a <span className="text-luxury">Free Quote</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Fill out the form and we'll get back to you within 24 hours
              </p>

              <div className="glass-premium p-10 rounded-3xl shadow-luxury-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-lg">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="mt-2 py-6 text-lg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-lg">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="mt-2 py-6 text-lg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-lg">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email (optional)"
                      className="mt-2 py-6 text-lg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location" className="text-lg">Location *</Label>
                    <Input
                      id="location"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      className="mt-2 py-6 text-lg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="service" className="text-lg">Service *</Label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-4 border border-gray-300 rounded-lg text-lg"
                    >
                      <option value="">Select a service</option>
                      <option value="House Lifting">House Lifting</option>
                      <option value="Building Shifting">Building Shifting</option>
                      <option value="Foundation Repair">Foundation Repair</option>
                      <option value="Structural Elevation">Structural Elevation</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-lg">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={5}
                      className="mt-2 text-lg"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gradient-luxury-orange text-white text-xl py-8 rounded-2xl hover-lift-luxury"
                  >
                    <Send className="mr-2 h-6 w-6" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="glass-premium p-10 rounded-3xl shadow-luxury-xl">
                <h3 className="text-3xl font-bold text-premium mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-orange-600 mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                      <a href={`tel:${companyInfo.phone}`} className="text-gray-700 hover:text-orange-600">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-orange-600 mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                      <a href={`mailto:${companyInfo.email}`} className="text-gray-700 hover:text-orange-600">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-orange-600 mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Service Areas</h4>
                      <p className="text-gray-700">
                        Andhra Pradesh • Karnataka • Telangana
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-10 rounded-3xl shadow-luxury-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white border border-gray-700">
                <h3 className="text-2xl font-bold mb-6 text-white">Why Contact ARROW?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 text-xl font-bold">✓</span>
                    <span className="text-white">Free on-site inspection</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 text-xl font-bold">✓</span>
                    <span className="text-white">Transparent pricing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 text-xl font-bold">✓</span>
                    <span className="text-white">24-hour response</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 text-xl font-bold">✓</span>
                    <span className="text-white">No obligation quote</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

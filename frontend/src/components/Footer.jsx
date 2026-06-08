import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { companyInfo, socialMedia } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_precision-shift/artifacts/wy81u7ik_WhatsApp_Image_2026-04-11_at_04.11.18-removebg-preview.png"
              alt="ARROW"
              className="h-24 w-auto object-contain !mb-[24px] !px-[111px]" />

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Premier house lifting and structural solutions provider across South India. 
              {companyInfo.yearsOfExperience}+ years of engineering excellence.
            </p>
            <div className="space-y-3">
              <a href={`tel:${companyInfo.phone}`} className="flex items-center group">
                <Phone className="h-4 w-4 text-orange-500 mr-3" />
                <span className="text-sm group-hover:text-orange-500 transition-colors">{companyInfo.phone}</span>
              </a>
              <a href={`mailto:${companyInfo.email}`} className="flex items-center group">
                <Mail className="h-4 w-4 text-orange-500 mr-3" />
                <span className="text-sm group-hover:text-orange-500 transition-colors">{companyInfo.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 text-luxury">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Projects', 'Blog'].map((link) =>
              <li key={link}>
                  <Link
                  to={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`}
                  className="text-sm hover:text-orange-500 transition-colors inline-flex items-center group">

                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                    {link}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 text-luxury">Our Services</h4>
            <ul className="space-y-3">
              {['House Lifting', 'Building Shifting', 'Foundation Repair', 'Structural Elevation'].map((service) =>
              <li key={service}>
                  <Link
                  to="/services"
                  className="text-sm hover:text-orange-500 transition-colors inline-flex items-center group">

                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                    {service}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 text-luxury">Follow Us</h4>
            <div className="flex space-x-3">
              <a
                href={socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass-gold flex items-center justify-center hover:gradient-luxury-orange hover:text-white transition-all duration-500 hover-lift-luxury rounded-full"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={socialMedia.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass-gold flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-500 hover-lift-luxury rounded-full"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-gray-400">
            © {currentYear} ARROW - Shifting Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>);

};

export default Footer;

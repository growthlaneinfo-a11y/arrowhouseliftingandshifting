import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Phone, Menu, X, Mail } from 'lucide-react';
import { companyInfo } from '../data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Contact', path: '/contact' }];


  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      isScrolled ?
      'glass-premium shadow-luxury py-3' :
      'bg-transparent py-5'}`
      }>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="hover-scale-luxury transition-all duration-500">
            <img
              src="https://customer-assets.emergentagent.com/job_precision-shift/artifacts/wy81u7ik_WhatsApp_Image_2026-04-11_at_04.11.18-removebg-preview.png"
              alt="ARROW - Shifting Services"
              className="h-28 w-auto object-contain drop-shadow-2xl !py-[-1px] !px-[11px] !rounded-[9px]" />

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-500 ${
              isActive(link.path) ?
              'gradient-luxury-orange text-white shadow-luxury' :
              isScrolled ?
              'text-gray-700 hover:text-orange-600 hover:glass-gold' :
              'text-gray-900 bg-white/90 backdrop-blur-sm shadow-md hover:bg-orange-500 hover:text-white'}`
              }>

                {link.name}
              </Link>
            )}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a href={`tel:${companyInfo.phone}`}>
              <Button className="gradient-luxury-orange text-white px-6 py-6 shadow-luxury hover-lift-luxury rounded-xl font-semibold">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-3 rounded-xl glass-premium hover:glass-gold transition-all duration-300">

            {isMobileMenuOpen ?
            <X className="h-6 w-6 text-gray-800" /> :

            <Menu className="h-6 w-6 text-gray-800" />
            }
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen &&
        <div className="lg:hidden mt-4 glass-premium rounded-2xl p-6 animate-fadeInDown-luxury">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
              isActive(link.path) ?
              'gradient-luxury-orange text-white' :
              'text-gray-700 hover:glass-gold'}`
              }>

                  {link.name}
                </Link>
            )}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <a href={`tel:${companyInfo.phone}`} className="block">
                <Button className="w-full gradient-luxury-orange text-white py-3 rounded-xl">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        }
      </div>
    </header>);

};

export default Header;

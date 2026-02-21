
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    
    // If we're not on the home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete, then scroll to section
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offset = 80; // Adjust this value for proper positioning
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      // If we're already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80; // Adjust this value for proper positioning
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-300 shadow-sm ${isScrolled ? 'bg-white' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="https://i.postimg.cc/fL4MPNfY/Copy-of-Heading.png" 
              alt="College Wishlist Logo" 
              className="h-20 md:h-24 w-auto object-contain"
            />
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-black hover:text-white p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            <a 
              className="font-bold text-lg text-black hover:text-white transition-colors" 
              href="#brands"
              onClick={(e) => handleNavigation(e, 'brands')}
            >
              Brands
            </a>
            <a 
              className="font-bold text-lg text-black hover:text-white transition-colors" 
              href="#services"
              onClick={(e) => handleNavigation(e, 'services')}
            >
              Our Services
            </a>
            <a 
              className="font-bold text-lg text-black hover:text-white transition-colors" 
              href="#projects"
              onClick={(e) => handleNavigation(e, 'projects')}
            >
              Projects
            </a>
            <a 
              className="font-bold text-lg text-black hover:text-white transition-colors" 
              href="#work"
              onClick={(e) => handleNavigation(e, 'work')}
            >
              Social
            </a>
            <a 
              className="font-bold text-lg text-black hover:text-white transition-colors" 
              href="#contact"
              onClick={(e) => handleNavigation(e, 'contact')}
            >
              ContactUs
            </a>
          </div>
        </div>
        {/* Mobile navigation menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a 
                className="block px-3 py-2 font-bold text-lg text-black hover:bg-gray-100 hover:text-white rounded-md transition-colors" 
                href="#brands"
                onClick={(e) => handleNavigation(e, 'brands')}
              >
                Brands
              </a>
              <a 
                className="block px-3 py-2 font-bold text-lg text-black hover:bg-gray-100 hover:text-white rounded-md transition-colors" 
                href="#services"
                onClick={(e) => handleNavigation(e, 'services')}
              >
                Our Services
              </a>
              <a 
                className="block px-3 py-2 font-bold text-lg text-black hover:bg-gray-100 hover:text-white rounded-md transition-colors" 
                href="#projects"
                onClick={(e) => handleNavigation(e, 'projects')}
              >
                Client Projects
              </a>
              <a 
                className="block px-3 py-2 font-bold text-lg text-black hover:bg-gray-100 hover:text-white rounded-md transition-colors" 
                href="#work"
                onClick={(e) => handleNavigation(e, 'work')}
              >
                Our Work
              </a>
              <a 
                className="block px-3 py-2 font-bold text-lg text-black hover:bg-gray-100 hover:text-white rounded-md transition-colors" 
                href="#contact"
                onClick={(e) => handleNavigation(e, 'contact')}
              >
                ContactUs
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;

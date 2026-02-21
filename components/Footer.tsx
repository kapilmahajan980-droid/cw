
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Legal Links */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wide">Legal</h3>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs">Terms and Conditions</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs">Cancellation and Refund</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wide">Contact</h3>
            <div className="space-y-1">
              <p className="text-gray-300 text-xs">
                <span className="font-medium">Email:</span> work@collegewishlist.in
              </p>
              <p className="text-gray-300 text-xs">
                <span className="font-medium">Phone:</span> 8788177926
              </p>
              <button className="mt-2 px-3 py-1 bg-primary text-gray-900 rounded hover:bg-primary/90 transition-colors text-xs font-medium">
                Contact Us
              </button>
            </div>
          </div>

          {/* Career */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wide">Career</h3>
            <p className="text-gray-300 text-xs mb-2">Join our team and grow with us</p>
            <a 
              href="/career" 
              className="inline-flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-xs font-medium"
            >
              <span>View Opportunities</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wide">Follow Us</h3>
            <div className="flex space-x-3">
              <a 
                href="https://youtube.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                title="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                title="Instagram"
              >
                <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                </svg>
              </a>
              <a 
                href="https://t.me" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                title="Telegram"
              >
                <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-4 pt-2 text-center">
          <p className="text-gray-400 text-xs">All rights reserved 2026 by collegewishlist</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

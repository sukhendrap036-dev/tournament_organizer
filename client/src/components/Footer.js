import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black/95 backdrop-blur-md mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="text-primary text-xl font-bold mb-4">Contact Us</h3>
            <p className="text-white mb-2">Email: tournament@freefire.com</p>
            <p className="text-white mb-2">Discord: FreeFire Tournament</p>
          </div>
          <div>
            <h3 className="text-primary text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-primary transition-colors">Facebook</a>
              <a href="#" className="text-white hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="text-white hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-white hover:text-primary transition-colors">YouTube</a>
            </div>
          </div>
          <div>
            <h3 className="text-primary text-xl font-bold mb-4">Quick Links</h3>
            <Link to="/rules" className="text-white hover:text-primary block mb-2 transition-colors">
              Rules & Regulations
            </Link>
            <a href="#" className="text-white hover:text-primary block mb-2 transition-colors">
              FAQ
            </a>
            <a href="#" className="text-white hover:text-primary block mb-2 transition-colors">
              Support
            </a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-white">© 2024 Free Fire Tournament. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Découvrir', href: '#discover' },
    { name: 'Types d\'espaces', href: '#types' },
    { name: 'Comment ça marche', href: '#how-it-works' },
    { name: 'Témoignages', href: '#testimonials' },
  ];

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <a href="#" className="flex items-center">
            <span className={`text-2xl font-bold ${scrolled ? 'text-blue-800' : 'text-white'}`}>
              Looga
            </span>
            <span className={`ml-1 ${scrolled ? 'text-blue-500' : 'text-blue-300'}`}>
              📍
            </span>
          </a>
        </motion.div>

        {/* Navigation pour Desktop */}
        <motion.nav 
          className="hidden md:flex items-center space-x-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, staggerChildren: 0.1 }}
        >
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className={`relative text-sm font-medium ${
                scrolled ? 'text-gray-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
              } transition-colors duration-300 group`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </motion.nav>

        {/* Boutons d'action */}
        <motion.div 
          className="hidden md:flex items-center space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a 
            href="#" 
            className={`px-4 py-2 rounded-full transition-colors duration-300 ${
              scrolled ? 'text-blue-600 hover:text-blue-800' : 'text-white hover:text-blue-200'
            }`}
          >
            Connexion
          </a>
          <motion.a 
            href="#" 
            className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
              scrolled ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white hover:bg-blue-50 text-blue-600'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Publier un espace
          </motion.a>
        </motion.div>

        {/* Bouton menu mobile */}
        <button 
          className="md:hidden flex items-center"
          onClick={toggleMobileMenu}
          aria-label="Menu mobile"
        >
          <svg 
            className={`w-6 h-6 ${scrolled ? 'text-blue-800' : 'text-white'}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-6">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="text-gray-800 hover:text-blue-600 transition-colors duration-300 py-2 border-b border-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="flex flex-col space-y-4 pt-4">
                <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300 py-2">
                  Connexion
                </a>
                <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-full text-center">
                  Publier un espace
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;

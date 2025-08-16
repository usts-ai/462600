import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const footerLinks = [
    {
      title: "À propos de Looga",
      links: [
        { name: "Notre histoire", href: "#" },
        { name: "Comment ça marche", href: "#" },
        { name: "Carrières", href: "#" },
        { name: "Presse", href: "#" },
        { name: "Blog", href: "#" }
      ]
    },
    {
      title: "Découvrir",
      links: [
        { name: "Espaces uniques", href: "#" },
        { name: "Événements d'entreprise", href: "#" },
        { name: "Shooting photo & vidéo", href: "#" },
        { name: "Fêtes & cérémonies", href: "#" },
        { name: "Lieux de tournage", href: "#" }
      ]
    },
    {
      title: "Hôtes",
      links: [
        { name: "Pourquoi louer votre espace", href: "#" },
        { name: "Responsabilité", href: "#" },
        { name: "Sécurité", href: "#" },
        { name: "Centre d'aide hôtes", href: "#" },
        { name: "Communauté d'hôtes", href: "#" }
      ]
    },
    {
      title: "Assistance",
      links: [
        { name: "Centre d'aide", href: "#" },
        { name: "Confiance & sécurité", href: "#" },
        { name: "Conditions d'utilisation", href: "#" },
        { name: "Politique de confidentialité", href: "#" },
        { name: "Gestion des cookies", href: "#" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Facebook", icon: "fab fa-facebook-f", href: "#" },
    { name: "Twitter", icon: "fab fa-twitter", href: "#" },
    { name: "Instagram", icon: "fab fa-instagram", href: "#" },
    { name: "LinkedIn", icon: "fab fa-linkedin-in", href: "#" },
    { name: "Pinterest", icon: "fab fa-pinterest-p", href: "#" }
  ];

  return (
    <footer className="bg-blue-900 text-white py-16">
      <motion.div 
        className="container mx-auto px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo et informations */}
          <motion.div 
            className="lg:col-span-1"
            variants={fadeInUp}
          >
            <div className="mb-6">
              <a href="#" className="flex items-center">
                <span className="text-2xl font-bold text-white">Looga</span>
                <span className="ml-1 text-blue-300">📍</span>
              </a>
            </div>
            <p className="text-blue-200 mb-6">
              Trouvez et réservez des lieux uniques pour tous vos événements. 
              Looga connecte les propriétaires d'espaces exceptionnels 
              avec des clients en quête d'expériences mémorables.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href}
                  className="text-blue-300 hover:text-white transition-colors duration-300 w-8 h-8 flex items-center justify-center rounded-full bg-blue-800 hover:bg-blue-700"
                  aria-label={social.name}
                >
                  {/* Icônes remplacées par des emojis simples pour éviter les problèmes de compatibilité */}
                  {social.name === "Facebook" && "𝓕"}
                  {social.name === "Twitter" && "𝓧"}
                  {social.name === "Instagram" && "𝓘"}
                  {social.name === "LinkedIn" && "𝓛"}
                  {social.name === "Pinterest" && "𝓟"}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Liens */}
          {footerLinks.map((column, columnIndex) => (
            <motion.div 
              key={columnIndex}
              variants={fadeInUp}
              className="lg:col-span-1"
            >
              <h3 className="font-semibold text-lg mb-6">{column.title}</h3>
              <ul className="space-y-4">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-blue-200 hover:text-white transition-colors duration-300 block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="pt-12 mt-12 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center text-sm text-blue-300"
          variants={fadeInUp}
        >
          <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Looga. Tous droits réservés.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Conditions d'utilisation
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Mentions légales
            </a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;

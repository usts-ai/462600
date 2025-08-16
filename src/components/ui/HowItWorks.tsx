import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: '🔍',
      title: 'Recherchez',
      description: 'Utilisez nos filtres pour trouver le lieu idéal selon vos besoins spécifiques.'
    },
    {
      icon: '📅',
      title: 'Réservez',
      description: 'Choisissez votre date et réservez en quelques clics. Paiement sécurisé en ligne.'
    },
    {
      icon: '🎉',
      title: 'Profitez',
      description: 'Vivez une expérience unique dans un lieu d\'exception avec tous les services adaptés.'
    },
    {
      icon: '⭐',
      title: 'Partagez',
      description: 'Donnez votre avis et partagez votre expérience avec la communauté Looga.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="py-16 bg-blue-50" id="how-it-works">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comment ça marche</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Louer un espace unique pour votre événement n'a jamais été aussi simple
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative flex flex-col items-center"
              variants={itemVariants}
            >
              {/* Ligne de connexion entre les étapes */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-blue-200 z-0"></div>
              )}
              
              {/* Cercle avec icône */}
              <motion.div 
                className="relative z-10 w-28 h-28 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 border-4 border-blue-50"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(59, 130, 246, 0.5)",
                  borderColor: "#EFF6FF"
                }}
              >
                <span className="text-4xl">{step.icon}</span>
                
                {/* Numéro d'étape */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-center max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-medium shadow-lg inline-flex items-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Commencer maintenant
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default HowItWorks;

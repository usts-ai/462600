import React from 'react';
import { motion } from 'framer-motion';
import { propertyTypes } from '../../data/properties';

const PropertyTypes: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16" id="types">
      <motion.div 
        className="container mx-auto px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div 
          className="text-center mb-12"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Types d'espaces</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des lieux uniques pour tous vos besoins, qu'il s'agisse d'un événement professionnel ou personnel
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {propertyTypes.map((type, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg p-6 text-center cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)",
                transition: { duration: 0.2 }
              }}
            >
              <div className="text-4xl mb-4">{type.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{type.type}</h3>
              <p className="text-blue-600 font-medium">{type.count} lieux</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                alt="Publiez votre espace" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/30" />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Vous possédez un espace unique ?
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Rejoignez notre communauté d'hôtes et louez votre lieu à des clients qualifiés. 
                Obtenez une source de revenus complémentaires et valorisez votre bien.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Gestion simplifiée des réservations",
                  "Visibilité auprès d'une audience ciblée",
                  "Contrôle total sur la disponibilité et les tarifs",
                  "Protection et assurance pour votre tranquillité"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <motion.button
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-medium shadow-md inline-block self-start"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Publier mon espace
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PropertyTypes;

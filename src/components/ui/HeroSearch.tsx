import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HeroSearch: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [eventType, setEventType] = useState('');

  const tabs = [
    { name: 'Événements', icon: '🎉' },
    { name: 'Shooting photo', icon: '📸' },
    { name: 'Tournages', icon: '🎬' },
    { name: 'Réunions', icon: '👥' }
  ];

  const eventTypes = [
    'Mariage', 'Anniversaire', 'Séminaire d\'entreprise', 
    'Conférence', 'Cocktail', 'Lancement de produit', 
    'Exposition', 'Concert privé'
  ];

  return (
    <motion.div 
      className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      <div className="flex flex-wrap md:flex-nowrap">
        {/* Onglets */}
        <div className="w-full md:w-auto flex overflow-x-auto md:flex-col py-3 px-2 md:py-6 md:px-4 bg-gray-50 md:border-r border-gray-200">
          {tabs.map((tab, index) => (
            <motion.button
              key={index}
              className={`flex items-center whitespace-nowrap md:whitespace-normal px-4 py-3 md:py-4 rounded-lg text-left transition-colors ${
                activeTab === index
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-xl mr-3">{tab.icon}</span>
              <span className="font-medium">{tab.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Formulaire */}
        <div className="flex-1 p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Trouvez l'espace idéal pour votre {tabs[activeTab].name.toLowerCase()}
          </h3>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                  Où ?
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                  <input
                    type="text"
                    id="location"
                    placeholder="Ville, quartier, adresse..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                  Quand ?
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400">📅</span>
                  <input
                    type="text"
                    id="date"
                    placeholder="Date ou période"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                  Combien de personnes ?
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400">👥</span>
                  <input
                    type="text"
                    id="guests"
                    placeholder="Nombre d'invités"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="event-type" className="block text-sm font-medium text-gray-700 mb-1">
                  Type d'événement
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400">🎯</span>
                  <select
                    id="event-type"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors appearance-none bg-white"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                  >
                    <option value="">Sélectionnez un type</option>
                    {eventTypes.map((type, index) => (
                      <option key={index} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="mr-2">🔍</span>
              Rechercher
            </motion.button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroSearch;

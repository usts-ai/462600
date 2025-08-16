import React from 'react';
import { motion } from 'framer-motion';
import { Property } from '../../data/properties';

interface PropertyCardProps {
  property: Property;
  index: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-lg h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="relative overflow-hidden h-56">
        <motion.img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full px-3 py-1 text-sm font-semibold text-blue-600 flex items-center shadow-md">
          <span className="mr-1">⭐</span>
          {property.rating}
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full">
            {property.type}
          </span>
        </div>
      </div>
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg text-gray-800 mb-2">{property.title}</h3>
          <p className="font-bold text-blue-600">{property.price}€<span className="text-gray-500 text-sm font-normal">/jour</span></p>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{property.description}</p>
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {property.location}
        </div>
        <div className="flex flex-wrap gap-1 mb-4">
          {property.amenities.slice(0, 3).map((amenity, i) => (
            <span key={i} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full">
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="bg-gray-50 text-gray-600 text-xs px-2 py-1 rounded-full">
              +{property.amenities.length - 3}
            </span>
          )}
        </div>
      </div>
      <div className="px-5 pb-5 pt-2 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src={property.host.image} 
              alt={property.host.name} 
              className="w-8 h-8 rounded-full object-cover mr-2 border border-gray-200" 
            />
            <div>
              <p className="text-xs text-gray-500">Hôte</p>
              <p className="text-sm font-medium">{property.host.name}</p>
            </div>
          </div>
          <motion.button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir détails
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;

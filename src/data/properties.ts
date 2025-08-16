export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  rating: number;
  amenities: string[];
  capacity: number;
  type: string;
  host: {
    name: string;
    rating: number;
    image: string;
  };
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Villa de luxe avec vue sur mer',
    description: 'Magnifique villa avec accès direct à la plage et vue panoramique sur la mer. Parfaite pour des événements exclusifs et des séjours inoubliables.',
    price: 850,
    location: 'Cannes, Côte d\'Azur',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    ],
    rating: 4.9,
    amenities: ['Piscine', 'Jacuzzi', 'Wi-Fi', 'Vue sur mer', 'Terrasse', 'Climatisation', 'Cuisine équipée'],
    capacity: 12,
    type: 'Villa',
    host: {
      name: 'Sophie Martin',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  },
  {
    id: '2',
    title: 'Loft industriel en centre-ville',
    description: 'Superbe loft au cœur de Paris, idéal pour les shooting photos, tournages, ou réunions professionnelles dans un cadre atypique et tendance.',
    price: 450,
    location: 'Paris, Île-de-France',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    ],
    rating: 4.7,
    amenities: ['Wi-Fi', 'Climatisation', 'Cuisine équipée', 'Ascenseur', 'Projecteur', 'Système son'],
    capacity: 30,
    type: 'Loft',
    host: {
      name: 'Thomas Durand',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  },
  {
    id: '3',
    title: 'Château historique dans un parc privé',
    description: 'Magnifique château du 18ème siècle entouré d\'un parc de 5 hectares. Lieu unique pour des mariages, séminaires ou tournages d\'exception.',
    price: 1200,
    location: 'Loire Valley, Centre-Val de Loire',
    images: [
      'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    ],
    rating: 4.9,
    amenities: ['Parc privé', 'Chambres luxueuses', 'Salle de réception', 'Wi-Fi', 'Parking', 'Service conciergerie'],
    capacity: 120,
    type: 'Château',
    host: {
      name: 'Marie Dupont',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  },
  {
    id: '4',
    title: 'Studio moderne pour shooting photo',
    description: 'Studio professionnel entièrement équipé pour vos shooting photos et vidéos. Matériel de qualité et espace modulable selon vos besoins.',
    price: 320,
    location: 'Lyon, Rhône',
    images: [
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    ],
    rating: 4.8,
    amenities: ['Équipement photo', 'Fond vert', 'Éclairages professionnels', 'Wi-Fi', 'Vestiaire', 'Cuisine'],
    capacity: 15,
    type: 'Studio',
    host: {
      name: 'Lucas Petit',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  },
  {
    id: '5',
    title: 'Rooftop avec vue panoramique',
    description: 'Superbe terrasse sur le toit avec vue à 360° sur la ville, parfaite pour des événements VIP, cocktails ou lancements de produits en plein air.',
    price: 650,
    location: 'Marseille, Provence-Alpes-Côte d\'Azur',
    images: [
      'https://images.unsplash.com/photo-1537304119-36263d2db05b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1549488344-1f9b8d2486b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1529336953128-a85a1774cfbe?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    ],
    rating: 4.6,
    amenities: ['Vue panoramique', 'Bar extérieur', 'Système son', 'Éclairage d\'ambiance', 'Espace couvert'],
    capacity: 80,
    type: 'Rooftop',
    host: {
      name: 'Julie Moreau',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  },
  {
    id: '6',
    title: 'Appartement haussmannien de prestige',
    description: 'Appartement de caractère avec moulures, parquet et cheminées d\'origine. Idéal pour réceptions élégantes et événements haut de gamme.',
    price: 550,
    location: 'Paris, Île-de-France',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    ],
    rating: 4.9,
    amenities: ['Moulures', 'Parquet', 'Cheminées', 'Wi-Fi', 'Piano', 'Cuisine équipée'],
    capacity: 25,
    type: 'Appartement',
    host: {
      name: 'Pierre Lecomte',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  }
];

export const popularLocations = [
  { name: 'Paris', count: 245, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
  { name: 'Nice', count: 124, image: 'https://images.unsplash.com/photo-1542113028-b526238297f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
  { name: 'Lyon', count: 98, image: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
  { name: 'Bordeaux', count: 87, image: 'https://images.unsplash.com/photo-1589842155275-8f5c7be3d269?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
  { name: 'Marseille', count: 76, image: 'https://images.unsplash.com/photo-1587961994611-565f1db739fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' }
];

export const propertyTypes = [
  { type: 'Villa', count: 156, icon: '🏝️' },
  { type: 'Appartement', count: 243, icon: '🏙️' },
  { type: 'Loft', count: 112, icon: '🏢' },
  { type: 'Château', count: 45, icon: '🏰' },
  { type: 'Studio', count: 178, icon: '📸' },
  { type: 'Rooftop', count: 68, icon: '🌆' }
];

export const testimonials = [
  {
    id: '1',
    name: 'Laurent Dubois',
    role: 'Organisateur d\'événements',
    content: 'Looga m\'a permis de trouver le lieu parfait pour le lancement de notre nouveau produit. Le processus de réservation était simple et l\'espace exceptionnel.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Émilie Leclerc',
    role: 'Photographe professionnelle',
    content: 'Je trouve régulièrement des studios uniques pour mes shootings grâce à Looga. La qualité des lieux proposés est constante et les hôtes sont très professionnels.',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Marc Antoine',
    role: 'Directeur marketing',
    content: 'Pour notre séminaire d\'entreprise, nous avons choisi un château via Looga. L\'expérience a été mémorable et notre équipe en parle encore!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

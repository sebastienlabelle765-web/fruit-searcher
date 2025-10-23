import { Fruit } from '../types/fruit';

export const fruits: Fruit[] = [
  {
    id: 'avocado',
    name: 'Avocado',
    scientificName: 'Persea americana',
    description: 'A nutrient-dense fruit that grows well in Mauritius\' tropical climate. Known for its creamy texture and healthy fats, avocados thrive in the island\'s highland areas.',
    image: 'https://images.pexels.com/photos/557659/pexels-photo-557659.jpeg?auto=compress&cs=tinysrgb&w=800',
    seasonality: ['Spring', 'Summer', 'Fall'],
    growthConditions: {
      temperature: '18-28°C (ideal for Mauritius)',
      rainfall: '1000-1500mm annually',
      soilType: 'Well-draining, sandy loam',
      sunlight: 'Full sun to partial shade'
    },
    mauritiusRegions: [
      {
        district: 'Plaines Wilhems',
        locations: ['Curepipe', 'Vacoas-Phoenix', 'Quatre Bornes'],
        suitability: 'Excellent',
        notes: 'Cool highland climate perfect for avocados. Well-draining volcanic soil.'
      },
      {
        district: 'Moka',
        locations: ['Moka Village', 'Quartier Militaire', 'Dubreuil'],
        suitability: 'Excellent',
        notes: 'Elevated areas with good rainfall and cooler temperatures.'
      },
      {
        district: 'Black River',
        locations: ['Chamarel', 'Case Noyale', 'Tamarin Hills'],
        suitability: 'Good',
        notes: 'Western highlands suitable, but may need irrigation during dry season.'
      }
    ],
    nutritionalBenefits: [
      'High in healthy monounsaturated fats',
      'Rich in potassium and fiber',
      'Contains vitamins K, C, and E',
      'Good source of folate',
      'May help reduce cholesterol',
      'Supports heart health in tropical climates'
    ]
  },
  {
    id: 'mango',
    name: 'Mango',
    scientificName: 'Mangifera indica',
    description: 'The king of fruits thrives in Mauritius\' tropical climate. Mangoes are perfectly suited to the island\'s warm temperatures and seasonal rainfall patterns.',
    image: 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&cs=tinysrgb&w=800',
    seasonality: ['Summer', 'Fall'],
    growthConditions: {
      temperature: '24-30°C (perfect for Mauritius)',
      rainfall: '750-2500mm annually',
      soilType: 'Well-draining, slightly acidic',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Bras d\'Eau', 'Poste Lafayette'],
        suitability: 'Excellent',
        notes: 'Ideal coastal plains with good drainage and full sun exposure.'
      },
      {
        district: 'Grand Port',
        locations: ['Mahebourg', 'Rose Belle', 'Cluny'],
        suitability: 'Excellent',
        notes: 'Perfect climate and soil conditions for mango cultivation.'
      },
      {
        district: 'Pamplemousses',
        locations: ['Pamplemousses', 'Triolet', 'Goodlands'],
        suitability: 'Excellent',
        notes: 'Northern plains with excellent growing conditions.'
      }
    ],
    nutritionalBenefits: [
      'Rich in vitamin C and vitamin A',
      'High in dietary fiber',
      'Contains antioxidants and enzymes',
      'Good source of potassium',
      'Supports immune system',
      'Aids digestion'
    ],
    plantingGuide: {
      difficulty: 'Moderate',
      timeToHarvest: '3-5 years',
      steps: [
        {
          stepNumber: 1,
          title: 'Choose the Right Variety',
          description: 'Select a mango variety suitable for Mauritius climate. Popular varieties include José, Carotte, and Greffe. Consider grafted plants for faster fruiting and better disease resistance.',
          image: 'https://images.pexels.com/photos/1458672/pexels-photo-1458672.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Buy from certified nurseries to ensure healthy, disease-free plants',
            'Grafted trees produce fruit faster than seed-grown ones',
            'Choose varieties that match your region\'s rainfall patterns'
          ],
          duration: '1-2 hours'
        },
        {
          stepNumber: 2,
          title: 'Prepare the Planting Site',
          description: 'Select a sunny location with well-draining soil. Dig a hole 2-3 times wider and deeper than the root ball. Mango trees need plenty of space - allow at least 8-10 meters between trees.',
          image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Avoid low-lying areas prone to waterlogging',
            'Test soil pH - mangoes prefer slightly acidic soil (5.5-7.5)',
            'Ensure full sun exposure for at least 8 hours daily',
            'Keep away from buildings and power lines'
          ],
          duration: '2-3 hours'
        },
        {
          stepNumber: 3,
          title: 'Plant the Tree',
          description: 'Place the tree in the hole at the same depth it was in the nursery container. Fill with a mixture of original soil and compost. Water thoroughly to eliminate air pockets.',
          image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Handle roots carefully to avoid damage',
            'Don\'t bury the graft union - keep it above soil level',
            'Create a water basin around the tree',
            'Water immediately after planting'
          ],
          duration: '1-2 hours'
        },
        {
          stepNumber: 4,
          title: 'Initial Care and Watering',
          description: 'Water regularly for the first 2-3 months to establish roots. Young trees need consistent moisture but not waterlogged conditions. Apply mulch around the base to retain moisture.',
          image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Water 2-3 times per week during dry season',
            'Apply 5-10cm of organic mulch around the tree',
            'Keep mulch away from the trunk to prevent rot',
            'Reduce watering during rainy season'
          ],
          duration: 'Daily monitoring for 3 months'
        },
        {
          stepNumber: 5,
          title: 'Fertilization Schedule',
          description: 'Apply balanced fertilizer (NPK 10-10-10) every 3 months for young trees. Increase nitrogen during vegetative growth and potassium during flowering and fruiting.',
          image: 'https://images.pexels.com/photos/169523/pexels-photo-169523.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Start fertilizing 2-3 months after planting',
            'Apply fertilizer in a circle around the drip line',
            'Use organic compost to improve soil structure',
            'Avoid over-fertilizing which causes excessive vegetative growth'
          ],
          duration: 'Every 3 months'
        },
        {
          stepNumber: 6,
          title: 'Pruning and Training',
          description: 'Prune during the first few years to develop a strong framework. Remove dead, diseased, or crossing branches. Shape the tree for easy harvesting and good air circulation.',
          image: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Prune after harvest season',
            'Remove water sprouts and suckers regularly',
            'Maintain tree height at 3-4 meters for easy management',
            'Sterilize pruning tools to prevent disease spread'
          ],
          duration: 'Annually'
        },
        {
          stepNumber: 7,
          title: 'Pest and Disease Management',
          description: 'Monitor for common pests like mango fruit flies, mealybugs, and scale insects. Watch for diseases such as anthracnose and powdery mildew. Use integrated pest management approaches.',
          image: 'https://images.pexels.com/photos/209637/pexels-photo-209637.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Inspect trees weekly for early pest detection',
            'Use fruit fly traps during flowering season',
            'Apply organic neem oil for minor infestations',
            'Remove fallen fruits and debris to reduce pest habitat',
            'Consult local agricultural extension for severe problems'
          ],
          duration: 'Weekly monitoring'
        },
        {
          stepNumber: 8,
          title: 'Flowering and Fruit Development',
          description: 'Mango trees flower in winter (June-August in Mauritius). Protect flowers from heavy rain. Once fruits set, thin clusters to 1-2 fruits for better size and quality.',
          image: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Reduce watering during flowering to encourage fruit set',
            'Increase watering once fruits start developing',
            'Support heavy branches to prevent breaking',
            'Bag individual fruits to protect from pests and birds'
          ],
          duration: '3-4 months (flowering to fruit development)'
        },
        {
          stepNumber: 9,
          title: 'Harvesting',
          description: 'Mangoes are ready when they develop full color and slight softness. Harvest by cutting the stem, leaving a small portion attached. Handle carefully to avoid bruising.',
          image: 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&cs=tinysrgb&w=800',
          tips: [
            'Pick in the morning when temperatures are cooler',
            'Use pruning shears for clean cuts',
            'Allow picked mangoes to ripen at room temperature',
            'Check for sap burn - wear gloves when handling stems',
            'Store in cool, dry place for up to 2 weeks'
          ],
          duration: 'Throughout harvest season'
        }
      ]
    }
  },
  {
    id: 'lychee',
    name: 'Lychee',
    scientificName: 'Litchi chinensis',
    description: 'A delicate tropical fruit that has found a perfect home in Mauritius. Lychees require specific conditions that match the island\'s highland climate beautifully.',
    image: 'https://tse1.explicit.bing.net/th/id/OIP.efCosg_NxdKxbOBhacVYDwHaE7?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Summer'],
    growthConditions: {
      temperature: '20-25°C (highland areas)',
      rainfall: '1200-1800mm annually',
      soilType: 'Rich, well-draining, slightly acidic',
      sunlight: 'Partial shade to full sun'
    },
    mauritiusRegions: [
      {
        district: 'Moka',
        locations: ['Le Reduit', 'Moka Village', 'Dagotiere'],
        suitability: 'Excellent',
        notes: 'Perfect highland climate with cool temperatures and good rainfall.'
      },
      {
        district: 'Plaines Wilhems',
        locations: ['Curepipe', 'Floreal', 'Forest Side'],
        suitability: 'Excellent',
        notes: 'Cool highland plateau ideal for lychee cultivation.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C',
      'Rich in copper and potassium',
      'Contains antioxidants',
      'Good source of vitamin B6',
      'Low in calories',
      'Supports immune system'
    ]
  },
  {
    id: 'papaya',
    name: 'Papaya',
    scientificName: 'Carica papaya',
    description: 'A fast-growing tropical fruit that thrives in Mauritius\' warm climate. Papayas are easy to cultivate and produce fruit year-round in suitable conditions.',
    image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg?auto=compress&cs=tinysrgb&w=800',
    seasonality: ['Year-round'],
    growthConditions: {
      temperature: '21-33°C (optimal for Mauritius)',
      rainfall: '1000-2000mm annually',
      soilType: 'Well-draining, fertile loam',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Poste Lafayette', 'Bel Air'],
        suitability: 'Excellent',
        notes: 'Warm coastal climate perfect for year-round papaya production.'
      },
      {
        district: 'Grand Port',
        locations: ['Mahebourg', 'Rose Belle', 'New Grove'],
        suitability: 'Excellent',
        notes: 'Ideal temperature and humidity levels for papaya cultivation.'
      },
      {
        district: 'Pamplemousses',
        locations: ['Triolet', 'Goodlands', 'Arsenal'],
        suitability: 'Good',
        notes: 'Northern plains suitable with good drainage.'
      }
    ],
    nutritionalBenefits: [
      'Rich in vitamin C and vitamin A',
      'Contains digestive enzyme papain',
      'High in fiber and antioxidants',
      'Good source of folate',
      'Supports digestive health',
      'May reduce inflammation'
    ]
  },
  {
    id: 'banana',
    name: 'Banana',
    scientificName: 'Musa acuminata',
    description: 'One of the most successful fruit crops in Mauritius. Bananas grow well in the island\'s humid tropical climate and are cultivated commercially across many districts.',
    image: 'https://images.pexels.com/photos/5966630/pexels-photo-5966630.jpeg?auto=compress&cs=tinysrgb&w=800',
    seasonality: ['Year-round'],
    growthConditions: {
      temperature: '26-30°C (perfect for Mauritius)',
      rainfall: '1200-2700mm annually',
      soilType: 'Rich, well-draining, organic matter',
      sunlight: 'Full sun to partial shade'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Quatre Cocos', 'Bel Air'],
        suitability: 'Excellent',
        notes: 'High humidity and consistent rainfall ideal for banana cultivation.'
      },
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'New Grove', 'Plaine Magnien'],
        suitability: 'Excellent',
        notes: 'Commercial banana growing area with perfect conditions.'
      },
      {
        district: 'Rivière du Rempart',
        locations: ['Goodlands', 'Poudre d\'Or', 'Rivière du Rempart'],
        suitability: 'Good',
        notes: 'Coastal areas with adequate rainfall for banana production.'
      }
    ],
    nutritionalBenefits: [
      'High in potassium and vitamin B6',
      'Good source of vitamin C',
      'Contains dietary fiber',
      'Natural source of energy',
      'Supports heart health',
      'May help regulate blood pressure'
    ]
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    scientificName: 'Ananas comosus',
    description: 'A tropical fruit that has been successfully cultivated in Mauritius for decades. Pineapples thrive in the island\'s warm climate and well-draining soils.',
    image: 'https://th.bing.com/th/id/R.ef924c0a6f0581072178ae536c673635?rik=m9fBwZJa6%2bTOuA&pid=ImgRaw&r=0',
    seasonality: ['Year-round', 'Peak: Summer'],
    growthConditions: {
      temperature: '23-32°C (ideal for Mauritius)',
      rainfall: '1000-1500mm annually',
      soilType: 'Well-draining, sandy loam, slightly acidic',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Poste Lafayette', 'Bel Air', 'Quatre Cocos'],
        suitability: 'Excellent',
        notes: 'Sandy coastal soils perfect for pineapple cultivation.'
      },
      {
        district: 'Grand Port',
        locations: ['Plaine Magnien', 'New Grove', 'Cluny'],
        suitability: 'Good',
        notes: 'Well-draining soils suitable for pineapple growing.'
      },
      {
        district: 'Black River',
        locations: ['Chamouny', 'Bambous', 'Flic en Flac'],
        suitability: 'Good',
        notes: 'Western coastal areas with good drainage.'
      }
    ],
    nutritionalBenefits: [
      'Rich in vitamin C and manganese',
      'Contains bromelain enzyme',
      'High in antioxidants',
      'Good source of vitamin B6',
      'May reduce inflammation',
      'Supports immune system'
    ]
  },
  {
    id: 'coconut',
    name: 'Coconut',
    scientificName: 'Cocos nucifera',
    description: 'The coconut palm is perfectly adapted to Mauritius\' coastal tropical climate. Coconuts are grown throughout the island, especially in coastal areas.',
    image: 'https://images.saymedia-content.com/.image/t_share/MjA0NDc4ODMzMzE3OTE0NDAw/health-nutrition-benefits-of-coconut.jpg',
    seasonality: ['Year-round'],
    growthConditions: {
      temperature: '27-32°C (perfect for Mauritius)',
      rainfall: '1300-2300mm annually',
      soilType: 'Sandy, well-draining, salt-tolerant',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Rivière du Rempart',
        locations: ['Grand Baie', 'Pereybere', 'Cap Malheureux'],
        suitability: 'Excellent',
        notes: 'Coastal areas with sandy soil perfect for coconut palms.'
      },
      {
        district: 'Flacq',
        locations: ['Belle Mare', 'Trou d\'Eau Douce', 'Poste Lafayette'],
        suitability: 'Excellent',
        notes: 'Eastern coastal plains ideal for coconut cultivation.'
      },
      {
        district: 'Black River',
        locations: ['Flic en Flac', 'Wolmar', 'Le Morne'],
        suitability: 'Excellent',
        notes: 'Western coastal areas with excellent growing conditions.'
      }
    ],
    nutritionalBenefits: [
      'Rich in healthy saturated fats',
      'Good source of fiber',
      'Contains potassium and manganese',
      'Natural electrolytes in coconut water',
      'May support heart health',
      'Provides quick energy'
    ]
  },
  {
    id: 'guava',
    name: 'Guava',
    scientificName: 'Psidium guajava',
    description: 'A hardy tropical fruit that grows exceptionally well in Mauritius. Guavas are easy to cultivate and can adapt to various soil conditions across the island.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.EddC_C95MFAThSJfN9x1hAHaE8?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Year-round', 'Peak: Summer-Fall'],
    growthConditions: {
      temperature: '23-28°C (suitable for Mauritius)',
      rainfall: '1000-2000mm annually',
      soilType: 'Adaptable, prefers well-draining',
      sunlight: 'Full sun to partial shade'
    },
    mauritiusRegions: [
      {
        district: 'Moka',
        locations: ['Moka Village', 'Quartier Militaire', 'Dubreuil'],
        suitability: 'Excellent',
        notes: 'Highland areas with good rainfall perfect for guava.'
      },
      {
        district: 'Plaines Wilhems',
        locations: ['Quatre Bornes', 'Vacoas', 'Phoenix'],
        suitability: 'Good',
        notes: 'Plateau areas suitable for guava cultivation.'
      },
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'Cluny', 'New Grove'],
        suitability: 'Good',
        notes: 'Lowland areas with adequate rainfall.'
      }
    ],
    nutritionalBenefits: [
      'Extremely high in vitamin C',
      'Rich in dietary fiber',
      'Contains antioxidants and lycopene',
      'Good source of potassium',
      'May help boost immunity',
      'Supports digestive health'
    ]
  },
  {
    id: 'passion-fruit',
    name: 'Passion Fruit',
    scientificName: 'Passiflora edulis',
    description: 'A climbing vine fruit that thrives in Mauritius\' highland areas. Passion fruit grows well on trellises and produces aromatic, flavorful fruits.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.pEsRXUJH6gZ1xNSqZIoXYQHaGB?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Fall', 'Winter'],
    growthConditions: {
      temperature: '20-25°C (highland areas)',
      rainfall: '900-2000mm annually',
      soilType: 'Well-draining, fertile, slightly acidic',
      sunlight: 'Full sun with some protection'
    },
    mauritiusRegions: [
      {
        district: 'Plaines Wilhems',
        locations: ['Curepipe', 'Floreal', 'Vacoas'],
        suitability: 'Excellent',
        notes: 'Cool highland climate ideal for passion fruit vines.'
      },
      {
        district: 'Moka',
        locations: ['Le Reduit', 'Moka Village', 'Dagotiere'],
        suitability: 'Excellent',
        notes: 'Elevated areas with good air circulation.'
      },
      {
        district: 'Black River',
        locations: ['Chamarel', 'Yemen', 'Plaine Champagne'],
        suitability: 'Good',
        notes: 'Western highlands suitable with proper support structures.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C and vitamin A',
      'Rich in dietary fiber',
      'Contains antioxidants',
      'Good source of potassium',
      'May help reduce anxiety',
      'Supports immune function'
    ]
  },
  {
    id: 'breadfruit',
    name: 'Breadfruit',
    scientificName: 'Artocarpus altilis',
    description: 'A starchy tropical fruit that has been cultivated in Mauritius for generations. Breadfruit trees are large and productive, providing nutritious food year-round.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.5e3ixeoHo2QiPwPvc5NalgHaJ4?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Year-round', 'Peak: Summer-Fall'],
    growthConditions: {
      temperature: '25-32°C (perfect for Mauritius)',
      rainfall: '1500-3000mm annually',
      soilType: 'Deep, fertile, well-draining',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Bel Air', 'Quatre Cocos'],
        suitability: 'Excellent',
        notes: 'Humid coastal climate perfect for breadfruit trees.'
      },
      {
        district: 'Grand Port',
        locations: ['Mahebourg', 'Rose Belle', 'Plaine Magnien'],
        suitability: 'Good',
        notes: 'Adequate rainfall and temperature for breadfruit.'
      },
      {
        district: 'Pamplemousses',
        locations: ['Pamplemousses', 'Triolet', 'Arsenal'],
        suitability: 'Good',
        notes: 'Northern areas with sufficient moisture.'
      }
    ],
    nutritionalBenefits: [
      'High in carbohydrates and fiber',
      'Good source of vitamin C',
      'Contains potassium and magnesium',
      'Rich in antioxidants',
      'Provides sustained energy',
      'May support heart health'
    ]
  },
  {
    id: 'jackfruit',
    name: 'Jackfruit',
    scientificName: 'Artocarpus heterophyllus',
    description: 'The largest tree fruit in the world, jackfruit grows well in Mauritius\' tropical climate. These massive fruits can weigh up to 35kg and provide versatile nutrition.',
    image: 'https://th.bing.com/th/id/R.99a747cd42deab129dbdfe5e921c43ad?rik=NDkaFckZozSZmQ&pid=ImgRaw&r=0',
    seasonality: ['Summer', 'Fall'],
    growthConditions: {
      temperature: '25-32°C (ideal for Mauritius)',
      rainfall: '1200-2500mm annually',
      soilType: 'Deep, fertile, well-draining',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'Cluny', 'New Grove'],
        suitability: 'Excellent',
        notes: 'Warm, humid conditions perfect for large jackfruit trees.'
      },
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Bel Air', 'Poste Lafayette'],
        suitability: 'Good',
        notes: 'Coastal plains suitable with adequate space for large trees.'
      },
      {
        district: 'Savanne',
        locations: ['Souillac', 'Riviere des Anguilles', 'Chemin Grenier'],
        suitability: 'Good',
        notes: 'Southern areas with good rainfall for jackfruit cultivation.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C and potassium',
      'Rich in dietary fiber',
      'Good source of protein (for a fruit)',
      'Contains antioxidants',
      'May help regulate blood sugar',
      'Supports immune system'
    ]
  },
  {
    id: 'star-fruit',
    name: 'Star Fruit (Carambola)',
    scientificName: 'Averrhoa carambola',
    description: 'An attractive star-shaped fruit that grows well in Mauritius\' tropical climate. Star fruit trees are ornamental and productive, suitable for home gardens.',
    image: 'https://th.bing.com/th/id/OIP.hPmlCoUJ16Nc3_9FUWCg3gHaDt?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Year-round', 'Peak: Summer'],
    growthConditions: {
      temperature: '22-28°C (suitable for Mauritius)',
      rainfall: '1200-2000mm annually',
      soilType: 'Well-draining, slightly acidic',
      sunlight: 'Full sun to partial shade'
    },
    mauritiusRegions: [
      {
        district: 'Moka',
        locations: ['Moka Village', 'Le Reduit', 'Quartier Militaire'],
        suitability: 'Excellent',
        notes: 'Highland areas with good drainage perfect for star fruit.'
      },
      {
        district: 'Plaines Wilhems',
        locations: ['Quatre Bornes', 'Vacoas', 'Phoenix'],
        suitability: 'Good',
        notes: 'Plateau areas suitable for ornamental fruit trees.'
      },
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'Mahebourg', 'Cluny'],
        suitability: 'Good',
        notes: 'Lowland areas with adequate rainfall.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C',
      'Low in calories',
      'Contains antioxidants',
      'Good source of fiber',
      'May help reduce cholesterol',
      'Supports immune health'
    ]
  },
  {
    id: 'custard-apple',
    name: 'Custard Apple (Sugar Apple)',
    scientificName: 'Annona squamosa',
    description: 'A sweet, creamy tropical fruit that adapts well to Mauritius\' climate. Custard apples are prized for their unique texture and delicious flavor.',
    image: 'https://th.bing.com/th/id/R.e42ae5ab97b8f62a799ea6e80ffa717b?rik=ruKEDWeiLQQNog&pid=ImgRaw&r=0',
    seasonality: ['Fall', 'Winter'],
    growthConditions: {
      temperature: '23-30°C (good for Mauritius)',
      rainfall: '700-1200mm annually',
      soilType: 'Well-draining, sandy loam',
      sunlight: 'Full sun'
    },
    mauritiusRegions: [
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'Plaine Magnien', 'Cluny'],
        suitability: 'Good',
        notes: 'Warm, drier areas suitable for custard apple cultivation.'
      },
      {
        district: 'Black River',
        locations: ['Chamouny', 'Bambous', 'Flic en Flac'],
        suitability: 'Good',
        notes: 'Western areas with good drainage and sun exposure.'
      },
      {
        district: 'Savanne',
        locations: ['Souillac', 'Bel Ombre', 'Chemin Grenier'],
        suitability: 'Fair',
        notes: 'Southern areas suitable with proper site selection.'
      }
    ],
    nutritionalBenefits: [
      'Rich in vitamin C and vitamin B6',
      'Good source of potassium',
      'Contains dietary fiber',
      'High in antioxidants',
      'May support heart health',
      'Provides natural energy'
    ]
  },
  {
    id: 'dragon-fruit',
    name: 'Dragon Fruit',
    scientificName: 'Hylocereus undatus',
    description: 'An exotic cactus fruit that has been successfully introduced to Mauritius. Dragon fruit thrives in the island\'s warm climate and requires minimal water.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.0Yv92vaD6S3fbNId6lUjcQHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Summer', 'Fall'],
    growthConditions: {
      temperature: '26-32°C (perfect for Mauritius)',
      rainfall: '500-1200mm annually',
      soilType: 'Well-draining, sandy, slightly alkaline',
      sunlight: 'Full sun with some shade'
    },
    mauritiusRegions: [
      {
        district: 'Black River',
        locations: ['Flic en Flac', 'Wolmar', 'Chamouny'],
        suitability: 'Good',
        notes: 'Drier western areas suitable for drought-tolerant dragon fruit.'
      },
      {
        district: 'Grand Port',
        locations: ['Plaine Magnien', 'Blue Bay', 'Mahebourg'],
        suitability: 'Good',
        notes: 'Coastal areas with good drainage for cactus cultivation.'
      },
      {
        district: 'Rivière du Rempart',
        locations: ['Grand Baie', 'Pereybere', 'Goodlands'],
        suitability: 'Fair',
        notes: 'Northern coastal areas suitable with proper support structures.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C and iron',
      'Rich in antioxidants',
      'Low in calories',
      'Contains magnesium and B vitamins',
      'May help regulate blood sugar',
      'Supports immune function'
    ]
  },
  {
    id: 'rambutan',
    name: 'Rambutan',
    scientificName: 'Nephelium lappaceum',
    description: 'A hairy tropical fruit related to lychee that grows well in Mauritius\' humid climate. Rambutan trees prefer consistent moisture and warm temperatures.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.dKFDP4HbotWE0Op4UHzR4AHaFj?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    seasonality: ['Summer'],
    growthConditions: {
      temperature: '24-30°C (ideal for Mauritius)',
      rainfall: '1500-2500mm annually',
      soilType: 'Rich, well-draining, organic',
      sunlight: 'Partial shade to full sun'
    },
    mauritiusRegions: [
      {
        district: 'Flacq',
        locations: ['Centre de Flacq', 'Bel Air', 'Quatre Cocos'],
        suitability: 'Good',
        notes: 'High humidity and consistent rainfall suitable for rambutan.'
      },
      {
        district: 'Moka',
        locations: ['Moka Village', 'Le Reduit', 'Dagotiere'],
        suitability: 'Good',
        notes: 'Highland areas with good moisture retention.'
      },
      {
        district: 'Grand Port',
        locations: ['Rose Belle', 'New Grove', 'Cluny'],
        suitability: 'Fair',
        notes: 'Some areas suitable with adequate irrigation.'
      }
    ],
    nutritionalBenefits: [
      'High in vitamin C',
      'Rich in copper and manganese',
      'Contains antioxidants',
      'Good source of fiber',
      'May boost immune system',
      'Supports skin health'
    ]
  }
];
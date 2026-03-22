export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  price: number;
  image: string;
  description: string;
  careInstructions: {
    water: string;
    light: string;
    humidity: string;
  };
}

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1605102181094-2169504ccfa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyYSUyMHBsYW50JTIwaW5kb29yJTIwcG90fGVufDF8fHx8MTc3NDIxNDcwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'The Monstera Deliciosa, also known as the Swiss Cheese Plant, is a stunning tropical plant with large, unique split leaves. Perfect for adding a bold statement to any indoor space.',
    careInstructions: {
      water: 'Water once a week',
      light: 'Bright, indirect light',
      humidity: 'Moderate to high'
    }
  },
  {
    id: '2',
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1769366316790-dfcb6a546f05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWRkbGUlMjBsZWFmJTIwZmlnJTIwcGxhbnQlMjB0ZXJyYWNvdHRhJTIwcG90fGVufDF8fHx8MTc3NDIxNDcwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'With its large, violin-shaped leaves, the Fiddle Leaf Fig is a popular choice for modern interiors. This sculptural plant adds elegance and height to any room.',
    careInstructions: {
      water: 'Water every 7-10 days',
      light: 'Bright, indirect light',
      humidity: 'Moderate'
    }
  },
  {
    id: '3',
    name: 'Snake Plant',
    scientificName: 'Sansevieria trifasciata',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1771758776023-98f3df350670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFrZSUyMHBsYW50JTIwc2Fuc2V2aWVyaWElMjBwb3QlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzc0MjE0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Incredibly resilient and low-maintenance, the Snake Plant features tall, upright leaves with striking patterns. Perfect for beginners and busy plant parents.',
    careInstructions: {
      water: 'Water every 2-3 weeks',
      light: 'Low to bright, indirect light',
      humidity: 'Low to moderate'
    }
  },
  {
    id: '4',
    name: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1537039557108-4a42c334fd5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Rob3MlMjBwbGFudCUyMGhhbmdpbmclMjBiYXNrZXQlMjB3aGl0ZXxlbnwxfHx8fDE3NzQyMTQ3MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'The Golden Pothos is a versatile trailing plant with heart-shaped leaves. Easy to care for and great for hanging baskets or shelves, it purifies the air while adding greenery.',
    careInstructions: {
      water: 'Water when soil is dry',
      light: 'Low to bright, indirect light',
      humidity: 'Low to moderate'
    }
  },
  {
    id: '5',
    name: 'Peace Lily',
    scientificName: 'Spathiphyllum',
    price: 38.00,
    image: 'https://images.unsplash.com/photo-1674784708705-4667d407cc65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZSUyMGxpbHklMjBwbGFudCUyMHdoaXRlJTIwZmxvd2VycyUyMHBvdHxlbnwxfHx8fDE3NzQyMTQ3MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Elegant white blooms and glossy green leaves make the Peace Lily a graceful addition to any space. This plant thrives in lower light and helps purify indoor air.',
    careInstructions: {
      water: 'Water weekly, keep moist',
      light: 'Low to medium, indirect light',
      humidity: 'Moderate to high'
    }
  },
  {
    id: '6',
    name: 'Rubber Plant',
    scientificName: 'Ficus elastica',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1762117863025-53eff869ca8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWJiZXIlMjBwbGFudCUyMGZpY3VzJTIwdGVycmFjb3R0YSUyMHBvdHxlbnwxfHx8fDE3NzQyMTQ3MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'The Rubber Plant features thick, glossy leaves in deep green or burgundy tones. A statement plant that adds a modern touch to your home with minimal care required.',
    careInstructions: {
      water: 'Water every 7-10 days',
      light: 'Bright, indirect light',
      humidity: 'Moderate'
    }
  },
  {
    id: '7',
    name: 'ZZ Plant',
    scientificName: 'Zamioculcas zamiifolia',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6eiUyMHBsYW50JTIwemFtaW9jdWxjYXMlMjB3aGl0ZSUyMHBvdHxlbnwxfHx8fDE3NzQyMTQ3MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Nearly indestructible and drought-tolerant, the ZZ Plant has shiny, waxy leaves that add a contemporary look to any space. Ideal for low-light areas and forgetful waterers.',
    careInstructions: {
      water: 'Water every 2-3 weeks',
      light: 'Low to bright, indirect light',
      humidity: 'Low'
    }
  },
  {
    id: '8',
    name: 'Spider Plant',
    scientificName: 'Chlorophytum comosum',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1763690792636-b13187f67bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlkZXIlMjBwbGFudCUyMGNobG9yb3BoeXR1bSUyMGhhbmdpbmclMjBiYXNrZXR8ZW58MXx8fHwxNzc0MjE0NzA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'The charming Spider Plant produces cascading variegated leaves and small plantlets. Known for its air-purifying qualities, it\'s perfect for hanging baskets.',
    careInstructions: {
      water: 'Water 2-3 times per week',
      light: 'Bright, indirect light',
      humidity: 'Moderate'
    }
  }
];

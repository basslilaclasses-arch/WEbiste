import { Product, Category } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cosmic UI Kit',
    description: 'A comprehensive React & Tailwind UI kit featuring glassmorphism components.',
    price: 49.99,
    image: 'https://picsum.photos/600/400?random=1',
    category: Category.DESIGN,
    rating: 4.8,
    features: ['200+ Components', 'Dark Mode Ready', 'Figma Files Included']
  },
  {
    id: '2',
    name: 'Nebula Synth VST',
    description: 'Atmospheric synthesizer plugin for ambient and cinematic sound design.',
    price: 89.00,
    image: 'https://picsum.photos/600/400?random=2',
    category: Category.AUDIO,
    rating: 4.9,
    features: ['100 Presets', 'VST3/AU Support', 'Low CPU Usage']
  },
  {
    id: '3',
    name: 'DevFlow Pro',
    description: 'Project management software optimized for remote software engineering teams.',
    price: 12.99,
    image: 'https://picsum.photos/600/400?random=3',
    category: Category.SOFTWARE,
    rating: 4.5,
    features: ['Kanban Boards', 'Time Tracking', 'Git Integration']
  },
  {
    id: '4',
    name: 'The Art of Code',
    description: 'A deep dive into clean architecture and modern design patterns.',
    price: 24.50,
    image: 'https://picsum.photos/600/400?random=4',
    category: Category.EBOOK,
    rating: 4.7,
    features: ['PDF & EPUB', 'Source Code Examples', 'Lifetime Updates']
  },
  {
    id: '5',
    name: 'Holo-Gradient Pack',
    description: 'High-resolution holographic gradient textures for web and print.',
    price: 15.00,
    image: 'https://picsum.photos/600/400?random=5',
    category: Category.DESIGN,
    rating: 4.6,
    features: ['4K Resolution', 'PNG & SVG', 'Commercial License']
  },
  {
    id: '6',
    name: 'Quantum GPT Model',
    description: 'Fine-tuned language model optimized for scientific research and data analysis.',
    price: 199.00,
    image: 'https://picsum.photos/600/400?random=6',
    category: Category.AI,
    rating: 5.0,
    features: ['Python API', 'Local Deployment', 'High Accuracy']
  }
];

import { Course, Teacher, Review } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Trading in the Zone - Elementary',
    description: 'The ultimate foundation for stock market trading. Learn the core concepts of demand and supply with zero indicators.',
    price: '₹14,999',
    duration: '45 Days',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1611974717482-4828526ee530?auto=format&fit=crop&q=80&w=800',
    features: ['Demand & Supply Theory', 'Multiple Timeframe Analysis', 'Risk Management', 'Live Market Practice']
  },
  {
    id: '2',
    title: 'Trading in the Zone - Professional',
    description: 'Advance your trading skills with institutional-grade strategies. Master the art of professional swing and intraday trading.',
    price: '₹24,999',
    duration: '60 Days',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800',
    features: ['Institutional Order Flow', 'Advanced Gap Theory', 'Sector Analysis', 'Portfolio Management']
  },
  {
    id: '3',
    title: 'Options Strategy Mastery',
    description: 'Learn to trade options like a pro. Master Greeks, hedging, and income-generating strategies for all market conditions.',
    price: '₹19,999',
    duration: '30 Days',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=800',
    features: ['Option Greeks', 'Spreads & Combinations', 'Adjustment Techniques', 'Volatility Analysis']
  }
];

export const TEACHERS: Teacher[] = [
  {
    id: '1',
    name: 'Sooraj Singh Gurjar',
    role: 'Founder & Head Mentor',
    experience: '10+ Years',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    bio: 'A visionary trader who pioneered the "Trading in the Zone" methodology in India. Trained over 1.5 Lakh students.'
  },
  {
    id: '2',
    name: 'Arun Singh Gurjar',
    role: 'Co-Founder & Options Expert',
    experience: '8+ Years',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    bio: 'Expert in derivatives and risk management. Known for simplifying complex options strategies for retail traders.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    studentName: 'Rahul Mehta',
    courseName: 'Price Action Mastery',
    rating: 5,
    comment: 'The best course I have ever taken. The way Vikram explains market structure is mind-blowing.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    studentName: 'Priya Das',
    courseName: 'Options Trading Blueprint',
    rating: 5,
    comment: 'I was always scared of options, but Ananya made it so simple. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  }
];

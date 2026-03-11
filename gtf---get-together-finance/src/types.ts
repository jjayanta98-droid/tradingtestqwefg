import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  features: string[];
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
}

export interface Review {
  id: string;
  studentName: string;
  courseName: string;
  rating: number;
  comment: string;
  avatar: string;
}

import React from 'react';
import { Review } from '../types';
import { Star } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
  key?: React.Key;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-zinc-700 text-lg leading-relaxed mb-6">
        "{review.comment}"
      </p>
      <div className="flex items-center gap-3">
        <img 
          src={review.avatar} 
          alt={review.studentName} 
          className="w-10 h-10 rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div>
          <h5 className="font-bold text-zinc-900 text-sm">{review.studentName}</h5>
          <p className="text-zinc-500 text-xs">{review.courseName}</p>
        </div>
      </div>
    </div>
  );
}

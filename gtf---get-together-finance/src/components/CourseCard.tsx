import React from 'react';
import { Course } from '../types';
import { ArrowRight, Clock, BarChart } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: (course: Course) => void;
  key?: React.Key;
}

export default function CourseCard({ course, onClick }: CourseCardProps) {
  return (
    <div 
      className="group bg-white rounded-[2rem] border border-zinc-100 overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col"
      onClick={() => onClick(course)}
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 bg-emerald-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
          {course.level}
        </div>
      </div>
      
      <div className="p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-black text-[#001B44] mb-4 group-hover:text-emerald-500 transition-colors leading-tight">
          {course.title}
        </h3>
        <p className="text-zinc-500 text-sm mb-8 leading-relaxed">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-zinc-50 mt-auto">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Course Fee</span>
            <span className="text-2xl font-black text-[#001B44]">{course.price}</span>
          </div>
          <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center text-[#001B44] group-hover:bg-emerald-500 group-hover:text-white transition-all">
            <ArrowRight className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

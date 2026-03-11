import React from 'react';
import { Teacher } from '../types';

interface TeacherCardProps {
  teacher: Teacher;
  key?: React.Key;
}

export default function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-10 border border-zinc-100 hover:shadow-2xl transition-all duration-500 group">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-8">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-emerald-500/20 p-2 group-hover:border-emerald-500 transition-colors duration-500">
            <img 
              src={teacher.image} 
              alt={teacher.name} 
              className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
            {teacher.experience} Exp.
          </div>
        </div>
        
        <h4 className="text-2xl font-black text-[#001B44] mb-2">{teacher.name}</h4>
        <p className="text-emerald-600 font-bold text-sm mb-6 uppercase tracking-widest">{teacher.role}</p>
        <p className="text-zinc-500 leading-relaxed text-sm">
          {teacher.bio}
        </p>
      </div>
    </div>
  );
}

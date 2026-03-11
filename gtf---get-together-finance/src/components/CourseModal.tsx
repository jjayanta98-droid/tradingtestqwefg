import { motion, AnimatePresence } from 'framer-motion';
import { Course } from '../types';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: () => void;
}

export default function CourseModal({ course, onClose, onEnroll }: CourseModalProps) {
  if (!course) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="h-64 relative">
            <img 
              src={course.image} 
              alt={course.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-8">
              <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                {course.level}
              </span>
              <h2 className="text-3xl font-bold text-white">{course.title}</h2>
            </div>
          </div>

          <div className="p-8 overflow-y-auto flex-1">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Course Overview</h3>
                <p className="text-zinc-600 leading-relaxed mb-6">
                  {course.description}
                </p>
                
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">What you'll learn</h3>
                <ul className="space-y-3">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-700 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold mb-2">
                    <ShieldCheck className="h-5 w-5" />
                    Lifetime Access
                  </div>
                  <p className="text-zinc-500 text-xs mb-6">Join 5,000+ successful students who have mastered this strategy.</p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Duration</span>
                      <span className="font-bold text-zinc-900">{course.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Language</span>
                      <span className="font-bold text-zinc-900">English / Hindi</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Certificate</span>
                      <span className="font-bold text-zinc-900">Included</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-3xl font-bold text-zinc-900 mb-4">{course.price}</div>
                  <button 
                    onClick={onEnroll}
                    className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

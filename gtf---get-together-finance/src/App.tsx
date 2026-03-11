import React from 'react';
import Header from './components/Header';
import SlidingChart from './components/SlidingChart';
import CourseCard from './components/CourseCard';
import TeacherCard from './components/TeacherCard';
import ReviewCard from './components/ReviewCard';
import CourseModal from './components/CourseModal';
import EnrollForm from './components/EnrollForm';
import { COURSES, TEACHERS, REVIEWS } from './constants';
import { Course } from './types';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, BookOpen, ChevronRight, MessageCircle, Play } from 'lucide-react';

import CountUp from './components/CountUp';

export default function App() {
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
  const [isEnrollFormOpen, setIsEnrollFormOpen] = React.useState(false);

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleEnrollClick = () => {
    setIsEnrollFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Header />
      
      <main>
        {/* Sliding Chart Section */}
        <SlidingChart />

        {/* Hero Section */}
        <section className="relative py-24 lg:py-40 bg-[#001B44] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full text-emerald-400 text-sm font-bold mb-8">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  India's Most Trusted Stock Market Institute
                </div>
                <h1 className="text-6xl lg:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
                  Trading <br />
                  <span className="text-emerald-500">In The Zone.</span>
                </h1>
                <p className="text-xl text-zinc-400 mb-12 leading-relaxed max-w-lg">
                  Learn the art of professional trading with our proprietary demand and supply methodology. No indicators, just pure price action.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <a 
                    href="#courses" 
                    className="w-full sm:w-auto bg-emerald-500 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/30 flex items-center justify-center gap-3"
                  >
                    Explore Courses
                    <ChevronRight className="h-6 w-6" />
                  </a>
                  <button 
                    onClick={() => setIsEnrollFormOpen(true)}
                    className="w-full sm:w-auto bg-white/5 border border-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-full font-black text-lg hover:bg-white/10 transition-all"
                  >
                    Free Demo Class
                  </button>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border-8 border-white/5 shadow-2xl relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200" 
                    alt="GTF Trading" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001B44]/80 to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                          <TrendingUp className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-emerald-400">Live Trading Session</div>
                          <div className="text-lg font-black">Join 1.5 Lakh+ Students</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative floating elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 blur-[80px] rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 blur-[80px] rounded-full" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-b border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { label: 'Students Trained', value: 150000, suffix: '+', icon: Users },
                { label: 'Years of Experience', value: 10, suffix: '+', icon: Award },
                { label: 'Cities Covered', value: 500, suffix: '+', icon: BookOpen },
                { label: 'YouTube Community', value: 1000000, suffix: '+', icon: TrendingUp },
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-4xl lg:text-5xl font-black text-[#001B44] mb-2">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm font-bold text-zinc-400 uppercase tracking-[0.2em]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-24 lg:py-32 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000" 
                    alt="GTF Classroom" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-[#001B44] p-10 rounded-[2rem] shadow-2xl border border-white/10 hidden md:block">
                  <div className="text-5xl font-black text-emerald-500 mb-2">1.5L+</div>
                  <div className="text-xs font-bold text-white uppercase tracking-[0.2em]">Students Trained</div>
                </div>
              </div>
              <div>
                <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em] mb-6">Why GTF?</h2>
                <h3 className="text-4xl lg:text-6xl font-black text-[#001B44] mb-8 leading-[1.1]">
                  The Science of <br />
                  <span className="text-emerald-600">Demand & Supply.</span>
                </h3>
                <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
                  GTF is not just an institute; it's a revolution in financial education. We teach you how to identify where institutional buyers and sellers are active, allowing you to trade with the "Big Boys" of the market.
                </p>
                <div className="grid sm:grid-cols-2 gap-8">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="space-y-4 p-6 bg-white rounded-3xl shadow-sm border border-zinc-100 hover:shadow-xl transition-shadow group"
                  >
                    <motion.div 
                      animate={{ 
                        y: [0, -8, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors"
                    >
                      <TrendingUp className="h-6 w-6" />
                    </motion.div>
                    <h4 className="font-bold text-[#001B44]">Indicator-Free</h4>
                    <p className="text-sm text-zinc-500">Master pure price action without the noise of lagging indicators.</p>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="space-y-4 p-6 bg-white rounded-3xl shadow-sm border border-zinc-100 hover:shadow-xl transition-shadow group"
                  >
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors"
                    >
                      <Users className="h-6 w-6" />
                    </motion.div>
                    <h4 className="font-bold text-[#001B44]">Lifetime Support</h4>
                    <p className="text-sm text-zinc-500">Join our exclusive community for continuous mentorship and live sessions.</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-24 lg:py-32 bg-[#001B44] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-[0.3em] mb-6">Our Programs</h2>
                <h3 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">Master the Markets <br /> with GTF.</h3>
                <p className="text-zinc-400 text-xl leading-relaxed">Our courses are designed to take you from a complete beginner to a professional trader using institutional strategies.</p>
              </div>
              <button className="bg-white/5 border border-white/10 px-8 py-4 rounded-full text-emerald-400 font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
                View All Courses <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {COURSES.map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={handleCourseClick} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Teachers Section */}
        <section id="teachers" className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.2em] mb-4">Meet Your Mentors</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-zinc-900 mb-6">Learn from the Best in the Business.</h3>
              <p className="text-zinc-600 text-lg">Our instructors aren't just teachers; they are active traders who live and breathe the markets every day.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {TEACHERS.map((teacher) => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 lg:py-32 bg-zinc-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.2em] mb-4">Testimonials</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-zinc-900 mb-6">What Our Students Say.</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {REVIEWS.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-emerald-600 rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-600/40">
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-6xl font-black mb-8">Ready to Start Your Journey?</h2>
                <p className="text-xl text-emerald-50 mb-12 max-w-2xl mx-auto">
                  Join thousands of students who have transformed their lives through professional trading education.
                </p>
                <button 
                  onClick={() => setIsEnrollFormOpen(true)}
                  className="bg-white text-emerald-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-emerald-50 transition-all shadow-xl"
                >
                  Enroll Today
                </button>
              </div>
              
              {/* Abstract Background Shapes */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400/20 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl" />
            </div>
          </div>
        </section>

        {/* Student Feedback Section */}
        <section className="py-24 lg:py-32 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.2em] mb-4">Student Success</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-zinc-900 mb-6">Real Stories, Real Results.</h3>
              <p className="text-zinc-600 text-lg">Watch our students share their journey and success with GTF's Demand & Supply methodology.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Rahul Sharma', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
                { name: 'Priya Patel', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
                { name: 'Amit Verma', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
              ].map((student, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl bg-zinc-900"
                >
                  <img 
                    src={student.image} 
                    alt={student.name} 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform cursor-pointer">
                      <Play className="h-8 w-8 fill-current ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="text-white font-black text-xl mb-1">{student.name}</div>
                    <div className="text-emerald-400 text-sm font-bold uppercase tracking-widest">Happy Student</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#001B44] text-white py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-emerald-500 p-1.5 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <span className="text-3xl font-black tracking-tighter">GTF<span className="text-emerald-500">.</span></span>
              </div>
              <p className="text-zinc-400 text-xl max-w-md leading-relaxed">
                India's leading stock market institute specializing in demand and supply theory. We are on a mission to make every Indian financially independent.
              </p>
            </div>
            <div>
              <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-emerald-500">Quick Links</h4>
              <ul className="space-y-5 text-zinc-400 font-bold">
                <li><a href="#courses" className="hover:text-emerald-400 transition-colors">Courses</a></li>
                <li><a href="#mentorship" className="hover:text-emerald-400 transition-colors">Mentorship</a></li>
                <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-emerald-500">Contact Us</h4>
              <ul className="space-y-5 text-zinc-400 font-bold">
                <li>info@gettogetherfinance.com</li>
                <li>+91 91166 11111</li>
                <li>Jaipur, Rajasthan, India</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center text-zinc-500 text-sm font-medium">
            © {new Date().getFullYear()} Get Together Finance (GTF). All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CourseModal 
        course={selectedCourse} 
        onClose={() => setSelectedCourse(null)} 
        onEnroll={() => {
          setSelectedCourse(null);
          setIsEnrollFormOpen(true);
        }}
      />
      
      <EnrollForm 
        isOpen={isEnrollFormOpen} 
        onClose={() => setIsEnrollFormOpen(false)} 
        courseTitle={selectedCourse?.title}
      />

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919116611111" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute right-full mr-4 bg-white text-zinc-900 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl border border-zinc-100 pointer-events-none">
          Chat with us
        </span>
      </a>
    </div>
  );
}

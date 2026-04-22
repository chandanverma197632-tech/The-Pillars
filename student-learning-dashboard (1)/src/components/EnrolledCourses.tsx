import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Clock, 
  BookOpen, 
  Bookmark, 
  Search, 
  Star, 
  CheckCircle2, 
  ChevronRight,
  Filter
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  progress: number;
  lessons: number;
  duration: string;
  status: 'In Progress' | 'Completed';
  category: string;
}

const enrolledCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced React Design Patterns',
    instructor: 'Sarah Drasner',
    description: 'Master higher-order components, render props, and compound components for scalable apps.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    progress: 75,
    lessons: 24,
    duration: '12h 45m',
    status: 'In Progress',
    category: 'Development'
  },
  {
    id: '2',
    title: 'UI/UX Design Masterclass 2026',
    instructor: 'Gary Simon',
    description: 'Learn modern design principles, prototyping in Figma, and building professional portfolios.',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=800&auto=format&fit=crop',
    progress: 40,
    lessons: 18,
    duration: '8h 20m',
    status: 'In Progress',
    category: 'Design'
  },
  {
    id: '3',
    title: 'Fullstack Next.js 15 & Prisma',
    instructor: 'Josh W. Comeau',
    description: 'Build production-ready applications with SEO and high performance using the latest tech.',
    thumbnail: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=800&auto=format&fit=crop',
    progress: 100,
    lessons: 32,
    duration: '18h 10m',
    status: 'Completed',
    category: 'Development'
  },
  {
    id: '4',
    title: 'Modern CSS Layouts & Animation',
    instructor: 'Kevin Powell',
    description: 'Deep dive into Grid, Flexbox, and complex CSS animations to create stunning web visuals.',
    thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800&auto=format&fit=crop',
    progress: 95,
    lessons: 15,
    duration: '6h 30m',
    status: 'In Progress',
    category: 'Design'
  },
  {
    id: '5',
    title: 'Data Structures with TypeScript',
    instructor: 'Theo Browne',
    description: 'Essential computer science concepts for technical interviews and efficient code architecture.',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop',
    progress: 15,
    lessons: 40,
    duration: '22h 00m',
    status: 'In Progress',
    category: 'Computer Science'
  },
  {
    id: '6',
    title: 'Illustrations for UX Designers',
    instructor: 'Aarron Walter',
    description: 'Create unique visual identities for your products using custom digital illustration.',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    progress: 100,
    lessons: 12,
    duration: '4h 50m',
    status: 'Completed',
    category: 'Design'
  }
];

const CourseCard = ({ course }: { course: Course; key?: string }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-[32px] p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] border border-white dark:border-zinc-800 flex flex-col h-full transition-all duration-300"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <motion.div 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl text-indigo-600"
            >
               <Play className="w-6 h-6 fill-indigo-600" />
            </motion.div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
           <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest rounded-full text-indigo-600 shadow-sm">
             {course.category}
           </span>
           <button 
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-zinc-400 hover:text-red-500 transition-colors shadow-sm"
           >
             <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-red-500 text-red-500' : ''}`} />
           </button>
        </div>

        {course.status === 'Completed' && (
           <div className="absolute bottom-4 right-4">
              <div className="bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
                 <CheckCircle2 className="w-4 h-4" />
              </div>
           </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 px-2">
        <div className="flex justify-between items-start mb-2">
           <h3 className="text-lg font-black text-slate-800 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors">
              {course.title}
           </h3>
        </div>
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">By {course.instructor}</p>
        <p className="text-slate-500 dark:text-zinc-400 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">
          {course.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
           <div className="flex items-center gap-2 text-zinc-400">
             <BookOpen className="w-4 h-4" />
             <span className="text-xs font-bold">{course.lessons} Lessons</span>
           </div>
           <div className="flex items-center gap-2 text-zinc-400">
             <Clock className="w-4 h-4" />
             <span className="text-xs font-bold">{course.duration}</span>
           </div>
        </div>
      </div>

      {/* Progress Footer */}
      <div className="mt-auto px-2 pt-4 border-t border-slate-50 dark:border-zinc-800">
        <div className="flex justify-between items-end mb-2">
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mastery</span>
           <span className="text-xs font-black text-indigo-600">{course.progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-6">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>

        <button className="w-full py-4 bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white rounded-[20px] font-black text-xs uppercase tracking-[2px] shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group-btn">
          {course.status === 'Completed' ? 'Review Course' : 'Continue Learning'}
          <ChevronRight className="w-4 h-4 group-hover-btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export const EnrolledCourses = () => {
  const [filter, setFilter] = useState<'All' | 'In Progress' | 'Completed'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = enrolledCourses.filter(c => {
    const matchesFilter = filter === 'All' || c.status === filter;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#f0f4ff] dark:from-zinc-950 dark:to-zinc-900 p-6 md:p-12 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-200/20 rounded-full blur-[120px] -ml-96 -mt-96 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-[100px] -mr-48 -mb-48 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black tracking-tighter text-slate-800 dark:text-white mb-2"
            >
              My Learning
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 dark:text-zinc-400 font-bold"
            >
              Continue where you left off
            </motion.p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search your library..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-zinc-900 border border-transparent rounded-[20px] px-12 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-xl shadow-indigo-500/5 transition-all text-slate-800 dark:text-white"
              />
            </div>
          </div>
        </header>

        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
           <div className="flex items-center gap-2 p-1.5 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md rounded-[24px] border border-white dark:border-zinc-800 shadow-sm">
              {(['All', 'In Progress', 'Completed'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-6 py-2.5 rounded-[18px] text-xs font-black uppercase tracking-wider transition-all ${
                    filter === t 
                    ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white shadow-lg' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {t}
                </button>
              ))}
           </div>

           <div className="flex items-center gap-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-[2px]">Showing {filteredCourses.length} Courses</span>
              <button className="p-3 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-transparent hover:border-indigo-200 transition-all">
                 <Filter className="w-5 h-5 text-slate-600 dark:text-zinc-400" />
              </button>
           </div>
        </div>

        {/* Courses Grid */}
        <motion.div 
           layout
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredCourses.length === 0 && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex flex-col items-center justify-center py-32 text-center"
           >
              <div className="w-20 h-20 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
                 <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-black text-slate-800 dark:text-white mb-2">No results found</h3>
              <p className="text-slate-500 dark:text-zinc-400 font-medium">Try adjusting your filters or search terms</p>
           </motion.div>
        )}
      </div>
    </div>
  );
};

export default EnrolledCourses;

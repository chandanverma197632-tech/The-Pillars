/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import StudentProfile from './components/StudentProfile';
import { StudyScheduler } from './components/StudyScheduler';
import { ProgressDashboard } from './components/ProgressDashboard';
import { EnrolledCourses } from './components/EnrolledCourses';
import { QuizArena } from './components/QuizArena';
import { AIStudyPlanner } from './components/AIStudyPlanner';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, BookOpen, Search, Bell, Home, LayoutGrid, Zap, BrainCircuit } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'quiz' | 'planner'>('home');
  const [student, setStudent] = useState({
    name: "Alex Thompson",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4",
    xp: 750,
    maxXp: 1000,
    streak: 12,
    level: 'Intermediate' as const,
  });

  const courses = [
    { title: "Advanced React Patterns", progress: 85, color: "from-blue-500 to-indigo-500", icon: "⚛️" },
    { title: "UI/UX Case Studies", progress: 40, color: "from-purple-500 to-fuchsia-500", icon: "🎨" },
    { title: "Data Structures & Algos", progress: 62, color: "from-emerald-500 to-teal-500", icon: "📂" },
    { title: "Modern CSS Techniques", progress: 95, color: "from-orange-500 to-rose-500", icon: "✨" }
  ];

  const handleSimulateProgress = () => {
    setStudent(prev => ({
      ...prev,
      xp: (prev.xp + 50) % (prev.maxXp + 1),
      level: prev.xp > 900 ? 'Advanced' : prev.xp > 400 ? 'Intermediate' : 'Beginner'
    }));
  };

  return (
    <div className="min-h-screen bg-[#f0f4ff] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-100">
      
      {/* Navigation Rail / Sidebar (Simplified for Dashboard feel) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white dark:border-zinc-800 px-6 py-3 rounded-[32px] shadow-2xl flex items-center gap-8">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-tighter">Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab('courses')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'courses' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-tighter">My Learning</span>
        </button>
        <button 
          onClick={() => setActiveTab('planner')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'planner' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <BrainCircuit className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-tighter">AI Planner</span>
        </button>
        <button 
          onClick={() => setActiveTab('quiz')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'quiz' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Zap className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-tighter">Quiz Arena</span>
        </button>
      </nav>

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-6 md:p-12"
          >
            {/* Background Decoration (Subtle) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[140px] -mr-48 -mt-48 pointer-events-none" />

      {/* Header */}
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 relative">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-[#6366f1] to-[#a855f7] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-slate-800 dark:text-white">STUDENT<span className="text-indigo-600">FLOW</span></h1>
            <p className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Mastery Dashboard</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search lessons..." 
              className="bg-white dark:bg-zinc-900 border border-transparent rounded-2xl px-12 py-3 text-sm w-full md:w-72 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-sm"
            />
          </div>
          <button className="p-3 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:bg-slate-50 transition-colors relative group">
            <Bell className="w-5 h-5 text-slate-600 dark:text-zinc-400 group-hover:rotate-12 transition-transform" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900 pointer-events-none" />
          </button>
        </div>
      </header>

      {/* Main Content Grid - Adjusted for Vibrant Palette */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 relative">
        
        {/* Profile and Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
           <StudentProfile 
              name={student.name}
              avatarUrl={student.avatarUrl}
              xp={student.xp}
              maxXp={student.maxXp}
              streak={student.streak}
              level={student.level}
            />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05)] border border-white dark:border-zinc-800"
          >
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                      <Trophy className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-zinc-200">Weekly Goal</h3>
               </div>
               <span className="text-xs font-black text-indigo-600">85%</span>
            </div>
            <div className="w-full h-3 bg-slate-50 dark:bg-zinc-800 rounded-full overflow-hidden mb-4">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
               />
            </div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">4,250 / 5,000 XP EARNED</p>
          </motion.div>
        </div>

        {/* Right Dashboard Area */}
        <div className="lg:col-span-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Prioritized Scheduler */}
            <StudyScheduler 
              courses={courses.slice(0, 3)} 
              availableHoursPerDay={10} 
              daysUntilExam={15} 
            />
            
            {/* Performance Progress Metrics - New Component */}
            <ProgressDashboard />

            {/* Quick Quiz Challenge Tile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              onClick={() => setActiveTab('quiz')}
              className="md:col-span-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[32px] p-8 text-white relative overflow-hidden group cursor-pointer shadow-xl shadow-indigo-500/20"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                    <Zap className="w-8 h-8 fill-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">Challenge of the Day</h3>
                    <p className="text-indigo-100/70 text-sm font-medium">Earn double XP in the Live Quiz Arena right now!</p>
                  </div>
                </div>
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg group-hover:bg-indigo-50 transition-colors">
                  Join Arena →
                </button>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-6">
             <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white underline decoration-indigo-500/30 underline-offset-8">Course Mastery</h2>
                <button 
                   onClick={handleSimulateProgress}
                   className="px-6 py-2.5 bg-white dark:bg-zinc-900 text-slate-800 dark:text-white rounded-2xl font-black text-[11px] uppercase tracking-wider shadow-sm hover:bg-indigo-600 hover:text-white transition-all active:scale-95"
                >
                  Boost XP
                </button>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {courses.map((course, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05)] border border-transparent hover:border-indigo-100 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{course.icon}</span>
                    <p className="font-bold text-slate-800 dark:text-zinc-200 leading-tight">{course.title}</p>
                  </div>
                  <div className="w-full h-2 bg-slate-50 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className={`h-full bg-gradient-to-r ${course.color}`}
                    />
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{course.progress}% COMPLETE</span>
                    <button 
                      onClick={() => setActiveTab('courses')}
                      className="text-[10px] font-black uppercase tracking-widest text-indigo-600 group-hover:translate-x-1 transition-transform tracking-tight"
                    >
                      RESUME →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievement Summary Section */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                   <h3 className="text-3xl font-black tracking-tight mb-2">Mastery Unlocked!</h3>
                   <p className="text-indigo-100 text-sm font-medium">You've completed 85% of your React journey this month.</p>
                </div>
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-[20px] font-black text-sm uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-lg active:scale-95">
                   Claim Certificate
                </button>
             </div>
          </div>
        </div>
      </main>
    </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div
            key="courses"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
             <EnrolledCourses />
          </motion.div>
        )}

        {activeTab === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="p-6 md:p-12"
          >
             <QuizArena />
          </motion.div>
        )}

        {activeTab === 'planner' && (
          <motion.div
            key="planner"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
             <AIStudyPlanner />
          </motion.div>
        )}
      </AnimatePresence>

      
      {/* Footer message (Visible on main areas) */}
      <div className="pb-32">
        <footer className="max-w-7xl mx-auto text-center text-zinc-400 text-xs font-medium tracking-widest uppercase">
          Built for Modern Learners • 2026 StudentFlow
        </footer>
      </div>
    </div>
  );
}

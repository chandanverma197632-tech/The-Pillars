import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Award, Info } from 'lucide-react';

interface StudentProfileProps {
  name: string;
  avatarUrl: string;
  xp: number;
  maxXp: number;
  streak: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

const levelConfigs = {
  Beginner: { color: 'bg-slate-400', shadow: 'shadow-slate-400/30', text: 'text-white', gradient: 'from-slate-400 to-slate-500' },
  Intermediate: { color: 'bg-indigo-500', shadow: 'shadow-indigo-500/30', text: 'text-white', gradient: 'from-indigo-500 to-purple-500' },
  Advanced: { color: 'bg-amber-500', shadow: 'shadow-amber-500/40', text: 'text-white', gradient: 'from-amber-400 to-amber-600' },
};

const CountUp = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <>{count.toLocaleString()}</>;
};

export const StudentProfile: React.FC<StudentProfileProps> = ({
  name,
  avatarUrl,
  xp,
  maxXp,
  streak,
  level,
}) => {
  const radius = 80; // Slightly larger for better detail
  const circumference = 2 * Math.PI * radius;
  const progress = (xp / maxXp) * 100;
  const offset = circumference - (progress / 100) * circumference;

  const [isLevelUp, setIsLevelUp] = useState(false);

  useEffect(() => {
    setIsLevelUp(true);
    const timer = setTimeout(() => setIsLevelUp(false), 2000);
    return () => clearTimeout(timer);
  }, [level]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="bg-white dark:bg-zinc-900 rounded-[32px] w-full shadow-[0_25px_50px_-12px_rgba(0,0,0,0.1)] border border-white dark:border-zinc-800 transition-all duration-300 relative overflow-hidden"
      id="student-profile-card"
    >
      {/* Theme Gradient Header */}
      <div className="absolute top-0 left-0 w-full h-[120px] bg-gradient-to-br from-[#6366f1] to-[#a855f7] z-0" />

      <div className="flex flex-col items-center pt-10 pb-8 px-8 relative z-10">
        {/* Avatar Container with Theme Style */}
        <div className="relative mb-4">
          <div className="w-[124px] h-[124px] rounded-full overflow-hidden border-[6px] border-white dark:border-zinc-900 shadow-lg bg-gradient-to-tr from-[#ff9a9e] to-[#fad0c4] flex items-center justify-center">
             <img
                src={avatarUrl}
                alt={name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
          </div>
        </div>

        {/* Student Name and Level */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white" id="student-name">
            {name}
          </h2>
          <p className="text-slate-500 dark:text-zinc-400 font-medium text-sm">Computer Science Major</p>
          
          <div className="flex flex-col items-center mt-3">
            {/* Level Badge with Theme Gradient */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`inline-flex items-center gap-2 px-6 py-1.5 rounded-full bg-gradient-to-r ${levelConfigs[level].gradient} shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all duration-300 cursor-default`}
            >
              <Award className="w-3 h-3 text-white" />
              <span className="text-[11px] font-black uppercase tracking-[1.5px] text-white">
                {level}
              </span>
            </motion.div>
          </div>
        </div>

        <div className="w-full h-px bg-slate-100 dark:bg-zinc-800 my-6" />

        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          <div className="text-center">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Courses</p>
            <p className="text-xl font-extrabold text-slate-700 dark:text-zinc-300">14</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Certificates</p>
            <p className="text-xl font-extrabold text-slate-700 dark:text-zinc-300">6</p>
          </div>
        </div>

        {/* Progress Ring Card */}
        <div className="w-full bg-slate-50/50 dark:bg-zinc-800/40 rounded-[24px] p-6 mb-6 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="mb-4 text-center">
            <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200">Mastery Progress</h3>
          </div>
          
          <div className="relative flex items-center justify-center">
            <svg className="w-44 h-44 transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r={radius}
                stroke="#f1f5f9"
                strokeWidth="16"
                fill="none"
                className="dark:stroke-zinc-800"
              />
              <motion.circle
                cx="88"
                cy="88"
                r={radius}
                stroke="url(#vibrant-grad)"
                strokeWidth="16"
                fill="none"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.3))' }}
              />
              <defs>
                <linearGradient id="vibrant-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800 dark:text-white leading-none">
                <CountUp value={xp} />
              </span>
              <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold tracking-widest mt-1">TOTAL XP</span>
            </div>
          </div>
        </div>

        {/* Streak Component with Theme style */}
        <div className="w-full bg-white dark:bg-zinc-900 rounded-[24px] p-5 flex items-center gap-4 shadow-sm border border-slate-100 dark:border-zinc-800">
          <div className="relative w-14 h-14 bg-orange-50 dark:bg-orange-950/30 rounded-[16px] flex items-center justify-center">
             <div className="absolute inset-0 bg-orange-500/10 rounded-[16px] blur-md" />
             <span className="text-2xl z-10">🔥</span>
             {streak >= 10 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-[9px] font-black text-white px-2 py-0.5 rounded-full shadow-lg border-2 border-white dark:border-zinc-900 whitespace-nowrap">
                  ON FIRE!
                </div>
             )}
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Current Streak</p>
            <p className="text-xl font-black text-slate-800 dark:text-zinc-200">{streak} Days</p>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default StudentProfile;

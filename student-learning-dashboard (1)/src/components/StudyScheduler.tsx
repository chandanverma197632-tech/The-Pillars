import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Course {
  title: string;
  progress: number;
  color: string;
}

interface StudySchedulerProps {
  courses: Course[];
  availableHoursPerDay: number;
  daysUntilExam: number;
}

export const StudyScheduler: React.FC<StudySchedulerProps> = ({
  courses,
  availableHoursPerDay,
  daysUntilExam,
}) => {
  // Logic: Prioritize courses with lower progress
  const remainingWork = courses.map(c => ({
    ...c,
    effortNeeded: 100 - c.progress
  }));

  const totalEffort = remainingWork.reduce((acc, curr) => acc + curr.effortNeeded, 0);

  const schedule = remainingWork.map(c => ({
    title: c.title,
    hours: Math.round((c.effortNeeded / totalEffort) * availableHoursPerDay * 10) / 10,
    priority: c.effortNeeded > 50 ? 'High' : c.effortNeeded > 20 ? 'Medium' : 'Low',
    color: c.color
  })).sort((a, b) => b.hours - a.hours);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05)] border border-white dark:border-zinc-800"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-600" />
            Daily Study Plan
          </h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Optimized for {daysUntilExam} days remaining</p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
          <Calendar className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-wider">{availableHoursPerDay} hrs/day available</span>
        </div>
      </div>

      <div className="space-y-4">
        {schedule.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative flex items-center gap-4 p-5 rounded-[24px] bg-slate-50/50 dark:bg-zinc-800/30 border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all"
          >
            <div className={`w-1.5 h-12 rounded-full bg-gradient-to-b ${item.color}`} />
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-slate-800 dark:text-zinc-100 text-sm">{item.title}</h4>
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                  item.priority === 'High' ? 'bg-red-100 text-red-600' : 
                  item.priority === 'Medium' ? 'bg-amber-100 text-amber-600' : 
                  'bg-emerald-100 text-emerald-600'
                }`}>
                  {item.priority} Priority
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-bold">{item.hours} hours daily</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="font-bold">Focus: Revision</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-black text-indigo-600 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1.5 rounded-xl">
                {Math.round((item.hours / availableHoursPerDay) * 100)}% Time
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-5 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-[24px] border border-indigo-100/50 dark:border-indigo-900/30 flex items-start gap-4">
        <AlertCircle className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <p className="text-xs text-indigo-900/70 dark:text-indigo-200/60 leading-relaxed font-medium">
          <strong className="text-indigo-900 dark:text-indigo-100 font-bold block mb-1">AI Tip:</strong>
          We've allocated more time to <span className="font-black text-indigo-700 dark:text-indigo-300">"{schedule[0].title}"</span> as it has the lowest completion. Remember to take 10-minute breaks every hour!
        </p>
      </div>
    </motion.div>
  );
};

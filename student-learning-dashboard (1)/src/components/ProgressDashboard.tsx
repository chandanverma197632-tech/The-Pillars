import React from 'react';
import { motion } from 'motion/react';

interface ProgressRingProps {
  percentage: number;
  label: string;
  color: string;
}

const CircularProgressRing: React.FC<ProgressRingProps> = ({ percentage, label, color }) => {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-slate-100 dark:text-zinc-800"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            fill="transparent"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-black text-slate-800 dark:text-zinc-100">{percentage}%</span>
        </div>
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">{label}</span>
    </div>
  );
};

export const ProgressDashboard: React.FC = () => {
  const stats = [
    { label: "Completing %", value: 78, color: "#6366f1" },
    { label: "Assignment Rate %", value: 92, color: "#a855f7" },
    { label: "Quiz Avg %", value: 84, color: "#ec4899" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05)] border border-slate-50 dark:border-zinc-800"
    >
      <div className="mb-8">
        <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">Performance Metrics</h2>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <CircularProgressRing
            key={idx}
            percentage={stat.value}
            label={stat.label}
            color={stat.color}
          />
        ))}
      </div>
    </motion.div>
  );
};

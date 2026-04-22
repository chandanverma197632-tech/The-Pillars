import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCw, 
  Download, 
  Plus, 
  X,
  Brain,
  Coffee,
  Trophy,
  AlertCircle
} from 'lucide-react';

interface Task {
  id: string;
  subject: string;
  duration: string;
  completed: boolean;
}

interface DayPlan {
  date: string;
  tasks: Task[];
  insight: string;
}

export const AIStudyPlanner: React.FC = () => {
  const [hours, setHours] = useState(() => {
    const saved = localStorage.getItem('study_planner_hours');
    return saved ? parseFloat(saved) : 4;
  });
  const [examDate, setExamDate] = useState(() => {
    return localStorage.getItem('study_planner_exam_date') || '';
  });
  const [subjects, setSubjects] = useState<string[]>(() => {
    const saved = localStorage.getItem('study_planner_subjects');
    return saved ? JSON.parse(saved) : ['React', 'Data Structures'];
  });
  const [newSubject, setNewSubject] = useState('');

  // Persist values to localStorage
  React.useEffect(() => {
    localStorage.setItem('study_planner_hours', hours.toString());
    localStorage.setItem('study_planner_exam_date', examDate);
    localStorage.setItem('study_planner_subjects', JSON.stringify(subjects));
  }, [hours, examDate, subjects]);
  const [generatedPlan, setGeneratedPlan] = useState<DayPlan[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Helper: Calculate days remaining
  const getDaysRemaining = () => {
    if (!examDate) return 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exam = new Date(examDate);
    exam.setHours(0, 0, 0, 0);
    const diff = exam.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const daysRemaining = getDaysRemaining();
  const totalStudyHours = daysRemaining * hours;

  // Helper: Set date based on days from now
  const setDateFromDays = (days: number) => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + days);
    setExamDate(targetDate.toISOString().split('T')[0]);
  };

  const addSubject = () => {
    if (newSubject && !subjects.includes(newSubject)) {
      setSubjects([...subjects, newSubject]);
      setNewSubject('');
    }
  };

  const removeSubject = (s: string) => {
    setSubjects(subjects.filter(item => item !== s));
  };

  const generatePlan = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const plans: DayPlan[] = [
        {
          date: "Mon, Apr 23",
          tasks: [
            { id: '1', subject: subjects[0] || 'Subject 1', duration: '2h', completed: false },
            { id: '2', subject: subjects[1] || 'Subject 2', duration: '1.5h', completed: false },
            { id: '3', subject: 'Break & Quiz', duration: '0.5h', completed: false },
          ],
          insight: "Focus on fundamental concepts today. You're fresh!"
        },
        {
          date: "Tue, Apr 24",
          tasks: [
            { id: '4', subject: subjects[1] || 'Subject 2', duration: '2.5h', completed: false },
            { id: '5', subject: 'Revision', duration: '1h', completed: false },
            { id: '6', subject: 'Practice Lab', duration: '0.5h', completed: false },
          ],
          insight: "Heavier focus on problem solving today based on your progress."
        },
        {
          date: "Wed, Apr 25",
          tasks: [
            { id: '7', subject: subjects[0] || 'Subject 1', duration: '3h', completed: false },
            { id: '8', subject: 'Quick Review', duration: '1h', completed: false },
          ],
          insight: "Double time on core logic. Remember to stay hydrated!"
        }
      ];
      setGeneratedPlan(plans);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8faff] to-[#f0f4ff] dark:from-zinc-950 dark:to-zinc-900 p-6 md:p-12 relative overflow-hidden">
      {/* Background Decor */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" 
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-12 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-full mb-4"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-[10px] font-black uppercase tracking-[2px] text-indigo-600">Adaptive AI Intelligence</span>
          </motion.div>
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white tracking-tighter mb-4 leading-tight">
                Plan Smarter, <br/><span className="text-indigo-600">Study Better</span>
              </h1>
              <p className="text-slate-500 font-bold max-w-sm">Crafting your personalized roadmap to success with precision and clarity.</p>
            </div>
            
            {/* Real-time stats */}
            <div className="flex gap-4 mb-2">
              <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md px-6 py-4 rounded-3xl border border-white dark:border-zinc-700 shadow-sm flex flex-col items-center min-w-32">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Hours</span>
                <span className="text-2xl font-black text-indigo-600">{totalStudyHours}h</span>
              </div>
              <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md px-6 py-4 rounded-3xl border border-white dark:border-zinc-700 shadow-sm flex flex-col items-center min-w-32">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Countdown</span>
                <span className="text-2xl font-black text-purple-600">{daysRemaining}d</span>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Input Section */}
          <div className="lg:col-span-12 xl:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white dark:border-zinc-800"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-indigo-600" /> Plan Context
                </h3>
              </div>
              
              <div className="space-y-10">
                {/* Study Hours Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end mb-2 px-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Study Hours/Day</label>
                    <span className="text-sm font-black text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 rounded-lg">{hours} hrs</span>
                  </div>
                  
                  {/* Slider Visual Selection */}
                  <div className="space-y-6">
                    <div className="relative pt-2">
                      <input 
                        type="range"
                        min="1"
                        max="16"
                        step="0.5"
                        value={hours}
                        onChange={(e) => setHours(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-100 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="flex justify-between mt-2 px-1">
                         <span className="text-[9px] font-bold text-slate-400">1h</span>
                         <span className="text-[9px] font-bold text-slate-400 underline underline-offset-4 decoration-indigo-200">Adjust visually</span>
                         <span className="text-[9px] font-bold text-slate-400">16h</span>
                      </div>
                    </div>

                    {/* Manual Type Selection */}
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest">Type manually</p>
                      <div className="relative group">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                        <input 
                          type="number" 
                          value={hours}
                          onChange={(e) => setHours(parseFloat(e.target.value) || 0)}
                          className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-2xl px-12 py-3.5 font-black text-slate-800 dark:text-white focus:ring-4 focus:ring-indigo-500/5 transition-all text-sm"
                          placeholder="e.g. 4"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Exam Deadline Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end mb-2 px-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Exam Deadline</label>
                    <span className="text-sm font-black text-purple-600 bg-purple-50 dark:bg-purple-950/50 px-3 py-1 rounded-lg capitalize">
                       {daysRemaining ? `${daysRemaining} days left` : 'Select date'}
                    </span>
                  </div>

                  {/* Quick Select Grid */}
                  <div className="grid grid-cols-3 gap-2">
                    {[7, 14, 30].map(days => (
                      <button
                        key={days}
                        onClick={() => setDateFromDays(days)}
                        className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                          daysRemaining === days 
                          ? 'bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-500/20' 
                          : 'bg-slate-50 dark:bg-zinc-800 text-slate-500 border-transparent hover:border-purple-200'
                        }`}
                      >
                         {days} Days
                      </button>
                    ))}
                  </div>

                  {/* Draggable Timeline */}
                  <div className="space-y-4 pt-4">
                    <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest">Draggable Timeline</p>
                    <div className="relative group px-1">
                      <input 
                        type="range"
                        min="1"
                        max="90"
                        value={daysRemaining || 7}
                        onChange={(e) => setDateFromDays(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-purple-600"
                      />
                      <div className="flex justify-between mt-2">
                         <span className="text-[8px] font-medium text-slate-400 uppercase">Immediate</span>
                         <span className="text-[8px] font-medium text-slate-400 uppercase">Long Term</span>
                      </div>
                    </div>
                  </div>

                  {/* Manual Date Selection */}
                  <div className="space-y-2 mt-4">
                    <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest">Select manually</p>
                    <div className="relative group">
                      <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
                      <input 
                        type="date" 
                        value={examDate}
                        onChange={(e) => setExamDate(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-2xl px-12 py-3.5 font-black text-slate-800 dark:text-white focus:ring-4 focus:ring-purple-500/5 transition-all text-sm cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject Management */}
                <div className="space-y-4">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Subjects to Master</label>
                  <div className="flex flex-wrap gap-2 mb-4 bg-slate-50/50 dark:bg-zinc-800/30 p-4 rounded-3xl min-h-12 border border-dashed border-slate-200 dark:border-zinc-700">
                    {subjects.map(s => (
                      <motion.span 
                        layout
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        key={s} 
                        className="px-3 py-1.5 bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm border border-indigo-100/50 dark:border-indigo-900/30"
                      >
                        {s}
                        <button onClick={() => removeSubject(s)} className="hover:text-red-500 transition-colors">
                          <X className="w-3 h-3" />
                        </button>
                      </motion.span>
                    ))}
                    {subjects.length === 0 && <span className="text-[10px] font-medium text-slate-400 italic">No subjects added yet...</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addSubject()}
                      placeholder="e.g. Calculus"
                      className="flex-1 bg-slate-50 dark:bg-zinc-800 border-none rounded-2xl px-4 py-3.5 text-xs font-black text-slate-800 dark:text-white"
                    />
                    <button 
                      onClick={addSubject}
                      className="p-3.5 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={generatePlan}
                    disabled={isGenerating || !examDate || subjects.length === 0}
                    className="w-full py-5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-[24px] font-black text-sm uppercase tracking-[3px] shadow-2xl shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 group"
                  >
                    {isGenerating ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Ignite AI Engine 
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Plan Display Section */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {generatedPlan ? (
                <motion.div
                  key="plan"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 pb-20"
                >
                  {/* Summary Bar */}
                  <div className="flex flex-col md:flex-row justify-between items-center bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md px-8 py-6 rounded-[32px] border border-white dark:border-zinc-800 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white">
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Your Path</p>
                        <h4 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">Optimal Strategy Ready</h4>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <button className="p-3 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm text-slate-400 hover:text-indigo-600 transition-colors">
                          <Download className="w-5 h-5" />
                       </button>
                       <button 
                         onClick={generatePlan}
                         className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-colors"
                       >
                          Regenerate
                       </button>
                    </div>
                  </div>

                  {/* Day cards */}
                  <div className="space-y-6">
                    {generatedPlan.map((day, dIdx) => (
                      <motion.div
                        key={dIdx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: dIdx * 0.1 }}
                        className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-sm border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all group"
                      >
                         <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-32 shrink-0">
                               <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Day {dIdx + 1}</p>
                               <h5 className="text-xl font-black text-slate-800 dark:text-white leading-tight">{day.date}</h5>
                            </div>

                            <div className="flex-1 space-y-4">
                               {day.tasks.map((task, tIdx) => (
                                 <div key={tIdx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-zinc-800/50 rounded-2xl border border-transparent hover:border-white transition-all">
                                    <div className="flex items-center gap-4">
                                       <div className={`w-2 h-2 rounded-full ${tIdx % 2 === 0 ? 'bg-indigo-500' : 'bg-purple-500'}`} />
                                       <div>
                                          <p className="font-bold text-slate-800 dark:text-zinc-200 text-sm">{task.subject}</p>
                                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{task.duration} Targeted Focus</p>
                                       </div>
                                    </div>
                                    <CheckCircle2 className="w-5 h-5 text-slate-200 dark:text-zinc-800 group-hover:text-indigo-500 transition-colors" />
                                 </div>
                               ))}
                            </div>

                            <div className="md:w-56 shrink-0 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-[24px] p-6 border border-indigo-100 dark:border-indigo-900/30">
                               <div className="flex items-center gap-2 mb-3">
                                  <AlertCircle className="w-4 h-4 text-indigo-600" />
                                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">AI Tip</span>
                               </div>
                               <p className="text-xs text-indigo-950/70 dark:text-indigo-200/60 leading-relaxed italic">
                                  "{day.insight}"
                               </p>
                            </div>
                         </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 bg-emerald-50 dark:bg-emerald-950/20 py-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                     <Coffee className="w-5 h-5 text-emerald-600" />
                     <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Rest days are baked in. Trust the process!</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-24 h-24 bg-white dark:bg-zinc-900 rounded-[32px] flex items-center justify-center shadow-sm mb-8 border border-white dark:border-zinc-800">
                    <BookOpen className="w-10 h-10 text-slate-200 dark:text-zinc-800" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-3">Ready to Conquer?</h3>
                  <p className="text-slate-500 dark:text-zinc-400 font-medium max-w-sm mb-10">Fill in your hours and exam date to generate your personalized path to success.</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                    {[
                      { icon: <Clock />, text: "Time Balancing" },
                      { icon: <Brain />, text: "Skill Mastery" },
                      { icon: <Coffee />, text: "Strategic Breaks" }
                    ].map((feature, i) => (
                      <div key={i} className="flex flex-col items-center p-6 bg-white/50 dark:bg-zinc-900/50 rounded-[24px] border border-white dark:border-zinc-800">
                        <span className="text-indigo-600 mb-2">{feature.icon}</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStudyPlanner;

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Timer, 
  Trophy, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Share2, 
  ChevronRight,
  Target,
  Flame,
  Award
} from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    text: "Which hook is used for side effects in React?",
    options: ["useState", "useContext", "useEffect", "useReducer"],
    correctIndex: 2
  },
  {
    id: 2,
    text: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript X-platform"],
    correctIndex: 0
  },
  {
    id: 3,
    text: "Which of these is NOT a CSS framework?",
    options: ["Tailwind", "Bootstrap", "Bulma", "Next.js"],
    correctIndex: 3
  },
  {
    id: 4,
    text: "What is the purpose of 'key' prop in React lists?",
    options: ["To style elements", "To uniquely identify siblings", "To pass data", "To handle events"],
    correctIndex: 1
  },
  {
    id: 5,
    text: "How do you pass data up from a child to a parent in React?",
    options: ["Using Redux only", "Using Props", "Using Callback Functions", "It's not possible"],
    correctIndex: 2
  }
];

export const QuizArena: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'lobby' | 'playing' | 'summary'>('lobby');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startQuiz = () => {
    setCurrentStep('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(30);
    setAnswers([]);
    startTimer();
  };

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(30);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(-1); // Time up
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    if (timerRef.current) clearInterval(timerRef.current);

    setSelectedAnswer(index);
    const isCorrect = index === quizQuestions[currentQuestionIndex].correctIndex;
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + (timeLeft * 10) + (streak * 50));
      setStreak(s => s + 1);
      setAnswers([...answers, true]);
    } else {
      setFeedback('wrong');
      setStreak(0);
      setAnswers([...answers, false]);
    }

    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setFeedback(null);
        startTimer();
      } else {
        setCurrentStep('summary');
      }
    }, 1500);
  };

  const getTimerColor = () => {
    if (timeLeft > 20) return 'text-emerald-400';
    if (timeLeft > 10) return 'text-amber-400';
    return 'text-red-500';
  };

  return (
    <div className="min-h-[800px] w-full bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] dark:from-[#020617] dark:via-[#0f172a] dark:to-[#1e1b4b] rounded-[40px] relative overflow-hidden flex flex-col items-center justify-center p-6 md:p-12 selection:bg-neon-blue/30 shadow-2xl border border-white/5">
      
      {/* Animated Light Streaks/Particles */}
      <div className="absolute inset-0 pointer-events-none">
         <motion.div 
           animate={{ 
             x: [0, 500, 0], 
             y: [0, 300, 0],
             opacity: [0.1, 0.3, 0.1]
           }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px]" 
         />
         <motion.div 
           animate={{ 
             x: [0, -400, 0], 
             y: [0, 500, 0],
             opacity: [0.1, 0.2, 0.1]
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[140px]" 
         />
      </div>

      <AnimatePresence mode="wait">
        {currentStep === 'lobby' && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 text-center max-w-xl mx-auto"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-indigo-500/50">
               <Zap className="w-12 h-12 fill-white animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-4">
               LIVE QUIZ <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">ARENA</span>
            </h1>
            <p className="text-indigo-100/60 font-bold mb-10 text-lg">Test your mastery in real-time. Fast answers get bonus XP!</p>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
               <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <p className="text-cyan-400 font-black text-2xl">5</p>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-widest">Questions</p>
               </div>
               <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <p className="text-purple-400 font-black text-2xl">30s</p>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-widest">Per Round</p>
               </div>
            </div>

            <button 
              onClick={startQuiz}
              className="group relative w-full py-5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[20px] text-white font-black text-xl uppercase tracking-widest shadow-xl shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all overflow-hidden"
            >
               <span className="relative z-10">Enter Arena</span>
               <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </button>
          </motion.div>
        )}

        {currentStep === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 w-full max-w-4xl mx-auto"
          >
            {/* Header Area */}
            <div className="flex justify-between items-center mb-12">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-xl flex flex-col items-center justify-center border border-white/10">
                     <span className="text-xs text-white/40 font-black">Q</span>
                     <span className="text-lg text-white font-black">{currentQuestionIndex + 1}/{quizQuestions.length}</span>
                  </div>
                  <div>
                     <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-0.5 text-left">Current Score</p>
                     <p className="text-2xl text-white font-black tracking-tight leading-none text-left">{score.toLocaleString()}</p>
                  </div>
               </div>

               <div className="relative flex items-center justify-center w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="transparent" />
                    <motion.circle 
                      cx="32" cy="32" r="28" 
                      stroke="currentColor" 
                      strokeWidth="6" 
                      fill="transparent"
                      strokeDasharray={176}
                      animate={{ strokeDashoffset: 176 - (timeLeft / 30 * 176) }}
                      className={getTimerColor()}
                    />
                  </svg>
                  <span className={`absolute inset-0 flex items-center justify-center font-black text-xl ${getTimerColor()}`}>
                    {timeLeft}
                  </span>
               </div>

               <div className="flex items-center gap-4 text-right">
                  <div>
                     <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-0.5">Streak</p>
                     <div className="flex items-center gap-1 justify-end">
                        <Flame className={`w-5 h-5 ${streak >= 3 ? 'text-orange-500 fill-orange-500 animate-bounce' : 'text-white/20'}`} />
                        <span className="text-2xl text-white font-black leading-none">{streak}</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Question Display */}
            <motion.div 
               key={currentQuestionIndex}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="mb-12 text-center"
            >
               <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-8">
                  {quizQuestions[currentQuestionIndex].text}
               </h2>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrect = idx === quizQuestions[currentQuestionIndex].correctIndex;
                    const isWrong = isSelected && !isCorrect;

                    let cardClass = "bg-white/5 hover:bg-white/10 border-white/10";
                    if (feedback) {
                      if (isCorrect) cardClass = "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]";
                      else if (isWrong) cardClass = "bg-red-500/20 border-red-500/50 text-red-400";
                      else if (isSelected && !isCorrect) cardClass = "bg-red-500/20 border-red-500/50 text-red-400";
                      else cardClass = "opacity-30 border-white/5";
                    }

                    return (
                      <motion.button
                        key={idx}
                        whileHover={!feedback ? { scale: 1.02 } : {}}
                        whileTap={!feedback ? { scale: 0.98 } : {}}
                        onClick={() => handleAnswer(idx)}
                        disabled={feedback !== null}
                        className={`group relative p-6 rounded-[24px] border-2 transition-all duration-300 text-left flex items-center justify-between overflow-hidden ${cardClass}`}
                      >
                         <div className="flex items-center gap-5 relative z-10">
                            <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-black text-white/50 group-hover:text-white group-hover:bg-indigo-500/30 transition-colors">
                               {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-lg font-bold text-white transition-colors">{option}</span>
                         </div>
                         
                         {feedback && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400 z-10" />}
                         {feedback && isWrong && (
                            <motion.div 
                              animate={{ x: [-2, 2, -2, 2, 0] }}
                              transition={{ duration: 0.2 }}
                            >
                               <XCircle className="w-6 h-6 text-red-400 z-10" />
                            </motion.div>
                         )}

                         <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 to-indigo-500/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                      </motion.button>
                    );
                  })}
               </div>
            </motion.div>

            {/* Progress Track */}
            <div className="flex gap-2 justify-center">
               {quizQuestions.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      idx < currentQuestionIndex ? (answers[idx] ? 'bg-emerald-500 w-8' : 'bg-red-500 w-8') :
                      idx === currentQuestionIndex ? 'bg-white w-12 animate-pulse' :
                      'bg-white/10 w-4'
                    }`}
                  />
               ))}
            </div>
          </motion.div>
        )}

        {currentStep === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 text-center max-w-2xl mx-auto w-full"
          >
            <div className="mb-10">
               <motion.div 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.2 }}
               >
                  <Award className="w-20 h-20 text-indigo-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                  <h2 className="text-2xl font-black text-indigo-400 uppercase tracking-widest mb-2">Quiz Complete!</h2>
                  <h3 className="text-5xl font-black text-white leading-tight mb-4">
                     {score > 2000 ? "Mastermind Status!" : "Great Effort!"}
                  </h3>
               </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
               {[
                 { label: "Total Score", val: score.toLocaleString(), color: "cyan" },
                 { label: "Correct", val: answers.filter(a => a).length, color: "emerald" },
                 { label: "Accuracy", val: Math.round((answers.filter(a => a).length / quizQuestions.length) * 100) + "%", color: "purple" },
                 { label: "Max Streak", val: streak, color: "orange" }
               ].map((stat, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.3 + (i * 0.1) }}
                   className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10"
                 >
                    <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className={`text-2xl font-black text-${stat.color}-400`}>{stat.val}</p>
                 </motion.div>
               ))}
            </div>

            {/* Visual Breakdown */}
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 mb-10">
               <div className="flex justify-between items-center mb-4">
                  <p className="text-sm font-black text-white/60">Performance Breakdown</p>
                  <span className="text-indigo-400 font-black text-sm">{Math.round((answers.filter(a => a).length / quizQuestions.length) * 100)}%</span>
               </div>
               <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden flex">
                  <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${(answers.filter(a => a).length / quizQuestions.length) * 100}%` }}
                     transition={{ duration: 1, delay: 0.8 }}
                     className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />
               </div>
               <div className="flex justify-between mt-3 text-[10px] font-black text-white/30 uppercase tracking-widest">
                  <span>Knowledge Check</span>
                  <span>Mastered</span>
               </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-4">
               <button 
                 onClick={startQuiz}
                 className="flex-1 py-5 bg-white text-indigo-900 rounded-[24px] font-black text-lg uppercase tracking-widest hover:bg-white/90 transition-colors flex items-center justify-center gap-3 active:scale-95 shadow-xl"
               >
                  <RotateCcw className="w-5 h-5" />
                  Play Again
               </button>
               <button className="flex-1 py-5 bg-white/10 text-white border-2 border-white/10 rounded-[24px] font-black text-lg uppercase tracking-widest hover:bg-white/20 transition-colors flex items-center justify-center gap-3 active:scale-95">
                  <Share2 className="w-5 h-5" />
                  Share Score
               </button>
            </div>

            <button 
              onClick={() => setCurrentStep('lobby')}
              className="w-full py-4 bg-transparent text-white/40 hover:text-white/80 font-black text-xs uppercase tracking-[2px] transition-all"
            >
               ← Back to Lobby
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leaderboard Preview (Subtle) */}
      <AnimatePresence>
        {currentStep === 'lobby' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-6 hidden md:block"
          >
             <div className="bg-white/5 backdrop-blur-xl rounded-[24px] p-4 border border-white/10 flex items-center justify-between">
                <div className="flex gap-2">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full border-2 border-white/10 bg-slate-800 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="user" className="w-full h-full" />
                     </div>
                   ))}
                   <div className="w-8 h-8 rounded-full border-2 border-white/10 bg-slate-800 flex items-center justify-center text-[10px] font-black text-white/50">
                      +12
                   </div>
                </div>
                <div className="h-4 w-px bg-white/10" />
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Arena Live • 15 Players</p>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizArena;

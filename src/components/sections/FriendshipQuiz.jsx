import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Award, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { birthdayData } from '../../config/birthdayData';

const FriendshipQuiz = () => {
  const [gameState, setGameState] = useState('intro'); // 'intro' | 'quiz' | 'completed'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setGameState('quiz');
    setCurrentIdx(0);
    setScore(0);
    setSelectedOpt(null);
    setIsAnswered(false);
  };

  const selectOption = (optIdx) => {
    if (isAnswered) return;
    
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    const question = birthdayData.quiz[currentIdx];
    if (optIdx === question.correctAnswer) {
      setScore(prev => prev + 1);
      // Trigger a small burst of confetti for correct answer!
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < birthdayData.quiz.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setGameState('completed');
      // Trigger a massive confetti explosion on completion!
      const end = Date.now() + (2 * 1000); // 2 seconds of confetti
      const interval = setInterval(() => {
        if (Date.now() > end) return clearInterval(interval);
        confetti({
          startVelocity: 30,
          spread: 360,
          ticks: 60,
          origin: { x: Math.random(), y: Math.random() - 0.2 }
        });
      }, 200);
    }
  };

  const getResultFeedback = () => {
    const total = birthdayData.quiz.length;
    const ratio = score / total;
    if (ratio === 1) return { title: "BFF Status: Soulmates! 💞", text: "You know me inside out! You are legally family now. No returns, no exchanges!" };
    if (ratio >= 0.6) return { title: "BFF Status: Partners in Crime! 🍕", text: "We share a solid connection! Only a couple of minor details missed, probably because we were too busy laughing." };
    return { title: "BFF Status: Work in Progress! 😂", text: "Do we even know each other? Just kidding! We need to schedule a 5-hour cafe date immediately to catch up." };
  };

  return (
    <section id="quiz" className="py-24 relative overflow-hidden bg-slate-100/30 dark:bg-transparent">
      
      {/* Glow elements */}
      <div className="absolute top-[40%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-pink-400/5 dark:bg-purple-950/10 blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto px-4 z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-purple-500 font-bold uppercase tracking-widest text-sm bg-purple-100/50 dark:bg-purple-950/30 px-4 py-1.5 rounded-full">
              Interactive Fun
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Fun Quiz <span className="text-gradient">About Us</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Let's test how well you know our chaotic adventures! Select the answers to unlock fun feedback comments.
          </motion.p>
        </div>

        {/* Quiz Game Box */}
        <div className="glass rounded-3xl p-6 sm:p-10 border-white/40 dark:border-white/5 bg-white/40 dark:bg-[#1a1236]/30 shadow-2xl relative min-h-[380px] flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            
            {/* 1. Intro Screen */}
            {gameState === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-6"
              >
                <div className="w-20 h-20 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-purple-500/20">
                  <HelpCircle className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                  Are you ready, {birthdayData.friendName}?
                </h3>
                <p className="text-slate-600 dark:text-slate-350 max-w-md mx-auto mb-8 text-sm sm:text-base">
                  There are {birthdayData.quiz.length} questions loaded with inside jokes and silly memories. Perfect score gets a special virtual hug!
                </p>
                <button
                  onClick={startQuiz}
                  className="px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-bold shadow-lg shadow-purple-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  Start Quiz! 🚀
                </button>
              </motion.div>
            )}

            {/* 2. Active Quiz Screen */}
            {gameState === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                {/* HUD: Question progress */}
                <div className="flex justify-between items-center mb-6 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                  <span>Question {currentIdx + 1} of {birthdayData.quiz.length}</span>
                  <span className="text-pink-500">Score: {score}</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full mb-8 overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIdx) / birthdayData.quiz.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                {/* Question */}
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-850 dark:text-white mb-8">
                  {birthdayData.quiz[currentIdx].question}
                </h3>

                {/* Options List */}
                <div className="flex flex-col gap-3.5 mb-8">
                  {birthdayData.quiz[currentIdx].options.map((option, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    const isCorrect = optIdx === birthdayData.quiz[currentIdx].correctAnswer;
                    
                    let btnStyle = "bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:bg-purple-50/50 dark:hover:bg-purple-950/10";
                    let Icon = null;

                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-500/20 border-emerald-400 text-emerald-800 dark:text-emerald-300";
                        Icon = <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
                      } else if (isSelected) {
                        btnStyle = "bg-rose-500/20 border-rose-400 text-rose-800 dark:text-rose-300";
                        Icon = <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />;
                      } else {
                        btnStyle = "opacity-40 bg-white/20 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => selectOption(optIdx)}
                        disabled={isAnswered}
                        className={`w-full p-4 sm:p-5 rounded-2xl border text-left font-semibold text-sm sm:text-base flex items-center justify-between transition-all duration-300 ${btnStyle} ${!isAnswered && 'hover:-translate-y-0.5'}`}
                      >
                        <span>{option}</span>
                        {Icon}
                      </button>
                    );
                  })}
                </div>

                {/* Answer Feedback / Comment Drawer */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-700 dark:text-purple-300 text-sm italic mb-8 leading-relaxed"
                    >
                      {birthdayData.quiz[currentIdx].comment}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action button */}
                {isAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end"
                  >
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-transform"
                    >
                      <span>{currentIdx + 1 === birthdayData.quiz.length ? "Finish Quiz" : "Next Question"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

              </motion.div>
            )}

            {/* 3. Completed Screen */}
            {gameState === 'completed' && (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-6"
              >
                <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-amber-500/20">
                  <Award className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-2">
                  Quiz Completed! 🎉
                </h3>
                <p className="text-lg font-bold text-pink-500 mb-6">
                  You scored {score} out of {birthdayData.quiz.length}
                </p>

                {/* Custom feedback */}
                <div className="glass p-6 rounded-2xl max-w-md mx-auto mb-8 border-white/20">
                  <h4 className="text-lg font-black text-purple-600 dark:text-purple-400 mb-2">
                    {getResultFeedback().title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-650 dark:text-slate-300">
                    {getResultFeedback().text}
                  </p>
                </div>

                <button
                  onClick={startQuiz}
                  className="flex items-center gap-2 px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-bold shadow-lg shadow-purple-500/20 mx-auto hover:scale-105 active:scale-95 transition-transform"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Try Again</span>
                </button>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default FriendshipQuiz;
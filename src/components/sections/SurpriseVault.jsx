import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, KeyRound, Ticket, Sparkles } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';
import confetti from 'canvas-confetti';

const SurpriseVault = () => {
  const [passcode, setPasscode] = useState("");
  const [status, setStatus] = useState("locked"); // 'locked' | 'unlocking' | 'unlocked' | 'error'
  const [errorMsg, setErrorMsg] = useState("");

  const handleKeyPress = (num) => {
    if (status !== 'locked' && status !== 'error') return;
    setStatus('locked');
    setErrorMsg("");
    
    if (passcode.length < 4) {
      const newCode = passcode + num;
      setPasscode(newCode);
      
      // If code is complete, verify
      if (newCode.length === 4) {
        verifyPasscode(newCode);
      }
    }
  };

  const handleClear = () => {
    setPasscode("");
    setStatus("locked");
    setErrorMsg("");
  };

  const verifyPasscode = (code) => {
    if (code === birthdayData.vaultPasscode) {
      setStatus("unlocking");
      
      // Trigger a dramatic GSAP/Framer motion like opening sequence
      setTimeout(() => {
        setStatus("unlocked");
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 }
        });
      }, 2000);
    } else {
      setStatus("error");
      setErrorMsg("Incorrect decryption key. Please check the hint!");
      setTimeout(() => {
        setPasscode("");
        setStatus("locked");
        setErrorMsg("");
      }, 2000);
    }
  };

  return (
    <section id="vault" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-transparent">
      
      {/* Background Soft Glow */}
      <div className="absolute top-[20%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-amber-400/5 dark:bg-amber-900/5 blur-3xl -z-10" />

      <div className="max-w-4xl w-full mx-auto px-4 z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-amber-500 font-bold uppercase tracking-widest text-sm bg-amber-100/60 dark:bg-amber-950/30 px-4 py-1.5 rounded-full">
              Top Secret
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            The Surprise <span className="text-gradient bg-gradient-to-r from-amber-500 via-pink-500 to-purple-500">Vault</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Locked deep within this digital container are a set of lifetime friendship promises, secret notes, and a customizable gift ticket.
          </motion.p>
        </div>

        {/* Vault Frame */}
        <div className="w-full max-w-md relative min-h-[460px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            {status !== 'unlocked' ? (
              
              /* Keypad Panel */
              <motion.div
                key="keypad-vault"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                className="w-full glass rounded-3xl p-8 border-white/50 bg-white/40 dark:bg-[#1a1236]/40 shadow-2xl relative"
              >
                {/* Dial Lock HUD */}
                <div className="flex flex-col items-center mb-6">
                  <motion.div
                    animate={status === 'unlocking' ? { rotate: 360 } : {}}
                    transition={status === 'unlocking' ? { repeat: Infinity, duration: 1, ease: "linear" } : {}}
                    className={`w-20 h-20 rounded-full border-4 ${
                      status === 'error' ? 'border-rose-500 text-rose-500 bg-rose-500/10' :
                      status === 'unlocking' ? 'border-amber-400 text-amber-400 bg-amber-400/10' :
                      'border-purple-500 text-purple-500 bg-purple-500/10'
                    } flex items-center justify-center mb-4 shadow-lg`}
                  >
                    {status === 'unlocking' ? <KeyRound className="w-9 h-9" /> : <Lock className="w-9 h-9" />}
                  </motion.div>

                  <h3 className="font-sans font-bold text-lg text-slate-800 dark:text-white">
                    {status === 'unlocking' ? "Decrypting Vault..." : birthdayData.vault.unlockHeading}
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 max-w-xs text-center leading-normal">
                    {birthdayData.vault.hint}
                  </p>
                </div>

                {/* Display screens */}
                <div className="w-full flex justify-center gap-3 mb-6">
                  {[...Array(4)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-12 h-14 rounded-xl border flex items-center justify-center font-black text-xl shadow-inner ${
                        status === 'error' ? 'border-rose-400 bg-rose-500/5 text-rose-500' :
                        status === 'unlocking' ? 'border-amber-400 bg-amber-500/5 text-amber-500' :
                        'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/30 text-purple-600 dark:text-purple-400'
                      }`}
                    >
                      {passcode[i] ? "●" : ""}
                    </div>
                  ))}
                </div>

                {/* Error Banner */}
                <AnimatePresence>
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs font-bold text-rose-500 text-center mb-4"
                    >
                      {errorMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Keypad Grid */}
                <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                    <button
                      key={num}
                      onClick={() => handleKeyPress(num)}
                      className="h-12 w-full glass rounded-xl font-bold hover:bg-purple-500 hover:text-white dark:hover:bg-purple-500 hover:border-purple-500 transition-colors shadow-sm flex items-center justify-center text-sm"
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    onClick={handleClear}
                    className="h-12 w-full glass rounded-xl font-bold hover:bg-rose-500 hover:text-white dark:hover:bg-rose-500 hover:border-rose-500 transition-colors shadow-sm flex items-center justify-center text-xs text-rose-500 hover:text-white"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => handleKeyPress(0)}
                    className="h-12 w-full glass rounded-xl font-bold hover:bg-purple-500 hover:text-white dark:hover:bg-purple-500 hover:border-purple-500 transition-colors shadow-sm flex items-center justify-center text-sm"
                  >
                    0
                  </button>
                  <button
                    onClick={() => verifyPasscode(passcode)}
                    disabled={passcode.length < 4}
                    className="h-12 w-full glass rounded-xl font-bold bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white hover:border-amber-600 transition-colors shadow-sm flex items-center justify-center text-xs"
                  >
                    Enter
                  </button>
                </div>

              </motion.div>

            ) : (

              /* Unlocked Content Panel */
              <motion.div
                key="unlocked-vault"
                initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="w-full glass rounded-3xl p-6 sm:p-10 border-white/50 bg-white/40 dark:bg-[#1a1236]/40 shadow-2xl relative"
              >
                {/* Headline */}
                <div className="flex items-center gap-3 border-b border-slate-200/50 dark:border-white/10 pb-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-inner">
                    <Unlock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-lg text-slate-800 dark:text-white">
                      {birthdayData.vault.unlockedMessage}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Top Secret friendship archives decryped.
                    </p>
                  </div>
                </div>

                {/* Promises Scroll */}
                <div className="mb-6">
                  <h4 className="text-xs font-black text-purple-500 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>My Friendship Promises</span>
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-650 dark:text-slate-350 list-none pl-1">
                    {birthdayData.vault.promises.map((promise, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">✔</span>
                        <span>{promise}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Golden Friendship Ticket */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 p-6 text-white shadow-xl shadow-amber-500/10 mb-6 border border-amber-300/40">
                  <div className="absolute top-[-10%] right-[-5%] opacity-15"><Ticket className="w-36 h-36" /></div>
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-wider">
                        {birthdayData.vault.giftVoucher.title}
                      </span>
                      <span className="text-[10px] font-extrabold opacity-80 uppercase tracking-widest">
                        {birthdayData.vault.giftVoucher.sub}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed font-semibold">
                      {birthdayData.vault.giftVoucher.description}
                    </p>
                  </div>
                </div>

                {/* Secret Note */}
                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300 italic text-center leading-relaxed">
                  "{birthdayData.vault.secretNote}"
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default SurpriseVault;
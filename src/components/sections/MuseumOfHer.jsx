import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const FrameStyles = {
  gold: "border-[6px] border-yellow-600/80 shadow-[0_0_40px_rgba(202,138,4,0.4)] bg-[#1a1a1a]",
  glass: "border border-white/20 bg-white/5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
  floating: "border-2 border-[#222] shadow-[0_40px_80px_rgba(0,0,0,0.8)] bg-black",
  editorial: "border-[20px] border-[#0a0a0a] bg-[#0a0a0a] shadow-2xl",
  premium: "border outline outline-offset-8 outline-1 outline-white/20 border-white/10 bg-[#111] shadow-[0_0_50px_rgba(255,255,255,0.05)]"
};

const Exhibit = ({ item, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="relative min-h-[130vh] w-full flex flex-col items-center justify-center py-24 px-4 overflow-hidden">
      {/* Background soft spotlight */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full blur-[100px] opacity-10 pointer-events-none"
        style={{ background: index % 2 === 0 ? 'radial-gradient(circle, #facc15 0%, transparent 70%)' : 'radial-gradient(circle, #e11d48 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* The Frame */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 80, scale: 0.95 }}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
          whileHover={{ scale: 1.03 }}
          className={`relative group overflow-hidden w-full max-w-[400px] md:max-w-[500px] aspect-[4/5] ${FrameStyles[item.style]} transition-transform duration-700 ease-out`}
        >
          {/* Glass Reflection sweep */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 group-hover:translate-x-[150%] transition-all duration-[1.5s] -translate-x-[150%] skew-x-[30deg]" />
          
          <div className="w-full h-full overflow-hidden">
            <motion.img
              src={item.photo}
              alt={item.title}
              style={{ y: yImage }}
              className="w-full h-[120%] object-cover -mt-[10%] filter brightness-90 group-hover:brightness-110 transition-all duration-700"
            />
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        >
          <h3 className="text-3xl md:text-5xl font-light tracking-widest text-white/90 uppercase mb-6" style={{ fontFamily: "'Cinzel', serif" }}>
            {item.title}
          </h3>
          <p className="text-lg md:text-2xl text-white/50 font-light max-w-md mx-auto italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            "{item.description}"
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default function MuseumOfHer() {
  const introRef = useRef(null);
  const isIntroInView = useInView(introRef, { once: true });

  return (
    <section id="museum" className="relative w-full bg-[#030303] text-white selection:bg-yellow-500/30 overflow-hidden">
      
      {/* ── GLOBAL MUSEUM NOISE/TEXTURE ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay z-50" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />

      {/* ── INTRO ── */}
      <div ref={introRef} className="relative min-h-screen flex flex-col items-center justify-center py-32 px-4 border-b border-white/5">
        
        {/* Intro Spotlights */}
        <motion.div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[60vh] bg-gradient-to-b from-white/10 via-white/5 to-transparent blur-[80px] pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isIntroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center relative z-10"
        >
          <h2 className="text-xs md:text-sm tracking-[0.5em] text-yellow-500/70 uppercase mb-8 font-semibold">Exclusive Exhibition</h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-widest uppercase text-white drop-shadow-2xl" style={{ textShadow: '0 10px 40px rgba(255,255,255,0.1)' }}>
            The Museum<br />of Her
          </h1>
          <div className="w-[1px] h-32 bg-gradient-to-b from-yellow-500/50 to-transparent mx-auto mt-12 mb-12" />
          <p className="text-xl md:text-2xl text-white/40 italic font-light tracking-wide max-w-lg mx-auto">
            "A collection of moments that deserve to be admired."
          </p>
        </motion.div>
      </div>

      {/* ── EXHIBITS ── */}
      <div className="relative w-full pb-32">
        {birthdayData.museumExhibits.map((item, index) => (
          <Exhibit key={item.id} item={item} index={index} />
        ))}
      </div>

      {/* ── FINAL MASTERPIECE ── */}
      <div className="relative min-h-screen flex items-center justify-center py-40 px-4 overflow-hidden border-t border-white/5">
        {/* Grand Spotlight */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[150vw] h-[150vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-500/10 via-[#030303] to-[#030303] opacity-60" />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 2 }}
          className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center"
        >
          <h3 className="text-yellow-500/80 text-sm md:text-base tracking-[0.4em] uppercase mb-16">Today's Most Valuable Masterpiece</h3>
          
          <motion.div
            initial={{ scale: 0.9, filter: 'blur(20px)', opacity: 0 }}
            whileInView={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/20 drop-shadow-[0_0_50px_rgba(255,255,255,0.3)] mb-20"
          >
            {birthdayData.friendName}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.5, delay: 1 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-3xl text-white/60 font-light italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              "Because some people deserve more than a birthday wish."
            </p>
            <p className="text-2xl md:text-4xl text-white/90 font-medium tracking-wide">
              Some deserve to be celebrated.
            </p>
          </motion.div>
        </motion.div>
      </div>
      
    </section>
  );
}
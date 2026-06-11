import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const FloatingWord = ({ word, index, total }) => {
  const ref = useRef(null);
  
  // Create a scroll-linked animation for each word
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "center 40%"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.2]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
  const filter = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(10px)", "blur(0px)", "blur(10px)"]);

  // Alternate alignments
  const alignment = index % 2 === 0 ? 'text-left md:ml-[-20%]' : 'text-right md:mr-[-20%]';

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale, filter }}
      className={`w-full py-12 md:py-24 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
    >
      <h2 
        className={`text-5xl md:text-7xl lg:text-9xl font-light text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#E9D5FF] to-[#C084FC] ${alignment} drop-shadow-[0_0_30px_rgba(192,132,252,0.4)]`}
        style={{ fontFamily: "'Kalam', cursive" }}
      >
        {word}
      </h2>
    </motion.div>
  );
};

export default function DescribeYou() {
  return (
    <section className="relative w-full bg-[#0F0B1A] py-40 overflow-hidden">
      
      {/* ── Background Atmosphere ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#C084FC]/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] bg-[#FFD166]/5 blur-[150px] rounded-full mix-blend-screen" />
        
        {/* Subtle grid pattern fading out */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#E9D5FF 1px, transparent 1px), linear-gradient(90deg, #E9D5FF 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center mb-32"
        >
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#F9A8D4] mb-4">If I had to describe you</p>
          <div className="w-[1px] h-20 bg-gradient-to-b from-[#F9A8D4]/50 to-transparent mx-auto" />
        </motion.div>

        <div className="flex flex-col w-full relative">
          {/* Vertical connecting line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#E9D5FF]/10 to-transparent z-0 hidden md:block" />
          
          {birthdayData.describeYou.map((word, index) => (
            <div key={index} className="relative z-10">
              <FloatingWord word={word} index={index} total={birthdayData.describeYou.length} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
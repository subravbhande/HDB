import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const Polaroid = ({ item, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  // Random rotation between -5 and 5 degrees
  const rotation = index % 2 === 0 ? (index % 3 + 2) : -(index % 3 + 2);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: rotation } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, type: 'spring', bounce: 0.4 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
      className="relative bg-white p-4 pb-12 shadow-[0_10px_40px_-10px_rgba(244,63,94,0.3)] rounded-sm border border-rose-100 flex flex-col items-center max-w-[320px] m-4 cursor-pointer group"
    >
      {/* Tape piece */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-rose-50/60 backdrop-blur-md rotate-[-2deg] shadow-sm border border-rose-100/50 z-10" />
      
      <div className="overflow-hidden w-full aspect-[4/5] bg-rose-50 relative">
        <img 
          src={item.photo} 
          alt="Memory"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <p 
        className="absolute bottom-4 left-0 right-0 text-center w-full px-4 text-rose-900 text-xl md:text-2xl"
        style={{ fontFamily: "'Caveat', cursive" }}
      >
        {item.caption}
      </p>
    </motion.div>
  );
};

export default function PremiumGallery() {
  return (
    <section id="gallery" className="relative w-full py-32 overflow-hidden z-10">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full text-center mb-20 relative z-10"
      >
        <h2 className="text-xs tracking-[0.5em] uppercase text-rose-500 mb-6 font-medium">A Journey Through Time</h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-rose-900 tracking-widest uppercase">
          Moments of You
        </h1>
        <div className="w-[1px] h-24 bg-gradient-to-b from-rose-300 to-transparent mx-auto mt-12" />
      </motion.div>

      {/* Polaroid Grid */}
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-6 md:gap-12 relative z-10">
        {birthdayData.gallery.map((item, index) => (
          <Polaroid key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
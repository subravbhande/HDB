import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const EmotionalEnding = () => {
  const canvasRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);

  // Slideshow interval
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % birthdayData.endingSlideshow.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Float upward particles canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let particles = [];
    const maxParticles = 40;

    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const handleResize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    class StarParticle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 4 + 1.5;
        this.speedY = Math.random() * -1.2 - 0.4; // float up
        this.speedX = Math.random() * 0.4 - 0.2;
        this.color = Math.random() > 0.5 ? '#f472b6' : '#a855f7';
        this.alpha = Math.random() * 0.5 + 0.3;
        this.glow = Math.random() * 15 + 5;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        // Reset when moving off top
        if (this.y < -50) {
          this.y = canvas.height + 50;
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.glow;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new StarParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="ending" className="py-28 relative overflow-hidden bg-[#05020c] text-white min-h-screen flex flex-col justify-center items-center">
      
      {/* Star Field canvas floating upward */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      <div className="max-w-4xl w-full mx-auto px-4 z-20 flex flex-col items-center">
        
        {/* Memory Slideshow Container */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 mb-16 max-w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-[#05020c]/60 via-transparent to-transparent z-10" />
          
          <div className="w-full h-full relative">
            {birthdayData.endingSlideshow.map((imgUrl, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  idx === slideIdx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
                }`}
                style={{ transitionProperty: 'opacity, transform' }}
              >
                <img 
                  src={imgUrl} 
                  alt="Ending slideshow" 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1 text-[10px] font-bold tracking-widest text-white/70 uppercase">
            <Sparkles className="w-3 h-3 text-pink-400" />
            <span>Memories Forever</span>
          </div>
        </div>

        {/* Storytelling Text Sequence (Scroll Linked / Delayed) */}
        <div className="text-center space-y-12 max-w-2xl mb-24 px-2">
          
          <div className="space-y-4">
            <p className="text-slate-400 text-xs sm:text-sm uppercase tracking-widest font-black">
              A Final Message
            </p>
            <h3 className="text-xl sm:text-3xl font-bold leading-relaxed">
              "Thank you for every laugh, every memory, every conversation, and every moment."
            </h3>
          </div>

          <div className="h-0.5 w-16 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto opacity-50" />

          <div className="space-y-3">
            <p className="text-slate-350 text-base sm:text-lg italic">
              "No matter where life takes us..."
            </p>
            <h4 className="text-lg sm:text-2xl font-black text-pink-400">
              "You'll always be one of my favourite people."
            </h4>
          </div>

          <div className="pt-8">
            <h2 className="text-5xl sm:text-7xl font-black tracking-tight text-gradient bg-gradient-to-r from-pink-400 via-purple-400 to-amber-300 mb-4 scale-up-glow">
              Happy Birthday ❤️
            </h2>
            <p className="text-base sm:text-xl font-bold tracking-widest uppercase text-purple-300">
              Best Friends Forever.
            </p>
          </div>

        </div>

        {/* Glowing Signature Section */}
        <div className="w-full max-w-sm glass p-8 rounded-3xl border-white/10 text-center relative overflow-hidden group bg-white/5">
          {/* Subtle neon glowing light outline */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl opacity-20 blur group-hover:opacity-40 transition-opacity -z-10" />
          
          <div className="relative z-10 flex flex-col items-center">
            <motion.div 
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-10 h-10 rounded-full bg-pink-500/20 text-pink-500 flex items-center justify-center mb-4 shadow-inner"
            >
              <Heart className="w-5 h-5 fill-current animate-pulse" />
            </motion.div>

            <span className="font-handwritten text-2xl sm:text-3xl text-pink-300 leading-normal block">
              With Love,
            </span>
            <span className="font-handwritten text-3xl sm:text-4xl text-white font-extrabold block mt-2">
              Your Best Friend
            </span>
            
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-6 font-bold">
              Created Especially For You
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EmotionalEnding;
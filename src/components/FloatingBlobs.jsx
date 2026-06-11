
const FloatingBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20 bg-slate-50 dark:bg-[#070414] transition-colors duration-700">
      {/* Aurora Light 1 (Lavender/Pinkish) */}
      <div 
        className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-purple-200/40 via-pink-200/30 to-transparent dark:from-purple-900/15 dark:via-pink-900/10 dark:to-transparent blur-3xl animate-aurora-1"
      />

      {/* Aurora Light 2 (Sky Blue) */}
      <div 
        className="absolute bottom-[-10%] right-[-15%] w-[65vw] h-[65vw] rounded-full bg-gradient-to-tr from-sky-200/40 via-indigo-100/20 to-transparent dark:from-sky-900/15 dark:via-indigo-900/10 dark:to-transparent blur-3xl animate-aurora-2"
      />

      {/* Aurora Light 3 (Soft Peach/Gold) */}
      <div 
        className="absolute top-[30%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-amber-100/30 via-rose-100/20 to-transparent dark:from-amber-900/10 dark:via-rose-900/8 dark:to-transparent blur-3xl animate-aurora-3"
      />

      {/* Subtle overlay grid/stars texture for depth */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />
    </div>
  );
};

export default FloatingBlobs;
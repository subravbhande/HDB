import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Play, Pause, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const categories = ["All", "Best Memories", "Fun Moments", "College Days", "Celebrations", "Random Chaos"];

const MemoryGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Compute filtered photos directly based on selectedCategory
  const filteredPhotos = selectedCategory === "All" 
    ? birthdayData.gallery 
    : birthdayData.gallery.filter(photo => photo.category === selectedCategory);
  
  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Slideshow Logic
  useEffect(() => {
    let interval;
    if (isPlaying && lightboxIndex !== null) {
      interval = setInterval(() => {
        setLightboxIndex((prevIndex) => (prevIndex + 1) % filteredPhotos.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, lightboxIndex, filteredPhotos]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsPlaying(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsPlaying(false);
    if (isFullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => (prevIndex + 1) % filteredPhotos.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => (prevIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    const lightboxEl = document.getElementById('lightbox-container');
    if (!lightboxEl) return;

    if (!document.fullscreenElement) {
      lightboxEl.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(err => console.error(err));
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(err => console.error(err));
    }
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') setLightboxIndex((prevIndex) => (prevIndex + 1) % filteredPhotos.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prevIndex) => (prevIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setIsPlaying(false);
        if (isFullscreen && document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos, isFullscreen]);

  return (
    <section id="gallery" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-purple-500 font-bold uppercase tracking-widest text-sm bg-purple-100/50 dark:bg-purple-950/30 px-4 py-1.5 rounded-full">
              Snapshots of Us
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Memory <span className="text-gradient">Gallery</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >
            A collection of our absolute favorite memories. Filter by category, click to open the luxury slideshow viewer, and relive the magic.
          </motion.p>
        </div>

        {/* Categories Bar */}
        <div className="flex justify-center flex-wrap gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide border transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-purple-500 border-purple-500 text-white shadow-lg shadow-purple-500/20 scale-105'
                  : 'bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:border-purple-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid (Masonry Vibe) */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => openLightbox(index)}
                className="relative group h-80 rounded-3xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-white/5 cursor-pointer bg-slate-100 dark:bg-slate-900"
              >
                {/* Photo */}
                <img
                  src={photo.photo}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Glass Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="glass p-4 rounded-2xl border-white/20 backdrop-blur-md">
                    <span className="text-[10px] font-black text-pink-400 uppercase tracking-widest block mb-1">
                      {photo.category}
                    </span>
                    <h4 className="text-white text-base font-bold mb-1">
                      {photo.title}
                    </h4>
                    <p className="text-white/80 text-xs leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                </div>

                {/* Mini expand button */}
                <div className="absolute top-4 right-4 bg-white/20 dark:bg-black/20 border border-white/20 backdrop-blur-md text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Slideshow Viewer Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="lightbox-container"
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[999] flex flex-col justify-between p-4 md:p-8"
              onClick={closeLightbox}
            >
              
              {/* Header Controls */}
              <div className="flex justify-between items-center w-full z-10" onClick={e => e.stopPropagation()}>
                <span className="text-white/70 font-semibold text-sm">
                  {lightboxIndex + 1} / {filteredPhotos.length} — {filteredPhotos[lightboxIndex].category}
                </span>

                <div className="flex items-center gap-3">
                  {/* Play/Pause Slideshow */}
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                    title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  
                  {/* Fullscreen */}
                  <button
                    onClick={toggleFullscreen}
                    className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>

                  {/* Close */}
                  <button
                    onClick={closeLightbox}
                    className="p-3 bg-pink-500/80 hover:bg-pink-600 text-white rounded-full transition-colors"
                    title="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Photo Slide Area */}
              <div className="relative flex items-center justify-center flex-grow py-4">
                
                {/* Left Arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-0 md:left-4 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 z-10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Image */}
                <div 
                  className="max-w-full max-h-[70vh] md:max-h-[75vh] flex flex-col justify-center items-center relative"
                  onClick={e => e.stopPropagation()}
                >
                  <motion.img
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    src={filteredPhotos[lightboxIndex].photo}
                    alt={filteredPhotos[lightboxIndex].title}
                    className="max-w-full max-h-[70vh] md:max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                  />
                </div>

                {/* Right Arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-0 md:right-4 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 z-10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

              </div>

              {/* Details Overlay (Bottom) */}
              <div className="w-full flex justify-center z-10" onClick={e => e.stopPropagation()}>
                <div className="glass p-5 rounded-2xl max-w-2xl w-full text-center border-white/10">
                  <h3 className="text-xl font-bold text-white mb-1.5">
                    {filteredPhotos[lightboxIndex].title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {filteredPhotos[lightboxIndex].description}
                  </p>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default MemoryGallery;
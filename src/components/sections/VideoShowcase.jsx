import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Film, Clock, X, Volume2, VolumeX } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const VideoCard = ({ video, index, onPlay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      onClick={() => onPlay(video)}
      className="glass rounded-3xl overflow-hidden border border-white/30 dark:border-white/5 bg-white/40 dark:bg-[#1a1236]/30 shadow-xl group cursor-pointer flex flex-col justify-between"
    >
      {/* Thumbnail Frame */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center" />
        
        {/* Pulsing Play Button */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-16 h-16 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-lg group-hover:bg-pink-600 transition-colors z-10"
        >
          <Play className="w-6 h-6 fill-current ml-1" />
        </motion.div>

        {/* Video Duration */}
        <span className="absolute bottom-4 right-4 px-2.5 py-1 text-xs font-bold text-white bg-black/60 backdrop-blur-md rounded-full flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {video.duration}
        </span>
      </div>

      {/* Details */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs font-bold text-purple-500 dark:text-purple-400 mb-2.5 uppercase tracking-wider">
          <Film className="w-3.5 h-3.5" />
          <span>Surprise Reel</span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
          {video.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {video.desc}
        </p>
      </div>
    </motion.div>
  );
};

const VideoShowcase = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section id="videos" className="py-24 relative overflow-hidden">
      
      {/* Soft Glow */}
      <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-purple-400/5 dark:bg-purple-950/10 blur-3xl -z-10" />

      <div className="max-w-6xl w-full mx-auto px-4 z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm bg-pink-100/50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full">
              Moving Memories
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Video <span className="text-gradient">Memory Section</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Because photos sometimes aren't enough to capture our chaotic laughs, dancing routines, and weird moments. Play the video clips below!
          </motion.p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {birthdayData.videos.map((video, idx) => (
            <VideoCard key={video.id} video={video} index={idx} onPlay={setActiveVideo} />
          ))}
        </div>

        {/* Cinematic Video Player Overlay */}
        <AnimatePresence>
          {activeVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[9999] flex flex-col justify-center items-center p-4 md:p-8"
              onClick={() => setActiveVideo(null)}
            >
              
              {/* Modal Container */}
              <div 
                className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between"
                onClick={e => e.stopPropagation()}
              >
                
                {/* Header controls */}
                <div className="flex justify-between items-center p-5 bg-slate-950/80 border-b border-white/5">
                  <h4 className="text-white font-bold tracking-wide truncate pr-4">
                    {activeVideo.title}
                  </h4>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
                      title={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="p-2.5 bg-pink-500/80 hover:bg-pink-600 text-white rounded-full transition-colors"
                      title="Close Player"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Video Tag */}
                <div className="relative aspect-video w-full bg-black flex items-center justify-center">
                  <video
                    src={activeVideo.videoUrl}
                    autoPlay
                    controls
                    muted={isMuted}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Footer description */}
                <div className="p-6 bg-slate-950/85 text-slate-350 text-xs sm:text-sm">
                  {activeVideo.desc}
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default VideoShowcase;
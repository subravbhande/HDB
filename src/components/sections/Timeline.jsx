import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Camera, Music, Heart, Utensils, Award, MessageCircle } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const getIcon = (type) => {
  switch (type) {
    case 'meet': return Coffee;
    case 'trip': return Camera;
    case 'talk': return Music;
    case 'cook': return Utensils;
    case 'heart': return Heart;
    default: return Award;
  }
};

const TimelineCard = ({ event, index }) => {
  const [activeTab, setActiveTab] = useState('story'); // 'story' | 'funny' | 'special'
  /* eslint-disable react-hooks/static-components */
  const Icon = getIcon(event.iconType);
  /* eslint-enable react-hooks/static-components */
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
      className={`relative flex items-center justify-between md:justify-normal mb-16 last:mb-0 ${
        isEven ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      {/* Timeline Circle Node */}
      <div className="absolute left-4 md:left-1/2 w-14 h-14 rounded-full border-4 border-pink-100 dark:border-purple-900 bg-white dark:bg-[#1a1236] shadow-xl transform -translate-x-1/2 flex items-center justify-center z-10 transition-colors">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white"
        >
          <Icon className="w-5 h-5" />
        </motion.div>
      </div>

      {/* Content Container */}
      <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
        
        {/* Memory Glass Card */}
        <div className="glass rounded-3xl overflow-hidden border border-white/20 dark:border-white/5 shadow-2xl transition-all duration-300 hover:shadow-glow-pink hover:-translate-y-2 group">
          
          {/* Photo Frame */}
          <div className="relative h-48 overflow-hidden">
            <img 
              src={event.photo} 
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-950/20 to-transparent" />
            <span className="absolute top-4 right-4 px-3 py-1 text-xs font-bold text-white bg-purple-500/70 backdrop-blur-md rounded-full tracking-wider uppercase">
              {event.date}
            </span>
            <h3 className="absolute bottom-4 left-6 text-xl font-bold text-white tracking-wide">
              {event.title}
            </h3>
          </div>

          {/* Interactive Card Body */}
          <div className="p-6 relative">
            
            {/* Tabs Selector */}
            <div className="flex gap-2 mb-4 border-b border-slate-200/50 dark:border-white/10 pb-2.5 text-xs">
              <button 
                onClick={() => setActiveTab('story')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  activeTab === 'story' 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5'
                }`}
              >
                Our Story
              </button>
              <button 
                onClick={() => setActiveTab('funny')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  activeTab === 'funny' 
                  ? 'bg-pink-500 text-white shadow-md' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5'
                }`}
              >
                Funny Moment
              </button>
              <button 
                onClick={() => setActiveTab('special')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  activeTab === 'special' 
                  ? 'bg-amber-500 text-white shadow-md' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5'
                }`}
              >
                Special Memory
              </button>
            </div>

            {/* Dynamic Content Panel */}
            <div className="min-h-[100px] flex items-center">
              {activeTab === 'story' && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed"
                >
                  {event.description}
                </motion.p>
              )}
              {activeTab === 'funny' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex items-start gap-3 p-3 bg-pink-50/40 dark:bg-pink-950/10 rounded-2xl border border-pink-100/50 dark:border-pink-900/10 text-pink-600 dark:text-pink-300"
                >
                  <MessageCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm italic leading-relaxed">
                    "{event.funnyMoment}"
                  </p>
                </motion.div>
              )}
              {activeTab === 'special' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex items-start gap-3 p-3 bg-amber-50/40 dark:bg-amber-950/10 rounded-2xl border border-amber-100/50 dark:border-amber-900/10 text-amber-600 dark:text-amber-300"
                >
                  <Heart className="w-5 h-5 flex-shrink-0 mt-0.5 fill-current" />
                  <p className="text-sm leading-relaxed">
                    {event.specialMemory}
                  </p>
                </motion.div>
              )}
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
};

const Timeline = () => {
  return (
    <section id="timeline" className="py-24 relative overflow-hidden">
      
      {/* Background soft glow */}
      <div className="absolute top-[20%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-pink-400/10 dark:bg-purple-950/10 blur-3xl" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-purple-400/10 dark:bg-pink-950/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm bg-pink-100/50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full">
              Our Journey
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Friendship Journey <span className="text-gradient">Timeline</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >
            A stroll down memory lane. Tap through each card to discover stories, inside jokes, and special moments that shaped our friendship.
          </motion.p>
        </div>

        {/* Timeline Grid */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-amber-400 transform md:-translate-x-1/2 rounded-full opacity-60" />

          {/* Render cards */}
          {birthdayData.timeline.map((event, index) => (
            <TimelineCard key={event.id} event={event} index={index} />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Timeline;
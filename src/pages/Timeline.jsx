
import { motion } from 'framer-motion';
import { Coffee, Heart, Music, Camera, Star } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const timelineEvents = [
  {
    id: 1,
    date: 'The Beginning',
    title: 'How We Met',
    description: 'The day two awkward strangers decided they were better off being awkward together.',
    icon: Coffee,
    color: 'text-orange-500',
    bgColor: 'bg-orange-100'
  },
  {
    id: 2,
    date: 'First Core Memory',
    title: 'That One Crazy Trip',
    description: 'We got lost, laughed until we cried, and survived on snacks. Best day ever.',
    icon: Camera,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100'
  },
  {
    id: 3,
    date: 'Through Thick & Thin',
    title: 'Late Night Talks',
    description: '3 AM phone calls, talking about dreams, fears, and everything in between.',
    icon: Music,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100'
  },
  {
    id: 4,
    date: 'Recent Adventure',
    title: 'Celebrating Together',
    description: 'Another year older, but definitely not any wiser when we are together.',
    icon: Star,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-100'
  },
  {
    id: 5,
    date: 'The Future',
    title: 'Many More to Come',
    description: 'I cannot wait to see what adventures await us next.',
    icon: Heart,
    color: 'text-pink-500',
    bgColor: 'bg-pink-100'
  }
];

const Timeline = () => {
  return (
    <PageTransition className="py-20 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black mb-4 text-slate-800">Our Friendship <span className="text-primary-500">Timeline</span></h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">A walk down memory lane, highlighting some of our best moments together.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-primary-200 transform md:-translate-x-1/2 rounded-full" />

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal mb-12 ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                {/* Timeline Dot & Icon */}
                <div className="absolute left-4 md:left-1/2 w-12 h-12 rounded-full border-4 border-white bg-white shadow-lg transform -translate-x-1/2 flex items-center justify-center z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${event.bgColor}`}>
                    <Icon className={`w-5 h-5 ${event.color}`} />
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${
                  isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.03, rotate: isEven ? -1 : 1 }}
                    className="glass rounded-2xl p-6 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative z-10">
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                        {event.date}
                      </span>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">{event.title}</h3>
                      <p className="text-slate-600 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
};

export default Timeline;
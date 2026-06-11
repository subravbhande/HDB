import { Heart } from 'lucide-react';
import { birthdayData } from '../config/birthdayData';

const Footer = () => {
  return (
    <footer className="w-full py-8 text-center bg-white/40 dark:bg-[#070414]/40 backdrop-blur-md border-t border-slate-200/40 dark:border-white/5 mt-auto relative z-10 transition-colors duration-500">
      <div className="flex flex-col items-center justify-center space-y-2">
        <p className="text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2 text-sm sm:text-base">
          Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" /> for {birthdayData.friendName}, the best friend ever.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;
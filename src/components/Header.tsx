import { motion } from 'motion/react';
import Logo from './Logo';

export default function Header({ onRegisterClick }: { onRegisterClick: () => void, onLoginClick?: () => void }) {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-teal-50 shadow-sm"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo size="md" />
        
        <nav className="hidden md:flex items-center gap-8 text-teal-950 font-black text-sm">
          <a href="#how-it-works" className="hover:text-teal-600 transition-colors">كيفاش تخدم الحكاية؟</a>
          <a href="#benefits" className="hover:text-teal-600 transition-colors">شكون الرابح؟</a>
          <a href="#contact" className="hover:text-teal-600 transition-colors">تواصل معانا</a>
        </nav>

        <div className="flex items-center gap-2">
          <button 
            onClick={onRegisterClick}
            className="bg-teal-600 hover:bg-teal-700 text-white font-black py-2.5 px-6 rounded-full transition-all transform hover:scale-105 shadow-md shadow-teal-200 text-sm cursor-pointer"
          >
            بادر وقيّد معانا
          </button>
        </div>
      </div>
    </motion.header>
  );
}

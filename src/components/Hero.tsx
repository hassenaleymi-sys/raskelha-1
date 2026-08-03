import { motion } from 'motion/react';
import { Recycle, Sparkles } from 'lucide-react';

export default function Hero({ onRegisterClick }: { onRegisterClick: () => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-cyan-50/35 to-amber-50 pt-20 pb-32" dir="rtl">
      {/* Decorative Blur Background Circles */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[30rem] h-[30rem] bg-amber-200/30 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-teal-100 text-teal-850 font-extrabold mb-8 text-xs sm:text-sm"
        >
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>المنصة التونسية الأولى لتثمين النفايات المنزلية 🌿</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black text-teal-950 mb-6 leading-tight"
          style={{ fontFamily: 'Cairo, sans-serif' }}
        >
          <span className="text-teal-600">ابدأ افرز النفايات في دارك وبدلها بمكافآت قيّمة! ♻️</span>
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto mb-10"
        >
          {/* YouTube Video Embed */}
          <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-slate-950 border-4 border-white shadow-2xl group">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/J_cYnjBx_D0"
              title="Raskelha Video Explanation"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={onRegisterClick}
            className="flex items-center justify-center gap-2.5 bg-teal-600 hover:bg-teal-700 text-white font-black text-lg py-4 px-12 rounded-full w-full sm:w-auto transition-all shadow-xl shadow-teal-200 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
          >
            <Recycle className="w-6 h-6 animate-spin-slow" />
            ابدأ افرز وقيّد معانا توة
          </button>
        </motion.div>
      </div>
    </section>
  );
}

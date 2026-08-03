import { useState } from 'react';
import { ArrowRight, User, Truck, Store, X, Info, Phone, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

export default function RoleSelection({ onSelect, onBack }: { onSelect: (role: 'citizen' | 'barbach' | 'shop') => void, onBack: () => void }) {
  const [devRole, setDevRole] = useState<'barbach' | 'shop' | null>(null);

  const handleRoleSelect = (role: 'citizen' | 'barbach' | 'shop') => {
    if (role === 'citizen') {
      onSelect('citizen');
    } else {
      setDevRole(role);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-slate-50 max-w-md mx-auto shadow-2xl relative overflow-hidden sm:border-x sm:border-slate-200" dir="rtl">
      <header className="bg-teal-600 text-white p-4 flex items-center justify-between shadow-md shrink-0">
        <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors active:scale-95">
          <ArrowRight className="w-6 h-6" />
        </button>
        <Logo size="sm" showText={true} />
        <div className="w-10"></div>
      </header>
      
      <main className="flex-1 overflow-y-auto p-6 flex flex-col justify-center gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-2">
          <h2 className="text-3xl font-bold text-teal-950 mb-1" style={{ fontFamily: 'Cairo, sans-serif' }}>شكونك؟</h2>
          <p className="text-slate-500 text-sm font-semibold">اختار نوع الحساب اللي تحب تدخل بيه</p>
        </motion.div>
        
        <motion.button 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }}
          onClick={() => handleRoleSelect('citizen')} 
          className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:border-teal-500 hover:ring-2 hover:ring-teal-200 transition-all active:scale-95 text-right cursor-pointer"
        >
          <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center shrink-0">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-0.5">مواطن</h3>
            <p className="text-xs text-slate-500 font-semibold">نحب نبدل فضلة داري بكوبونات وهدايا</p>
          </div>
        </motion.button>

        <motion.button 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2 }}
          onClick={() => handleRoleSelect('barbach')} 
          className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:border-amber-500 hover:ring-2 hover:ring-amber-200 transition-all active:scale-95 text-right cursor-pointer"
        >
          <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center shrink-0">
            <Truck className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-0.5">برباش (عامل جمع)</h3>
            <p className="text-xs text-slate-500 font-semibold">نحب نلم النفايات من عند المواطنين</p>
          </div>
        </motion.button>

        <motion.button 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3 }}
          onClick={() => handleRoleSelect('shop')} 
          className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:border-teal-500 hover:ring-2 hover:ring-teal-200 transition-all active:scale-95 text-right cursor-pointer"
        >
          <div className="w-16 h-16 bg-teal-50 text-teal-700 rounded-2xl flex items-center justify-center shrink-0">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-0.5">محل تجاري / متجر</h3>
            <p className="text-xs text-slate-500 font-semibold">نحب نعرض منتجاتي وكوبوناتي للمواطنين</p>
          </div>
        </motion.button>
      </main>

      {/* Modern bottom sheet/modal informing the user that this role is being rebuilt */}
      <AnimatePresence>
        {devRole && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end justify-center">
            <div className="absolute inset-0" onClick={() => setDevRole(null)} />
            
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-[2.5rem] shadow-2xl relative z-10 p-6 space-y-6 border-t border-slate-100 text-right"
              dir="rtl"
            >
              <div className="flex justify-center -mt-2 mb-2">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
              </div>

              <button 
                onClick={() => setDevRole(null)}
                className="absolute top-5 left-5 bg-slate-100 hover:bg-slate-200 p-2.5 rounded-full text-slate-500 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center pt-2 space-y-3">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm bg-teal-50 border border-teal-200 text-teal-600">
                  {devRole === 'barbach' ? <Truck className="w-8 h-8" /> : <Store className="w-8 h-8" />}
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3">
                {devRole === 'barbach' ? (
                  <p className="text-slate-500 text-xs font-semibold text-center leading-relaxed">
                    إذا تحب تسجل كبرباش معتمد وتخدم وتلم النفايات معنا، اتصل مباشرة بالإدارة وباش نعملولك الحساب في دقيقة! 🚀
                  </p>
                ) : (
                  <p className="text-slate-500 text-xs font-semibold text-center leading-relaxed">
                    إذا تحب تسجل متجرك وتعرض كوبوناتك للمواطنين توا، اتصل مباشرة بالإدارة وباش نعملولك الحساب في دقيقة! 🚀
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <div className="pt-1">
                  <a
                    href="tel:+21656189286"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 rounded-2xl text-sm transition-all active:scale-[0.98] shadow-lg shadow-teal-100 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Phone className="w-5 h-5" />
                    <span>اتصل بالإدارة</span>
                  </a>
                </div>

                <div className="text-center py-2 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold">
                    {devRole === 'barbach' ? 'عندك حساب برباش بالفعل؟' : 'عندك حساب متجر بالفعل؟'}{' '}
                    <button 
                      onClick={() => {
                        onSelect(devRole);
                        setDevRole(null);
                      }}
                      className="text-teal-600 font-extrabold hover:underline cursor-pointer"
                    >
                      سجل دخول بكود ومودباس من هنا
                    </button>
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setDevRole(null)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 rounded-2xl text-sm transition-all active:scale-[0.98] shadow-lg shadow-teal-100 cursor-pointer"
                >
                  فهمت، شكراً!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

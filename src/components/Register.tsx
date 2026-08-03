import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

type Role = 'citizen' | 'barbach' | 'shop';

export default function Register({ 
  role, 
  onBack, 
  onGoToLogin,
  onGoogleAuth
}: { 
  role: Role, 
  onBack: () => void, 
  onGoToLogin: () => void,
  onGoogleAuth: () => void
}) {
  const roleName = role === 'citizen' ? 'حساب مواطن' : role === 'shop' ? 'حساب محل تجاري' : 'حساب برباش';

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-slate-50 max-w-md mx-auto shadow-2xl relative overflow-hidden sm:border-x sm:border-slate-200" dir="rtl">
      <header className="bg-emerald-600 text-white p-4 flex items-center justify-between shadow-md shrink-0">
        <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors active:scale-95">
          <ArrowRight className="w-6 h-6" />
        </button>
        <Logo size="sm" showText={true} />
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-emerald-950 mb-2">إنشاء حساب جديد</h2>
            <p className="text-sm text-slate-500">{roleName}</p>
          </div>

          <div className="flex flex-col items-center py-6">
            <button
              type="button"
              onClick={onGoogleAuth}
              className="w-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-[1.5rem] py-4 px-6 flex items-center justify-center gap-3 transition-all duration-300 shadow-md active:scale-98 cursor-pointer font-bold text-slate-700 text-sm"
              title="Google"
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>إنشاء حساب باستخدام حساب Google</span>
            </button>
          </div>

          <div className="mt-6 text-center border-t border-slate-100 pt-5">
            <p className="text-xs text-slate-500">
              عندك حساب بالفعل؟{' '}
              <button 
                onClick={onGoToLogin}
                className="text-emerald-600 font-bold hover:underline"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

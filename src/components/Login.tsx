import React, { useState } from 'react';
import { ArrowRight, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

type Role = 'citizen' | 'barbach' | 'shop';

export default function Login({ 
  role, 
  onBack, 
  onGoToRegister,
  onGoogleAuth,
  onEmailLogin
}: { 
  role: Role, 
  onBack: () => void, 
  onGoToRegister: () => void,
  onGoogleAuth: () => void,
  onEmailLogin: (email: string, pass: string) => Promise<string | null>
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginMethod, setLoginMethod] = useState<'password' | 'google'>(role === 'citizen' ? 'google' : 'password');

  const roleName = 
    role === 'citizen' ? 'حساب مواطن' : 
    role === 'shop' ? 'حساب محل تجاري' : 
    'حساب برباش معتمد';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('الرجاء تعبئة جميع الحقول المطلوبة.');
      return;
    }

    setIsLoading(true);
    try {
      const err = await onEmailLogin(email, password);
      if (err) {
        setError(err);
      }
    } catch (ex: any) {
      setError(ex.message || 'حدث خطأ غير متوقع.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-slate-50 max-w-md mx-auto shadow-2xl relative overflow-hidden sm:border-x sm:border-slate-200" dir="rtl">
      <header className="bg-emerald-600 text-white p-4 flex items-center justify-between shadow-md shrink-0">
        <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors active:scale-95 cursor-pointer">
          <ArrowRight className="w-6 h-6" />
        </button>
        <Logo size="sm" showText={true} />
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 space-y-5"
        >
          <div className="text-center">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight" style={{ fontFamily: 'Cairo, sans-serif' }}>تسجيل الدخول</h2>
            <p className="text-xs text-slate-500 font-bold mt-1">{roleName}</p>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-2xl text-xs font-bold leading-relaxed text-right">
              ⚠️ {error}
            </div>
          )}

          {/* Toggle login methods for citizens */}
          {role === 'citizen' && (
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl">
              <button 
                type="button"
                onClick={() => setLoginMethod('google')}
                className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${loginMethod === 'google' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
              >
                حساب Google
              </button>
              <button 
                type="button"
                onClick={() => setLoginMethod('password')}
                className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${loginMethod === 'password' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
              >
                بريد ومودباس
              </button>
            </div>
          )}

          {loginMethod === 'password' ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold">
              <div className="space-y-1.5">
                <label className="text-slate-600">البريد الإلكتروني / اسم المستخدم:</label>
                <div className="relative">
                  <input 
                    type="email" 
                    required
                    placeholder="example@raskelha.tn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 pr-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-300 font-mono text-left text-sm"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-600">كلمة المرور (المودباس):</label>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 pr-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-300 font-mono text-left text-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl transition-all shadow-md active:scale-98 text-center cursor-pointer text-sm"
              >
                {isLoading ? 'جاري التحقق...' : 'دخول'}
              </button>

              {role === 'citizen' && (
                <div className="text-center pt-2">
                  <button 
                    type="button"
                    onClick={() => setLoginMethod('google')}
                    className="text-emerald-600 hover:underline cursor-pointer"
                  >
                    أو الدخول السريع بحساب Google
                  </button>
                </div>
              )}
            </form>
          ) : (
            <div className="flex flex-col items-center py-4">
              <button
                type="button"
                onClick={onGoogleAuth}
                className="w-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-[1.5rem] py-4 px-6 flex items-center justify-center gap-3 transition-all duration-300 shadow-md active:scale-98 cursor-pointer font-bold text-slate-700 text-sm"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>تسجيل الدخول باستخدام حساب Google</span>
              </button>
            </div>
          )}

          {role === 'citizen' && (
            <div className="mt-4 text-center border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">
                ما عندكش حساب؟{' '}
                <button 
                  onClick={onGoToRegister}
                  className="text-emerald-600 font-black hover:underline cursor-pointer"
                >
                  تسجيل حساب جديد
                </button>
              </p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}

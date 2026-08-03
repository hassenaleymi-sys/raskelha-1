import { ReactNode } from 'react';
import { Home, User, Gift, Truck } from 'lucide-react';
import Logo from './Logo';

export default function MobileLayout({ 
  children, 
  activeTab, 
  onTabChange
}: { 
  children: ReactNode; 
  activeTab: string; 
  onTabChange: (tab: string) => void;
  role?: string;
}) {
  return (
    <div className="flex flex-col h-[100dvh] w-full bg-slate-50 max-w-md mx-auto shadow-2xl relative overflow-hidden sm:border-x sm:border-slate-200" dir="rtl">
      {/* Top Bar */}
      <header className="bg-teal-600 text-white p-4 flex items-center justify-between shadow-md z-10 shrink-0">
        <button 
          onClick={() => onTabChange('profile')}
          className="p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
        >
          <User className="w-6 h-6" />
        </button>
        
        <div className="absolute left-1/2 -translate-x-1/2">
          <Logo size="sm" showText={true} textColorClass="text-white" />
        </div>

        {/* Placeholder for left side to keep logo centered */}
        <div className="w-9" /> 
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 pb-24">
        {children}
      </main>

      {/* Bottom Bar */}
      <nav className="absolute bottom-0 w-full bg-white border-t border-slate-200 flex justify-around p-3 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-5 shrink-0">
        <button 
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'home' ? 'text-teal-600' : 'text-slate-400'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs font-semibold">الرئيسية</span>
        </button>
        
        <button 
          onClick={() => onTabChange('track')}
          className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'track' ? 'text-teal-600' : 'text-slate-400'}`}
        >
          <Truck className="w-6 h-6" />
          <span className="text-xs font-semibold">تتبع الطلب</span>
        </button>

        <button 
          onClick={() => onTabChange('gifts')}
          className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'gifts' ? 'text-teal-600' : 'text-slate-400'}`}
        >
          <Gift className="w-6 h-6" />
          <span className="text-xs font-semibold">كادوات</span>
        </button>
      </nav>
    </div>
  );
}

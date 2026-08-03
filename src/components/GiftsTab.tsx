import React, { useState } from 'react';
import { Check, X, HelpCircle, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ShopProduct {
  id: string;
  shopName: string;
  title: string;
  discount: string;
  couponCode: string;
  totalCoupons: number;
  points: number;
  subtitle?: string;
}

interface CouponBrand {
  id: string;
  name: string;
  arabicName: string;
  logoType: 'papajohns' | 'monoprix' | 'baguette' | 'chilis' | 'custom';
  bgColor: string;
  textColor: string;
  title: string;
  points: number;
  redeemedCount: number;
  statusText: string;
  howToUse: string;
  conditions: string[];
  couponCode: string;
}

const defaultBrands: CouponBrand[] = [
  {
    id: 'b1',
    name: "Papa John's",
    arabicName: "Papa John's",
    logoType: 'papajohns',
    bgColor: 'bg-[#0f4c3a]',
    textColor: 'text-white',
    title: 'كوبون تخفيض 8 دينارات',
    points: 150, // Cost optimized for our app's typical user points
    redeemedCount: 1205,
    statusText: 'متوفر',
    howToUse: 'كوبون تخفيض بقيمة 8 دينارات تنجم تستعملو كي تمشي تاخذ أي وجبة من محلات Papa John\'s (ما تنجمش تعمل بيه livraison). الكوبون في شكل كود QR توريه في المطعم كي تجي تخلص بش تتمتع بالتخفيض. عرض صالح في الحاجات إلي مافيهموش Promotion، وتنجم تستعمل كان كوبون واحد على كل commande.',
    conditions: ['في المتجر فقط', 'كي تشري بـ 30TND على الأقل'],
    couponCode: 'PAPA8DT'
  },
  {
    id: 'b2',
    name: 'Monoprix',
    arabicName: 'Monoprix',
    logoType: 'monoprix',
    bgColor: 'bg-white',
    textColor: 'text-red-600',
    title: 'كوبون تخفيض بقيمة 15 دينار',
    points: 250,
    redeemedCount: 840,
    statusText: 'متوفر',
    howToUse: 'كوبون شراء صالح في جميع فروع Monoprix تونس. يمكن استعماله عند الدفع في صندوق المغازة عند اقتناء المواد الغذائية والمنزلية المختلفة. لا يمكن استبدال الكوبون نقداً.',
    conditions: ['في جميع الفروع', 'عند الدفع في الصندوق'],
    couponCode: 'MONO15DT'
  },
  {
    id: 'b3',
    name: 'Baguette & Co',
    arabicName: 'Baguette ...',
    logoType: 'baguette',
    bgColor: 'bg-[#f0b310]',
    textColor: 'text-black',
    title: 'وجبة Baguette مجانية كلياً',
    points: 120,
    redeemedCount: 2310,
    statusText: 'متوفر',
    howToUse: 'احصل على سندوتش من اختيارك مع بطاطا ومشروب غازي مجاناً من أي فرع من فروع Baguette & Co التونسية عند تقديم كود الكوبون لموظف الصندوق.',
    conditions: ['للسندوتشات فقط', 'العرض صالح لكامل الأسبوع'],
    couponCode: 'BAGUETTEFREE'
  },
  {
    id: 'b4',
    name: "Chili's",
    arabicName: "Chili's",
    logoType: 'chilis',
    bgColor: 'bg-white',
    textColor: 'text-red-700',
    title: 'تحلية مجانية مع أي وجبة رئيسية',
    points: 180,
    redeemedCount: 450,
    statusText: 'متوفر',
    howToUse: 'استمتع بتحلية Lava Cake الشهيرة مجاناً عند طلب أي وجبة رئيسية من Chili\'s تونس. أظهر الكود للنادل قبل طلب الحساب للتفعيل المباشر.',
    conditions: ['مع وجبة رئيسية', 'داخل المطعم فقط'],
    couponCode: 'CHILISLAVA'
  }
];

export default function GiftsTab({
  userPoints = 125,
  onDeductPoints,
  shopProducts = []
}: {
  userPoints?: number;
  onDeductPoints?: (pts: number) => void;
  shopProducts?: ShopProduct[];
}) {
  const [selectedBrand, setSelectedBrand] = useState<CouponBrand | null>(null);
  const [successGift, setSuccessGift] = useState<{ title: string; code: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleRedeem = (brand: CouponBrand) => {
    if (userPoints >= brand.points && onDeductPoints) {
      onDeductPoints(brand.points);
      setSuccessGift({ title: brand.title, code: brand.couponCode });
      setSelectedBrand(null); // Close modal
      setTimeout(() => {
        setSuccessGift(null);
      }, 8000);
    }
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-6 pt-2 text-right pb-24 font-sans" dir="rtl">
      {/* 1. Header Display: Exchange Points */}
      <div className="flex justify-between items-center px-2">
        <h2 className="text-2xl font-black text-slate-900">بدّل نقاطك</h2>
        <div className="bg-emerald-50 border border-emerald-200 py-1.5 px-3 rounded-full flex items-center gap-1.5">
          <span className="text-sm font-black text-emerald-700">{userPoints}</span>
          <span className="text-xs font-bold text-emerald-600">كوينز 🪙</span>
        </div>
      </div>

      {/* Success Alert Banner */}
      <AnimatePresence>
        {successGift && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-emerald-50 border-2 border-emerald-200 p-5 rounded-3xl shadow-md space-y-3 mx-2"
          >
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full shrink-0">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <div>
                <h4 className="font-extrabold text-emerald-900 text-sm">صحة وبشرى! تم الاستبدال بنجاح</h4>
                <p className="text-xs text-emerald-700 mt-0.5">{successGift.title}</p>
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">كود الكوبون الخاص بك:</span>
                <span className="font-mono font-black text-emerald-800 text-lg tracking-widest" dir="ltr">{successGift.code}</span>
              </div>
              <button
                onClick={() => handleCopy(successGift.code)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
              >
                {copiedCode === successGift.code ? 'تم النسخ!' : 'نسخ الكود'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Coupons Container Card */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 space-y-6 mx-1">
        <div>
          <h3 className="text-xl font-black text-slate-900 mb-1">الكوبونات</h3>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            بدّل النّقاط إلّي ربحتهم لكادوات حصريّة من عند شركائنا.
          </p>
        </div>

        {/* Brand Grid Exactly like the Screenshot */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {defaultBrands.map((brand) => (
            <div 
              key={brand.id}
              onClick={() => setSelectedBrand(brand)}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              {/* Brand Logo Card (Strictly styled like the screenshot) */}
              <div className={`w-full aspect-square rounded-[1.75rem] ${brand.bgColor} flex items-center justify-center border border-slate-100 shadow-sm transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-md relative overflow-hidden p-6`}>
                {brand.logoType === 'papajohns' && (
                  <div className="flex flex-col items-center justify-center text-center leading-none">
                    <span className="font-serif font-black text-2xl tracking-tight text-white select-none">PAPA</span>
                    <span className="font-serif font-black text-2xl tracking-tight text-white select-none">JOHNS</span>
                  </div>
                )}
                {brand.logoType === 'monoprix' && (
                  <div className="text-center font-sans tracking-[0.2em] font-light text-xl select-none">
                    <span className="text-[#e21a22] font-semibold">MONOPRIX</span>
                  </div>
                )}
                {brand.logoType === 'baguette' && (
                  <div className="text-center font-serif italic font-black text-2xl select-none text-slate-900 transform -rotate-6">
                    Baguette
                  </div>
                )}
                {brand.logoType === 'chilis' && (
                  <div className="flex flex-col items-center justify-center">
                    <div className="border-[3px] border-emerald-600 rounded-full px-3 py-1.5 flex items-center justify-center bg-white shadow-inner">
                      <span className="font-serif text-[#c41230] font-black text-lg select-none">chili's</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Brand Name Label Under the logo card */}
              <span className="text-xs font-extrabold text-slate-800 transition-colors group-hover:text-emerald-600">
                {brand.arabicName}
              </span>
            </div>
          ))}

          {/* Render Shop Uploaded Products dynamically if any exist */}
          {shopProducts.map((prod) => {
            const shopBrand: CouponBrand = {
              id: prod.id,
              name: prod.shopName,
              arabicName: prod.shopName,
              logoType: 'custom',
              bgColor: 'bg-indigo-50',
              textColor: 'text-indigo-900',
              title: prod.title,
              points: prod.points,
              redeemedCount: 140,
              statusText: 'متوفر',
              howToUse: `هذا العرض مقدم من شريكنا المميز ${prod.shopName}. لتفعيل هذا العرض، أظهر كود الكوبون للموظف داخل المحل للحصول على العرض مباشرة عند الدفع.`,
              conditions: [prod.discount, 'داخل المتجر فقط'],
              couponCode: prod.couponCode
            };

            return (
              <div 
                key={prod.id}
                onClick={() => setSelectedBrand(shopBrand)}
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div className="w-full aspect-square rounded-[1.75rem] bg-indigo-50 border border-indigo-100 flex flex-col items-center justify-center p-4 shadow-sm transition-all group-hover:scale-[1.03] group-hover:shadow-md text-center">
                  <span className="text-xs font-black text-indigo-700 bg-indigo-100/60 px-2 py-0.5 rounded-full mb-1.5">محل محلي</span>
                  <span className="font-bold text-indigo-900 text-sm line-clamp-2 select-none">{prod.shopName}</span>
                  <span className="text-[10px] text-indigo-500 font-extrabold mt-1 select-none">{prod.discount}</span>
                </div>
                <span className="text-xs font-extrabold text-indigo-900 group-hover:text-indigo-600">
                  {prod.shopName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Detail Bottom Sheet / Modal (Exactly like the 2nd screenshot) */}
      <AnimatePresence>
        {selectedBrand && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end justify-center">
            {/* Backdrop Click */}
            <div className="absolute inset-0" onClick={() => setSelectedBrand(null)} />

            {/* Bottom Sheet Container */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-[2.5rem] shadow-2xl relative z-10 p-6 space-y-6 border-t border-slate-100 text-right"
              dir="rtl"
            >
              {/* Grab indicator at the top center */}
              <div className="flex justify-center -mt-2 mb-2">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
              </div>

              {/* Close Button on Top Left */}
              <button 
                onClick={() => setSelectedBrand(null)}
                className="absolute top-5 left-5 bg-slate-100 hover:bg-slate-200 p-2.5 rounded-full text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Coupon Title */}
              <div className="text-center pt-2 space-y-2">
                <h3 className="text-2xl font-black text-slate-900 px-8">
                  {selectedBrand.title}
                </h3>
                
                {/* Cost with gold coin badge */}
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-2 rounded-full mt-2">
                  <span className="text-2xl font-black text-amber-700">{selectedBrand.points}</span>
                  <span className="text-base select-none">🪙</span>
                </div>
              </div>

              {/* Status pills like "تعطاو 1205" and "وفاو" */}
              <div className="flex justify-center gap-3">
                <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-xs font-extrabold shadow-inner">
                  تعطاو {selectedBrand.redeemedCount}
                </span>
                <span className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-extrabold shadow-inner flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {selectedBrand.statusText}
                </span>
              </div>

              {/* "كيفاش تستعملو" (How to use) Section */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-emerald-600" />
                  كيفاش تستعملو
                </h4>
                <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                  {selectedBrand.howToUse}
                </p>
              </div>

              {/* "شروط الإستعمال" (Terms) Section */}
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  شروط الإستعمال
                </h4>
                <div className="flex flex-wrap gap-2 justify-start">
                  {selectedBrand.conditions.map((cond, idx) => (
                    <span 
                      key={idx}
                      className="bg-purple-50 text-purple-700 border border-purple-100 px-3 py-1.5 rounded-full text-xs font-extrabold"
                    >
                      {cond}
                    </span>
                  ))}
                </div>
              </div>

              {/* Redeem / Exchange Button */}
              <div className="pt-2">
                {userPoints >= selectedBrand.points ? (
                  <button
                    onClick={() => handleRedeem(selectedBrand)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 rounded-2xl text-sm transition-all active:scale-[0.98] shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5 stroke-[3]" />
                    استبدل الكوبون الآن
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      disabled
                      className="w-full bg-slate-100 text-slate-400 font-extrabold py-4 rounded-2xl text-sm cursor-not-allowed border border-slate-200"
                    >
                      نقاط غير كافية للاستبدال
                    </button>
                    <p className="text-center text-[10px] text-red-500 font-bold">
                      ⚠️ يلزمك {selectedBrand.points - userPoints} كوينز إضافية للاستبدال. لمّ المزيد من البلاستيك والنفايات لربح النقاط!
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

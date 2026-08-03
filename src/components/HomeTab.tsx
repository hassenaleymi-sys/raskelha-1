import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Truck, Recycle, Play, HelpCircle, Sparkles, Award, QrCode, Smartphone, Upload } from 'lucide-react';

export const WASTE_TYPES = [
  { id: 'plastic', name: 'بلاستيك', icon: '/src/assets/images/plastic_water_bottle_icon_1785719803748.jpg', isImage: true, desc: 'قارورات، علب بلاستيكية', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'clothes', name: 'ألبسة وأحذية', icon: '👕', desc: 'ملابس قديمة، أقمشة', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'oil', name: 'زيت طهي مستعمل', icon: '🛢️', desc: 'زيت قلي منزلي', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'paper', name: 'كرادن وأوراق', icon: '📦', desc: 'صناديق، صحف، دفاتر', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'appliances', name: 'أجهزة كهرومنزلية', icon: '🔌', desc: 'تلفاز، غسالة، خلاط كهربائي', color: 'bg-slate-50 text-slate-500 border-slate-200', notAvailable: true },
  { id: 'furniture', name: 'أثاث مستعمل', icon: '🛋️', desc: 'طاولات، كراسي، خزائن', color: 'bg-slate-50 text-slate-500 border-slate-200', notAvailable: true },
];

export default function HomeTab({ 
  user: _user, 
  onRequestCollection,
  selectedItems,
  onToggleItem,
}: { 
  user: {name: string, phone: string, points?: number}; 
  onRequestCollection: () => void;
  selectedItems: string[];
  onToggleItem: (id: string) => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 pb-24 px-1"
      dir="rtl"
    >
      {/* Title Header */}
      <div className="flex items-center justify-between mb-4 pt-2">
        <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
          <Recycle className="w-6 h-6 text-emerald-600 animate-spin" style={{ animationDuration: '6s' }} />
          شنوا تحب تفرز وترسكل اليوم؟
        </h3>
      </div>

      {/* Waste Selection Section */}
      <div className="grid grid-cols-2 gap-3.5">
        {WASTE_TYPES.map((item) => {
          const isSelected = selectedItems.includes(item.id);

          return (
            <motion.div
              key={item.id}
              whileTap={item.notAvailable ? undefined : { scale: 0.98 }}
              onClick={() => {
                if (item.notAvailable) return;
                onToggleItem(item.id);
              }}
              className={`p-4 rounded-3xl border-2 transition-all flex flex-col justify-between relative overflow-hidden text-right ${
                item.notAvailable
                  ? 'border-slate-100 bg-slate-50/50 opacity-65 cursor-not-allowed select-none'
                  : isSelected 
                    ? 'border-emerald-600 bg-emerald-50/60 shadow-md ring-2 ring-emerald-200 cursor-pointer' 
                    : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm cursor-pointer'
              }`}
            >
              {isSelected && !item.notAvailable && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-sm z-10">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}
              
              <div>
                {item.isImage ? (
                  <div className="w-12 h-12 mb-2 rounded-2xl overflow-hidden bg-white flex items-center justify-center border border-slate-100 p-1">
                    <img src={item.icon} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <span className="text-3xl mb-2 block">{item.icon}</span>
                )}
                <h4 className="font-extrabold text-slate-800 text-sm mb-0.5">{item.name}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-1 mb-2">{item.desc}</p>
              </div>

              {item.notAvailable ? (
                <div className="mt-2 pt-2 border-t border-slate-50 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                  <span>غير متوفر حالياً</span>
                </div>
              ) : (
                <div className="mt-2 pt-2 border-t border-slate-50 flex items-center justify-between text-[11px] font-semibold">
                  <span className={isSelected ? "text-emerald-700" : "text-slate-400"}>
                    {isSelected ? "تم الاختيار" : "انقر للاختيار"}
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Request Button */}
      <div className="pt-2 flex flex-col gap-3">
        <div>
          <button
            onClick={onRequestCollection}
            disabled={selectedItems.length === 0}
            className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-3 ${
              selectedItems.length > 0
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/30 active:scale-95 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            <Truck className="w-6 h-6 animate-pulse" />
            اطلب جمع ({selectedItems.length} أنواع)
          </button>
          {selectedItems.length === 0 ? (
            <p className="text-center text-xs text-slate-400 mt-2">الرجاء اختيار نوع نفايات واحد على الأقل لطلب جمع</p>
          ) : (
            <p className="text-center text-xs text-emerald-700 font-semibold mt-2">سيتم إرسال طلبك مباشرة لجميع البرباشة المعتمدين في جهتك!</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

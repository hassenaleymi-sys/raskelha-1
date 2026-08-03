import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { LogOut, Lock, Phone, Download, Check, Trash2, Edit3, User as UserIcon, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProfileTab({ 
  user, 
  onLogout,
  onUpdateUser
}: { 
  user: {name: string, phone: string, role: string, cin?: string, taxId?: string}; 
  onLogout: () => void;
  onUpdateUser?: (updated: {name: string, phone: string}) => void;
}) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [password, setPassword] = useState('••••••••');
  const [isEditingName, setIsEditingName] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({ name, phone });
    }
    setIsEditingName(false);
    setSuccessMsg('تم تحديث الاسم بنجاح!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({ name, phone });
    }
    setSuccessMsg('تم حفظ إعدادات الحساب وكلمة المرور بنجاح!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDeleteAccount = () => {
    alert('تم حذف الحساب بنجاح.');
    onLogout();
  };

  const handleDownloadQR = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-4 pb-24 px-1 text-right max-w-lg mx-auto"
      dir="rtl"
    >
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl flex items-center gap-3 shadow-sm"
          >
            <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-xs font-bold text-emerald-800">{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Unified Profile Card with Name & Edit Icon */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${user.role === 'citizen' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'}`}>
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 block">
              {user.role === 'citizen' ? 'حساب مواطن' : 'حساب محل تجاري'}
            </span>
            <h2 className="text-base font-extrabold text-slate-900">{name}</h2>
          </div>
        </div>

        {user.role !== 'citizen' && (
          <button 
            onClick={() => setIsEditingName(!isEditingName)}
            className={`p-2 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold ${user.role === 'citizen' ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' : 'bg-purple-50 text-purple-600 hover:bg-purple-100'}`}
          >
            <Edit3 className="w-4 h-4" />
            <span>تعديل</span>
          </button>
        )}
      </div>

      {/* Inline Name Edit Box if toggled */}
      {isEditingName && (
        <motion.form 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          onSubmit={handleSaveName}
          className={`bg-white p-4 rounded-2xl shadow-sm border space-y-3 ${user.role === 'citizen' ? 'border-emerald-200' : 'border-purple-200'}`}
        >
          <label className="block text-xs font-bold text-slate-600">تعديل الاسم واللقب</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full bg-slate-50 border focus:ring-2 outline-none rounded-xl py-2.5 px-3 font-bold text-slate-800 text-sm ${user.role === 'citizen' ? 'border-emerald-100 focus:border-emerald-500 ring-emerald-50' : 'border-purple-100 focus:border-purple-500 ring-purple-50'}`}
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className={`flex-1 text-white font-bold py-2 rounded-xl text-xs transition-all shadow-sm ${user.role === 'citizen' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-purple-600 hover:bg-purple-700'}`}
            >
              حفظ
            </button>
            <button
              type="button"
              onClick={() => setIsEditingName(false)}
              className="px-4 bg-slate-100 text-slate-600 font-bold py-2 rounded-xl text-xs"
            >
              إلغاء
            </button>
          </div>
        </motion.form>
      )}

      {/* 2. QR Code Card */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <QrCode className="w-5 h-5 text-purple-600" />
          <h3 className="font-extrabold text-slate-800 text-sm">بطاقة الكود للباب (QR Code)</h3>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center flex flex-col items-center">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 inline-block mb-3">
            <QRCode value={`raskelha:user:${phone}:${name}`} size={130} className="rounded-md" />
          </div>
          
          <p className="text-[11px] text-slate-500 mb-3">
            يُلصق على باب المنزل ليمسحه البرباش عند الجمع ويعطيك كادو نقاط في حسابك.
          </p>

          <button
            onClick={handleDownloadQR}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            تحميل أو طباعة الكود
          </button>
        </div>
      </div>

      {/* 3. Settings Card (Password, Delete Account, Phone, etc.) */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        {user.role !== 'citizen' ? (
          <>
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Lock className="w-5 h-5 text-purple-600" />
              <h3 className="font-extrabold text-slate-800 text-sm">إعدادات الحساب والأمان</h3>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  رقم الهاتف المحمول
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 outline-none rounded-xl py-2.5 px-3 font-bold text-slate-800 text-xs text-left"
                  dir="ltr"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  تغيير كلمة المرور
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 outline-none rounded-xl py-2.5 px-3 font-bold text-slate-800 text-xs text-left"
                  dir="ltr"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-sm"
              >
                حفظ إعدادات الأمان
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button 
                onClick={onLogout}
                className="flex items-center justify-center w-full gap-2 text-purple-700 bg-purple-50 hover:bg-purple-100 font-bold py-2.5 rounded-xl transition-colors text-xs"
              >
                <LogOut className="w-4 h-4" />
                تسجيل خروج
              </button>

              <button 
                onClick={() => setShowDeleteModal(true)}
                className="flex items-center justify-center w-full gap-2 text-red-600 bg-red-50 hover:bg-red-100 font-bold py-2.5 rounded-xl transition-colors text-xs"
              >
                <Trash2 className="w-4 h-4" />
                حذف الحساب نهائياً
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-2">
            <button 
              onClick={onLogout}
              className="flex items-center justify-center w-full gap-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-bold py-3 rounded-2xl transition-colors text-sm shadow-sm border border-emerald-100"
            >
              <LogOut className="w-5 h-5" />
              تسجيل خروج من الحساب
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-xl">
            <h3 className="font-extrabold text-slate-900 text-lg">تأكيد حذف الحساب</h3>
            <p className="text-xs text-slate-500">هل أنت متأكد من رغبتك في حذف حسابك نهائياً؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={handleDeleteAccount}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs transition-all"
              >
                نعم، احذف الحساب
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 font-bold py-2.5 rounded-xl text-xs"
              >
                تراجع
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

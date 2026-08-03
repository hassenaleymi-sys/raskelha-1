import { Leaf, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-teal-950 pt-20 pb-10 text-teal-100" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="bg-teal-500 p-2.5 rounded-xl">
                <Leaf className="w-6 h-6" />
              </div>
              <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily: 'Cairo, sans-serif' }}>رسكلها</h1>
            </div>
            <p className="text-teal-200/80 text-lg leading-relaxed max-w-sm mb-6 font-bold">
              مبادرة تونسية شبابية تهدف لنشر ثقافة الفرز من المصدر، حماية بيئتنا، وخلق حركية اقتصادية تعاون الناس الكل وبلهجتنا التونسية البنينة!
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xl font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-3 font-semibold text-teal-200/85">
              <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">كيفاش تخدم؟</a></li>
              <li><a href="#benefits" className="hover:text-teal-400 transition-colors">شكون الرابح؟</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#contact" className="hover:text-teal-400 transition-colors">اتصل بينا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xl font-bold mb-6">تواصل معانا</h4>
            <ul className="space-y-3 text-teal-200/80 font-semibold">
              <li>📍 تونس، الجمهورية التونسية</li>
              <li dir="ltr" className="text-right">📞 +216 56 189 286</li>
              <li dir="ltr" className="text-right">✉️ alaimih93@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-teal-900 text-center text-teal-400/60 font-black text-sm">
          <p>© {new Date().getFullYear()} رَسْكِلْهَا. كل الحقوق محفوظة. مصنوع بكل ❤️ في تونس.</p>
        </div>
      </div>
    </footer>
  );
}

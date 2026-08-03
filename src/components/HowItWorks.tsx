import React from 'react';
import { motion } from 'motion/react';
import { PackageOpen, Truck, WalletCards } from 'lucide-react';

const steps = [
  {
    icon: PackageOpen,
    title: "1. افرز النفايات القابلة للرسكلة",
    description: "اجمع المواد القابلة لإعادة التدوير في دارك بذكاء ونظافة (مثل البلاستيك، زيت المقلي المستعمل، الكرادن والأوراق، الألبسة القديمة، البلار والمعادن).",
    color: "bg-teal-100 text-teal-700"
  },
  {
    icon: Truck,
    title: "2. يجيك البرباش لباب دارك",
    description: "اطلب الجمع بكل سهولة في ثواني مالتطبيقة. يجيك البرباش المعتمد والآمن لباب الدار، يوزن السلعة ويسكاني الكود متاعك لتسجيل النقاط.",
    color: "bg-amber-100 text-amber-700"
  },
  {
    icon: WalletCards,
    title: "3. أربح نقاط وبدلها بكوبونات",
    description: "على كل غرام تفرزه وتسلّمه، تاخذ كادو 3 نقاط في حسابك مباشرة، تبدلهم بكوبونات شراء وتخفيض ممتازة من أكبر المغازات في تونس.",
    color: "bg-teal-100 text-[#fbae17]"
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-teal-950 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>كيفاش تخدم الحكاية؟</h2>
          <p className="text-xl font-bold text-slate-500 max-w-2xl mx-auto">بثلاثة خطوات ساهلين برشا وبلهجتنا التونسية، تبدل النفايات القابلة للرسكلة لنقاط وكوبونات شراء قيمة!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:border-teal-200 transition-all group"
            >
              <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-teal-950 mb-4">{step.title}</h3>
              <p className="text-base font-bold text-slate-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

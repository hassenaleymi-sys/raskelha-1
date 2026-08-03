import { motion } from 'motion/react';
import { Users, UserPlus, Map } from 'lucide-react';

const targets = [
  {
    icon: Users,
    title: "بالنسبة للمواطن",
    description: "المواطن يفرز النفايات القابلة للرسكلة في دارو بكل سهولة، يجيه البرباش المعتمد ياخذها بكل احترام ويسكاني الكود متاعو، ويتحصل على 3 نقاط على كل غرام يتبدلوا بكوبونات شراء ممتازة وقضية لدارو!",
    bg: "bg-teal-600",
    text: "text-white"
  },
  {
    icon: UserPlus,
    title: "بالنسبة للبرباش (كرامة وأمان)",
    description: "البرباش يلم ديراكت من ديار المواطنين من غير ما يهين روحو ويبربش في الحاويات، وهو ما يحفظ كرامتو كاملة. توة يدمج في اقتصاد رقمي حديث ويتمتع بتغطية اجتماعية ومورد رزق نظيف ومحترم.",
    bg: "bg-amber-500",
    text: "text-slate-950"
  },
  {
    icon: Map,
    title: "بالنسبة للبيئة ولبلادنا تونس",
    description: "نساهموا في حماية تونس من التلوث وننشروا ثقافة الفرز من المصدر، وننظموا قطاع جمع البلاستيك والنفايات بكرامة واقتصاد دائري أخضر ونظيف.",
    bg: "bg-teal-900",
    text: "text-white"
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-slate-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-teal-950 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>شكون الرابح من رسكلها؟</h2>
          <p className="text-xl font-bold text-slate-500 max-w-2xl mx-auto">في رسكلها، الناس الكل مستفادة وربحانة. حلقة متكاملة تخلق الثروة وتحمي بيئتنا التونسية.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {targets.map((target, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`${target.bg} ${target.text} rounded-3xl p-10 shadow-lg relative overflow-hidden`}
            >
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              
              <target.icon className="w-14 h-14 mb-8 text-current opacity-90" />
              <h3 className="text-3xl font-black mb-4">{target.title}</h3>
              <p className="text-base leading-relaxed font-bold opacity-90">
                {target.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

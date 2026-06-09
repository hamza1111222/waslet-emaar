"use client";

import { motion } from "framer-motion";
import { Cpu, LineChart, Calculator, Map, ThumbsUp, Bot } from "lucide-react";

const roadmapFeatures = [
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "مطابقة ذكية للمقاولين والمهندسين",
    desc: "ربط أصحاب العقارات بالمهنيين الأنسب بناءً على طبيعة المشروع والموقع والتقييمات السابقة.",
    status: "قريباً",
    color: "from-blue-500 to-blue-700",
    glow: "shadow-blue-500/20",
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: "تحليل عروض الأسعار",
    desc: "مقارنة العروض المستلمة بشكل مبسط ومنظم لمساعدتك على اتخاذ القرار الصحيح.",
    status: "قريباً",
    color: "from-violet-500 to-purple-700",
    glow: "shadow-violet-500/20",
  },
  {
    icon: <Calculator className="w-5 h-5" />,
    title: "تقدير تكاليف البناء",
    desc: "أداة تساعدك على فهم التكاليف المتوقعة لمشروعك قبل البدء، بناءً على أسعار السوق.",
    status: "قيد التطوير",
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/20",
  },
  {
    icon: <Map className="w-5 h-5" />,
    title: "متابعة المشاريع",
    desc: "رؤية واضحة لتقدم مشروعك مع تحديثات مستمرة تضمن لك الاطمئنان في كل مرحلة.",
    status: "قيد التطوير",
    color: "from-teal-500 to-emerald-700",
    glow: "shadow-teal-500/20",
  },
  {
    icon: <ThumbsUp className="w-5 h-5" />,
    title: "توصيات الموردين",
    desc: "الوصول إلى موردي مواد موثوقين وقريبين من موقع مشروعك بخطوات بسيطة.",
    status: "مُخطَّط",
    color: "from-green-500 to-lime-700",
    glow: "shadow-green-500/20",
  },
  {
    icon: <Bot className="w-5 h-5" />,
    title: "مساعد إعمار الذكي",
    desc: "مساعد يرد على أسئلتك الفنية والهندسية ويساعدك في فهم تفاصيل مشروعك بسهولة.",
    status: "مُخطَّط",
    color: "from-rose-500 to-pink-700",
    glow: "shadow-rose-500/20",
  },
];

const statusStyle: Record<string, string> = {
  "قريباً": "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  "قيد التطوير": "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  "مُخطَّط": "bg-slate-500/20 text-slate-400 border border-slate-500/30",
};

export function FutureVision() {
  return (
    <section className="py-28 bg-white relative z-20">
      {/* Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-600 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            خارطة الطريق
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl text-slate-900 mb-5"
          >
            القادم في وصلة إعمار
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base text-slate-500 leading-relaxed mb-4"
          >
            نعمل على تطوير أدوات جديدة تساعد أصحاب العقارات والمهندسين والمقاولين على إدارة المشاريع واتخاذ قرارات أفضل بثقة أكبر.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xs text-slate-400"
          >
            * خارطة الطريق قابلة للتغيير بناءً على احتياجات المجتمع وملاحظات المستخدمين.
          </motion.p>
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {roadmapFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 transition-all duration-300 p-6 flex flex-col gap-4 cursor-default overflow-hidden"
            >
              {/* Card inner glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${feature.color} blur-2xl opacity-10`} />
              </div>

              {/* Top row: icon + status badge */}
              <div className="relative flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyle[feature.status]}`}>
                  {feature.status}
                </span>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

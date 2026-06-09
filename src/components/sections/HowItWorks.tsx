"use client";

import { motion } from "framer-motion";
import { FileEdit, Inbox, ArrowRightLeft, Rocket } from "lucide-react";

const steps = [
  { id: "01", title: "أنشئ طلبك", desc: "حدد تفاصيل مشروعك أو طلبك بدقة من خلال نماذج ذكية مبسطة.", icon: <FileEdit className="w-6 h-6 text-white" /> },
  { id: "02", title: "استقبل العروض", desc: "تلقى عروض أسعار تنافسية من مهنيين وموردين موثقين ومعتمدين في المنصة.", icon: <Inbox className="w-6 h-6 text-white" /> },
  { id: "03", title: "قارن الخيارات", desc: "راجع التقييمات، قارن الأسعار والملفات الشخصية لاختيار العرض الأنسب.", icon: <ArrowRightLeft className="w-6 h-6 text-white" /> },
  { id: "04", title: "ابدأ التنفيذ", desc: "اعتمد العرض وتواصل مباشرة للبدء في تنفيذ مشروعك بأمان وموثوقية.", icon: <Rocket className="w-6 h-6 text-white" /> },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      {/* Ambient Golden Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-4">
            كيف نعمل؟
          </h2>
          <p className="text-lg text-muted-foreground">
            أربع خطوات بسيطة تفصلك عن إنجاز مشروعك بأفضل المعايير.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-[12.5%] right-[12.5%] h-1 bg-slate-100 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid gap-12 lg:gap-8 lg:grid-cols-4 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/20 mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-300">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 text-4xl font-extrabold text-slate-100 opacity-50 select-none z-[-1]">{step.id}</div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-muted-foreground max-w-[250px] mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

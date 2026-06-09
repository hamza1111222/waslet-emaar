"use client";

import { motion } from "framer-motion";
import { Building2, HardHat, Truck, ArrowLeft, Home, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  {
    id: "owner",
    title: "هل أنت مالك عقار؟",
    desc: "اطرح مشروعك واحصل على أفضل العروض والأسعار لتنفيذه.",
    icon: <Home className="w-8 h-8 text-blue-500" />,
    color: "bg-white border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10",
    btnColor: "bg-blue-500 hover:bg-blue-600 text-white",
  },
  {
    id: "engineer",
    title: "هل أنت مهندس؟",
    desc: "اعرض أعمالك واستقبل استشارات ومشاريع جديدة.",
    icon: <Building2 className="w-8 h-8 text-amber-500" />,
    color: "bg-white border-slate-200 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10",
    btnColor: "bg-amber-500 hover:bg-amber-600 text-white",
  },
  {
    id: "contractor",
    title: "هل أنت مقاول؟",
    desc: "تصفح المشاريع المتاحة وقدم عروض أسعارك بسهولة.",
    icon: <HardHat className="w-8 h-8 text-orange-500" />,
    color: "bg-white border-slate-200 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/10",
    btnColor: "bg-orange-500 hover:bg-orange-600 text-white",
  },
  {
    id: "supplier",
    title: "هل أنت مورد مواد؟",
    desc: "افتح متجرك الرقمي وورد المواد لمئات المشاريع.",
    icon: <Truck className="w-8 h-8 text-green-500" />,
    color: "bg-white border-slate-200 hover:border-green-300 hover:shadow-xl hover:shadow-green-500/10",
    btnColor: "bg-green-500 hover:bg-green-600 text-white",
  },
  {
    id: "workshop",
    title: "هل تملك ورشة / فني؟",
    desc: "استقبل طلبات الصيانة والتنفيذ القريبة وزد حجم أعمالك.",
    icon: <Hammer className="w-8 h-8 text-purple-500" />,
    color: "bg-white border-slate-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10",
    btnColor: "bg-purple-500 hover:bg-purple-600 text-white",
  },
];

export function RoleCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50">
      {/* Ambient Glows */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] -translate-y-1/2 translate-x-1/3 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] -translate-y-1/2 -translate-x-1/3 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="container relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 mb-4"
          >
            ابدأ رحلتك مع وصلة إعمار
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500"
          >
            اختر مسارك وانضم إلى الشبكة الأسرع نمواً في قطاع التشييد.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-3xl border ${role.color} p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 cursor-default group`}
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {role.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{role.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-1">
                {role.desc}
              </p>
              
              <Button 
                className={`w-full h-12 rounded-xl text-base font-semibold transition-all ${role.btnColor} shadow-md`}
                asChild
              >
                <a href="#waitlist" className="flex items-center justify-center gap-2">
                  سجل الآن
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

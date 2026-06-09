"use client";

import { motion } from "framer-motion";
import { Construction, Wrench, PaintRoller, PenTool, Ruler, ClipboardCheck, Truck, FolderKanban } from "lucide-react";

const services = [
  { title: "البناء", icon: <Construction className="w-6 h-6" /> },
  { title: "الترميم", icon: <Wrench className="w-6 h-6" /> },
  { title: "التشطيب", icon: <PaintRoller className="w-6 h-6" /> },
  { title: "الصيانة", icon: <PenTool className="w-6 h-6" /> },
  { title: "التصميم الهندسي", icon: <Ruler className="w-6 h-6" /> },
  { title: "الإشراف الهندسي", icon: <ClipboardCheck className="w-6 h-6" /> },
  { title: "توريد المواد", icon: <Truck className="w-6 h-6" /> },
  { title: "إدارة المشاريع", icon: <FolderKanban className="w-6 h-6" /> },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Ambient Golden Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-4">
            خدمات متكاملة
          </h2>
          <p className="text-lg text-muted-foreground">
            تغطي منصتنا كافة احتياجات المشاريع العقارية باحترافية وتخصص.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              <div className="mb-4 text-accent group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-semibold text-base text-primary">{service.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

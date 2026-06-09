"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, Scale, PackageCheck, Star, ClipboardList, MessageSquareText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: <ShieldCheck />, title: "مهندسون موثقون", desc: "نخبة من المهندسين المعتمدين لتصميم وإشراف مشاريعك." },
  { icon: <BadgeCheck />, title: "مقاولون معتمدون", desc: "مقاولون تم التأكد من سجلاتهم وتقييمهم من قبل عملاء سابقين." },
  { icon: <Scale />, title: "مقارنة عروض الأسعار", desc: "احصل على عدة عروض وقارن بينها بشفافية تامة." },
  { icon: <PackageCheck />, title: "موردو مواد البناء", desc: "أفضل أسعار المواد مع ضمان الجودة والتوصيل السريع." },
  { icon: <Star />, title: "تقييمات ومراجعات", desc: "نظام تقييم شفاف لجميع الأطراف لضمان الجودة." },
  { icon: <ClipboardList />, title: "إدارة الطلبات", desc: "تتبع حالة طلباتك ومشاريعك من لوحة تحكم واحدة." },
  { icon: <MessageSquareText />, title: "تواصل مباشر", desc: "محادثات فورية بين جميع الأطراف المعنية بالمشروع." },
];

export function Solution() {
  return (
    <section id="solution" className="py-24 bg-white">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-4">
            منصة واحدة لكل مراحل مشروعك
          </h2>
          <p className="text-lg text-muted-foreground">
            وفرنا لك كل الأدوات التي تحتاجها لإدارة مشروعك العقاري بنجاح، من الفكرة إلى التسليم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="group h-full border border-slate-100 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 overflow-hidden relative cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="p-6 relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-slate-50 text-accent flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

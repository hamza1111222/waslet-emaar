"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2, Star, ShieldCheck, Clock, Users, TrendingUp, Award, Zap
} from "lucide-react";

const advantages = [
  { icon: <Award className="w-4 h-4" />, text: "منصة متخصصة بالبناء والإعمار" },
  { icon: <Users className="w-4 h-4" />, text: "شبكة موثوقة من المهنيين" },
  { icon: <TrendingUp className="w-4 h-4" />, text: "شفافية كاملة في العروض والأسعار" },
  { icon: <Star className="w-4 h-4" />, text: "تقييمات حقيقية من مستخدمين فعليين" },
  { icon: <Clock className="w-4 h-4" />, text: "توفير الوقت والجهد في البحث" },
  { icon: <Zap className="w-4 h-4" />, text: "تجربة رقمية متكاملة وسهلة" },
];

const stats = [
  { value: "+500", label: "مهني معتمد", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
  { value: "4.8★", label: "متوسط التقييم", color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-100" },
  { value: "%94", label: "رضا العملاء", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
  { value: "+1200", label: "مشروع مكتمل", color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100" },
];

const recentActivities = [
  { avatar: "أ", name: "أحمد الكيلاني", action: "نشر مشروع بناء في عمّان", time: "منذ 3 دقائق", color: "bg-blue-500" },
  { avatar: "س", name: "سامي الحراحشة", action: "قبل عرض سعر بـ 18,500 د.أ", time: "منذ 12 دقيقة", color: "bg-green-500" },
  { avatar: "ر", name: "رنا العبادي", action: "أضافت تقييماً ⭐⭐⭐⭐⭐", time: "منذ 28 دقيقة", color: "bg-purple-500" },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Ambient Golden Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Right: Text + Advantages */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <ShieldCheck className="w-4 h-4 text-accent" />
              لماذا وصلة إعمار؟
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-5">
              المنصة التي تضع ثقتك أولاً
            </h2>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              نحن لا نقدم مجرد دليل للمقاولين، بل نبني نظاماً رقمياً يربط جميع أطراف قطاع التشييد بأدوات تضمن الكفاءة والجودة والموثوقية.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3">
              {advantages.map((adv, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                    {adv.icon}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{adv.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Left: Stats + Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-2xl border ${stat.border} ${stat.bg} p-5 text-center`}
                >
                  <div className={`text-2xl font-extrabold ${stat.color} mb-1`}>{stat.value}</div>
                  <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Live Activity Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">النشاط الأخير</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-600 font-medium">مباشر</span>
                </div>
              </div>

              <div className="divide-y divide-slate-50">
                {recentActivities.map((activity, i) => (
                  <div key={i} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50/50 transition-colors">
                    <div className={`w-8 h-8 rounded-full ${activity.color} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold text-slate-700">{activity.name} </span>
                      <span className="text-xs text-slate-500">{activity.action}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 flex-shrink-0">{activity.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

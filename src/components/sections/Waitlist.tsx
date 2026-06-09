"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Waitlist() {
  return (
    <section id="waitlist" className="py-24 bg-white text-slate-900 relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-multiply z-0"></div>
      <div className="container relative z-10 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-slate-900 mb-4">
            انضم إلى قائمة الانتظار
          </h2>
          <p className="text-lg text-slate-500">
            كن من أوائل المستخدمين الذين سيحصلون على وصول مبكر للمنصة ومميزات حصرية.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-slate-200 p-6 sm:p-12 rounded-3xl shadow-xl shadow-slate-200/50"
        >
          <form className="grid gap-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">الاسم الكامل</label>
                <input 
                  type="text" 
                  placeholder="محمد أحمد" 
                  className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">رقم الهاتف</label>
                <input 
                  type="tel" 
                  placeholder="+966 5X XXX XXXX" 
                  className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all text-left dir-ltr"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">البريد الإلكتروني</label>
              <input 
                type="email" 
                placeholder="example@domain.com" 
                className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all text-left dir-ltr"
                dir="ltr"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">طبيعة الحساب</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {["مالك عقار", "مهندس", "مقاول", "مورد مواد", "ورشة", "شركة تنفيذ"].map((type, idx) => (
                  <label key={idx} className="flex items-center gap-2 cursor-pointer p-2.5 sm:p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors">
                    <input type="radio" name="userType" className="text-accent focus:ring-accent border-slate-300" />
                    <span className="text-xs sm:text-sm text-slate-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button size="lg" className="w-full h-14 mt-4 text-lg bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20">
              انضم الآن
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

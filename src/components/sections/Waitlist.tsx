"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";

export function Waitlist() {
  const [userType, setUserType] = useState<string>("مالك عقار");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getSpecializedQuestion = (type: string) => {
    switch (type) {
      case "مهندس": return "ما هو اختصاصك الدقيق؟ (مثال: مدني، معماري، كهرباء...)";
      case "مقاول": return "ما هو مجال المقاولات الذي تعمل به؟ (مثال: عظم، تشطيب، تسليم مفتاح...)";
      case "مورد مواد": return "ما هي المواد التي تقوم بتوريدها؟ (مثال: حديد، إسمنت، إكساء...)";
      case "ورشة":
      case "شركة تنفيذ": return "ما هو نوع الورشة أو الشركة؟ (مثال: نجارة، حدادة، ألمنيوم...)";
      default: return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // تحويل البيانات إلى URLSearchParams ليفهمها Google Apps Script
    const searchParams = new URLSearchParams();
    formData.forEach((value, key) => {
      searchParams.append(key, value.toString());
    });
    
    // إجبار إرسال نوع المستخدم من حالة React مباشرة لحل مشكلة اختفائه
    searchParams.set("userType", userType);

    const scriptUrl = "https://script.google.com/macros/s/AKfycbyd4ZQotVoiHM8CDvbwlqjCaOVS6uPzKinQFqcBLqXHChYzsNfe8fjP7UeYRP2bJCGCnw/exec";

    try {
      if (scriptUrl) {
        await fetch(scriptUrl, {
          method: "POST",
          body: searchParams,
          mode: "no-cors", // Required for Google Apps Script webhooks
        });
      } else {
        // Simulate delay if no URL is set
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form", error);
      alert("حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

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
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">تم التسجيل بنجاح!</h3>
              <p className="text-slate-500 max-w-md">
                شكراً لانضمامك لقائمة الانتظار. سنتواصل معك قريباً جداً لإعلامك فور إطلاق المنصة.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">الاسم الكامل</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="محمد أحمد" 
                  className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">رقم الهاتف *</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="09X XXX XXXX" 
                  className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all text-left dir-ltr"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">البريد الإلكتروني</label>
              <input 
                type="email" 
                name="email"
                placeholder="example@domain.com (اختياري)" 
                className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all text-left dir-ltr"
                dir="ltr"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">طبيعة الحساب</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {["مالك عقار", "مهندس", "مقاول", "مورد مواد", "ورشة", "شركة تنفيذ"].map((type, idx) => (
                  <label key={idx} className={`flex items-center gap-2 cursor-pointer p-2.5 sm:p-3 rounded-lg border transition-colors ${userType === type ? 'border-accent bg-accent/5' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}>
                    <input 
                      type="radio" 
                      name="userType" 
                      value={type}
                      checked={userType === type}
                      onChange={(e) => setUserType(e.target.value)}
                      className="text-accent focus:ring-accent border-slate-300" 
                    />
                    <span className="text-xs sm:text-sm text-slate-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {getSpecializedQuestion(userType) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="text-sm font-medium text-slate-700">{getSpecializedQuestion(userType)} *</label>
                  <input 
                    type="text" 
                    name="specialization"
                    required
                    placeholder="اكتب إجابتك هنا..." 
                    className="w-full h-12 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <Button 
              type="submit" 
              size="lg" 
              disabled={isLoading}
              className="w-full h-14 mt-4 text-lg bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  جاري الإرسال...
                </>
              ) : (
                "انضم الآن"
              )}
            </Button>
          </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, DollarSign, Star, CheckCircle2, ChevronLeft, ChevronRight,
  Search, Bell, User, Building2, HardHat, Truck, Home, Clock, Filter,
  BarChart2, ThumbsUp, Package, ArrowUpRight, ShieldCheck
} from "lucide-react";

const tabs = [
  { id: "post", label: "نشر مشروع" },
  { id: "quotes", label: "عروض الأسعار" },
  { id: "compare", label: "مقارنة المقاولين" },
  { id: "suppliers", label: "الموردين" },
];

/* ─── Mock Screen: Post Project ─── */
function PostProjectScreen() {
  return (
    <div className="flex flex-col gap-5 p-6 h-full" dir="rtl">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-800">نشر مشروع جديد</h3>
        <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">الخطوة 1 من 3</span>
      </div>

      {/* Progress */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-blue-500 to-accent rounded-full" />
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1.5 block">نوع المشروع</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: <Home className="w-4 h-4" />, label: "بناء" },
              { icon: <HardHat className="w-4 h-4" />, label: "ترميم" },
              { icon: <Building2 className="w-4 h-4" />, label: "تشطيب" },
            ].map((item, i) => (
              <button
                key={i}
                className={`flex flex-col items-center gap-1 py-3 rounded-xl border text-xs font-medium transition-all ${i === 0 ? "border-accent bg-accent/10 text-accent" : "border-slate-200 text-slate-500 hover:border-slate-300"}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 mb-1.5 block">عنوان المشروع</label>
          <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50">
            <span className="text-sm text-slate-700">بناء منزل عائلي — دمشق، سوريا</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">الميزانية التقريبية</label>
            <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50">
              <DollarSign className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-700">500 مليون ل.س</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">الموقع</label>
            <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-700">ريف دمشق — يعفور</span>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 mb-1.5 block">وصف المشروع</label>
          <div className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-sm text-slate-600 leading-relaxed min-h-[60px]">
            بناء منزل مؤلف من طابقين، مساحة الأرض 350 متر، مع الفرش والتشطيب الكامل...
          </div>
        </div>
      </div>

      <button className="mt-auto w-full py-3 rounded-xl bg-gradient-to-l from-blue-600 to-accent text-white text-sm font-semibold shadow-lg shadow-accent/20 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
        التالي: تحديد المتطلبات
        <ChevronLeft className="w-4 h-4" />
      </button>
    </div>
  );
}

/* ─── Mock Screen: Quotes ─── */
function QuotesScreen() {
  const quotes = [
    { name: "أبو عمر للإنشاءات", rating: 4.8, reviews: 94, price: "225 مليون", badge: "الأفضل سعراً", badgeColor: "bg-green-100 text-green-700", avatar: "أ", avatarColor: "bg-blue-600" },
    { name: "شركة البنيان المتين", rating: 4.6, reviews: 61, price: "249 مليون", badge: "الأعلى تقييماً", badgeColor: "bg-amber-100 text-amber-700", avatar: "ب", avatarColor: "bg-purple-600" },
    { name: "مقاول الرافدين", rating: 4.3, reviews: 38, price: "212 مليون", badge: "", badgeColor: "", avatar: "م", avatarColor: "bg-teal-600" },
  ];

  return (
    <div className="flex flex-col gap-4 p-6 h-full" dir="rtl">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-800">عروض الأسعار المستلمة</h3>
        <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">3 عروض جديدة</span>
      </div>

      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 bg-slate-50">
        <Search className="w-4 h-4 text-slate-400" />
        <span className="text-sm text-slate-400">ابحث في العروض...</span>
        <button className="mr-auto flex items-center gap-1 text-xs text-slate-500 border border-slate-200 px-2 py-1 rounded-lg">
          <Filter className="w-3 h-3" /> تصفية
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {quotes.map((q, i) => (
          <div key={i} className={`rounded-2xl border p-4 flex items-center gap-3 transition-all hover:shadow-md ${i === 0 ? "border-accent/30 bg-accent/5 shadow-sm" : "border-slate-100 bg-white"}`}>
            <div className={`w-10 h-10 rounded-xl ${q.avatarColor} text-white font-bold flex items-center justify-center text-base flex-shrink-0`}>{q.avatar}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold text-slate-800">{q.name}</span>
                {q.badge && <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${q.badgeColor}`}>{q.badge}</span>}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{q.rating}</span>
                <span>({q.reviews} تقييم)</span>
              </div>
            </div>
            <div className="text-left">
              <div className="text-base font-bold text-slate-800">{q.price}</div>
              <div className="text-[10px] text-slate-400">ليرة سورية</div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-auto w-full py-3 rounded-xl border border-accent text-accent text-sm font-semibold hover:bg-accent/5 transition-colors flex items-center justify-center gap-2">
        مقارنة العروض المحددة
        <BarChart2 className="w-4 h-4" />
      </button>
    </div>
  );
}

/* ─── Mock Screen: Compare Contractors ─── */
function CompareScreen() {
  const contractors = [
    { name: "أبو عمر للإنشاءات", rating: 4.8, price: "225 مليون", time: "4 أشهر", projects: 94, verified: true, color: "blue" },
    { name: "شركة البنيان المتين", rating: 4.6, price: "249 مليون", time: "3.5 أشهر", projects: 61, verified: true, color: "purple" },
  ];

  const rows = [
    { label: "السعر الإجمالي", key: "price", suffix: " ل.س" },
    { label: "مدة التنفيذ", key: "time", suffix: "" },
    { label: "المشاريع المنجزة", key: "projects", suffix: " مشروع" },
  ];

  return (
    <div className="flex flex-col gap-4 p-6 h-full" dir="rtl">
      <h3 className="text-base font-bold text-slate-800">مقارنة المقاولين</h3>

      <div className="grid grid-cols-2 gap-3">
        {contractors.map((c, i) => (
          <div key={i} className={`rounded-2xl border p-3 text-center ${i === 0 ? "border-blue-200 bg-blue-50" : "border-purple-200 bg-purple-50"}`}>
            <div className={`w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center text-white font-bold ${i === 0 ? "bg-blue-600" : "bg-purple-600"}`}>
              {c.name[0]}
            </div>
            <div className="text-xs font-semibold text-slate-800 leading-tight">{c.name}</div>
            {c.verified && (
              <div className="flex items-center justify-center gap-1 mt-1">
                <ShieldCheck className="w-3 h-3 text-green-500" />
                <span className="text-[10px] text-green-600">موثق</span>
              </div>
            )}
            <div className="flex items-center justify-center gap-1 mt-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-slate-700">{c.rating}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-100 overflow-x-auto">
        <div className="min-w-[400px]">
          {rows.map((row, i) => (
            <div key={i} className={`grid grid-cols-3 text-xs ${i % 2 === 0 ? "bg-slate-50" : "bg-white"}`}>
            <div className="col-span-1 px-3 py-3 text-slate-500 font-medium border-l border-slate-100">{row.label}</div>
            {contractors.map((c, j) => (
              <div key={j} className={`px-3 py-3 font-semibold text-center ${j === 0 ? "text-blue-700" : "text-purple-700"} ${j === 0 ? "border-l border-slate-100" : ""}`}>
                {(c as Record<string, React.ReactNode>)[row.key]}{row.suffix}
              </div>
            ))}
          </div>
        ))}
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3">
        <button className="py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
          تفاصيل أكثر
        </button>
        <button className="py-2.5 rounded-xl bg-gradient-to-l from-blue-600 to-accent text-white text-sm font-semibold shadow-lg shadow-accent/20">
          اختر أبو عمر ✓
        </button>
      </div>
    </div>
  );
}

/* ─── Mock Screen: Suppliers ─── */
function SuppliersScreen() {
  const suppliers = [
    { name: "الوطنية للمواد", category: "إسمنت وبلوك", rating: 4.7, distance: "2.3 كم", badge: "توصيل سريع", icon: <Package className="w-4 h-4" /> },
    { name: "بيت الحديد", category: "حديد التسليح", rating: 4.5, distance: "4.1 كم", badge: "الأوفر", icon: <Truck className="w-4 h-4" /> },
    { name: "شركة الخليج للألمنيوم", category: "نوافذ وأبواب", rating: 4.6, distance: "6.8 كم", badge: "", icon: <Building2 className="w-4 h-4" /> },
  ];

  return (
    <div className="flex flex-col gap-4 p-6 h-full" dir="rtl">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-800">الموردون القريبون</h3>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="w-3 h-3 text-accent" />
          ريف دمشق، يعفور
        </div>
      </div>

      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 bg-slate-50">
        <Search className="w-4 h-4 text-slate-400" />
        <span className="text-sm text-slate-400">إسمنت، حديد، ألمنيوم...</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {["الكل", "إسمنت", "حديد", "بلاط", "ألمنيوم"].map((tag, i) => (
          <button key={i} className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${i === 0 ? "bg-accent text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
            {tag}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {suppliers.map((s, i) => (
          <div key={i} className="rounded-2xl border border-slate-100 bg-white p-4 flex items-center gap-3 hover:shadow-md transition-all hover:border-accent/20">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              {s.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold text-slate-800">{s.name}</span>
                {s.badge && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">{s.badge}</span>}
              </div>
              <span className="text-xs text-slate-400">{s.category}</span>
            </div>
            <div className="text-left flex-shrink-0">
              <div className="flex items-center gap-1 justify-end mb-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-slate-700">{s.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <MapPin className="w-2.5 h-2.5" />
                {s.distance}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const screens: Record<string, React.ReactNode> = {
  post: <PostProjectScreen />,
  quotes: <QuotesScreen />,
  compare: <CompareScreen />,
  suppliers: <SuppliersScreen />,
};

export function ProductPreview() {
  const [active, setActive] = useState("post");

  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="container">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            داخل المنصة
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-4"
          >
            تجربة سلسة من البداية للنهاية
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base text-muted-foreground leading-relaxed"
          >
            من نشر المشروع حتى اختيار المقاول والمورد — كل شيء في مكان واحد وبخطوات بسيطة.
          </motion.p>
        </div>

        {/* App Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          {/* Browser Chrome */}
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-200">

            {/* Browser Bar */}
            <div className="bg-slate-100 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-lg px-3 py-1.5 text-xs text-slate-400 border border-slate-200 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-slate-300 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </div>
                app.waslet-emaar.sy
              </div>
              <Bell className="w-4 h-4 text-slate-400" />
              <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center">
                <User className="w-4 h-4 text-accent" />
              </div>
            </div>

            {/* Tab Bar */}
            <div className="bg-white border-b border-slate-100 px-4 flex gap-1 overflow-x-auto" dir="rtl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className={`relative px-4 py-3.5 text-sm font-medium whitespace-nowrap transition-colors ${active === tab.id
                      ? "text-accent"
                      : "text-slate-500 hover:text-slate-700"
                    }`}
                >
                  {tab.label}
                  {active === tab.id && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Screen Content */}
            <div className="bg-slate-50/50 min-h-[420px] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute inset-0 overflow-y-auto"
                >
                  {screens[active]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating trust badges below */}
          <div className="mt-6 flex justify-center gap-6 flex-wrap">
            {[
              { icon: <ShieldCheck className="w-4 h-4 text-green-500" />, text: "مقاولون موثقون" },
              { icon: <Star className="w-4 h-4 text-amber-400" />, text: "تقييمات حقيقية" },
              { icon: <CheckCircle2 className="w-4 h-4 text-blue-500" />, text: "عروض مضمونة" },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
                {badge.icon}
                {badge.text}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

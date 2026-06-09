"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2" dir="ltr">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
            <rect x="4" y="8" width="8" height="20" rx="2" fill="#0F172A"/>
            <rect x="14" y="14" width="8" height="14" rx="2" fill="#2563EB"/>
            <rect x="24" y="8" width="4" height="20" rx="1" fill="#F59E0B"/>
          </svg>
          <div className="flex flex-col justify-center">
            <span className="text-[1.1rem] font-extrabold tracking-tight text-primary leading-none">
              وصلة إعمار
            </span>
            <span className="text-[0.6rem] font-medium text-slate-500 mt-1 leading-none">
              منصة واحدة تربط الجميع
            </span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-1">
          <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">المشكلة</a>
          <a href="#solution" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">الحلول</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">كيف نعمل</a>
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">الخدمات</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild className="rounded-full shadow-lg hover:shadow-xl transition-all">
            <a href="#waitlist">انضم إلى قائمة الانتظار</a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

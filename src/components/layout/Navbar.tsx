"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          <a href="#">
            <Image 
              src="/logo.png" 
              alt="وصلة إعمار" 
              width={120} 
              height={120} 
              className="h-12 sm:h-14 w-auto object-contain drop-shadow-sm" 
              priority 
            />
          </a>
        </div>
        
        <nav className="hidden md:flex items-center gap-1">
          <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">المشكلة</a>
          <a href="#solution" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">الحلول</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">كيف نعمل</a>
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-all">الخدمات</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button asChild className="rounded-full shadow-lg hover:shadow-xl transition-all h-9 sm:h-10 px-4 sm:px-6 text-xs sm:text-sm">
            <a href="#waitlist">سجل <span className="hidden sm:inline mr-1">الآن</span></a>
          </Button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-b bg-white overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 space-y-2">
              <a href="#problem" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 100)} className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-all">المشكلة</a>
              <a href="#solution" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 100)} className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-all">الحلول</a>
              <a href="#how-it-works" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 100)} className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-all">كيف نعمل</a>
              <a href="#services" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 100)} className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-all">الخدمات</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

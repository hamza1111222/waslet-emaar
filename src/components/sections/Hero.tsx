"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Building2, HardHat, Hammer, Truck, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-72px)] flex items-center">

      {/* ── Background ── */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
      {/* Soft accent blob top-left */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] -z-10 rounded-full bg-blue-400/10 blur-[100px]" />
      {/* Soft amber blob bottom-right */}
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] -z-10 rounded-full bg-amber-400/10 blur-[80px]" />

      <div className="container relative z-10 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Right: Text Content ── */}
          <div className="order-1 flex flex-col items-center lg:items-start text-center lg:text-right">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm font-medium text-accent"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent ml-2 animate-pulse" />
              منصة متخصصة في قطاع البناء والتشييد
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-primary mb-6 leading-[1.2] sm:leading-[1.15]"
            >
              كل ما تحتاجه{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-accent to-blue-500">
                لبناء عقارك
              </span>
              {" "}في مكان واحد
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base text-muted-foreground mb-8 leading-relaxed max-w-lg"
            >
              وصلة إعمار تربطك بالمهندسين والمقاولين والورش وموردي المواد — بشكل موثوق وشفاف وبسيط.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto h-13 px-8 text-base rounded-full shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/35 transition-all"
                asChild
              >
                <a href="#waitlist">
                  انضم إلى قائمة الانتظار
                  <ArrowLeft className="mr-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-13 px-8 text-base font-semibold rounded-full bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all"
                asChild
              >
                <a href="#solution">كيف نعمل</a>
              </Button>
            </motion.div>


          </div>

          {/* ── Left: Ecosystem Visual ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[380px] sm:h-[420px] md:h-[480px] order-2 w-full flex items-center justify-center overflow-visible"
          >
            <div className="absolute flex items-center justify-center w-full h-full scale-[0.8] sm:scale-[0.85] md:scale-100 origin-center">

              {/* SVG Connection Lines */}
              <svg viewBox="0 0 500 480" className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                {[
                  { d: "M 250 240 C 180 240, 140 160, 110 100", delay: 0 },
                  { d: "M 250 240 C 320 240, 360 160, 390 100", delay: 0.2 },
                  { d: "M 250 240 C 160 260, 100 260, 70 240", delay: 0.4 },
                  { d: "M 250 240 C 340 260, 400 260, 430 240", delay: 0.6 },
                  { d: "M 250 240 C 250 320, 250 370, 250 420", delay: 0.8 },
                ].map((line, i) => (
                  <g key={i}>
                    <motion.path
                      d={line.d}
                      stroke="url(#hero-gradient)"
                      strokeWidth="1.5"
                      fill="none"
                      opacity="0.25"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.4 + line.delay, ease: "easeInOut" }}
                    />
                    <motion.path
                      d={line.d}
                      stroke="url(#hero-gradient)"
                      strokeWidth="2.5"
                      fill="none"
                      strokeDasharray="6,20"
                      strokeLinecap="round"
                      initial={{ opacity: 0, pathLength: 0 }}
                      animate={{ opacity: 0.9, pathLength: 1, strokeDashoffset: [0, -80] }}
                      transition={{
                        opacity: { duration: 0.5, delay: 1.2 + line.delay },
                        pathLength: { duration: 1, delay: 0.4 + line.delay },
                        strokeDashoffset: { repeat: Infinity, duration: 2.5, ease: "linear" },
                      }}
                    />
                  </g>
                ))}
                <defs>
                  <linearGradient id="hero-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Central Logo Node */}
              <motion.div
                className="absolute z-20 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-white shadow-2xl shadow-accent/20 border border-slate-100"
                animate={{ y: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="8" width="8" height="20" rx="2" fill="#0F172A" />
                  <rect x="14" y="14" width="8" height="14" rx="2" fill="#2563EB" />
                  <rect x="24" y="8" width="4" height="20" rx="1" fill="#F59E0B" />
                </svg>
              </motion.div>

              {/* Peripheral Nodes */}
              <Node icon={<Home className="w-7 h-7 text-accent" />} label="مالك عقار" description="يبحث عن أفضل المهنيين والأسعار لضمان جودة مشروعه، مع إمكانية تتبع الإنجاز بشفافية." tooltipAlign="right" className="top-[3%]  left-[8%]" delay={0} />
              <Node icon={<Building2 className="w-7 h-7 text-secondary" />} label="مهندس" description="يقدم استشارات هندسية وتصاميم ويشرف على المشاريع لتوسيع شبكة عملائه." tooltipAlign="left" className="top-[3%]  right-[8%]" delay={0.2} />
              <Node icon={<HardHat className="w-7 h-7 text-orange-500" />} label="مقاول" description="يستقبل مشاريع جديدة ويقدم عروض أسعاره ليتعاقد مع الملاك بكل موثوقية." tooltipAlign="bottom" className="top-[42%] left-[0%]" delay={0.4} />
              <Node icon={<Hammer className="w-7 h-7 text-purple-500" />} label="ورشة" description="تعرض خدماتها المتخصصة (نجارة، حدادة، ألمنيوم) وتستقبل طلبات التنفيذ والتركيب." tooltipAlign="bottom" className="top-[42%] right-[0%]" delay={0.6} />
              <Node icon={<Truck className="w-7 h-7 text-green-500" />} label="مورد مواد" description="يوفر مواد البناء والمعدات ليتم طلبها وتوريدها مباشرة إلى مواقع المشاريع." tooltipAlign="right" className="bottom-[2%] left-1/2 -translate-x-1/2" delay={0.8} />

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─── Node Component ─── */
function Node({
  icon, label, description, className, delay, tooltipAlign = "right",
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  className: string;
  delay: number;
  tooltipAlign?: "left" | "right" | "bottom";
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className={`absolute flex flex-col items-center gap-2 ${className} ${isOpen ? "z-[60]" : "z-30"}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.6 + delay }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="relative group cursor-pointer">
        {/* Glow */}
        <div
          className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent/25 to-secondary/25 blur-lg opacity-50 group-hover:opacity-90 transition-all duration-500 animate-pulse"
          style={{ animationDelay: `${delay}s`, animationDuration: "3s" }}
        />
        {/* Circle */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 4 + delay * 2, ease: "easeInOut" }}
          className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white shadow-xl border border-slate-100 group-hover:scale-110 transition-transform duration-300"
        >
          {icon}
        </motion.div>
      </div>

      {/* Label */}
      <motion.span
        animate={{ y: [-2, 2, -2] }}
        transition={{ repeat: Infinity, duration: 4 + delay * 2, ease: "easeInOut", delay: 0.2 }}
        className="text-xs sm:text-sm font-bold text-slate-800 bg-white/95 backdrop-blur-xl px-4 py-1.5 rounded-full shadow-md border border-slate-100"
      >
        {label}
      </motion.span>

      {/* Lateral Glass Tooltip */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: tooltipAlign === "bottom" ? "-50%" : tooltipAlign === "right" ? -16 : 16, y: tooltipAlign === "bottom" ? 16 : "-50%" }}
            animate={{ opacity: 1, scale: 1, x: tooltipAlign === "bottom" ? "-50%" : 0, y: tooltipAlign === "bottom" ? 0 : "-50%" }}
            exit={{ opacity: 0, scale: 0.88, x: tooltipAlign === "bottom" ? "-50%" : 0, y: tooltipAlign === "bottom" ? 16 : "-50%" }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className={`absolute ${tooltipAlign === "bottom" ? "top-[115%] left-1/2" : `top-1/2 ${tooltipAlign === "right" ? "left-[115%]" : "right-[115%]"}`} w-48 sm:w-64 p-3 sm:p-4 bg-white/95 backdrop-blur-xl shadow-[0_16px_40px_-8px_rgba(0,0,0,0.12)] z-50 rounded-2xl border border-slate-100 pointer-events-none overflow-visible`}
          >
            <div className={`absolute ${tooltipAlign === "bottom" ? "top-0 left-0 right-0 h-1 bg-gradient-to-r" : `top-0 bottom-0 w-1 bg-gradient-to-b ${tooltipAlign === "right" ? "left-0" : "right-0"}`} from-accent to-secondary rounded-full`} />
            <p className={`text-xs font-semibold leading-relaxed text-slate-700 text-right ${tooltipAlign === "bottom" ? "px-2 pt-1" : tooltipAlign === "right" ? "pr-1 pl-3" : "pl-1 pr-3"} min-h-[40px]`}>
              <TypewriterText text={description} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
}

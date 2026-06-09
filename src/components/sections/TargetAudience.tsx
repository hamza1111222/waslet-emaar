"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Building2, HardHat, Hammer, Truck, Factory, ShieldCheck, MessageSquare, FileText, ClipboardList, BarChart3, Settings, Shield } from "lucide-react";

const audiences = [
  // Left Side
  {
    id: "owner",
    title: "مالك عقار",
    desc: "انشر مشروعك واحصل على أفضل العروض من مهندسين ومقاولين وموردين موثوقين.",
    icon: <Home className="w-6 h-6 text-blue-500" />,
    color: "bg-blue-50 text-blue-500",
    lineColor: "#3B82F6",
    path: "M 300 100 C 400 100, 450 250, 500 250",
    nodePos: { x: 380, y: 120 },
    nodeIcon: <ShieldCheck className="w-4 h-4" />,
    isRight: false,
    yPos: "top-4"
  },
  {
    id: "contractor",
    title: "مقاول",
    desc: "احصل على مشاريع تنفيذية مناسبة لقدراتك ووسع نطاق أعمالك بثقة ومصداقية.",
    icon: <HardHat className="w-6 h-6 text-orange-500" />,
    color: "bg-orange-50 text-orange-500",
    lineColor: "#F97316",
    path: "M 300 250 L 500 250",
    nodePos: { x: 390, y: 250 },
    nodeIcon: <FileText className="w-4 h-4" />,
    isRight: false,
    yPos: "top-1/2 -translate-y-1/2"
  },
  {
    id: "supplier",
    title: "مورد مواد",
    desc: "اعرض منتجاتك ووصل لعملاء جدد وزد مبيعاتك من خلال عروض أسعار تنافسية.",
    icon: <Truck className="w-6 h-6 text-green-500" />,
    color: "bg-green-50 text-green-500",
    lineColor: "#22C55E",
    path: "M 300 400 C 400 400, 450 250, 500 250",
    nodePos: { x: 430, y: 350 },
    nodeIcon: <ClipboardList className="w-4 h-4" />,
    isRight: false,
    yPos: "bottom-4"
  },
  // Right Side
  {
    id: "engineer",
    title: "مهندس",
    desc: "اعرض خدماتك الهندسية واستقبل مشاريع جديدة من ملاك العقارات بسهولة واحترافية.",
    icon: <Building2 className="w-6 h-6 text-amber-500" />,
    color: "bg-amber-50 text-amber-500",
    lineColor: "#F59E0B",
    path: "M 800 100 C 700 100, 650 250, 600 250",
    nodePos: { x: 720, y: 120 },
    nodeIcon: <MessageSquare className="w-4 h-4" />,
    isRight: true,
    yPos: "top-4"
  },
  {
    id: "workshop",
    title: "ورشة / فني",
    desc: "قدم خدماتك المتخصصة في السباكة والكهرباء والدهان واستقبل طلبات عمل قريبة منك.",
    icon: <Hammer className="w-6 h-6 text-purple-500" />,
    color: "bg-purple-50 text-purple-500",
    lineColor: "#A855F7",
    path: "M 800 250 L 600 250",
    nodePos: { x: 710, y: 250 },
    nodeIcon: <Shield className="w-4 h-4" />,
    isRight: true,
    yPos: "top-1/2 -translate-y-1/2"
  },
  {
    id: "company",
    title: "شركة تنفيذ",
    desc: "أدر مشاريعك الكبيرة وتعاون مع أفضل المهندسين والموردين في منصة واحدة.",
    icon: <Factory className="w-6 h-6 text-blue-600" />,
    color: "bg-blue-50 text-blue-600",
    lineColor: "#2563EB",
    path: "M 800 400 C 700 400, 650 250, 600 250",
    nodePos: { x: 670, y: 350 },
    nodeIcon: <ClipboardList className="w-4 h-4" />,
    isRight: true,
    yPos: "bottom-4"
  }
];

export function TargetAudience() {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Auto-play loop
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (!document.querySelector(':hover')) {
        setActiveId(audiences[i].id);
        i = (i + 1) % audiences.length;
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeAudience = audiences.find(a => a.id === activeId);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Ambient Golden Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-1.5 text-sm font-semibold text-blue-700 mb-6 shadow-sm"
          >
            جميع أطراف مشروعك في مكان واحد
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-900 mb-5"
          >
            من يستخدم وصلة إعمار؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto"
          >
            نربط جميع أطراف قطاع البناء والتشييد في منصة واحدة لتسهيل التواصل وتسريع إنجاز المشاريع بجودة أعلى وشفافية كاملة.
          </motion.p>
        </div>

        {/* Desktop Hub & Spoke */}
        <div className="relative max-w-[1100px] mx-auto hidden lg:block h-[500px]">
          
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            {audiences.map((aud) => {
              const isActive = activeId === aud.id;
              return (
                <g key={aud.id}>
                  {/* Background Line */}
                  <path 
                    d={aud.path} 
                    stroke="#E2E8F0" 
                    strokeWidth="2" 
                    fill="none" 
                  />
                  {/* Active Animated Line */}
                  <motion.path 
                    d={aud.path} 
                    stroke={aud.lineColor}
                    strokeWidth="3" 
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ 
                      pathLength: isActive ? 1 : 0, 
                      opacity: isActive ? 1 : 0 
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    strokeDasharray="8,8"
                  />
                  {/* Flowing Data Particles when active */}
                  {isActive && (
                    <motion.circle 
                      r="3" 
                      fill={aud.lineColor}
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      initial={{ offsetDistance: "0%" } as any}
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      animate={{ offsetDistance: "100%" } as any}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      style={{ offsetPath: `path('${aud.path}')` } as any}
                    />
                  )}

                  {/* Node Circle */}
                  <motion.circle 
                    cx={aud.nodePos.x} 
                    cy={aud.nodePos.y} 
                    r="16" 
                    fill="white" 
                    stroke={isActive ? aud.lineColor : "#E2E8F0"} 
                    strokeWidth="2"
                    animate={{ scale: isActive ? 1.2 : 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <g 
                    transform={`translate(${aud.nodePos.x - 8}, ${aud.nodePos.y - 8})`}
                    style={{ color: isActive ? aud.lineColor : "#94A3B8", transition: 'color 0.3s ease' }}
                  >
                    {aud.nodeIcon}
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Central Hub */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            animate={{ 
              scale: activeAudience ? 1.05 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div 
              className="w-44 h-44 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center relative transition-colors duration-500"
              style={{
                boxShadow: activeAudience ? `0 20px 40px -10px ${activeAudience.lineColor}40` : '0 20px 40px -10px rgba(0,0,0,0.1)',
                borderColor: activeAudience ? activeAudience.lineColor : 'transparent',
                borderWidth: '2px'
              }}
            >
              {/* Spinning decorative rings */}
              <div className="absolute -inset-4 rounded-full border border-blue-100 animate-[spin_10s_linear_infinite]" />
              <div 
                className="absolute -inset-8 rounded-full border-dashed animate-[spin_20s_linear_infinite_reverse] transition-colors duration-500" 
                style={{ borderColor: activeAudience ? `${activeAudience.lineColor}40` : '#E2E8F0', borderWidth: '1px' }}
              />
              
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none" className="mb-3">
                <rect x="4" y="8" width="8" height="20" rx="2" fill="#0F172A"/>
                <rect x="14" y="14" width="8" height="14" rx="2" fill="#2563EB"/>
                <rect x="24" y="8" width="4" height="20" rx="1" fill="#F59E0B"/>
              </svg>
              <h3 className="font-bold text-slate-900 text-lg">وصلة إعمار</h3>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">منصة واحدة تربط الجميع</p>
            </div>
          </motion.div>

          {/* Render Cards */}
          {audiences.map((aud, i) => (
            <div
              key={aud.id}
              className={`absolute ${aud.yPos} ${aud.isRight ? 'right-0' : 'left-0'} w-80 z-30 cursor-pointer`}
              onMouseEnter={() => setActiveId(aud.id)}
              onMouseLeave={() => setActiveId(null)}
            >
              <AudienceCard 
                title={aud.title} 
                desc={aud.desc} 
                icon={aud.icon}
                color={aud.color}
                lineColor={aud.lineColor}
                isActive={activeId === aud.id}
                delay={i * 0.1}
              />
            </div>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {audiences.map(aud => (
            <AudienceCardMobile 
              key={aud.id}
              title={aud.title} 
              desc={aud.desc} 
              icon={aud.icon} 
              color={aud.color}
              lineColor={aud.lineColor}
            />
          ))}
        </div>

        {/* Bottom Feature Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 max-w-[1100px] mx-auto bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-100 relative z-30"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-x-reverse divide-slate-100">
            <FeatureItem icon={<MessageSquare className="w-5 h-5 text-blue-500" />} title="تواصل مباشر" desc="تواصل سريع ومباشر بين جميع الأطراف." />
            <FeatureItem icon={<ShieldCheck className="w-5 h-5 text-blue-500" />} title="ثقة وشفافية" desc="تقييمات ومراجعات لضمان الجودة." />
            <FeatureItem icon={<BarChart3 className="w-5 h-5 text-blue-500" />} title="عروض مقارنة" desc="قارن بين العروض واختر الأنسب لك." />
            <FeatureItem icon={<Settings className="w-5 h-5 text-blue-500" />} title="إدارة أسهل" desc="أدوات ذكية تساعدك على إدارة مشروعك." />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// All cards now match exactly the screenshot: Border Right, Text Right, Icon Left.
function AudienceCard({ title, desc, icon, color, lineColor, isActive, delay }: { title: string; desc: string; icon: React.ReactNode; color: string; lineColor: string; isActive?: boolean; delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      animate={{ 
        y: isActive ? -5 : 0,
        scale: isActive ? 1.02 : 1,
      }}
      className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center gap-4 transition-all duration-300 relative overflow-hidden"
      style={{
        boxShadow: isActive ? `0 20px 40px -10px ${lineColor}40` : '0 10px 30px -10px rgba(0,0,0,0.1)',
        borderRight: `4px solid ${lineColor}`
      }}
    >
      {/* Background glow when active */}
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.05 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundColor: lineColor }}
          />
        )}
      </AnimatePresence>

      <div className="text-right flex-1">
        <h4 className="font-bold text-slate-900 mb-1.5 text-base">{title}</h4>
        <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{desc}</p>
      </div>
      <div className={`w-14 h-14 rounded-full ${color} flex items-center justify-center flex-shrink-0 relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
        {icon}
      </div>
    </motion.div>
  );
}

function AudienceCardMobile({ title, desc, icon, color, lineColor }: { title: string; desc: string; icon: React.ReactNode; color: string; lineColor: string }) {
  return (
    <div 
      className="bg-white rounded-2xl shadow-sm p-5 flex justify-between items-center gap-4"
      style={{ borderRight: `4px solid ${lineColor}` }}
    >
      <div className="text-right flex-1">
        <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center text-center px-4">
      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-3 transition-transform hover:scale-110 cursor-default">
        {icon}
      </div>
      <h4 className="font-bold text-slate-800 text-sm mb-1">{title}</h4>
      <p className="text-[11px] text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}

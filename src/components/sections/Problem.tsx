"use client";

import { motion } from "framer-motion";
import { AlertCircle, SearchX, SplitSquareHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    title: "صعوبة العثور على متخصصين موثوقين",
    description: "يعاني أصحاب العقارات من إيجاد مقاولين أو مهندسين معتمدين وذوي كفاءة عالية، مما يزيد من مخاطر التأخير ورداءة التنفيذ.",
    icon: <SearchX className="w-8 h-8 text-red-500" />,
  },
  {
    title: "غياب الشفافية في الأسعار",
    description: "التفاوت الكبير في عروض الأسعار وعدم وضوح التكاليف الحقيقية للمواد والخدمات يؤدي إلى تجاوز الميزانيات المحددة للمشاريع.",
    icon: <AlertCircle className="w-8 h-8 text-orange-500" />,
  },
  {
    title: "تشتت عملية البناء بين عدة أطراف",
    description: "إدارة التواصل بين المهندس والمقاول والمورد بشكل فردي عملية مرهقة تسبب الكثير من سوء الفهم والأخطاء التنفيذية.",
    icon: <SplitSquareHorizontal className="w-8 h-8 text-blue-500" />,
  }
];

export function Problem() {
  return (
    <section id="problem" className="py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
      {/* Ambient Golden Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] translate-x-1/3 -translate-y-1/2 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary mb-4">
            لماذا وصلة إعمار؟
          </h2>
          <p className="text-lg text-muted-foreground">
            قطاع البناء والتشييد يعاني من تحديات تقليدية تعرقل سير المشاريع. نحن هنا لحل هذه المشاكل من جذورها.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-lg transition-all duration-300 bg-white group">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {problem.icon}
                  </div>
                  <CardTitle className="text-xl text-primary">{problem.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

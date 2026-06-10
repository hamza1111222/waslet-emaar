import { MessageCircle, Share2, Globe, Hash, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <Image 
                src="/logo.png" 
                alt="وصلة إعمار" 
                width={160} 
                height={160} 
                className="h-16 sm:h-20 w-auto object-contain bg-white/5 rounded-xl p-2 backdrop-blur-sm" 
              />
            </div>
            <p className="max-w-xs mb-6 leading-relaxed">
              المنصة الرقمية المتكاملة لقطاع البناء والتشييد، نربط جميع الأطراف لضمان تنفيذ المشاريع بأعلى جودة وموثوقية.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Hash className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><a href="#problem" className="hover:text-white transition-colors">عن المنصة</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">كيف نعمل</a></li>
              <li><a href="#waitlist" className="hover:text-white transition-colors">انضم إلينا</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>دمشق، سوريا</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span dir="ltr">+963 930 417 229</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span>h.albarra@wasletemaar.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} وصلة إعمار. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

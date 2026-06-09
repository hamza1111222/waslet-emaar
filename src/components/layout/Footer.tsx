import { MessageCircle, Share2, Globe, Hash, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6" dir="ltr">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <rect x="4" y="8" width="8" height="20" rx="2" fill="#ffffff"/>
                <rect x="14" y="14" width="8" height="14" rx="2" fill="#2563EB"/>
                <rect x="24" y="8" width="4" height="20" rx="1" fill="#F59E0B"/>
              </svg>
              <div className="flex flex-col justify-center">
                <span className="text-[1.1rem] font-extrabold tracking-tight text-white leading-none">
                  وصلة إعمار
                </span>
                <span className="text-[0.6rem] font-medium tracking-wide text-slate-400 mt-1 leading-none">
                  منصة واحدة تربط الجميع
                </span>
              </div>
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

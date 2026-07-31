import { Sprout, Phone, Mail, MapPin, ShieldCheck, Landmark } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-zinc-300 border-t border-zinc-800" id="main-app-footer">
      
      {/* Top Banner: Government Stamp */}
      <div className="bg-gradient-to-r from-[#F7941E] to-[#FBB040] py-4 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <Landmark size={20} className="text-white shrink-0" />
            <span className="text-xs md:text-sm font-black tracking-wide">
              المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية - جمهورية السودان
            </span>
          </div>
          <div className="hidden sm:block text-white/50">|</div>
          <div className="flex items-center gap-1 text-xs font-bold">
            <ShieldCheck size={16} />
            <span>خاضع للرقابة والحجر الزراعي الحكومي المباشر</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand details */}
          <div className="md:col-span-1 space-y-4 text-right">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F7941E] to-[#FBB040] flex items-center justify-center text-white font-black shadow-sm">
                <Sprout size={22} />
              </div>
              <div>
                <span className="text-base font-black text-white block leading-tight">المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية</span>
                <span className="text-[10px] text-zinc-400 block mt-0.5">Digital platform of the Ministry of Production and Economic Resources</span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              مشروع قومي ورسمي تحت رعاية وزارة الإنتاج والموارد الاقتصادية لتطوير ورقمنة القطاع الزراعي السوداني، وربط المنتجين والمشترين، وتوثيق الصادرات وعرض الأسعار اليومية الرسمية.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs text-orange-400 font-bold">
                نسخة تجريبية حكومية v1.0
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-white border-r-2 border-[#F7941E] pr-2.5">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  الصفحة الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('crops')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  دليل وعرض المحاصيل
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('users')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  لوحة التحكم والملف الموحد
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('static')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  من نحن وأهداف المنصة
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Guidelines & Policies */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-white border-r-2 border-[#F7941E] pr-2.5">
              السياسات والشروط
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button onClick={() => setActiveTab('static')} className="hover:text-white hover:underline transition-all cursor-pointer text-right">
                  كيف تعمل المنصة ومراكز البائع والمشتري
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('static')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  الأسئلة الشائعة والتحقق
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('static')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  سياسة الخصوصية والأمن الرقمي
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('static')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  شروط الاستخدام وأحكام التصدير
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contact info */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-white border-r-2 border-[#F7941E] pr-2.5">
              اتصل بنا (الإدارة العامة للصادرات)
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#F7941E] shrink-0 mt-0.5" />
                <span>وزارة الزراعة والغابات، الخرطوم / بورتسودان، جمهورية السودان</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#F7941E] shrink-0" />
                <span className="font-mono" dir="ltr">+249 123 456 789</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#F7941E] shrink-0" />
                <span className="font-mono">export@enma.gov.sd</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-zinc-800/80 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>
            © {currentYear} منصة إنما الزراعية - جميع الحقوق محفوظة لوزارة الزراعة والغابات، جمهورية السودان.
          </p>
          <div className="flex items-center gap-4">
            <span>تطوير وإشراف: المركز القومي للمعلومات الزراعية</span>
            <span>•</span>
            <span>شروط الاستيراد FOB & CIF معتمدة</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

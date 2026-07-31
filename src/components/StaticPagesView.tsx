import React, { useState } from 'react';
import { STATIC_INFO, FAQ_DATA } from '../data';
import { 
  Building, Target, ShieldCheck, HelpCircle, Phone, 
  MapPin, Mail, ChevronDown, CheckCircle2, FileText, Scale 
} from 'lucide-react';

export default function StaticPagesView() {
  const [activeSubTab, setActiveSubTab] = useState<'about' | 'goals' | 'how' | 'faq' | 'contact' | 'privacy' | 'terms'>('about');
  
  // FAQ toggles
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [messageSubmitted, setMessageSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessageSubmitted(true);
    setTimeout(() => {
      setMessageSubmitted(false);
      setContactName('');
      setContactMessage('');
      alert('شكراً لك، تم إرسال رسالتك لوزارة الزراعة وسيتواصل معك الدعم الفني قريباً.');
    }, 1500);
  };

  const subTabs = [
    { id: 'about', label: 'من نحن', icon: Building },
    { id: 'goals', label: 'أهداف المنصة', icon: Target },
    { id: 'how', label: 'كيف تعمل المنصة', icon: ShieldCheck },
    { id: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
    { id: 'contact', label: 'اتصل بنا', icon: Phone },
    { id: 'privacy', label: 'سياسة الخصوصية', icon: FileText },
    { id: 'terms', label: 'شروط الاستخدام', icon: Scale },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 md:p-10 shadow-sm text-right" id="static-pages-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar sub tabs selection (4 cols) */}
        <div className="lg:col-span-3 space-y-2 border-l lg:border-l border-r-0 border-zinc-100 dark:border-zinc-800 lg:pl-6 pb-6 lg:pb-0">
          <span className="block text-[11px] font-black text-zinc-400 mb-4 uppercase tracking-wider">
            أقسام الدعم والمعلومات الحكومية:
          </span>
          <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none">
            {subTabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as any)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 lg:shrink w-full ${
                    isActive
                      ? 'bg-[#F7941E] text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-950/40'
                  }`}
                  id={`subtab-${tab.id}`}
                >
                  <TabIcon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Static content render view (9 cols) */}
        <div className="lg:col-span-9 flex flex-col justify-between">
          
          {/* About us page */}
          {activeSubTab === 'about' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">التعريف بالمنصة</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">من نحن</h3>
              </div>
              <div className="space-y-4 text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <p className="font-bold text-zinc-800 dark:text-zinc-200">
                  {STATIC_INFO.aboutAr}
                </p>
                <p>
                  لقد صُممت المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية بهدف تعزيز الموثوقية التامة والحد من الوسطاء في سلسلة التجارة الخارجية للمحاصيل، متيحين حلاً تقنياً حكومياً آمناً يوحد بورصة الأسعار المحلية ويجعلها في متناول التجار عالمياً، مع تدعيم جودة المنتج بشهادات الصحة والتحليل المعملي.
                </p>
              </div>
            </div>
          )}

          {/* Platform Goals page */}
          {activeSubTab === 'goals' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">الرؤية والرسالة</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">أهداف المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية</h3>
              </div>
              
              <div className="space-y-3.5 text-xs md:text-sm text-zinc-600 dark:text-zinc-300">
                {STATIC_INFO.goalsAr.map((goal, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850">
                    <CheckCircle2 size={16} className="text-[#F7941E] shrink-0 mt-0.5" />
                    <p className="leading-relaxed font-bold">{goal}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* How it works page */}
          {activeSubTab === 'how' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">دليل الاستخدام</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">كيف تعمل المنصة</h3>
              </div>
              
              <div className="space-y-4 text-xs md:text-sm text-zinc-600 dark:text-zinc-300">
                {STATIC_INFO.howItWorksAr.map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start relative pb-2 last:pb-0">
                    <div className="w-8 h-8 rounded-full bg-[#F7941E] text-white font-black flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-850 flex-1">
                      <p className="leading-relaxed font-bold">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs page */}
          {activeSubTab === 'faq' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">قسم الاستفسارات والتحقق</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">الأسئلة الشائعة</h3>
              </div>

              <div className="space-y-3">
                {FAQ_DATA.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div 
                      key={index} 
                      className="border border-zinc-200/60 dark:border-zinc-800 rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full flex justify-between items-center px-4 py-3.5 bg-zinc-50 dark:bg-zinc-950 hover:bg-zinc-100/50 dark:hover:bg-zinc-900 transition-colors text-right text-xs md:text-sm font-black text-zinc-800 dark:text-zinc-200"
                      >
                        <span>{faq.questionAr}</span>
                        <ChevronDown size={16} className={`text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-5 py-4 bg-white dark:bg-zinc-900 text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80">
                          {faq.answerAr}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Contact us page */}
          {activeSubTab === 'faq' ? null : activeSubTab === 'contact' ? (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">الإدارة العامة للصادرات والتبادل</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">اتصل بنا</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-600 dark:text-zinc-300">
                <div className="space-y-4">
                  <p className="leading-relaxed">
                    يسعدنا استقبال استفساراتكم واقتراحاتكم بخصوص تداول وتصدير المحاصيل عبر مقرنا أو وسائل الاتصال الرسمية التابعة للوزارة.
                  </p>
                  
                  <div className="space-y-3 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                    <div className="flex items-center gap-2.5">
                      <MapPin size={16} className="text-[#F7941E] shrink-0" />
                      <span>جمهورية السودان، بورتسودان، وزارة الزراعة والغابات</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={16} className="text-[#F7941E] shrink-0" />
                      <span className="font-mono">+249 123 456 789</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={16} className="text-[#F7941E] shrink-0" />
                      <span className="font-mono">support@enma.gov.sd</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-3 p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-2xl">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-zinc-500">اسم المتابع أو الشركة:</label>
                    <input
                      type="text"
                      required
                      placeholder="اسمك الكريم"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#F7941E]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-zinc-500">نص الرسالة أو الاستفسار:</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="كيف يمكننا مساعدتك اليوم؟"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#F7941E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-2.5 rounded-xl font-bold transition-all cursor-pointer"
                  >
                    {messageSubmitted ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                  </button>
                </form>
              </div>
            </div>
          ) : null}

          {/* Privacy Policy page */}
          {activeSubTab === 'privacy' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">سرية المعلومات الشخصية والتجارية</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">سياسة الخصوصية</h3>
              </div>
              <div className="space-y-4 text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <p className="font-bold text-zinc-800 dark:text-zinc-200">
                  تلتزم إدارة منصة إنما بحماية كافة بيانات المستخدمين والشركات الوطنية والأجنبية المسجلة بالمنصة.
                </p>
                <p>
                  تخضع جميع عمليات الاستيراد والتصدير والتراخيص لرقابة أمن المعلومات الحكومي السوداني لضمان سرية الصفقات وصحة الشهادات المختبرية وحق الملكية الفكرية والبيانات المالية الحساسة.
                </p>
              </div>
            </div>
          )}

          {/* Terms of Use page */}
          {activeSubTab === 'terms' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black text-[#F7941E] bg-orange-50 dark:bg-orange-950/30 px-3 py-1 rounded-full uppercase">قوانين التداول والتصدير المعتمدة</span>
                <h3 className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white mt-2">شروط الاستخدام</h3>
              </div>
              <div className="space-y-4 text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <p className="font-bold text-zinc-800 dark:text-zinc-200">
                  شروط الاستخدام المعتمدة تضمن التزام كافة الأطراف ببنود الاستيراد الرسمية وفقاً للقانون الزراعي والقانون التجاري لجمهورية السودان.
                </p>
                <p>
                  يُلزم كل بائع مزارع أو شركة برفع بيانات حقيقية مطابقة للتحاليل المعملية وشهادات الحجر النباتي المعتمدة، ويلتزم المشتري بإتمام المدفوعات والاتفاقية بموجب الشروط المتفق عليها كـ FOB أو CIF.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

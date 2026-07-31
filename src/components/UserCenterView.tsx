import React, { useState } from 'react';
import { 
  UserCheck, ShieldCheck, Mail, Lock, FileText, UploadCloud, 
  MapPin, Phone, Star, Building2, CheckCircle2, AlertCircle, 
  Scale, Download, Plus, Trash2, Edit2, LogOut, Briefcase
} from 'lucide-react';
import { CROPS_DATA } from '../data';
import { Crop } from '../types';

export default function UserCenterView() {
  // Navigation flow state: 'login' | 'register' | 'complete-profile' | 'dashboard'
  const [flow, setFlow] = useState<'login' | 'register' | 'complete-profile' | 'dashboard'>('dashboard');
  
  // Register fields
  const [role, setRole] = useState<'producer' | 'buyer'>('producer');
  const [nationalId, setNationalId] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('rasta307@gmail.com');
  const [phone, setPhone] = useState('+249 912 345 678');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('rasta307@gmail.com');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  
  // Complete Profile fields
  const [licenseNo, setLicenseNo] = useState('EXP-8842-2026');
  const [warehouseCity, setWarehouseCity] = useState('شندي، ولاية نهر النيل');
  const [experienceYears, setExperienceYears] = useState('12 سنة في زراعة السمسم الأبيض');

  // Dashboard crops state (local crops managed by the user)
  const [myCrops, setMyCrops] = useState<Crop[]>([
    CROPS_DATA[0], // Sesame
    CROPS_DATA[4], // Sorghum
  ]);

  const [newCropName, setNewCropName] = useState('');
  const [newCropPrice, setNewCropPrice] = useState('');
  const [newCropQty, setNewCropQty] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setFlow('dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setFlow('complete-profile');
  };

  const handleCompleteProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setFlow('dashboard');
  };

  const handleAddNewCrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCropName || !newCropPrice || !newCropQty) return;

    const added: Crop = {
      id: `custom-crop-${Date.now()}`,
      nameAr: newCropName,
      nameEn: 'Custom Registered Crop',
      categoryAr: 'محاصيل نقدية',
      categoryEn: 'Cash Crops',
      specificationsAr: 'منتج محلي تم إضافته يدوياً وتوثيقه مبدئياً بانتظار فحص الحجر الزراعي.',
      specificationsEn: 'Manually added custom crop, awaiting quarantine approval.',
      approxPriceAr: `${newCropPrice}$ للطن`,
      approxPriceEn: `$${newCropPrice} per Ton`,
      approxPriceMin: parseInt(newCropPrice) || 500,
      approxPriceMax: (parseInt(newCropPrice) || 500) + 100,
      availableQuantityAr: newCropQty,
      availableQuantityEn: newCropQty,
      seasonAr: 'الموسم الحالي',
      seasonEn: 'Current Season',
      sellerInfo: {
        company: companyName || 'تعاونية مزارعي السودان المتحدين',
        location: warehouseCity || 'بورتسودان',
        rating: 5.0,
        previousDealsCount: 1
      },
      phytosanitaryCertificate: true,
      labAnalysis: {
        moisture: '6.5%',
        impurities: '1.0%'
      },
      preparationPeriodAr: '3 أيام عمل',
      preparationPeriodEn: '3 days',
      shippingPortAr: 'ميناء بورتسودان',
      shippingPortEn: 'Port Sudan',
      deliveryTerms: 'FOB',
      reviews: [],
      imageName: 'sesame',
      imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800'
    };

    setMyCrops([added, ...myCrops]);
    setNewCropName('');
    setNewCropPrice('');
    setNewCropQty('');
    alert('تمت إضافة المحصول بنجاح وحفظه كمسودة معتمدة!');
  };

  const handleDeleteCrop = (id: string) => {
    setMyCrops(myCrops.filter(c => c.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto py-4 text-right" id="user-center-container">
      
      {/* 1. Login Flow */}
      {flow === 'login' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center mx-auto shadow-xs">
              <ShieldCheck size={28} />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] dark:text-white">تسجيل الدخول الموحد</h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">بوابة التوثيق الرقمية للمزارعين، المنتجين والمستوردين لجمهورية السودان</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 max-w-md mx-auto">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">الرقم الوطني أو البريد الإلكتروني الرسمي:</label>
              <div className="relative">
                <Mail className="absolute right-3.5 top-3.5 text-zinc-400" size={16} />
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="مثال: rasta307@gmail.com أو الرقم الوطني"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pr-10 pl-4 py-3 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">كلمة المرور المشفرة:</label>
              <div className="relative">
                <Lock className="absolute right-3.5 top-3.5 text-zinc-400" size={16} />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pr-10 pl-4 py-3 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-850 dark:text-white font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <button type="button" className="text-[#F7941E] hover:underline">نسيت كلمة المرور؟</button>
              <button type="button" onClick={() => setFlow('register')} className="text-zinc-500 font-bold hover:text-zinc-700">إنشاء حساب جديد بالمنصة</button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-3 rounded-xl font-bold text-xs transition-all shadow-md shadow-orange-500/10 cursor-pointer"
            >
              دخول البوابة الموحدة
            </button>
          </form>
        </div>
      )}

      {/* 2. Register Flow */}
      {flow === 'register' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] dark:text-white">إنشاء حساب جديد موحد بالمنصة</h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">سجل كبائع مزارع أو مستورد دولي للاستفادة من مزايا تتبع المحاصيل الزراعية</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4 max-w-md mx-auto">
            {/* Role Pick */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">تحديد الصفة والنوع للتوثيق:</label>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setRole('producer')}
                  className={`p-3 rounded-xl border font-bold text-center cursor-pointer ${
                    role === 'producer' 
                      ? 'border-[#F7941E] bg-orange-50/20 text-[#F7941E]' 
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  منتج مزارع / جمعية تعاونية
                </button>
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className={`p-3 rounded-xl border font-bold text-center cursor-pointer ${
                    role === 'buyer' 
                      ? 'border-[#F7941E] bg-orange-50/20 text-[#F7941E]' 
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  مستورد دولي / شركة تجارية
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">اسم الكيان أو المزارع الرباعي:</label>
              <input
                type="text"
                required
                placeholder="مثال: شركة الجزيرة للغلال"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">الرقم الوطني / السجل التجاري:</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: 1-124-8842-1"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">رقم الهاتف:</label>
                <input
                  type="tel"
                  required
                  placeholder="مثال: +249912345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">البريد الإلكتروني الرسمي:</label>
              <input
                type="email"
                required
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] font-mono"
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <button type="button" onClick={() => setFlow('login')} className="text-zinc-500 font-bold hover:text-zinc-700">لديك حساب بالفعل؟ سجل دخولك</button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-3 rounded-xl font-bold text-xs transition-all shadow-md shadow-orange-500/10 cursor-pointer"
            >
              الاستمرار لإكمال ملف التوثيق
            </button>
          </form>
        </div>
      )}

      {/* 3. Complete Profile Flow */}
      {flow === 'complete-profile' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] dark:text-white">إكمال ملف العضو الموثق (خطوة نهائية)</h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">يرجى توفير معلومات إضافية لإكمال عملية الفحص من وزارة الزراعة</p>
          </div>

          <form onSubmit={handleCompleteProfile} className="space-y-4 max-w-md mx-auto text-xs">
            
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">رقم ترخيص وزارة التجارة أو الزراعة إن وجد:</label>
              <input
                type="text"
                placeholder="EXP-XXXX-XXXX"
                value={licenseNo}
                onChange={(e) => setLicenseNo(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 font-bold focus:outline-none focus:border-[#F7941E] font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">موقع المخازن أو الأراضي الزراعية الرئيسية:</label>
              <input
                type="text"
                placeholder="مثال: شندي، ولاية نهر النيل"
                value={warehouseCity}
                onChange={(e) => setWarehouseCity(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 font-bold focus:outline-none focus:border-[#F7941E]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">الخبرة ونوع الزراعة المتخصصة:</label>
              <textarea
                rows={2}
                placeholder="مثال: 12 سنة في زراعة السمسم الأبيض وذرة فتريتة"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 font-bold focus:outline-none focus:border-[#F7941E]"
              />
            </div>

            {/* Document upload simulation */}
            <div className="space-y-2 p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 rounded-2xl">
              <span className="block font-bold text-zinc-700 dark:text-zinc-300">أرفق نسخة من رخصة التجارة أو ملكية الأرض (PDF):</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => alert('تم تفعيل مستعرض المستندات، تم رفع الترخيص بنجاح!')}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <UploadCloud size={12} />
                  <span>اختر الملف</span>
                </button>
                <span className="text-[10px] text-emerald-600 font-bold">تم رفع ملف التجارة_رقم_12.pdf</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-3 rounded-xl font-bold text-xs transition-all shadow-md cursor-pointer"
            >
              حفظ الملف والتحول إلى لوحة المزارع
            </button>
          </form>
        </div>
      )}

      {/* 4. Dashboard (لوحة المستخدم) */}
      {flow === 'dashboard' && (
        <div className="space-y-8">
          
          {/* User Meta header */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3 text-right">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center font-black">
                <Briefcase size={26} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-lg font-black text-zinc-800 dark:text-white">تعاونية مزارعي السودان المتحدين</h3>
                  <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5">
                    <CheckCircle2 size={10} />
                    موثق حكومياً
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">الرقم التعريفي: EXP-8842-2026 | البريد الإلكتروني: rasta307@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFlow('complete-profile')}
                className="text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:text-[#F7941E] px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-all cursor-pointer"
              >
                تعديل الملف الموحد
              </button>
              <button
                onClick={() => setFlow('login')}
                className="p-2.5 text-zinc-400 hover:text-rose-500 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-950 transition-all cursor-pointer"
                title="تسجيل الخروج"
              >
                <LogOut size={16} />
              </button>
            </div>

          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-right">
            
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl">
              <span className="text-[10px] text-zinc-400 font-bold block">مجموع المحاصيل المعروضة</span>
              <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono mt-1 block">
                {myCrops.length} محاصيل
              </span>
              <span className="text-[9px] text-emerald-500 font-bold">100% معتمد للتصدير</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl">
              <span className="text-[10px] text-zinc-400 font-bold block">طلبات عروض الأسعار الواردة</span>
              <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono mt-1 block">
                4 طلبات نشطة
              </span>
              <span className="text-[9px] text-[#F7941E] font-bold">بانتظار مراجعتك</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl">
              <span className="text-[10px] text-zinc-400 font-bold block">طلبات العينات المشحونة</span>
              <span className="text-xl md:text-2xl font-black text-[#F7941E] font-mono mt-1 block">
                2 شحنات
              </span>
              <span className="text-[9px] text-zinc-400 font-bold">عبر البريد السريع الدولي</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl">
              <span className="text-[10px] text-zinc-400 font-bold block">تقييم المشترين الدوليين</span>
              <span className="text-xl md:text-2xl font-black text-[#FBB040] font-mono mt-1 block flex items-center gap-1">
                <Star size={18} fill="#FBB040" />
                4.9 / 5
              </span>
              <span className="text-[9px] text-zinc-400 font-bold">بناءً على 142 تقييم</span>
            </div>

          </div>

          {/* Add custom crop & view crops panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Add crop form (5 cols) */}
            <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 shadow-inner space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Plus className="text-[#F7941E]" size={18} />
                <h4 className="font-black text-zinc-800 dark:text-white text-sm">إدراج وإعلان محصول زراعي جديد</h4>
              </div>

              <form onSubmit={handleAddNewCrop} className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 mb-1">اسم المحصول (بالعربية):</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: ذرة ود أحمد ممتاز"
                    value={newCropName}
                    onChange={(e) => setNewCropName(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#F7941E] text-zinc-850 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">السعر التقريبي (بالدولار/طن):</label>
                    <input
                      type="number"
                      required
                      placeholder="مثال: 950"
                      value={newCropPrice}
                      onChange={(e) => setNewCropPrice(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#F7941E] font-mono text-zinc-850 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">الكمية والتوفر المتاحة:</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: 300 طن متري جاهز"
                      value={newCropQty}
                      onChange={(e) => setNewCropQty(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#F7941E] text-zinc-850 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-2.5 rounded-xl font-bold transition-all cursor-pointer"
                >
                  إضافة المحصول لقائمتي المعتمدة
                </button>
              </form>

              <div className="pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[10px] text-zinc-500 leading-normal flex items-start gap-2">
                <AlertCircle size={14} className="text-[#F7941E] shrink-0 mt-0.5" />
                <span>بعد إضافة المحصول، سيخضع لفحص مستندات الحجر الزراعي والتحليل المعملي للرطوبة قبل تنشيطه للظهور دولياً.</span>
              </div>
            </div>

            {/* Managed crops list (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-black text-zinc-800 dark:text-white text-sm">محاصيلي المدرجة بالمنصة:</h4>
              
              <div className="space-y-3">
                {myCrops.map((crop) => (
                  <div
                    key={crop.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl p-4 flex justify-between items-center"
                  >
                    <div>
                      <span className="text-[9px] font-bold bg-orange-50 dark:bg-orange-950/20 text-[#F7941E] px-2 py-0.5 rounded">
                        {crop.categoryAr}
                      </span>
                      <h5 className="font-bold text-zinc-800 dark:text-zinc-100 text-sm mt-1">{crop.nameAr}</h5>
                      <div className="flex gap-4 text-[10px] text-zinc-400 mt-1">
                        <span>السعر: <strong className="font-mono text-zinc-700 dark:text-zinc-300">{crop.approxPriceAr}</strong></span>
                        <span>الكمية: <strong className="text-zinc-700 dark:text-zinc-300">{crop.availableQuantityAr}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => alert('تفاصيل فحص الحجر مستوفاة بنسبة 100%')}
                        className="text-xs bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 font-bold px-2.5 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-900"
                      >
                        معتمد ونشط ✓
                      </button>
                      <button
                        onClick={() => handleDeleteCrop(crop.id)}
                        className="p-2 text-zinc-400 hover:text-rose-500 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-all cursor-pointer"
                        title="حذف المحصول"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Pending RFQ lists for mock trader simulation */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-xs">
            <h4 className="font-black text-zinc-800 dark:text-white text-sm">طلبات وعروض أسعار المستوردين الأخيرة الواردة:</h4>
            
            <div className="space-y-3">
              <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">شركة الشرق للاستيراد - دبي</span>
                    <span className="text-[10px] font-mono text-zinc-400">ENMA-994321-2026</span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    نطلب عرض سعر رسمي لعدد 150 طن سمسم أبيض ممتاز تسليم FOB بورتسودان.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => alert('تم قبول الطلب وبدء تحضير الفاتورة')}
                    className="bg-[#F7941E] hover:bg-[#FBB040] text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    تقديم عرض سعر
                  </button>
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-50 dark:bg-orange-950/20 px-2 py-1 rounded">جديد</span>
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">PharmaFood Europe - ألمانيا</span>
                    <span className="text-[10px] font-mono text-zinc-400">ENMA-884210-2026</span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    نرجو إرسال مستندات الحجر والتحليل المعملي الأخير لصمغ الهشاب.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-lg">تم إرسال المستندات ✓</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

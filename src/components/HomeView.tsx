import React, { useState } from 'react';
import { CROPS_DATA, DAILY_PRICES, NEWS_DATA, STATIC_INFO } from '../data';
import { Crop } from '../types';
import InteractiveMap from './InteractiveMap';
import { 
  TrendingUp, TrendingDown, Minus, ArrowUpRight, Scale, Calculator, 
  Newspaper, ShieldCheck, Download, UploadCloud, Users, CheckCircle2, 
  MapPin, HelpCircle, FileText, ChevronRight, Calendar, AlertTriangle
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavigateToCrops: () => void;
  onNavigateToUsers: () => void;
  onSelectCrop: (crop: Crop) => void;
}

export default function HomeView({ onNavigateToCrops, onNavigateToUsers, onSelectCrop }: HomeViewProps) {
  // Calculator state
  const [calcCropId, setCalcCropId] = useState(CROPS_DATA[0].id);
  const [calcTons, setCalcTons] = useState(10);
  
  // News state (for popup read more)
  const [activeNews, setActiveNews] = useState<any>(null);
  
  // File upload state for mock excel
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Get selected crop for pricing calculator
  const selectedCalcCrop = CROPS_DATA.find(c => c.id === calcCropId) || CROPS_DATA[0];

  const handleMockUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadProgress('جاري مراجعة وفحص ملف الإكسل حكومياً...');
      setUploadedFileName(file.name);
      setTimeout(() => {
        setUploadProgress('تم استيراد وتحديث قائمة المنتجات والأسعار بنجاح! تم التحقق من 8 مدخلات.');
      }, 2000);
    }
  };

  return (
    <div className="space-y-16 pb-16" id="home-view-container">
      
      {/* 1. Hero Banner Section */}
      <section className="relative overflow-hidden bg-zinc-950 text-white rounded-3xl mt-6 p-8 md:p-16 border border-zinc-800 shadow-xl">
        {/* Aerial 45-degree background image of livestock and agricultural fodder fields */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none transition-transform duration-700"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000')`,
          }}
        />

        {/* Semi-transparent black layer (الطبقة السوداء الشفافة) over the field image */}
        <div className="absolute inset-0 bg-black/75 dark:bg-black/80 backdrop-blur-[1px] pointer-events-none" />

        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#F7941E_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Soft glowing ambient circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#F7941E]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#FBB040]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Text info */}
          <div className="lg:col-span-7 space-y-6 text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-bold text-[#FBB040]">
              <ShieldCheck size={14} className="text-[#F7941E]" />
              بوابة حكومية رسمية معتمدة لإدارة ورقمنة القطاع الزراعي
            </span>
            
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight text-white tracking-tight">
              المنصة الرقمية لوزارة <br />
              <span className="text-[#F7941E] bg-clip-text">الإنتاج والموارد الاقتصادية</span>
            </h2>

            <p className="text-xs md:text-sm text-zinc-400 font-medium font-mono -mt-2">
              Digital platform of the Ministry of Production and Economic Resources
            </p>
            
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
              النظام الحكومي الرقمي الموحد لوزارة الإنتاج والموارد الاقتصادية بجمهورية السودان. نربط المنتجين المحليين والجمعيات التعاونية بالمشترين والمستوردين محلياً ودولياً، مع توفير قائمة الأسعار الرسمية اليومية، وشهادات الفحص المعملي والحجر الزراعي، وتتبع حركة الإنتاج عبر الخريطة التفاعلية.
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onNavigateToCrops}
                className="bg-[#F7941E] hover:bg-[#FBB040] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md shadow-orange-500/10 cursor-pointer flex items-center gap-2"
              >
                تصفح دليل المحاصيل المتاحة
                <ArrowUpRight size={16} />
              </button>
              
              <button
                onClick={onNavigateToUsers}
                className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer"
              >
                بوابة التوثيق والتسجيل الحكومي
              </button>
            </div>

            {/* Micro Government stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80">
              <div>
                <span className="block text-xl md:text-2xl font-black text-[#FBB040] font-mono">1,200+</span>
                <span className="text-[10px] md:text-xs text-zinc-500 font-bold">بائع مزارع موثق</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-black text-[#FBB040] font-mono">45,000+</span>
                <span className="text-[10px] md:text-xs text-zinc-500 font-bold">طن صادر معتمد</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-black text-[#FBB040] font-mono">100%</span>
                <span className="text-[10px] md:text-xs text-zinc-500 font-bold">مطابقة للحجر النباتي</span>
              </div>
            </div>
          </div>

          {/* Hero visual image placeholder */}
          <div className="lg:col-span-5 bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700/60 p-6 rounded-2xl relative min-h-[250px] flex flex-col justify-between overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F7941E]/10 rounded-full blur-2xl" />
            <div className="flex items-center justify-between">
              <div className="p-2.5 bg-zinc-800/90 rounded-lg text-[#FBB040] border border-zinc-700">
                <Scale size={20} />
              </div>
              <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950/80 px-2 py-1 rounded border border-zinc-800">
                PORT_SUDAN_EX_LIVE
              </span>
            </div>

            <div className="my-4 text-right">
              <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest block">لقطة من حقول الجزيرة</span>
              <p className="text-sm font-bold text-white mt-1 leading-relaxed">
                استدامة الأرض والموارد، وجودة زراعية موروثة بأحدث تقنيات المعامل والتحقق الرقمي.
              </p>
            </div>

            {/* Micro Crop price flash overlay */}
            <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-zinc-300">السمسم الأبيض</span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">$1,180 / طن</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Official Daily Prices Section & Quick Calculator */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-8" id="prices-and-calc">
        
        {/* Prices list (7 cols) */}
        <div className="xl:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#F7941E] uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
                نشرة الأسعار الرسمية اليومية
              </span>
              <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
                أسعار تداول المحاصيل بأسواق الصادر
              </h3>
            </div>
            <span className="text-xs text-zinc-400 font-bold bg-zinc-100 dark:bg-zinc-800/80 px-3 py-1.5 rounded-lg">
              محدثة: اليوم
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DAILY_PRICES.map((price) => (
              <div
                key={price.cropNameAr}
                className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-4 shadow-xs transition-all hover:shadow-md"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-zinc-800 dark:text-zinc-100 text-sm">{price.cropNameAr}</h4>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono block mt-0.5">{price.cropNameEn}</span>
                  </div>
                  
                  {/* Trend Badge */}
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold font-mono ${
                    price.change === 'up' 
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600' 
                      : price.change === 'down'
                      ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600'
                      : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-500'
                  }`}>
                    {price.change === 'up' && <TrendingUp size={12} />}
                    {price.change === 'down' && <TrendingDown size={12} />}
                    {price.change === 'stable' && <Minus size={12} />}
                    {price.changeValue}
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <div className="text-xs text-zinc-400 dark:text-zinc-500">
                    {price.marketAr}
                  </div>
                  <div className="text-sm font-black text-[#F7941E] font-mono">
                    {price.priceRangeAr}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-orange-50/50 dark:bg-orange-950/10 border border-orange-100/80 dark:border-orange-950/30 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="text-[#F7941E] shrink-0 mt-0.5" size={16} />
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <strong>تنبيه للمتعاملين:</strong> هذه الأسعار استرشادية مبنية على آخر إغلاقات بورصات الأبيض والقضارف وبورتسودان. تختلف الأسعار الفعلية للتعاقد بناءً على شروط الشحن والتسليم ومستويات النقاوة ونسب الرطوبة المطلوبة.
            </p>
          </div>
        </div>

        {/* Dynamic Calculator (5 cols) */}
        <div className="xl:col-span-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] rounded-xl">
                <Calculator size={18} />
              </div>
              <div>
                <h4 className="font-black text-zinc-800 dark:text-white text-base">حاسبة الأسعار التقديرية للشحنات</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">احسب التكلفة اللوجستية والإنتاجية التقريبية</p>
              </div>
            </div>

            <div className="space-y-4">
              
              {/* Pick crop */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-1.5">اختر المحصول الزراعي:</label>
                <select
                  value={calcCropId}
                  onChange={(e) => setCalcCropId(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E]"
                >
                  {CROPS_DATA.map((crop) => (
                    <option key={crop.id} value={crop.id}>{crop.nameAr}</option>
                  ))}
                </select>
              </div>

              {/* Tonnage input */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-1.5">الكمية المطلوبة (بالطن المتري):</label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={calcTons}
                    onChange={(e) => setCalcTons(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-mono font-bold focus:outline-none focus:border-[#F7941E]"
                  />
                  <span className="absolute left-3 top-2.5 text-xs font-bold text-zinc-400 dark:text-zinc-500 pointer-events-none">طن متري</span>
                </div>
              </div>

            </div>

            {/* Live calculation summary */}
            <div className="mt-6 bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">السعر المتوسط الحالي للطن:</span>
                <span className="font-bold text-zinc-700 dark:text-zinc-200 font-mono">
                  ${selectedCalcCrop.approxPriceMin} - ${selectedCalcCrop.approxPriceMax}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">زمن التجهيز والتحضير الفني:</span>
                <span className="font-bold text-zinc-700 dark:text-zinc-200">
                  {selectedCalcCrop.preparationPeriodAr}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">ميناء المغادرة المعتمد:</span>
                <span className="font-bold text-zinc-700 dark:text-zinc-200">
                  {selectedCalcCrop.shippingPortAr}
                </span>
              </div>
              
              <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-3 flex justify-between items-center">
                <span className="text-xs font-bold text-[#F7941E]">القيمة الإجمالية التقريبية (FOB):</span>
                <span className="text-base md:text-lg font-black text-[#F7941E] font-mono">
                  ${(selectedCalcCrop.approxPriceMin * calcTons).toLocaleString()} - ${(selectedCalcCrop.approxPriceMax * calcTons).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
            <button
              onClick={() => onSelectCrop(selectedCalcCrop)}
              className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm cursor-pointer block text-center"
            >
              عرض معلومات البائع والتحاليل الفنية الكاملة
            </button>
          </div>
        </div>

      </section>

      {/* 3. Top Crops Section (أبرز المحاصيل) */}
      <section className="space-y-6" id="top-crops-section">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-[#F7941E] uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
              قائمة ممتازة
            </span>
            <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
              أبرز المحاصيل والمنتجات الجاهزة للشحن
            </h3>
          </div>
          <button
            onClick={onNavigateToCrops}
            className="text-xs font-bold text-[#F7941E] hover:text-[#FBB040] transition-colors flex items-center gap-1"
          >
            عرض كافة المحاصيل المتاحة ({CROPS_DATA.length})
            <ChevronRight size={14} className="rotate-180" />
          </button>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CROPS_DATA.slice(0, 3).map((crop) => (
            <div
              key={crop.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Crop Placeholder visual header */}
              <div className="h-44 bg-gradient-to-br from-zinc-900 to-zinc-950 p-4 relative flex flex-col justify-between text-white overflow-hidden">
                {/* Real Crop Image background */}
                <img
                  src={crop.imageUrl}
                  alt={crop.nameAr}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                
                {/* Gradient overlay to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80" />
                
                <div className="flex justify-between items-start relative z-10">
                  <span className="text-[10px] font-bold bg-[#F7941E] text-white px-2.5 py-1 rounded-lg">
                    {crop.categoryAr}
                  </span>
                  {crop.phytosanitaryCertificate && (
                    <span className="text-[9px] font-bold bg-emerald-500/90 text-white px-2 py-0.5 rounded flex items-center gap-1">
                      <CheckCircle2 size={10} />
                      معتمد صحياً
                    </span>
                  )}
                </div>

                <div className="relative z-10 text-right">
                  <span className="text-[10px] text-zinc-300 font-bold block">{crop.seasonAr}</span>
                  <h4 className="text-base font-black text-white mt-0.5 line-clamp-1">{crop.nameAr}</h4>
                </div>
              </div>

              {/* Crop Body */}
              <div className="p-5 text-right space-y-4">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                  {crop.specificationsAr}
                </p>

                <div className="grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-bold">السعر التقريبي</span>
                    <span className="font-bold text-zinc-700 dark:text-zinc-300 font-mono text-[11px]">{crop.approxPriceAr}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-bold">الكمية المتاحة</span>
                    <span className="font-bold text-zinc-700 dark:text-zinc-300 text-[11px]">{crop.availableQuantityAr}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectCrop(crop)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/80 hover:bg-[#F7941E] hover:text-white text-[#1A1A1A] dark:text-zinc-200 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer block text-center"
                >
                  عرض تفاصيل المحصول ومستندات الفحص
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Production Map Section */}
      <section id="interactive-map-section">
        <InteractiveMap />
      </section>

      {/* 5. Simple Analytics Section (قسم التحليلات المبسّطة) */}
      <section className="bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900 border border-zinc-200/40 dark:border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6" id="analytics-section">
        <div className="text-right">
          <span className="text-xs font-bold text-[#F7941E] uppercase bg-white dark:bg-zinc-800 px-3 py-1 rounded-full shadow-xs">
            تحليلات الصادرات السودانية
          </span>
          <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
            مؤشرات التوزيع الجغرافي وحصيلة الصادر لعام 2025 - 2026
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-xs md:text-sm mt-1">
            رصد إحصائي دقيق لحجم التدفقات المالية وتوزيع الصادرات الزراعية عبر البوابة والموانئ المعتمدة.
          </p>
        </div>

        {/* Analytics stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80">
            <span className="text-[11px] text-zinc-400 font-bold block">إجمالي صادرات السمسم الموثقة</span>
            <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono block mt-1">115M$</span>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-[#F7941E] h-full rounded-full" style={{ width: '68%' }} />
            </div>
            <span className="text-[10px] text-zinc-400 font-bold mt-1.5 block">68% من حصيلة المحاصيل الزيتية</span>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80">
            <span className="text-[11px] text-zinc-400 font-bold block">صادرات الصمغ العربي الهشاب</span>
            <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono block mt-1">84M$</span>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-[#FBB040] h-full rounded-full" style={{ width: '52%' }} />
            </div>
            <span className="text-[10px] text-zinc-400 font-bold mt-1.5 block">52% نسبة التوزيع الطبيعي لأوروبا</span>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80">
            <span className="text-[11px] text-zinc-400 font-bold block">الكركدي الطبيعي ومستخلصاته</span>
            <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono block mt-1">42M$</span>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-orange-400 h-full rounded-full" style={{ width: '40%' }} />
            </div>
            <span className="text-[10px] text-zinc-400 font-bold mt-1.5 block">زيادة بنسبة 14% عن الموسم الفائت</span>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80">
            <span className="text-[11px] text-zinc-400 font-bold block">مجموع المحاصيل النقدية الأخرى</span>
            <span className="text-xl md:text-2xl font-black text-zinc-800 dark:text-white font-mono block mt-1">190M$</span>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-[#1A1A1A] dark:bg-zinc-700 h-full rounded-full" style={{ width: '75%' }} />
            </div>
            <span className="text-[10px] text-zinc-400 font-bold mt-1.5 block">تشمل الفول السوداني، القطن والتبلدي</span>
          </div>

        </div>
      </section>

      {/* 6. Agricultural News Section (قسم الأخبار الزراعية) */}
      <section className="space-y-6" id="agricultural-news">
        <div className="text-right">
          <span className="text-xs font-bold text-[#F7941E] uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
            الموجز الإخباري الرسمي
          </span>
          <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
            آخر الأخبار والقرارات الزراعية الحكومية
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_DATA.map((news) => (
            <div
              key={news.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
                  <span className="bg-orange-50 dark:bg-orange-950/20 text-[#F7941E] px-2.5 py-1 rounded-lg">
                    {news.categoryAr}
                  </span>
                  <span className="font-mono flex items-center gap-1">
                    <Calendar size={12} />
                    {news.date}
                  </span>
                </div>

                <h4 className="font-bold text-zinc-800 dark:text-zinc-100 text-sm md:text-base leading-snug line-clamp-2">
                  {news.titleAr}
                </h4>

                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed line-clamp-3">
                  {news.summaryAr}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                <button
                  onClick={() => setActiveNews(news)}
                  className="text-xs font-bold text-[#F7941E] hover:text-[#FBB040] transition-colors flex items-center gap-1"
                >
                  اقرأ تفاصيل الخبر
                  <ChevronRight size={14} className="rotate-180" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Certified Seller Center & Buyer Center Sections (مركز البائع ومركز المشتري) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="business-centers">
        
        {/* Certified Seller Center */}
        <div className="bg-zinc-900 text-white rounded-3xl p-6 md:p-8 border border-zinc-800 shadow-lg flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7941E] text-white flex items-center justify-center font-black">
                <Users size={20} />
              </div>
              <div>
                <h4 className="text-lg font-black text-white">مركز البائع المعتمد</h4>
                <span className="text-[11px] text-zinc-500 font-bold">بوابة صغار المزارعين والتعاونيات الوطنية</span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              إذا كنت مزارعاً وطنياً أو تمثل جمعية زراعية تعاونية سودانية، يمكنك تصفح وتحميل قالب إكسل الموحد لرفع وإدراج منتجاتك بشكل رسمي وربطه لاحقاً بقاعدة البيانات.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#FBB040]" />
                <span>تحميل نموذج رفع المحاصيل بصيغة Excel</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#FBB040]" />
                <span>إرفاق وتحليل مستندات الحجر الزراعي مجاناً</span>
              </div>
            </div>

            {/* Simulated File Import */}
            <div className="mt-4 p-4 bg-zinc-950 border border-zinc-800 rounded-2xl space-y-3">
              <span className="block text-[11px] font-bold text-zinc-500">منصة الاستيراد والتحديث المباشر للمنتجات:</span>
              
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <label className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2">
                  <UploadCloud size={14} />
                  <span>اختر ملف Excel</span>
                  <input type="file" accept=".xlsx,.xls,.csv" onChange={handleMockUpload} className="hidden" />
                </label>
                
                <span className="text-[10px] text-zinc-500">
                  {uploadedFileName ? uploadedFileName : 'لم يتم اختيار ملف'}
                </span>
              </div>

              {uploadProgress && (
                <div className="text-[10px] bg-orange-950/30 border border-orange-500/20 text-orange-400 p-2.5 rounded-lg font-bold">
                  {uploadProgress}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800/60">
            <button
              onClick={onNavigateToUsers}
              className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-3 rounded-xl font-bold text-xs transition-all shadow-sm cursor-pointer"
            >
              دخول لوحة تحكم المزارعين والمنتجين
            </button>
          </div>
        </div>

        {/* Buyer Center */}
        <div className="bg-white dark:bg-zinc-900 text-[#1A1A1A] dark:text-zinc-200 rounded-3xl p-6 md:p-8 border border-zinc-200/50 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center font-black">
                <Scale size={20} />
              </div>
              <div>
                <h4 className="text-lg font-black text-zinc-800 dark:text-white">مركز المشتري الدولي والمحلي</h4>
                <span className="text-[11px] text-zinc-400 dark:text-zinc-500 font-bold">بوابة الاستيراد وتتبع الشحنات الموثوقة</span>
              </div>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              نوفر للشركات الدولية، والمصانع، والمستوردين من أنحاء العالم بيئة تجارية آمنة لشراء المحاصيل مباشرة من الجمعيات التعاونية مع شهادات ضمان جودة مصدقة من مختبرات حكومية.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#F7941E]" />
                <span>طلب عينات فنية عشوائية مجاناً عبر البريد السريع</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#F7941E]" />
                <span>إبرام العقود الإلكترونية الموثقة بشروط FOB أو CIF</span>
              </div>
            </div>

            {/* Quick guide download */}
            <div className="mt-4 p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 rounded-2xl flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">دليل الاستيراد وتنسيق الموانئ</span>
                <span className="text-[10px] text-zinc-400">ملف PDF يحتوي على إجراءات الشحن من ميناء بورتسودان</span>
              </div>
              <button 
                onClick={() => alert('تم البدء في تحميل دليل التصدير الزراعي السوداني للعام 2026!')}
                className="p-2.5 bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] rounded-xl hover:bg-[#F7941E] hover:text-white transition-all cursor-pointer"
                title="تحميل الدليل اللوجستي"
              >
                <Download size={16} />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
            <button
              onClick={onNavigateToCrops}
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-xl font-bold text-xs transition-all shadow-sm cursor-pointer"
            >
              تصفح المحاصيل وطلب أسعار تجريبية
            </button>
          </div>
        </div>

      </section>

      {/* News popup modal */}
      {activeNews && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 text-right">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-2xl w-full p-6 space-y-4 relative">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-zinc-400 font-mono">
                {activeNews.date}
              </span>
              <button
                onClick={() => setActiveNews(null)}
                className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 font-bold"
              >
                إغلاق ×
              </button>
            </div>

            <span className="text-[10px] font-bold bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] px-2.5 py-1 rounded-lg">
              {activeNews.categoryAr}
            </span>

            <h3 className="text-lg md:text-xl font-black text-zinc-800 dark:text-white leading-tight">
              {activeNews.titleAr}
            </h3>

            <p className="text-xs text-zinc-400 font-mono" dir="ltr">
              {activeNews.titleEn}
            </p>

            <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-4 text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed space-y-3">
              <p>{activeNews.summaryAr}</p>
              <p>
                هذا الخبر يقع ضمن خطة رقمنة الصادرات والإنتاج التي تتبناها الجهات المعنية لتسهيل وصول المحصول السوداني عالي الجودة إلى جميع الموانئ الإقليمية والدولية تحت سقف تشريعي وتنظيمي موحد.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-xs text-zinc-400">
              المصدر: وزارة الزراعة والغابات - الإدارة العامة للسياسات والتخطيط.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

import { useState } from 'react';
import { CROPS_DATA } from '../data';
import { Crop } from '../types';
import { Search, SlidersHorizontal, Leaf, Calendar, DollarSign, CheckCircle2, ChevronLeft } from 'lucide-react';

function CropCardImage({ crop, className }: { crop: Crop; className?: string }) {
  const [imgSrc, setImgSrc] = useState(`/crops/${crop.nameEn}.jpg`);
  const [fallbackStage, setFallbackStage] = useState(0);

  const handleError = () => {
    if (fallbackStage === 0) {
      setFallbackStage(1);
      setImgSrc(`/${crop.nameEn}.jpg`);
    } else if (fallbackStage === 1) {
      setFallbackStage(2);
      setImgSrc(`/crops/${crop.nameEn}.png`);
    } else if (fallbackStage === 2) {
      setFallbackStage(3);
      setImgSrc(`/${crop.nameEn}.png`);
    } else if (fallbackStage !== 4) {
      setFallbackStage(4);
      setImgSrc(crop.imageUrl);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={crop.nameAr}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}

interface CropsViewProps {
  onSelectCrop: (crop: Crop) => void;
}

export default function CropsView({ onSelectCrop }: CropsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSeason, setSelectedSeason] = useState('All');
  const [maxPrice, setMaxPrice] = useState(3500);

  // Extract unique categories and seasons for dynamic filter building
  const categories = ['All', ...new Set(CROPS_DATA.map(c => c.categoryAr))];
  const seasons = ['All', ...new Set(CROPS_DATA.map(c => c.seasonAr))];

  // Filtering Logic
  const filteredCrops = CROPS_DATA.filter(crop => {
    const matchesSearch = 
      crop.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crop.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crop.specificationsAr.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || crop.categoryAr === selectedCategory;
    const matchesSeason = selectedSeason === 'All' || crop.seasonAr === selectedSeason;
    const matchesPrice = crop.approxPriceMin <= maxPrice;

    return matchesSearch && matchesCategory && matchesSeason && matchesPrice;
  });

  return (
    <div className="space-y-8 pb-12" id="crops-view-container">
      
      {/* Official Excel & Crops PDF Matching Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#1A1A1A] to-zinc-900 border border-[#F7941E]/40 rounded-3xl p-5 md:p-6 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F7941E] to-[#FBB040] text-white flex items-center justify-center shrink-0 font-black shadow-sm">
            <SlidersHorizontal size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm font-black text-[#FBB040]">نظام الربط الإلكتروني الموحد للمحاصيل (Crops PDF & Excel Ready)</span>
            </div>
            <p className="text-xs text-zinc-300 mt-1 leading-relaxed max-w-2xl">
              تم ربط أسماء المنتجات باللغة الإنجليزية تلقائياً بمستند Crops وتطابق أسماء صور المحاصيل. سيتم ربط أو استيراد البيانات الإضافية وتحديث الأسعار والمخزون لاحقاً عبر ملفات Excel الرسمية لوزارة الإنتاج والموارد الاقتصادية.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3.5 py-2 bg-orange-500/20 border border-orange-400/30 text-[#FBB040] rounded-xl text-xs font-bold">
            جاهز لربط ملفات Excel
          </span>
        </div>
      </div>

      {/* Search and Filters Header */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#F7941E] uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
              البورصة الرقمية الحية
            </span>
            <h2 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
              دليل الصادرات والمنتجات الزراعية السودانية
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
              استكشف المحاصيل النقدية المعتمدة للحكومة السودانية، تصفح البيانات والتحاليل المعملية واطلب عرض سعر مباشر.
            </p>
          </div>
          
          <div className="text-xs text-zinc-400 font-bold bg-zinc-50 dark:bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-850 self-start md:self-auto">
            يتم تصفية <span className="text-[#F7941E]">{filteredCrops.length}</span> منتج معتمد حالياً
          </div>
        </div>

        {/* Filters Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          
          {/* Search text (4 cols) */}
          <div className="lg:col-span-4 space-y-1.5">
            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400">ابحث عن محصول أو كلمة فنية:</label>
            <div className="relative">
              <Search className="absolute right-3.5 top-3.5 text-zinc-400" size={16} />
              <input
                type="text"
                placeholder="مثال: سمسم، صمغ هشاب، رطوبة، القضارف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pr-10 pl-4 py-3 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Category Filter (3 cols) */}
          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400">تصفية حسب فئة المنتج:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-3 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-zinc-100"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'كل فئات المحاصيل' : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Season Filter (3 cols) */}
          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400">تصفية حسب الموسم الزراعي:</label>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-3 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-zinc-100"
            >
              {seasons.map((season) => (
                <option key={season} value={season}>
                  {season === 'All' ? 'كل المواسم الإنتاجية' : season}
                </option>
              ))}
            </select>
          </div>

          {/* Max Price Slider (2 cols) */}
          <div className="lg:col-span-2 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold text-zinc-500 dark:text-zinc-400">
              <span>الحد الأقصى للسعر:</span>
              <span className="text-[#F7941E] font-mono">${maxPrice}</span>
            </div>
            <div className="pt-2">
              <input
                type="range"
                min="400"
                max="3500"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-[#F7941E] cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 mt-1 font-mono">
                <span>$400</span>
                <span>$3,500</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Grid of Crop Cards */}
      {filteredCrops.length === 0 ? (
        <div className="bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl p-12 text-center border border-zinc-200/50 dark:border-zinc-800/80 space-y-4">
          <SlidersHorizontal className="mx-auto text-zinc-400" size={32} />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">لم يتم العثور على محاصيل تطابق خيارات التصفية</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            الرجاء كتابة كلمة بحث أخرى أو إعادة ضبط عوامل التصفية (الفئة والموسم والحد الأقصى للسعر) للوصول لقائمة المحاصيل المعتمدة كاملة.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedSeason('All');
              setMaxPrice(3500);
            }}
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all"
          >
            إعادة تعيين كافة الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="crops-grid-list">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              id={`crop-card-${crop.id}`}
            >
              
              {/* Premium abstract crop top visual */}
              <div className="h-48 bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 relative flex flex-col justify-between text-white overflow-hidden">
                {/* Real Crop Image background with automatic local /crops/ file support */}
                <CropCardImage
                  crop={crop}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Gradient overlay to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80" />
                
                {/* Top Badge Overlay */}
                <div className="flex justify-between items-start relative z-10">
                  <span className="text-[10px] font-bold bg-[#F7941E] text-white px-2.5 py-1 rounded-xl shadow-xs">
                    {crop.categoryAr}
                  </span>
                  
                  {crop.phytosanitaryCertificate && (
                    <span className="text-[9px] font-bold bg-emerald-500/90 text-white px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs">
                      <CheckCircle2 size={10} />
                      معتمد صحياً
                    </span>
                  )}
                </div>

                {/* Crop Name details */}
                <div className="relative z-10 text-right space-y-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#FBB040] bg-orange-950/60 px-2 py-0.5 rounded border border-orange-500/20">
                    {crop.seasonAr}
                  </span>
                  <h3 className="text-base md:text-lg font-black text-white mt-1 leading-tight group-hover:text-[#FBB040] transition-colors">
                    {crop.nameAr}
                  </h3>
                  <p className="text-[10px] text-zinc-300 font-mono font-medium" dir="ltr">
                    {crop.nameEn}
                  </p>
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-6 text-right space-y-4">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {crop.specificationsAr}
                </p>

                {/* Pricing / Location grid details */}
                <div className="grid grid-cols-2 gap-3 bg-zinc-50 dark:bg-zinc-950 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-850 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-bold mb-0.5">السعر التقريبي</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono text-[11px] block">{crop.approxPriceAr}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-bold mb-0.5">ميناء التجهيز</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px] block">{crop.shippingPortAr}</span>
                  </div>
                </div>

                {/* Detail action trigger */}
                <button
                  onClick={() => onSelectCrop(crop)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/80 hover:bg-[#F7941E] hover:text-white text-[#1A1A1A] dark:text-zinc-200 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer block text-center"
                >
                  عرض تفاصيل المحصول الكاملة والشهادات
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

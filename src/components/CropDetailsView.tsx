import React, { useState } from 'react';
import { Crop } from '../types';
import { CROPS_DATA } from '../data';
import { 
  ArrowRight, ShieldCheck, CheckSquare, Award, Scale, HelpCircle, 
  MapPin, Star, History, Anchor, Truck, Clock, Sparkles, MessageSquare, 
  FileCheck, Phone, Mail, UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function CropDetailImage({ crop, className }: { crop: Crop; className?: string }) {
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

interface CropDetailsViewProps {
  crop: Crop;
  onBack: () => void;
  onSelectCrop: (crop: Crop) => void;
}

export default function CropDetailsView({ crop, onBack, onSelectCrop }: CropDetailsViewProps) {
  // Image gallery selection
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  // Interaction Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'rfq' | 'sample' | 'contact'>('rfq');
  
  // Modal form inputs
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerLocation, setCustomerLocation] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerInquiry, setCustomerInquiry] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  // Find related crops in the same category (excluding this crop itself)
  const relatedCrops = CROPS_DATA
    .filter(c => c.categoryAr === crop.categoryAr && c.id !== crop.id)
    .slice(0, 3);

  // Generate 4 mock image placeholder captions representing different angles/batches
  const mockPhotoCaptions = [
    'الصورة الرئيسية للدفعة الحالية المعتمدة',
    'لقطة مقربة لنقاء الحبوب والفرز المعملي',
    'التعبئة في أكياس خيش معتمدة للصادر 50 كجم',
    'لقطة من مستودعات التجميع والرقابة قبل الشحن'
  ];

  const handleInteractionClick = (type: 'rfq' | 'sample' | 'contact') => {
    setModalType(type);
    setFormSubmitted(false);
    
    // Auto populate default inquiries based on type
    if (type === 'rfq') {
      setCustomerInquiry(`يرجى تزويدنا بعرض سعر رسمي لشحنة من محصول (${crop.nameAr}) بكمية تقديرية تبلغ ... طن متري شاملة شروط التسليم ${crop.deliveryTerms}.`);
    } else if (type === 'sample') {
      setCustomerInquiry(`نرغب في طلب عينة تجريبية عشوائية بوزن 2 كجم من محصول (${crop.nameAr}) لغرض الفحص المختبري في منشأتنا قبل إبرام التعاقد النهائي.`);
    } else {
      setCustomerInquiry(`السلام عليكم، نود الاستفسار من البائع المعتمد حول مواعيد التجهيز المتاحة وإمكانية الشحن للموانئ الآتية ...`);
    }
    
    setModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone) {
      alert('الرجاء تعبئة الحقول الأساسية: الاسم، البريد الإلكتروني، ورقم الهاتف.');
      return;
    }

    // Generate a secure government-looking reference serial number
    const randSerial = 'ENMA-' + Math.floor(100000 + Math.random() * 900000) + '-2026';
    setReferenceNumber(randSerial);
    setFormSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-16 text-right" id="crop-details-view">
      
      {/* Back button header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs md:text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:text-[#F7941E] transition-colors cursor-pointer"
        >
          <ArrowRight size={18} />
          <span>العودة لدليل وعرض المحاصيل</span>
        </button>
        <span className="text-xs text-zinc-400 font-bold bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 px-3 py-1.5 rounded-lg">
          معرّف المنتج الموحد: {crop.id.toUpperCase()}
        </span>
      </div>

      {/* Main product showcase grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Photo Gallery Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Selected Photo view */}
          <div className="bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-3xl p-6 h-[280px] md:h-[350px] relative flex flex-col justify-between text-white border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            {/* Real Crop Image with dynamic filter zoom effect and automatic local /crops/ file support */}
            <CropDetailImage
              crop={crop}
              className={`absolute inset-0 w-full h-full object-cover opacity-40 transition-all duration-500 ${
                selectedPhotoIndex === 1 ? 'scale-150 saturate-110' :
                selectedPhotoIndex === 2 ? 'sepia-25 brightness-90' :
                selectedPhotoIndex === 3 ? 'brightness-75 saturate-125' :
                'scale-100'
              }`}
            />
            
            {/* Dark gradient overlay to ensure perfect readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent pointer-events-none" />
            
            <div className="flex justify-between items-start relative z-10">
              <span className="text-[10px] font-bold bg-[#F7941E] text-white px-3 py-1 rounded-full">
                {crop.categoryAr}
              </span>
              <span className="text-[9px] font-bold bg-zinc-950/80 text-orange-400 border border-orange-500/20 px-2 py-1 rounded">
                لقطة رقم {selectedPhotoIndex + 1} من 4
              </span>
            </div>

            {/* Simulated Photo Description inside standard design constraints */}
            <div className="flex flex-col items-center justify-center py-6 text-center space-y-2 relative z-10">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-[#FBB040] shadow-sm backdrop-blur-xs">
                <Sparkles size={24} />
              </div>
              <span className="text-xs font-bold text-white bg-zinc-950/75 px-3 py-1.5 rounded-xl border border-zinc-800/50 max-w-xs leading-normal shadow-md">
                {mockPhotoCaptions[selectedPhotoIndex]}
              </span>
            </div>

            <div className="relative z-10 bg-zinc-950/80 p-3 rounded-xl border border-zinc-800 text-[11px] text-zinc-300">
              اسم الملف المرجعي: <span className="font-mono text-white text-[10px]">{crop.imageName}_{selectedPhotoIndex + 1}.jpg</span>
            </div>
          </div>

          {/* 4 Thumbnails list */}
          <div className="grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                onClick={() => setSelectedPhotoIndex(index)}
                className={`h-16 md:h-20 rounded-xl bg-zinc-50 dark:bg-zinc-900 border transition-all text-center flex flex-col justify-center items-center p-1.5 focus:outline-none cursor-pointer ${
                  selectedPhotoIndex === index 
                    ? 'border-[#F7941E] ring-2 ring-orange-500/20 bg-orange-50/20' 
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800 text-[#F7941E] flex items-center justify-center text-xs font-bold mb-1">
                  {index + 1}
                </div>
                <span className="text-[8px] text-zinc-400 line-clamp-1">لقطة {index + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Core details Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#F7941E] uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
              محصول معتمد من وزارة الزراعة والغابات
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-800 dark:text-white leading-tight">
              {crop.nameAr}
            </h1>
            <p className="text-sm text-zinc-400 font-mono font-medium" dir="ltr">
              {crop.nameEn}
            </p>
          </div>

          {/* Specifications */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-3">
            <h3 className="font-bold text-sm text-zinc-700 dark:text-zinc-200 flex items-center gap-2">
              <span className="w-2 h-4 bg-[#F7941E] rounded-sm" />
              المواصفات والخصائص الفنية:
            </h3>
            <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {crop.specificationsAr}
            </p>
            <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850 text-xs text-zinc-500 font-mono" dir="ltr">
              <strong className="text-zinc-700 dark:text-zinc-300 font-sans block text-[10px] text-right mb-1">المواصفات الفنية بالإنجليزي للتصدير:</strong>
              {crop.specificationsEn}
            </div>
          </div>

          {/* Key metrics grid (Price, Availability, Prep, Port, Terms) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Metric Card 1 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center shrink-0">
                <Scale size={18} />
              </div>
              <div>
                <span className="block text-[11px] text-zinc-400 font-bold">سعر اليوم (السعر التقريبي)</span>
                <span className="text-xs md:text-sm font-black text-[#F7941E] font-mono block mt-0.5">
                  {crop.approxPriceAr}
                </span>
                <span className="text-[10px] text-zinc-400 block font-bold">حسب الجودة والكميات المطلوبة</span>
              </div>
            </div>

            {/* Metric Card 2 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <span className="block text-[11px] text-zinc-400 font-bold">الكمية والتوفر للتعاقد</span>
                <span className="text-xs md:text-sm font-black text-zinc-800 dark:text-white block mt-0.5">
                  {crop.availableQuantityAr}
                </span>
                <span className="text-[10px] text-zinc-400 block font-bold">فترة التجهيز: {crop.preparationPeriodAr}</span>
              </div>
            </div>

            {/* Metric Card 3 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center shrink-0">
                <Anchor size={18} />
              </div>
              <div>
                <span className="block text-[11px] text-zinc-400 font-bold">ميناء المغادرة والتسليم</span>
                <span className="text-xs md:text-sm font-black text-zinc-800 dark:text-white block mt-0.5">
                  {crop.shippingPortAr}
                </span>
                <span className="text-[10px] text-zinc-400 block font-bold">بورتسودان أو كردفان</span>
              </div>
            </div>

            {/* Metric Card 4 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center shrink-0">
                <Truck size={18} />
              </div>
              <div>
                <span className="block text-[11px] text-zinc-400 font-bold">شروط وطرق التسليم المتاحة</span>
                <span className="text-xs md:text-sm font-black text-zinc-800 dark:text-white block mt-0.5">
                  {crop.deliveryTerms}
                </span>
                <span className="text-[10px] text-zinc-400 block font-bold">FOB (على ظهر السفينة) أو CIF</span>
              </div>
            </div>

          </div>

          {/* Action buttons (طلب عرض سعر - طلب عينة - اتصل بالبائع) */}
          <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 space-y-4 shadow-sm border border-zinc-800">
            <h4 className="font-bold text-sm text-zinc-300">اتخاذ إجراء فوري بخصوص المنتج:</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => handleInteractionClick('rfq')}
                className="bg-[#F7941E] hover:bg-[#FBB040] text-white px-4 py-3 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Scale size={14} />
                <span>طلب عرض سعر رسمي</span>
              </button>

              <button
                onClick={() => handleInteractionClick('sample')}
                className="bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 px-4 py-3 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Award size={14} />
                <span>طلب عينة تجريبية</span>
              </button>

              <button
                onClick={() => handleInteractionClick('contact')}
                className="bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 px-4 py-3 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={14} />
                <span>اتصل بالبائع المعتمد</span>
              </button>
            </div>
            
            <span className="block text-[10px] text-zinc-500 text-center">
              * طلبك سيتم معالجته وتوثيقه حكومياً عبر منصة إنماء بموجب معايير الصادرات لعام 2026.
            </span>
          </div>

        </div>
      </div>

      {/* Row 2: Seller Info, Certificates, Lab Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Seller Info Column */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
          <div className="border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <h3 className="font-black text-lg text-zinc-800 dark:text-white flex items-center gap-2">
              <UserCheck size={20} className="text-[#F7941E]" />
              بيانات ومصداقية البائع المعتمد
            </h3>
            <p className="text-xs text-zinc-400 mt-1">المنتج معروض من جهة تعاونية وطنية حاصلة على رخصة التصدير الرقمية.</p>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Seller Company */}
            <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850">
              <span className="text-zinc-500 font-bold">اسم الشركة البائعة:</span>
              <span className="font-black text-zinc-800 dark:text-zinc-200">{crop.sellerInfo.company}</span>
            </div>

            {/* Seller Location */}
            <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850">
              <span className="text-zinc-500 font-bold">مقر ومخازن التجميع الرئيسيّة:</span>
              <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                <MapPin size={12} className="text-red-500" />
                {crop.sellerInfo.location}
              </span>
            </div>

            {/* Rating / Previous Deals stats */}
            <div className="grid grid-cols-2 gap-4">
              
              <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850 text-center">
                <span className="text-[10px] text-zinc-400 font-bold block mb-1">تقييم المنصة</span>
                <span className="font-black text-sm text-[#F7941E] font-mono flex items-center justify-center gap-1">
                  <Star size={14} fill="#F7941E" />
                  {crop.sellerInfo.rating} / 5
                </span>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850 text-center">
                <span className="text-[10px] text-zinc-400 font-bold block mb-1">الصفقات السابقة عبر المنصة</span>
                <span className="font-black text-sm text-zinc-800 dark:text-zinc-200 font-mono flex items-center justify-center gap-1">
                  <History size={14} className="text-[#FBB040]" />
                  {crop.sellerInfo.previousDealsCount} صفقة ناجحة
                </span>
              </div>

            </div>

            <div className="bg-orange-50/50 dark:bg-orange-950/10 border border-orange-100/50 dark:border-orange-950/20 rounded-xl p-3 flex items-start gap-2.5">
              <ShieldCheck className="text-[#F7941E] shrink-0 mt-0.5" size={14} />
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">
                البائع مسجل ضمن <strong>برنامج التمكين والتدقيق القومي</strong>، ويخضع لرقابة دورية ويتحمل التزامات الجودة الموثقة.
              </p>
            </div>

          </div>
        </div>

        {/* Certificates & Lab Analysis Column */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
          <div className="border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <h3 className="font-black text-lg text-zinc-800 dark:text-white flex items-center gap-2">
              <Award size={20} className="text-[#F7941E]" />
              الشهادات والتحليل المعملي المعتمد
            </h3>
            <p className="text-xs text-zinc-400 mt-1">الشهادات الحيوية والمواصفات المعتمدة قانونياً لسلامة الصادرات.</p>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Certificate Checkbox */}
            <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-950 p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-850">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                  <CheckSquare size={14} />
                </div>
                <span className="font-bold text-zinc-700 dark:text-zinc-300">شهادة الصحة النباتية الصادرة من وزارة الزراعة:</span>
              </div>
              
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-lg">
                مستوفاة ومعتمدة ✓
              </span>
            </div>

            {/* Quality Summary Statement */}
            <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-100 dark:border-zinc-850 space-y-1">
              <span className="text-[10px] text-zinc-400 font-bold block">مواصفات التكيف والجودة:</span>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-bold">
                (حبوب متحملة للجفاف تستخدم كغذاء وعلف وصناعات النشا)
              </p>
            </div>

            {/* Lab analysis moisture & impurities info */}
            <div>
              <span className="block text-[11px] font-bold text-zinc-400 mb-2">نتائج التحليل المعملي الأخير (إحصائيات):</span>
              
              <div className="grid grid-cols-2 gap-4">
                
                <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850 text-right">
                  <span className="text-[10px] text-zinc-400 block font-bold">نسبة رطوبة الحبوب:</span>
                  <span className="font-black text-sm text-zinc-800 dark:text-zinc-200 font-mono block mt-1">
                    {crop.labAnalysis.moisture}
                  </span>
                  <span className="text-[9px] text-emerald-600 font-bold">ضمن النسبة الحكومية الآمنة (أقل من 12%)</span>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850 text-right">
                  <span className="text-[10px] text-zinc-400 block font-bold">نسبة الشوائب المتبقية:</span>
                  <span className="font-black text-sm text-zinc-800 dark:text-zinc-200 font-mono block mt-1">
                    {crop.labAnalysis.impurities}
                  </span>
                  <span className="text-[9px] text-emerald-600 font-bold">مطابق لمعايير النقاوة الفائقة</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Row 3: Customer Reviews */}
      <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="border-b border-zinc-200/50 dark:border-zinc-800 pb-4">
          <h3 className="font-black text-lg text-zinc-800 dark:text-white flex items-center gap-2">
            <MessageSquare size={20} className="text-[#F7941E]" />
            تقييمات وآراء المستوردين والعملاء
          </h3>
          <p className="text-xs text-zinc-400 mt-1">آراء موثقة من تجار ومستوردين دوليين تعاملوا مع دفعة بذور هذا المحصول.</p>
        </div>

        {crop.reviews.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-4">لا توجد تقييمات مكتوبة لهذا المنتج بعد. كُن أول من يطلب عينة ويقيم البائع!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crop.reviews.map((review, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl p-4 space-y-3 shadow-xs text-right"
              >
                <div className="flex items-center gap-1 text-[#FBB040]">
                  <Star size={12} fill="#FBB040" />
                  <Star size={12} fill="#FBB040" />
                  <Star size={12} fill="#FBB040" />
                  <Star size={12} fill="#FBB040" />
                  <Star size={12} fill="#FBB040" />
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-bold">
                  &quot;{review.comment}&quot;
                </p>
                <div className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5 justify-end">
                  <span>{review.author}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-emerald-600">مشتري موثق</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Row 4: Related Crops Section (المحاصيل ذات الصلة) */}
      {relatedCrops.length > 0 && (
        <div className="space-y-6">
          <div className="border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h3 className="font-black text-xl text-zinc-800 dark:text-white">
              محاصيل ومنتجات زراعية ذات صلة
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">قد تهمك هذه المحاصيل من نفس الفئة الزراعية المعتمدة.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCrops.map((relatedCrop) => (
              <div
                key={relatedCrop.id}
                onClick={() => {
                  onSelectCrop(relatedCrop);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-4 shadow-xs hover:shadow-md hover:border-[#F7941E]/40 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[9px] font-bold bg-orange-50 dark:bg-orange-950/30 text-[#F7941E] px-2 py-0.5 rounded">
                    {relatedCrop.categoryAr}
                  </span>
                  <h4 className="font-bold text-zinc-800 dark:text-zinc-100 text-sm mt-2 line-clamp-1">
                    {relatedCrop.nameAr}
                  </h4>
                  <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{relatedCrop.nameEn}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400 font-bold">السعر التقريبي:</span>
                  <span className="font-black text-[#F7941E] font-mono">{relatedCrop.approxPriceAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interaction Popup Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 text-right">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full p-6 space-y-4 relative shadow-2xl"
              id="interaction-modal-container"
            >
              {/* Modal header */}
              <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800/80 pb-3">
                <h3 className="text-lg font-black text-zinc-800 dark:text-white flex items-center gap-2">
                  <FileCheck className="text-[#F7941E]" size={20} />
                  {modalType === 'rfq' && 'تقديم طلب عرض سعر رسمي (RFQ)'}
                  {modalType === 'sample' && 'طلب عينة فحص تجريبية'}
                  {modalType === 'contact' && 'الاتصال بالبائع المعتمد'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-zinc-400 hover:text-zinc-600 font-bold text-lg p-1"
                >
                  ×
                </button>
              </div>

              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    أنت تقوم بالتفاعل مع البائع بخصوص محصول: <strong>{crop.nameAr}</strong>. يرجى ملء بياناتك الرسمية للتحقق وتوثيق الطلب.
                  </p>

                  {/* Customer Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">اسم المشتري / الشركة الكامل:</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: شركة النقاء لاستيراد وتجارة الغلال"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-white"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">البريد الإلكتروني الرسمي:</label>
                      <input
                        type="email"
                        required
                        placeholder="example@company.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-850 dark:text-white font-mono"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">رقم الهاتف الدولي:</label>
                      <input
                        type="tel"
                        required
                        placeholder="مثال: +966500000000"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-850 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">بلد ومكان التواجد المشتري:</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: الرياض، المملكة العربية السعودية"
                      value={customerLocation}
                      onChange={(e) => setCustomerLocation(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-white"
                    />
                  </div>

                  {/* Inquiry */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400">تفاصيل الاستفسار أو الطلب الفني:</label>
                    <textarea
                      rows={3}
                      required
                      value={customerInquiry}
                      onChange={(e) => setCustomerInquiry(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:border-[#F7941E] text-zinc-800 dark:text-white leading-relaxed"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full bg-[#F7941E] hover:bg-[#FBB040] text-white py-3 rounded-xl font-bold text-xs transition-all shadow-md shadow-orange-500/10 cursor-pointer"
                  >
                    إرسال الطلب واعتماده حكومياً
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <ShieldCheck size={36} />
                  </div>
                  
                  <h4 className="text-lg font-black text-zinc-800 dark:text-white">تم تقديم الطلب واعتماده بنجاح!</h4>
                  
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                    شكراً لك، يا <strong>{customerName}</strong>. تم تسجيل طلبك بخصوص ({crop.nameAr}) وإرسال إشعار فوري وتنبيه حكومي للبائع الموثق ({crop.sellerInfo.company}) للرد عليك.
                  </p>

                  <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl max-w-sm mx-auto text-right space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">الرقم المرجعي للطلب:</span>
                      <strong className="font-mono text-zinc-800 dark:text-zinc-200">{referenceNumber}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">حالة الطلب الحالية:</span>
                      <span className="text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">مرسل وموثق</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setModalOpen(false)}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    حسناً، فهمت
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

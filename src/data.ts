import { Crop, DailyPrice, NewsArticle, FAQItem, ProductionMapState } from './types';

export const CROPS_DATA: Crop[] = [
  {
    id: 'sesame-white',
    nameAr: 'السمسم الأبيض السوداني الممتاز',
    nameEn: 'Premium Sudanese White Sesame',
    categoryAr: 'حبوب زيتية',
    categoryEn: 'Oilseeds',
    specificationsAr: 'حبوب سمسم أبيض ناصع، خالي من الشوائب بنسبة نقاوة 99%، نسبة زيت عالية تفوق 52%، متحمل لدرجات الحرارة.',
    specificationsEn: 'Pure white sesame seeds, 99% purity rate, high oil content exceeding 52%, heat-resistant variety.',
    approxPriceAr: '1,150$ - 1,200$ للطن المتري',
    approxPriceEn: '$1,150 - $1,200 per Metric Ton',
    approxPriceMin: 1150,
    approxPriceMax: 1200,
    availableQuantityAr: '450 طن متري جاهز للشحن',
    availableQuantityEn: '450 Metric Tons ready for shipment',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'الشركة السودانية المتكاملة للصادرات الزراعية',
      location: 'بورتسودان، ولاية البحر الأحمر',
      rating: 4.8,
      previousDealsCount: 142
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '4.2%',
      impurities: '0.8%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان (المنطقة الشمالية)',
    shippingPortEn: 'Port Sudan (North Port)',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'منتج ممتاز وجودة عالية مطابقة للمواصفات العالمية ونقاوة فائقة.', author: 'شركة صادرات الشرق - دبي' },
      { comment: 'التعامل ممتاز والشحن سريع عبر ميناء بورتسودان، سنواصل الشراء.', author: 'مجموعة النور للتجارة - السعودية' }
    ],
    imageName: 'sesame',
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gum-arabic-hashab',
    nameAr: 'صمغ الهشاب الطبيعي (درجة أولى)',
    nameEn: 'Natural Hashab Gum Arabic (Grade 1)',
    categoryAr: 'صموغ وغابات',
    categoryEn: 'Gums and Forestry',
    specificationsAr: 'صمغ عربي من شجر الهشاب (أكاسيا سينغال) نقي 100%، حبيبات ذهبية زجاجية، مستخدم في الصناعات الغذائية والصيدلانية عالية الدقة.',
    specificationsEn: '100% pure Acacia Senegal (Hashab), golden glassy nodules, used in high-precision food and pharmaceutical industries.',
    approxPriceAr: '2,800$ - 3,100$ للطن المتري',
    approxPriceEn: '$2,800 - $3,100 per Metric Ton',
    approxPriceMin: 2800,
    approxPriceMax: 3100,
    availableQuantityAr: '180 طن متري',
    availableQuantityEn: '180 Metric Tons',
    seasonAr: 'الصيف (موسم الطلق والطق)',
    seasonEn: 'Summer (Tapping Season)',
    sellerInfo: {
      company: 'مؤسسة حزام الصمغ العربي الوطنية',
      location: 'ولاية شمال كردفان (الأبيض)',
      rating: 4.9,
      previousDealsCount: 230
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '8.5%',
      impurities: '0.5%'
    },
    preparationPeriodAr: '4 - 5 أيام عمل',
    preparationPeriodEn: '4 - 5 Business Days',
    shippingPortAr: 'بورتسودان أو مخازن الأبيض (EXW)',
    shippingPortEn: 'Port Sudan or El Obeid warehouses (EXW)',
    deliveryTerms: 'FOB, EXW, CIF',
    reviews: [
      { comment: 'أفضل صمغ عربي مستورد، رطوبة منخفضة جداً ونقاوة فريدة.', author: 'PharmaFood Europe - ألمانيا' },
      { comment: 'التقييم ممتاز والدعم الحكومي للمستندات سريّع وموثوق.', author: 'شركة الخليج الدوائية - الإمارات' }
    ],
    imageName: 'gum_arabic',
    imageUrl: 'https://images.unsplash.com/photo-1628136191834-f6b0f19c991e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'peanuts',
    nameAr: 'الفول السوداني المقشور (صنف غبيش)',
    nameEn: 'Shelled Peanuts (Ghabeish Variety)',
    categoryAr: 'حبوب زيتية',
    categoryEn: 'Oilseeds',
    specificationsAr: 'فول سوداني مقشور ومفرز إلكترونياً، خالي تماماً من الأفلاتوكسين، حجم حبة متناسق ممتاز للتحميص واستخراج الزيوت.',
    specificationsEn: 'Shelled and electronically sorted peanuts, completely aflatoxin-free, uniform size ideal for roasting and oil extraction.',
    approxPriceAr: '950$ - 1,020$ للطن المتري',
    approxPriceEn: '$950 - $1,020 per Metric Ton',
    approxPriceMin: 950,
    approxPriceMax: 1020,
    availableQuantityAr: '600 طن متري',
    availableQuantityEn: '600 Metric Tons',
    seasonAr: 'الموسم الخريفي الشتوي',
    seasonEn: 'Autumn-Winter Season',
    sellerInfo: {
      company: 'مجموعة كردفان للتنمية والإنتاج الزراعي',
      location: 'ولاية غرب كردفان',
      rating: 4.6,
      previousDealsCount: 95
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '5.0%',
      impurities: '1.2%'
    },
    preparationPeriodAr: '5 - 7 أيام عمل',
    preparationPeriodEn: '5 - 7 Business Days',
    shippingPortAr: 'ولاية كردفان أو ميناء بورتسودان',
    shippingPortEn: 'Kordofan State or Port Sudan Port',
    deliveryTerms: 'FOB, FCA',
    reviews: [
      { comment: 'فول سوداني ممتاز الحجم ومتناسق ولم نجد به أي رطوبة زائدة.', author: 'شركة الغذاء الصحي - مصر' }
    ],
    imageName: 'peanuts',
    imageUrl: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hibiscus-karkadeh',
    nameAr: 'الكركدي السوداني الأحمر الزهري الفاخر',
    nameEn: 'Premium Deep Red Sudanese Hibiscus',
    categoryAr: 'محاصيل بستانية وطبية',
    categoryEn: 'Horticultural and Medicinal',
    specificationsAr: 'بتلات الكركدي الكاملة المجففة شمسياً ذات اللون الأحمر الداكن الملكي، طعم حمضي قوي ومميز، غني بمضادات الأكسدة وبدون إضافات.',
    specificationsEn: 'Sun-dried whole dark red Hibiscus calyces, royal purple/red hue, rich bold flavor, premium grade with no additives.',
    approxPriceAr: '1,850$ - 2,100$ للطن المتري',
    approxPriceEn: '$1,850 - $2,100 per Metric Ton',
    approxPriceMin: 1850,
    approxPriceMax: 2100,
    availableQuantityAr: '150 طن متري',
    availableQuantityEn: '150 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'تعاونية مزارعي دارفور وكردفان للأعشاب',
      location: 'ولاية شمال كردفان (بارا)',
      rating: 4.7,
      previousDealsCount: 88
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '9.0%',
      impurities: '1.5%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'اللون والتركيز رائع جداً، ومثالي جداً لإنتاج العصائر الطبيعية الراقية في أوروبا.', author: 'BioHerbs Ltd - بريطانيا' }
    ],
    imageName: 'hibiscus',
    imageUrl: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sorghum-feterita',
    nameAr: 'ذرة بيضاء (صنف فتريتة ممتاز)',
    nameEn: 'White Sorghum (Feterita Premium)',
    categoryAr: 'غلال وحبوب',
    categoryEn: 'Grains and Cereals',
    specificationsAr: 'حبوب ذرة بيضاء غنية بالنشا والبروتين، تستخدم كغذاء بشري وعلف حيواني وفي صناعات النشا والسيلاج، متحملة للجفاف وتتميز بمخزون وفير.',
    specificationsEn: 'High-starch and protein white sorghum grains, used for human consumption, livestock feed, and starch industries. Drought-resistant.',
    approxPriceAr: '480$ - 520$ للطن المتري',
    approxPriceEn: '$480 - $520 per Metric Ton',
    approxPriceMin: 480,
    approxPriceMax: 520,
    availableQuantityAr: '1,200 طن متري',
    availableQuantityEn: '1,200 Metric Tons',
    seasonAr: 'الموسم الصيفي الخريفي',
    seasonEn: 'Summer-Autumn Season',
    sellerInfo: {
      company: 'صوامع القضارف للإنتاج الزراعي الحكومي',
      location: 'ولاية القضارف، شرق السودان',
      rating: 4.9,
      previousDealsCount: 410
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '11.0%',
      impurities: '2.0%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان أو صوامع القضارف',
    shippingPortEn: 'Port Sudan Port or Gadarif Silos',
    deliveryTerms: 'FOB, EXW',
    reviews: [
      { comment: 'جودة الحبوب ممتازة، التعبئة كانت متينة ومثالية للتخزين طويل المدى.', author: 'المؤسسة الوطنية للأعلاف - اليمن' }
    ],
    imageName: 'sorghum',
    imageUrl: 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cotton-long-staple',
    nameAr: 'القطن السوداني طويل التيلة (صنف بركات)',
    nameEn: 'Sudanese Long-Staple Cotton (Barakat)',
    categoryAr: 'محاصيل نقدية وألياف',
    categoryEn: 'Cash Crops and Fibers',
    specificationsAr: 'قطن طويل التيلة عالي المتانة والنعومة، محلوج ومنظف بالكامل، مخصص لصناعة الأقمشة الفاخرة والغزل الرفيع عالمياً.',
    specificationsEn: 'High-strength and soft long-staple cotton, fully ginned and cleaned, designated for high-end textiles and fine spinning.',
    approxPriceAr: '1,650$ - 1,800$ للطن المتري',
    approxPriceEn: '$1,650 - $1,800 per Metric Ton',
    approxPriceMin: 1650,
    approxPriceMax: 1800,
    availableQuantityAr: '350 طن متري',
    availableQuantityEn: '350 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'هيئة مشروع الجزيرة الزراعي',
      location: 'ولاية الجزيرة (ود مدني)',
      rating: 4.8,
      previousDealsCount: 190
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '7.5%',
      impurities: '1.0%'
    },
    preparationPeriodAr: '4 - 6 أيام عمل',
    preparationPeriodEn: '4 - 6 Business Days',
    shippingPortAr: 'ميناء بورتسودان الخارجي',
    shippingPortEn: 'Port Sudan Terminal',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'جودة الألياف ممتازة ومطابقة لمعايير بركات التاريخية الفاخرة.', author: 'محلج النسيج الممتاز - تركيا' }
    ],
    imageName: 'cotton',
    imageUrl: 'https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'baobab-fruit',
    nameAr: 'ثمار التبلدي العضوية (القنقليز)',
    nameEn: 'Organic Baobab Fruit (Gongoleis)',
    categoryAr: 'محاصيل بستانية وطبية',
    categoryEn: 'Horticultural and Medicinal',
    specificationsAr: 'بودرة لب ثمار التبلدي الطبيعية 100%، مستخرجة بطرق تقليدية نظيفة، غنية جداً بفيتامين سي والألياف، تستخدم كمكمل غذائي وصناعي.',
    specificationsEn: '100% organic Baobab fruit pulp powder, traditionally and cleanly extracted, extremely rich in Vitamin C and fiber.',
    approxPriceAr: '2,200$ - 2,500$ للطن المتري',
    approxPriceEn: '$2,200 - $2,500 per Metric Ton',
    approxPriceMin: 2200,
    approxPriceMax: 2500,
    availableQuantityAr: '80 طن متري',
    availableQuantityEn: '80 Metric Tons',
    seasonAr: 'الموسم الصيفي',
    seasonEn: 'Summer Season',
    sellerInfo: {
      company: 'شبكة المنتجين الغابيين المتحدين',
      location: 'ولاية النيل الأزرق',
      rating: 4.5,
      previousDealsCount: 32
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '6.0%',
      impurities: '0.9%'
    },
    preparationPeriodAr: '5 - 7 أيام عمل',
    preparationPeriodEn: '5 - 7 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, FCA',
    reviews: [],
    imageName: 'baobab',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'chickpeas-winter',
    nameAr: 'الحمص السوداني الشتوي البلدي',
    nameEn: 'Local Sudanese Winter Chickpeas',
    categoryAr: 'بقوليات',
    categoryEn: 'Legumes',
    specificationsAr: 'حمص شتوي بلدي مستزرع على ضفاف النيل بمياه الفيض الطبيعية، طعم غني وسريع الطهي، غني بالبروتين ذو حجم متوسط متناسق.',
    specificationsEn: 'Local winter chickpeas cultivated on the Nile banks with natural flood irrigation, rich taste, fast-cooking, medium-sized.',
    approxPriceAr: '880$ - 940$ للطن المتري',
    approxPriceEn: '$880 - $940 per Metric Ton',
    approxPriceMin: 880,
    approxPriceMax: 940,
    availableQuantityAr: '220 طن متري',
    availableQuantityEn: '220 Metric Tons',
    seasonAr: 'الموسم الشتوي الربيعي',
    seasonEn: 'Winter-Spring Season',
    sellerInfo: {
      company: 'الجمعية التعاونية لمزارعي شندي',
      location: 'ولاية نهر النيل (شندي)',
      rating: 4.7,
      previousDealsCount: 64
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '9.5%',
      impurities: '1.1%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان أو مخازن شندي',
    shippingPortEn: 'Port Sudan Port or Shendi warehouses',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'حمص طيب المذاق وطبيعي بالكامل، الشحنة وصلت سليمة في وقت قياسي.', author: 'الأغذية الشرقية - الأردن' }
    ],
    imageName: 'chickpeas',
    imageUrl: 'https://images.unsplash.com/photo-1547058886-af77813b91d2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-millet',
    nameAr: 'الدخن (Millet)',
    nameEn: 'Millet',
    categoryAr: 'الحبوب الغذائية',
    categoryEn: 'Food Grains',
    specificationsAr: 'حبوب غذائية استراتيجية تزرع في غرب السودان وتمتاز بتحملها للجفاف وقلة استهلاك المياه. تستخدم كغذاء رئيسي وعلف قيم في العديد من الصناعات الغذائية.',
    specificationsEn: 'Strategic cereal grains grown in western Sudan, drought-resistant with low water requirements. Used as a staple food and fodder.',
    approxPriceAr: '520$ - 560$ للطن المتري',
    approxPriceEn: '$520 - $560 per Metric Ton',
    approxPriceMin: 520,
    approxPriceMax: 560,
    availableQuantityAr: '450 طن متري',
    availableQuantityEn: '450 Metric Tons',
    seasonAr: 'الموسم الصيفي الخريفي',
    seasonEn: 'Summer-Autumn Season',
    sellerInfo: {
      company: 'الجمعية الزراعية لمنتجي غرب كردفان',
      location: 'ولاية غرب كردفان',
      rating: 4.8,
      previousDealsCount: 42
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '8.5%',
      impurities: '1.2%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'دخن نظيف جداً ومطابق للمواصفات المعملية المرفقة.', author: 'شركة مطاحن الخليج - الإمارات' }
    ],
    imageName: 'Millet',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-wheat',
    nameAr: 'القمح السوداني (Wheat)',
    nameEn: 'Wheat',
    categoryAr: 'الحبوب الغذائية',
    categoryEn: 'Food Grains',
    specificationsAr: 'محصول شتوي استراتيجي يزرع بشكل أساسي في مشاريع الري الانسيابي بالجزيرة والنيل الشمالي. يمتاز بنسبة بروتين عالية ومطابقة للمواصفات الدولية للطحن.',
    specificationsEn: 'Strategic winter crop cultivated mainly in Gezira and Northern Nile irrigation schemes with high protein content.',
    approxPriceAr: '390$ - 430$ للطن المتري',
    approxPriceEn: '$390 - $430 per Metric Ton',
    approxPriceMin: 390,
    approxPriceMax: 430,
    availableQuantityAr: '1,200 طن متري',
    availableQuantityEn: '1,200 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'مشروع الجزيرة الزراعي الموحد',
      location: 'ولاية الجزيرة (ود مدني)',
      rating: 4.9,
      previousDealsCount: 110
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '10.0%',
      impurities: '0.8%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'قمح ذو جودة طحن ممتازة وتوريد منتظم.', author: 'الشركة المصرية للغلال - مصر' }
    ],
    imageName: 'Wheat',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-sunflower',
    nameAr: 'زهرة الشمس (Sunflower)',
    nameEn: 'Sunflower',
    categoryAr: 'المحاصيل النقدية',
    categoryEn: 'Cash Crops',
    specificationsAr: 'محصول زيتي نقدي هام يزرع في مشاريع الزراعة المطرية والمروية. تنتج بذوره زيتاً صحياً عالي الجودة وتستخدم مخلفاته في الأعلاف النباتية.',
    specificationsEn: 'Important oilseed cash crop grown in rain-fed and irrigated schemes yielding high-quality healthy oil.',
    approxPriceAr: '760$ - 820$ للطن المتري',
    approxPriceEn: '$760 - $820 per Metric Ton',
    approxPriceMin: 760,
    approxPriceMax: 820,
    availableQuantityAr: '600 طن متري',
    availableQuantityEn: '600 Metric Tons',
    seasonAr: 'الموسم الصيفي الخريفي',
    seasonEn: 'Summer-Autumn Season',
    sellerInfo: {
      company: 'الشركة العربية للزيوت الزراعية',
      location: 'ولاية النيل الأزرق (الدمازين)',
      rating: 4.7,
      previousDealsCount: 38
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '7.5%',
      impurities: '1.0%'
    },
    preparationPeriodAr: '4 - 6 أيام عمل',
    preparationPeriodEn: '4 - 6 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'بذور زهرة شمس غنية بالزيت وخالية من العيوب الزراعية.', author: 'مصانع الزيوت النباتية - تركيا' }
    ],
    imageName: 'Sunflower',
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-faba-bean',
    nameAr: 'الفول المصري (Faba Bean)',
    nameEn: 'Faba Bean',
    categoryAr: 'بقوليات',
    categoryEn: 'Legumes',
    specificationsAr: 'محصول بقولي شتوي يمتاز بقيمته الغذائية المرتفعة ونسبة البروتين الغنية. يزرع في الولاية الشمالية ونهر النيل ويعتبر من أهم محاصيل الأمن الغذائي.',
    specificationsEn: 'Winter legume crop characterized by high nutritional value and rich protein content grown in Northern State.',
    approxPriceAr: '890$ - 950$ للطن المتري',
    approxPriceEn: '$890 - $950 per Metric Ton',
    approxPriceMin: 890,
    approxPriceMax: 950,
    availableQuantityAr: '350 طن متري',
    availableQuantityEn: '350 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'اتحاد مزارعي الشمالية',
      location: 'الولاية الشمالية (دنقلا)',
      rating: 4.8,
      previousDealsCount: 54
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '9.0%',
      impurities: '0.7%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان أو مخازن الشمالية',
    shippingPortEn: 'Port Sudan Port or Northern warehouses',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'فول مصري بلدي ممتاز جداً وسريع الاستواء، أنصح بالتعامل.', author: 'شركة التموين العربية - السعودية' }
    ],
    imageName: 'Faba Bean',
    imageUrl: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-mango',
    nameAr: 'المانجو السوداني (Mango)',
    nameEn: 'Mango',
    categoryAr: 'المحاصيل البستانية',
    categoryEn: 'Horticultural Crops',
    specificationsAr: 'فاكهة بستانية استوائية فاخرة تزرع في جنوب كردفان وأبو جبيهة وسنار ونهر النيل. تمتاز بتنوع أصنافها ومذاقها السكري الفريد وملاءمتها للتصدير الجوي والبحري.',
    specificationsEn: 'Premium tropical horticultural fruit grown in South Kordofan and Sennar with unique sweetness and variety.',
    approxPriceAr: '1,100$ - 1,250$ للطن المتري',
    approxPriceEn: '$1,100 - $1,250 per Metric Ton',
    approxPriceMin: 1100,
    approxPriceMax: 1250,
    availableQuantityAr: '180 طن متري',
    availableQuantityEn: '180 Metric Tons',
    seasonAr: 'موسم الصيف والربيع',
    seasonEn: 'Summer-Spring Season',
    sellerInfo: {
      company: 'جمعية منتجي المانجو والتصدير البستاني',
      location: 'ولاية جنوب كردفان (أبو جبيهة)',
      rating: 4.9,
      previousDealsCount: 75
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '82.0%',
      impurities: '0.0%'
    },
    preparationPeriodAr: '2 - 4 أيام عمل (شحن مبرد)',
    preparationPeriodEn: '2 - 4 Business Days (Refrigerated)',
    shippingPortAr: 'مطار الخرطوم أو ميناء بورتسودان (حاويات مبردة)',
    shippingPortEn: 'Air Cargo or Port Sudan (Refrigerated Containers)',
    deliveryTerms: 'FOB, CIF, Air Freight',
    reviews: [
      { comment: 'مانجو أبو جبيهة وصل طازجاً وبجودة فرز أول تصديري.', author: 'مجموعة الفواكه العالمية - قطر' }
    ],
    imageName: 'Mango',
    imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-black-seed',
    nameAr: 'الحبة السوداء (Black Seed)',
    nameEn: 'Black Seed / Nigella Sativa',
    categoryAr: 'النباتات الطبية والعطرية',
    categoryEn: 'Medicinal & Aromatic Plants',
    specificationsAr: 'نبات طبي وعطري شهير يزرع في السودان ويحتوي على نسبة عالية من الزيوت الطيارة والمركبات العلاجية الفعالة. مطلوب عالمياً لصناعة الأدوية ومستحضرات التجميل.',
    specificationsEn: 'Famous medicinal and aromatic herb cultivated in Sudan with high essential oil content for pharmaceutical use.',
    approxPriceAr: '2,400$ - 2,650$ للطن المتري',
    approxPriceEn: '$2,400 - $2,650 per Metric Ton',
    approxPriceMin: 2400,
    approxPriceMax: 2650,
    availableQuantityAr: '85 طن متري',
    availableQuantityEn: '85 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'الشركة الوطنية للنباتات الطبية والعطرية',
      location: 'ولاية الجزيرة',
      rating: 4.9,
      previousDealsCount: 29
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '6.0%',
      impurities: '0.5%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'حبة سوداء نقية جداً ونسبة الزيت الطيار مطابقة للفحص.', author: 'شركة الأدوية العشبية - ألمانيا' }
    ],
    imageName: 'Black Seed',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-alfalfa',
    nameAr: 'البرسيم الحجازي السوداني (Alfalfa)',
    nameEn: 'Alfalfa',
    categoryAr: 'المحاصيل العلفية',
    categoryEn: 'Forage Crops',
    specificationsAr: 'محصول علفي أخضر ومجفف عالي الجودة يزرع في مشاريع الري المحوري بالشمالية ونهر النيل. يتميز بنسبة بروتين تتجاوز 18% وخلو كامل من الحشائش.',
    specificationsEn: 'High-grade forage legume grown in pivot irrigation projects with crude protein exceeding 18%.',
    approxPriceAr: '280$ - 320$ للطن المتري',
    approxPriceEn: '$280 - $320 per Metric Ton',
    approxPriceMin: 280,
    approxPriceMax: 320,
    availableQuantityAr: '3,000 طن متري',
    availableQuantityEn: '3,000 Metric Tons',
    seasonAr: 'على مدار العام (ري محوري)',
    seasonEn: 'Year-Round (Pivot Irrigation)',
    sellerInfo: {
      company: 'الشركة القومية للأعلاف والتصدير',
      location: 'الولاية الشمالية (الدبة)',
      rating: 4.8,
      previousDealsCount: 140
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '11.0%',
      impurities: '0.3%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان (بالات مكبوسة)',
    shippingPortEn: 'Port Sudan (Compressed Bales)',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'برسيم ممتاز مجفف ومكبوس بعناية، مناسب جداً لمزارع الألبان.', author: 'مزارع الألبان الحديثة - سلطنة عمان' }
    ],
    imageName: 'Alfalfa',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-corn-maize',
    nameAr: 'الذرة الشامية (Corn / Maize)',
    nameEn: 'Corn / Maize',
    categoryAr: 'الحبوب الغذائية',
    categoryEn: 'Food Grains',
    specificationsAr: 'ذرة شامية عالية الجودة تزرع في المشاريع المروية والمطرية، تستخدم كغذاء ومكون رئيسي في صناعة الأعلاف والنشا.',
    specificationsEn: 'High quality yellow and white corn grown in irrigated and rain-fed schemes, essential for food and fodder.',
    approxPriceAr: '410$ - 450$ للطن المتري',
    approxPriceEn: '$410 - $450 per Metric Ton',
    approxPriceMin: 410,
    approxPriceMax: 450,
    availableQuantityAr: '800 طن متري',
    availableQuantityEn: '800 Metric Tons',
    seasonAr: 'الموسم الصيفي الخريفي',
    seasonEn: 'Summer-Autumn Season',
    sellerInfo: {
      company: 'الجمعية التعاونية لمنتجي الذرة الشامية',
      location: 'ولاية النيل الأزرق',
      rating: 4.7,
      previousDealsCount: 45
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '11.5%',
      impurities: '1.0%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'ذرة شامية ممتازة وخالية من الفطريات ومناسبة لصناعة الأعلاف الدواجن.', author: 'شركة أعلاف الوطنية - مصر' }
    ],
    imageName: 'Corn / Maize',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-cotton',
    nameAr: 'القطن السوداني (Cotton)',
    nameEn: 'Cotton',
    categoryAr: 'المحاصيل النقدية',
    categoryEn: 'Cash Crops',
    specificationsAr: 'قطن سوداني طويل ومتوسط التيلة ذو سمعة عالمية تاريخية، يمتاز بالمتانة والنقاء وبياض اللون العالي.',
    specificationsEn: 'Long and medium-staple Sudanese cotton renowned globally for its strength, purity, and bright luster.',
    approxPriceAr: '1,850$ - 2,100$ للطن المتري',
    approxPriceEn: '$1,850 - $2,100 per Metric Ton',
    approxPriceMin: 1850,
    approxPriceMax: 2100,
    availableQuantityAr: '500 طن متري',
    availableQuantityEn: '500 Metric Tons',
    seasonAr: 'الموسم الشتوي والصيفي',
    seasonEn: 'Winter-Summer Season',
    sellerInfo: {
      company: 'شركة الأقطان السودانية الموحدة',
      location: 'ولاية الجزيرة',
      rating: 4.9,
      previousDealsCount: 160
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '7.0%',
      impurities: '0.5%'
    },
    preparationPeriodAr: '5 - 7 أيام عمل',
    preparationPeriodEn: '5 - 7 Business Days',
    shippingPortAr: 'ميناء بورتسودان (بالات مكبوسة)',
    shippingPortEn: 'Port Sudan (Compressed Bales)',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'قطن ممتاز طويل التيلة ومطابق لمواصفات الغزل والنسيج العالمية.', author: 'مصانع النسيج - الهند' }
    ],
    imageName: 'Cotton',
    imageUrl: 'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-senna',
    nameAr: 'السنا مكي (Senna)',
    nameEn: 'Senna',
    categoryAr: 'النباتات الطبية والعطرية',
    categoryEn: 'Medicinal & Aromatic Plants',
    specificationsAr: 'أوراق وقرون السنا السوداني الشهير عالمياً بخصائصه الطبية والعلاجية الطبيعية، يفرز ويعبأ بعناية فائقة.',
    specificationsEn: 'Sudanese Senna leaves and pods famous worldwide for pharmaceutical and herbal medicinal applications.',
    approxPriceAr: '1,350$ - 1,500$ للطن المتري',
    approxPriceEn: '$1,350 - $1,500 per Metric Ton',
    approxPriceMin: 1350,
    approxPriceMax: 1500,
    availableQuantityAr: '120 طن متري',
    availableQuantityEn: '120 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'الشركة السودانية لتصدير الأعشاب الطبية',
      location: 'ولاية نهر النيل',
      rating: 4.8,
      previousDealsCount: 39
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '8.0%',
      impurities: '0.8%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'أوراق سنا نظيفة ونقية ومطابقة لمعايير الأدوية العشبية الأوروبية.', author: 'شركة هيربال فارما - إسبانيا' }
    ],
    imageName: 'Senna',
    imageUrl: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-dates',
    nameAr: 'التمر السوداني (Dates)',
    nameEn: 'Dates',
    categoryAr: 'المحاصيل البستانية',
    categoryEn: 'Horticultural Crops',
    specificationsAr: 'تمور سودانية جافة ونصف جافة فاخرة من أصناف البركاوي والقنديلة تمتاز بطول فترة حفظها وقيمتها الغذائية العالية.',
    specificationsEn: 'Premium dry and semi-dry Sudanese dates including Barkawi and Gondila varieties with long shelf life.',
    approxPriceAr: '1,200$ - 1,450$ للطن المتري',
    approxPriceEn: '$1,200 - $1,450 per Metric Ton',
    approxPriceMin: 1200,
    approxPriceMax: 1450,
    availableQuantityAr: '300 طن متري',
    availableQuantityEn: '300 Metric Tons',
    seasonAr: 'موسم الحصاد الخريفي والشتوي',
    seasonEn: 'Autumn-Winter Harvest Season',
    sellerInfo: {
      company: 'اتحاد منتجي التمور السودانية',
      location: 'الولاية الشمالية (كريمة)',
      rating: 4.9,
      previousDealsCount: 88
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '14.0%',
      impurities: '0.4%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'تمر بركاوي ممتاز ونظيف ومغلف بصناديق كرتونية للتصدير.', author: 'مؤسسة التمور الخليجية - السعودية' }
    ],
    imageName: 'Dates',
    imageUrl: 'https://images.unsplash.com/photo-1563630423918-b58f07336ac9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-lentil',
    nameAr: 'العدس (Lentil)',
    nameEn: 'Lentil',
    categoryAr: 'بقوليات',
    categoryEn: 'Legumes',
    specificationsAr: 'عدس سوداني عالي الجودة غني بالبروتين والمغذيات، يزرع في المشاريع الشتوية ويمتاز بسرعة الاستواء والنقاء.',
    specificationsEn: 'High-grade Sudanese lentils rich in protein and essential nutrients grown in winter agricultural projects.',
    approxPriceAr: '920$ - 980$ للطن المتري',
    approxPriceEn: '$920 - $980 per Metric Ton',
    approxPriceMin: 920,
    approxPriceMax: 980,
    availableQuantityAr: '250 طن متري',
    availableQuantityEn: '250 Metric Tons',
    seasonAr: 'الموسم الشتوي',
    seasonEn: 'Winter Season',
    sellerInfo: {
      company: 'جمعية منتجي البقوليات الوطنية',
      location: 'الولاية الشمالية',
      rating: 4.8,
      previousDealsCount: 34
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '9.5%',
      impurities: '0.6%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'عدس ممتاز وخالي من الشوائب ومناسب جداً للمطاحن والتعبئة.', author: 'شركة المواد الغذائية - الأردن' }
    ],
    imageName: 'Lentil',
    imageUrl: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-coffee',
    nameAr: 'البن السوداني (Coffee)',
    nameEn: 'Coffee',
    categoryAr: 'المحاصيل النقدية',
    categoryEn: 'Cash Crops',
    specificationsAr: 'بن سوداني عضوي طبيعي يزرع في المرتفعات الجنوبية، يمتاز بنكهة غنية ورائحة قوية مميزة عشاق القهوة المختصة.',
    specificationsEn: 'Organic Sudanese coffee grown in southern highlands with a distinct aroma and rich body.',
    approxPriceAr: '3,200$ - 3,500$ للطن المتري',
    approxPriceEn: '$3,200 - $3,500 per Metric Ton',
    approxPriceMin: 3200,
    approxPriceMax: 3500,
    availableQuantityAr: '60 طن متري',
    availableQuantityEn: '60 Metric Tons',
    seasonAr: 'الموسم الصيفي الخريفي',
    seasonEn: 'Summer-Autumn Season',
    sellerInfo: {
      company: 'شركة البن السوداني للتصدير',
      location: 'ولاية النيل الأزرق',
      rating: 4.9,
      previousDealsCount: 22
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '10.0%',
      impurities: '0.3%'
    },
    preparationPeriodAr: '4 - 6 أيام عمل',
    preparationPeriodEn: '4 - 6 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'بن ذو حمضية ممتازة ونكهة غنية ومحمصات القهوة أظهرت جودة متميزة.', author: 'محمصات البن المختص - تركيا' }
    ],
    imageName: 'Coffee',
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-cowpea',
    nameAr: 'اللوبيا / الفاصوليا (Cowpea)',
    nameEn: 'Cowpea',
    categoryAr: 'بقوليات',
    categoryEn: 'Legumes',
    specificationsAr: 'محصول بقولي متعدد الاستخدامات غني بالبروتين، يزرع في مختلف الولايات ويعتبر من أهم مكونات الأمن الغذائي والتصدير.',
    specificationsEn: 'Versatile legume rich in protein and essential amino acids, grown across Sudan for food and export.',
    approxPriceAr: '780$ - 840$ للطن المتري',
    approxPriceEn: '$780 - $840 per Metric Ton',
    approxPriceMin: 780,
    approxPriceMax: 840,
    availableQuantityAr: '400 طن متري',
    availableQuantityEn: '400 Metric Tons',
    seasonAr: 'الموسم الصيفي والشتوي',
    seasonEn: 'Summer-Winter Season',
    sellerInfo: {
      company: 'اتحاد مزارعي كردفان',
      location: 'شمال كردفان',
      rating: 4.7,
      previousDealsCount: 41
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '9.0%',
      impurities: '0.8%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'لوبيا بيضاء ممتازة ومتجانسة الحجم وخالية من التسوس.', author: 'شركة التوزيع الاستهلاكي - السعودية' }
    ],
    imageName: 'Cowpea',
    imageUrl: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-citrus',
    nameAr: 'الحمضيات / الموالح (Citrus)',
    nameEn: 'Citrus',
    categoryAr: 'المحاصيل البستانية',
    categoryEn: 'Horticultural Crops',
    specificationsAr: 'برتقال وجريب فروت وليمون سوداني عالي العصارة والمذاق يزرع في بساتين كسلا ونهر النيل، معبأ للتصدير في صناديق مبردة.',
    specificationsEn: 'Juicy Sudanese oranges, grapefruit, and lemons grown in Kassala and River Nile orchards.',
    approxPriceAr: '850$ - 950$ للطن المتري',
    approxPriceEn: '$850 - $950 per Metric Ton',
    approxPriceMin: 850,
    approxPriceMax: 950,
    availableQuantityAr: '200 طن متري',
    availableQuantityEn: '200 Metric Tons',
    seasonAr: 'الموسم الشتوي والربيعي',
    seasonEn: 'Winter-Spring Season',
    sellerInfo: {
      company: 'بساتين القاش للتصدير البستاني',
      location: 'ولاية كسلا',
      rating: 4.9,
      previousDealsCount: 64
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '85.0%',
      impurities: '0.0%'
    },
    preparationPeriodAr: '2 - 4 أيام عمل (مبرد)',
    preparationPeriodEn: '2 - 4 Business Days (Refrigerated)',
    shippingPortAr: 'ميناء بورتسودان (حاويات مبردة)',
    shippingPortEn: 'Port Sudan (Reefer Containers)',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'جريب فروت كسلا فريد من نوعه وعصارة عالية وجودة تصدير أولى.', author: 'شركة الفواكه الطازجة - الإمارات' }
    ],
    imageName: 'Citrus',
    imageUrl: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'crop-forage-sorghum',
    nameAr: 'الذرة الرفيعة العلفية (Forage Sorghum)',
    nameEn: 'Forage Sorghum',
    categoryAr: 'المحاصيل العلفية',
    categoryEn: 'Forage Crops',
    specificationsAr: 'محصول علفي غني بالألياف والسكريات ومستساغ للمواشي، يزرع بمشاريع الري الواسعة ويعبأ في بالات مكبوسة للتصدير.',
    specificationsEn: 'Nutritious forage sorghum hay rich in digestible fibers and sugars, compressed in bales for livestock feeding.',
    approxPriceAr: '210$ - 240$ للطن المتري',
    approxPriceEn: '$210 - $240 per Metric Ton',
    approxPriceMin: 210,
    approxPriceMax: 240,
    availableQuantityAr: '4,000 طن متري',
    availableQuantityEn: '4,000 Metric Tons',
    seasonAr: 'على مدار العام',
    seasonEn: 'Year-Round',
    sellerInfo: {
      company: 'الشركة السودانية لمزارع الأعلاف',
      location: 'ولاية النيل الأبيض',
      rating: 4.8,
      previousDealsCount: 115
    },
    phytosanitaryCertificate: true,
    labAnalysis: {
      moisture: '12.0%',
      impurities: '0.5%'
    },
    preparationPeriodAr: '3 - 5 أيام عمل',
    preparationPeriodEn: '3 - 5 Business Days',
    shippingPortAr: 'ميناء بورتسودان',
    shippingPortEn: 'Port Sudan Port',
    deliveryTerms: 'FOB, CIF',
    reviews: [
      { comment: 'علف ممتاز وأخضر ومكبوس بكثافة عالية ومناسب لقطعان الإبل والأبقار.', author: 'مزارع التربية الحديثة - قطر' }
    ],
    imageName: 'Forage Sorghum',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'
  }
];

export const DAILY_PRICES: DailyPrice[] = [
  {
    cropNameAr: 'سمسم أبيض (بورتسودان)',
    cropNameEn: 'White Sesame (Port Sudan)',
    priceRangeAr: '1,170$ - 1,195$ / طن',
    priceRangeEn: '$1,170 - $1,195 / Ton',
    change: 'up',
    changeValue: '+1.5%',
    marketAr: 'سوق صادر بورتسودان',
    marketEn: 'Port Sudan Export Market'
  },
  {
    cropNameAr: 'صمغ الهشاب (الأبيض)',
    cropNameEn: 'Hashab Gum (El Obeid)',
    priceRangeAr: '2,950$ - 3,050$ / طن',
    priceRangeEn: '$2,950 - $3,050 / Ton',
    change: 'stable',
    changeValue: '0.0%',
    marketAr: 'بورصة الأبيض للأصماغ',
    marketEn: 'El Obeid Gum Exchange'
  },
  {
    cropNameAr: 'فول سوداني مقشور (الأبيض)',
    cropNameEn: 'Shelled Peanuts (El Obeid)',
    priceRangeAr: '970$ - 1,010$ / طن',
    priceRangeEn: '$970 - $1,010 / Ton',
    change: 'up',
    changeValue: '+0.8%',
    marketAr: 'بورصة محصولات الأبيض',
    marketEn: 'El Obeid Crops Market'
  },
  {
    cropNameAr: 'كركدي فاخر (شمال كردفان)',
    cropNameEn: 'Premium Hibiscus (N. Kordofan)',
    priceRangeAr: '1,900$ - 2,050$ / طن',
    priceRangeEn: '$1,900 - $2,050 / Ton',
    change: 'down',
    changeValue: '-0.5%',
    marketAr: 'بورصة محصولات الأبيض',
    marketEn: 'El Obeid Crops Market'
  },
  {
    cropNameAr: 'ذرة فتريتة (القضارف)',
    cropNameEn: 'Feterita Sorghum (Gadarif)',
    priceRangeAr: '490$ - 510$ / طن',
    priceRangeEn: '$490 - $510 / Ton',
    change: 'up',
    changeValue: '+2.1%',
    marketAr: 'أسواق أسعار محصولات القضارف',
    marketEn: 'Gadarif Crops Market Exchange'
  },
  {
    cropNameAr: 'قطن بركات (الجزيرة)',
    cropNameEn: 'Barakat Cotton (Gezira)',
    priceRangeAr: '1,700$ - 1,780$ / طن',
    priceRangeEn: '$1,700 - $1,780 / Ton',
    change: 'stable',
    changeValue: '0.0%',
    marketAr: 'بورصة الجزيرة للأقطان',
    marketEn: 'Gezira Cotton Exchange'
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 'news-1',
    titleAr: 'تدشين منصة إنما الرقمية رسمياً لتنظيم وتوثيق حركة الصادرات الزراعية السودانية',
    titleEn: 'Official Launch of Enma Digital Platform to Regulate Sudanese Agricultural Exports',
    date: '2026-07-15',
    summaryAr: 'أعلنت وزارة الزراعة والغابات بالتعاون مع وزارة التجارة والتموين عن بدء العمل التشغيلي الكامل لمنصة “إنما” لتسهيل الربط بين المنتجين المحليين والأسواق العالمية.',
    summaryEn: 'The Ministry of Agriculture and Forestry announced the full operational launch of the "Enma" platform to facilitate connections between local producers and global markets.',
    categoryAr: 'قرارات رسمية',
    categoryEn: 'Official Decisions'
  },
  {
    id: 'news-2',
    titleAr: 'بورصة القضارف تسجل معدلات توريد قياسية للذرة البيضاء ومحصول السمسم لهذا الموسم',
    titleEn: 'Gadarif Exchange Records All-Time High Sorghum and Sesame Supplies This Season',
    date: '2026-07-12',
    summaryAr: 'شهدت أسواق القضارف تدفقات واسعة من المحاصيل الصيفية مع تحسن كبير في جودة الفرز والإنتاج، وتأكيد على خلو المحاصيل من الآفات النباتية.',
    summaryEn: 'Gadarif markets witnessed massive inflows of summer crops with significant improvements in sorting quality, confirming pest-free status across production centers.',
    categoryAr: 'تقارير الأسواق',
    categoryEn: 'Market Reports'
  },
  {
    id: 'news-3',
    titleAr: 'اتفاقية تعاون مع هيئة الموانئ لتسريع إجراءات فحص وتفتيش شحنات الصمغ العربي الصادرة',
    titleEn: 'Cooperation Agreement to Accelerate Phytosanitary Clearance for Gum Arabic at Port Sudan',
    date: '2026-07-08',
    summaryAr: 'وقعت إدارة الحجر الزراعي بوزارة الزراعة مذكرة تفاهم تضمن تقليص مدة فحص الصادرات وإصدار شهادات الصحة النباتية والتحليل المعملي إلى 48 ساعة فقط.',
    summaryEn: 'The Plant Quarantine Department signed an MoU ensuring export clearance, phytosanitary, and lab certificates are issued in under 48 hours.',
    categoryAr: 'تسهيلات الشحن',
    categoryEn: 'Shipping Facilities'
  }
];

export const MAP_STATES: ProductionMapState[] = [
  {
    stateNameAr: 'ولاية القضارف',
    stateNameEn: 'Gadarif State',
    cropsAr: ['السمسم الأبيض', 'ذرة فتريتة', 'زهرة الشمس'],
    cropsEn: ['White Sesame', 'Feterita Sorghum', 'Sunflower'],
    productionVolumeAr: 'إنتاج سنوي يتجاوز 1.5 مليون طن',
    productionVolumeEn: 'Annual production exceeding 1.5M Tons',
    coordinates: { x: 75, y: 55 }
  },
  {
    stateNameAr: 'ولاية شمال كردفان',
    stateNameEn: 'North Kordofan State',
    cropsAr: ['الصمغ العربي الهشاب', 'الكركدي', 'الفول السوداني'],
    cropsEn: ['Hashab Gum Arabic', 'Hibiscus', 'Peanuts'],
    productionVolumeAr: 'المركز الأول في إنتاج الكركدي والأصماغ الطبيعية',
    productionVolumeEn: '#1 Producer of Hibiscus and Natural Gums',
    coordinates: { x: 45, y: 62 }
  },
  {
    stateNameAr: 'ولاية الجزيرة',
    stateNameEn: 'Gezira State',
    cropsAr: ['القطن طويل التيلة', 'القمح المحلي', 'الفول السوداني'],
    cropsEn: ['Long-Staple Cotton', 'Local Wheat', 'Peanuts'],
    productionVolumeAr: 'أكبر مشروع ري انسيابي في أفريقيا بمساحة مليوني فدان',
    productionVolumeEn: 'Largest gravity-fed irrigation scheme in Africa (2M acres)',
    coordinates: { x: 65, y: 58 }
  },
  {
    stateNameAr: 'ولاية نهر النيل',
    stateNameEn: 'River Nile State',
    cropsAr: ['الحمص', 'البصل والبلح', 'الأعلاف الخضراء'],
    cropsEn: ['Chickpeas', 'Onions & Dates', 'Green Fodder'],
    productionVolumeAr: 'تميز في الزراعة الشتوية والبستانية النيلية',
    productionVolumeEn: 'Excellence in winter and Nile horticultural farming',
    coordinates: { x: 62, y: 35 }
  },
  {
    stateNameAr: 'ولاية البحر الأحمر',
    stateNameEn: 'Red Sea State',
    cropsAr: ['بورتسودان (بوابة التصدير)', 'خضروات دلتا طوكر'],
    cropsEn: ['Port Sudan (Export Hub)', 'Tokar Delta Vegetables'],
    productionVolumeAr: 'الميناء الرئيسي ومنفذ الصادرات لجميع ولايات السودان',
    productionVolumeEn: 'Primary seaport and export gateway for Sudan',
    coordinates: { x: 82, y: 25 }
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    questionAr: 'ما هي المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية؟',
    questionEn: 'What is the Digital platform of the Ministry of Production and Economic Resources?',
    answerAr: 'المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية هي البوابة الحكومية الرسمية الموحدة التي تهدف لتنظيم وتسهيل عمليات تداول وتصدير المحاصيل النقدية السودانية، وربط المزارعين والتعاونيات الوطنية بالشركات والمشترين الدوليين والمحليين بموجب اشتراطات الجودة المعتمدة والشهادات الرسمية.',
    answerEn: 'The Digital platform of the Ministry of Production and Economic Resources is the official government digital portal aimed at organizing and facilitating the trading and exporting of Sudanese cash crops, connecting farmers and national cooperatives with international and local buyers under certified quality standards.'
  },
  {
    questionAr: 'كيف تضمن المنصة جودة المحاصيل المعروضة ومطابقتها للمواصفات؟',
    questionEn: 'How does the platform guarantee crop quality and compliance with standards?',
    answerAr: 'تخضع كافة المحاصيل المعروضة في المنصة لرقابة الحجر الزراعي والمختبرات الحكومية المعتمدة، حيث يُلزم البائعون بإرفاق شهادة الصحة النباتية الصادرة من وزارة الإنتاج والموارد الاقتصادية والتحليل المعملي الدقيق (للرطوبة والشوائب والآفات) قبل اعتماد أي صفقة عبر المنصة.',
    answerEn: 'All crops listed on the platform undergo inspection by the Plant Quarantine and certified government laboratories. Sellers are required to attach the phytosanitary certificate issued by the Ministry of Production and Economic Resources and precise lab analysis before any trade is approved.'
  },
  {
    questionAr: 'هل يمكن للمشترين الدوليين طلب عينات من المنتجات قبل إتمام التعاقد؟',
    questionEn: 'Can international buyers request product samples before final contracts?',
    answerAr: 'نعم، تتيح المنصة خيار "طلب عينة" مباشرة من صفحة تفاصيل المنتج، حيث تقوم الجهة المعتمدة بتجهيز عينة عشوائية مطابقة لدفعة الشحن وإرسالها بالبريد السريع الدولي للمشتري بالتنسيق مع مركز البائع.',
    answerEn: 'Yes, the platform offers a "Request Sample" option directly from the product details page. The certified entity prepares a random sample matching the shipment batch and sends it via international express mail in coordination with the Seller Center.'
  },
  {
    questionAr: 'كيف يتم احتساب الأسعار اليومية المنشورة على المنصة؟',
    questionEn: 'How are the daily prices published on the platform calculated?',
    answerAr: 'تستند الأسعار المعروضة في قسم الأسعار اليومية إلى بيانات فورية ومحدثة من بورصات المحاصيل الرسمية في السودان (مثل بورصة القضارف للحبوب، بورصة الأبيض للأصماغ، وبورصة بورتسودان للتصدير)، لضمان الشفافية التامة وتوفير تسعير عادل وعالمي.',
    answerEn: 'The prices displayed in the daily prices section are based on real-time data from official crop exchanges in Sudan (e.g. Gadarif grains exchange, El Obeid gums exchange, and Port Sudan export market) to guarantee full transparency and fair pricing.'
  }
];

export const STATIC_INFO = {
  aboutAr: 'المنصة الرقمية لوزارة الإنتاج والموارد الاقتصادية هي الذراع الرقمي الحكومي الرسمي لتطوير التجارة الزراعية وتنظيم حركة المحاصيل الاستراتيجية. نعمل كبوابة مركزية موثوقة تجمع أصحاب المصلحة في القطاع الزراعي، من مزارعين وجمعيات تعاونية إلى شركات تصدير ومستوردين دوليين، لضمان سلسلة توريد عادلة وآمنة وشفافة.',
  aboutEn: 'The Digital platform of the Ministry of Production and Economic Resources is the official government digital portal designed to develop agricultural trade and organize strategic crop logistics. We operate as a trusted, centralized portal gathering all agricultural stakeholders, ensuring a fair, secure, and transparent supply chain.',
  
  goalsAr: [
    'رقمنة حركة الصادرات الزراعية السودانية وتسهيل وصولها إلى الأسواق العالمية دون وسطاء غير معتمدين.',
    'توفير بيانات دقيقة ومحدثة عن الأسعار اليومية للمحاصيل في البورصات الوطنية لتعزيز الشفافية المطلقة.',
    'توثيق ومراقبة جودة المحاصيل عبر دمج الفحوصات المعملية والشهادات النباتية المعتمدة رسمياً من الوزارة.',
    'دعم صغار المنتجين والمزارعين والتعاونيات الوطنية بتوفير منافذ بيع دولية مباشرة وآمنة.',
    'توفير بيئة تواصل موثوقة لحفظ حقوق البائع والمشتري وتسهيل إجراءات النقل والخدمات اللوجستية من الحقل وحتى الميناء.'
  ],
  goalsEn: [
    'Digitize Sudanese agricultural exports and facilitate direct access to global markets without uncertified intermediaries.',
    'Provide accurate, up-to-date daily price metrics from national exchanges to reinforce total market transparency.',
    'Verify and monitor crop quality by integrating official phytosanitary certificates and rigorous lab tests.',
    'Support smallholder farmers, local producers, and national cooperatives by providing direct international trade access.',
    'Deliver a highly secure, reliable ecosystem protecting the rights of both buyers and sellers while streamlining transport logistics.'
  ],

  howItWorksAr: [
    'تسجيل وتوثيق الحساب: يقوم المزارع أو الشركة أو المشتري بإنشاء حساب حكومي موثق على المنصة وإكمال ملفه التعريفي.',
    'عرض المحصول الزراعي: يقوم البائع برفع تفاصيل المحصول، الكمية المتاحة، المواصفات الفنية، وإرفاق التحاليل المعملية وشهادات الفحص الأولي.',
    'فحص وتدقيق المستندات: تقوم الإدارة الحكومية بالوزارة بمراجعة البيانات وتأكيد شهادة الصحة النباتية الصادرة من المحجر الزراعي.',
    'التفاعل وتقديم الطلبات: يتصفح المشتري المنتجات الموثقة، ويقوم بطلب عرض سعر (RFQ)، أو طلب عينة تجريبية، أو الاتصال بالبائع مباشرة.',
    'إبرام الصفقة واللوجستيات: يتم الاتفاق على شروط التسليم (مثل FOB أو CIF)، وتتحرك الدفعة تحت إشراف خدمات المنصة اللوجستية إلى ميناء بورتسودان للتصدير.'
  ],
  howItWorksEn: [
    'Account Registration & Verification: Farmers, companies, or buyers create a verified government-aligned account on the platform.',
    'Crop Listing: Sellers upload crop details, available quantities, tech specifications, lab test data, and preliminary inspect reports.',
    'Document Inspection & Audit: The specialized government entity audits the listings, verifying the official phytosanitary certificates.',
    'Interaction & Requests: Buyers explore certified crops, sending Requests for Quotes (RFQs), requesting samples, or contacting sellers directly.',
    'Deal Closure & Logistics: Terms of delivery (e.g. FOB, CIF) are negotiated, and shipments are dispatched under the platform\'s logistics monitoring to Port Sudan.'
  ]
};

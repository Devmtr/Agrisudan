export interface SellerInfo {
  company: string;
  location: string;
  rating: number;
  previousDealsCount: number;
}

export interface Review {
  comment: string;
  author: string;
}

export interface Crop {
  id: string;
  nameAr: string;
  nameEn: string;
  categoryAr: string;
  categoryEn: string;
  specificationsAr: string;
  specificationsEn: string;
  approxPriceAr: string;
  approxPriceEn: string;
  approxPriceMin: number; // For filtering
  approxPriceMax: number;
  availableQuantityAr: string;
  availableQuantityEn: string;
  seasonAr: string;
  seasonEn: string;
  sellerInfo: SellerInfo;
  phytosanitaryCertificate: boolean;
  labAnalysis: {
    moisture: string;
    impurities: string;
  };
  preparationPeriodAr: string;
  preparationPeriodEn: string;
  shippingPortAr: string;
  shippingPortEn: string;
  deliveryTerms: string;
  reviews: Review[];
  imageName: string; // matches the image name or fallback
  imageUrl: string; // real photograph URL
}

export interface DailyPrice {
  cropNameAr: string;
  cropNameEn: string;
  priceRangeAr: string;
  priceRangeEn: string;
  change: 'up' | 'down' | 'stable';
  changeValue: string;
  marketAr: string;
  marketEn: string;
}

export interface NewsArticle {
  id: string;
  titleAr: string;
  titleEn: string;
  date: string;
  summaryAr: string;
  summaryEn: string;
  categoryAr: string;
  categoryEn: string;
}

export interface FAQItem {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

export interface ProductionMapState {
  stateNameAr: string;
  stateNameEn: string;
  cropsAr: string[];
  cropsEn: string[];
  productionVolumeAr: string;
  productionVolumeEn: string;
  coordinates: { x: number; y: number }; // percentage coords on interactive simplified map
}

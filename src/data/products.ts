export type CategoryId =
  | 'all'
  | 'eid-collection-2026'
  | 'eid-exclusive-2026'
  | 'katan-panjabi'
  | 'premium-koti'
  | 'embroidery-panjabi'
  | 'print-panjabi';

export type ColorKey =
  | 'all'
  | 'teal'
  | 'purple'
  | 'ash'
  | 'white'
  | 'navy'
  | 'black'
  | 'maroon';

export interface CategoryItem {
  id: CategoryId;
  label: string;
  bnLabel: string;
  emoji: string;
}

export interface Product {
  id: string;
  titleBn: string;
  titleEn: string;
  codeBn: string;
  codeNum: string;
  price: number;
  priceFormatted: string;
  category: Exclude<CategoryId, 'all'>[];
  colorKey: Exclude<ColorKey, 'all'>;
  image: string;
  imageFilterClass?: string;
  imagePositionClass?: string;
  fabric: string;
  colorBn: string;
  descriptionBn: string;
  inStock: boolean;
  sizes: ('M (40)' | 'L (42)' | 'XL (44)' | 'XXL (46)')[];
}

export interface ComboOffer {
  id: string;
  titleBn: string;
  subtitleBn: string;
  regularPrice: number;
  comboPrice: number;
  savingsBn: string;
  product: Product;
  includesBn: string[];
}

export interface CustomerReview {
  id: string;
  name: string;
  district: string;
  productCodeBn: string;
  productTitleBn: string;
  rating: number;
  comment: string;
  dateBn: string;
  image: string;
}

export interface DistrictOption {
  id: string;
  nameBn: string;
  zone: 'dhaka-city' | 'dhaka-suburb' | 'outside-dhaka';
  fee: number;
  etaBn: string;
}

export interface PromoCodeDef {
  code: string;
  type: 'percent' | 'flat' | 'free-delivery';
  value: number;
  labelBn: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All Products', bnLabel: 'সকল পাঞ্জাবী', emoji: '🛍️' },
  { id: 'eid-collection-2026', label: 'Eid Collection 2026', bnLabel: 'ঈদ কালেকশন ২০২৬', emoji: '🌙' },
  { id: 'eid-exclusive-2026', label: 'Eid Exclusive 2026', bnLabel: 'ঈদ এক্সক্লুসিভ ২০২৬', emoji: '✨' },
  { id: 'katan-panjabi', label: 'Katan Panjabi', bnLabel: 'কাতান পাঞ্জাবী', emoji: '👔' },
  { id: 'premium-koti', label: 'Premium Koti', bnLabel: 'প্রিমিয়াম কোটি', emoji: '🦺' },
  { id: 'embroidery-panjabi', label: 'Embroidery Panjabi', bnLabel: 'এমব্রয়ডারি পাঞ্জাবী', emoji: '🧵' },
  { id: 'print-panjabi', label: 'Print Panjabi', bnLabel: 'প্রিন্ট পাঞ্জাবী', emoji: '🎨' },
];

export const COLOR_FILTERS: { id: ColorKey; labelBn: string; hex: string }[] = [
  { id: 'all', labelBn: 'সব কালার', hex: '' },
  { id: 'teal', labelBn: 'টিল', hex: '#134e5e' },
  { id: 'purple', labelBn: 'পার্পেল', hex: '#581c52' },
  { id: 'ash', labelBn: 'এ্যাস', hex: '#94a3b8' },
  { id: 'white', labelBn: 'সাদা', hex: '#f8fafc' },
  { id: 'navy', labelBn: 'নেভী ব্লু', hex: '#1e3a8a' },
  { id: 'black', labelBn: 'কালো', hex: '#18181b' },
  { id: 'maroon', labelBn: 'মেরুন', hex: '#7f1d1d' },
];

export const SIZE_GUIDE = [
  { size: 'M (40)' as const, chest: '৪০ ইঞ্চি', length: '৪০ ইঞ্চি', shoulder: '১৭.৫ ইঞ্চি' },
  { size: 'L (42)' as const, chest: '৪২ ইঞ্চি', length: '৪২ ইঞ্চি', shoulder: '১৮.৫ ইঞ্চি' },
  { size: 'XL (44)' as const, chest: '৪৪ ইঞ্চি', length: '৪৪ ইঞ্চি', shoulder: '১৯.৫ ইঞ্চি' },
  { size: 'XXL (46)' as const, chest: '৪৬ ইঞ্চি', length: '৪৫ ইঞ্চি', shoulder: '২০.৫ ইঞ্চি' },
];

export const BD_DISTRICTS: DistrictOption[] = [
  { id: 'dhaka-city', nameBn: 'ঢাকা সিটি (উত্তর / দক্ষিণ)', zone: 'dhaka-city', fee: 70, etaBn: '১–২ কার্যদিবস' },
  { id: 'savar-gazipur', nameBn: 'ঢাকা সাব-আরবান (সাভার / গাজীপুর / কেরানীগঞ্জ)', zone: 'dhaka-suburb', fee: 100, etaBn: '২–৩ কার্যদিবস' },
  { id: 'narayanganj', nameBn: 'নারায়ণগঞ্জ / টঙ্গী', zone: 'dhaka-suburb', fee: 100, etaBn: '২–৩ কার্যদিবস' },
  { id: 'chattogram', nameBn: 'চট্টগ্রাম', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৪ কার্যদিবস' },
  { id: 'sylhet', nameBn: 'সিলেট', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৪ কার্যদিবস' },
  { id: 'rajshahi', nameBn: 'রাজশাহী', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৪ কার্যদিবস' },
  { id: 'khulna', nameBn: 'খুলনা', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৪ কার্যদিবস' },
  { id: 'cumilla', nameBn: 'কুমিল্লা', zone: 'outside-dhaka', fee: 130, etaBn: '২–৪ কার্যদিবস' },
  { id: 'mymensingh', nameBn: 'ময়মনসিংহ', zone: 'outside-dhaka', fee: 130, etaBn: '২–৪ কার্যদিবস' },
  { id: 'barishal', nameBn: 'বরিশাল', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৫ কার্যদিবস' },
  { id: 'rangpur', nameBn: 'রংপুর', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৫ কার্যদিবস' },
  { id: 'bogura', nameBn: 'বগুড়া', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৪ কার্যদিবস' },
  { id: 'other-bd', nameBn: 'অন্যান্য জেলা (সারা বাংলাদেশ)', zone: 'outside-dhaka', fee: 130, etaBn: '৩–৫ কার্যদিবস' },
];

export const PROMO_CODES: PromoCodeDef[] = [
  { code: 'EID10', type: 'percent', value: 10, labelBn: '১০% ঈদ স্পেশাল ডিসকাউন্ট' },
  { code: 'SMART100', type: 'flat', value: 100, labelBn: '১০০৳ ইনস্ট্যান্ট ছাড়' },
  { code: 'FREEDEL', type: 'free-delivery', value: 0, labelBn: 'ফ্রি হোম ডেলিভারি' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'sps-351',
    titleBn: 'ডার্ক টিল কালার পাঞ্জাবী',
    titleEn: 'Dark Teal Jacquard Panjabi',
    codeBn: '৩৫১',
    codeNum: '351',
    price: 980,
    priceFormatted: '980৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'katan-panjabi'],
    colorKey: 'teal',
    image: '/src/assets/images/panjabi_dark_teal_1796714062705.jpg',
    fabric: '১০০% প্রিমিয়াম কটন জ্যাকার্ড (Self-Textured)',
    colorBn: 'ডার্ক টিল (Dark Teal)',
    descriptionBn:
      'অভিজাত সেলফ-টেক্সচারড জ্যাকার্ড ফেব্রিকে তৈরি ডার্ক টিল কালার পাঞ্জাবী। স্টাইলিশ ম্যান্ডারিন কলার ও মেটাল স্ন্যাপ বাটন ঈদ ও যেকোনো উৎসবের জন্য দারুণ মানানসই।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-352',
    titleBn: 'পার্পেল কালার পাঞ্জাবী',
    titleEn: 'Purple Jacquard Panjabi',
    codeBn: '৩৫২',
    codeNum: '352',
    price: 980,
    priceFormatted: '980৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'katan-panjabi'],
    colorKey: 'purple',
    image: '/src/assets/images/panjabi_purple_maroon_1796714059767.jpg',
    fabric: '১০০% প্রিমিয়াম কটন জ্যাকার্ড (Self-Textured)',
    colorBn: 'পার্পেল (Purple)',
    descriptionBn:
      'আধুনিক স্লিম-রেগুলার ফিটিং ও সূক্ষ্ম সেলফ ডিজাইনের পার্পেল কালার পাঞ্জাবী। নরম ও আরামদায়ক ফেব্রিক সারাদিন পরার জন্য উপযোগী।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-349',
    titleBn: 'এ্যাস কালার পাঞ্জাবী',
    titleEn: 'Ash Grey Textured Panjabi',
    codeBn: '৩৪৯',
    codeNum: '349',
    price: 1380,
    priceFormatted: '1,380৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'print-panjabi'],
    colorKey: 'ash',
    image: '/src/assets/images/panjabi_ash_grey_1796714062685.jpg',
    fabric: 'ইম্পোর্টেড জ্যামিতিক ওভেন কটন',
    colorBn: 'এ্যাস (Ash Grey)',
    descriptionBn:
      'মার্জিত এ্যাস কালার ও সূক্ষ্ম জ্যামিতিক বুননের প্রিমিয়াম পাঞ্জাবী। দিনের ও রাতের যেকোনো দাওয়াত বা ঈদ জামাতে দেবে স্মার্ট লুক।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-348',
    titleBn: 'পার্পেল কালার পাঞ্জাবী',
    titleEn: 'Deep Plum Signature Panjabi',
    codeBn: '৩৪৮',
    codeNum: '348',
    price: 1380,
    priceFormatted: '1,380৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'katan-panjabi'],
    colorKey: 'purple',
    image: '/src/assets/images/panjabi_deep_purple_348_1796714484559.jpg',
    fabric: 'ইম্পোর্টেড প্রিমিয়াম কাতান-কটন ব্লেন্ড',
    colorBn: 'ডিপ পার্পেল (Deep Plum)',
    descriptionBn:
      'সিগনেচার ঈদ এক্সক্লুসিভ কালেকশনের ডিপ পার্পেল পাঞ্জাবী। নিখুঁত সেলাই, শক্তপোক্ত কাফ ও আকর্ষণীয় বাটন ডিটেইলিং।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-346',
    titleBn: 'সাদা পাঞ্জাবী',
    titleEn: 'White Chikankari Embroidered Panjabi',
    codeBn: '৩৪৬',
    codeNum: '346',
    price: 990,
    priceFormatted: '990৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'embroidery-panjabi'],
    colorKey: 'white',
    image: '/src/assets/images/panjabi_white_chikan_1796714062685.jpg',
    fabric: 'পিওর কটন চিকনকারি এমব্রয়ডারি',
    colorBn: 'শুভ্র সাদা (Pure White)',
    descriptionBn:
      'সম্পূর্ণ সাদা চিকনকারি কাজের সাথে মেরুন কন্ট্রাস্ট গলা ও প্লেট এমব্রয়ডারি। জুমা, ঈদ ও পবিত্র যেকোনো অনুষ্ঠানে স্নিগ্ধ আভিজাত্যের প্রতীক।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-343',
    titleBn: 'নেভী ব্লু কালার পাঞ্জাবী',
    titleEn: 'Navy Blue Embroidered Panjabi',
    codeBn: '৩৪৩',
    codeNum: '343',
    price: 1180,
    priceFormatted: '1,180৳',
    category: ['eid-exclusive-2026', 'eid-collection-2026', 'embroidery-panjabi'],
    colorKey: 'navy',
    image: '/src/assets/images/panjabi_navy_343_clean_1796714485439.jpg',
    fabric: '১০০% সুতি কটন ও সূক্ষ্ম সুতার এমব্রয়ডারি',
    colorBn: 'নেভী ব্লু (Navy Blue)',
    descriptionBn:
      'গভীর নেভী ব্লু রঙের ওপর রঙিন সুতার ঐতিহ্যবাহী প্লেট এমব্রয়ডারি। গরম আবহাওয়ায় অত্যন্ত আরামদায়ক ও টেকসই।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-341',
    titleBn: 'ব্ল্যাক গোল্ডেন পাইপিং পাঞ্জাবী',
    titleEn: 'Jet Black Contrast Collar Panjabi',
    codeBn: '৩৪১',
    codeNum: '341',
    price: 1250,
    priceFormatted: '1,250৳',
    category: ['eid-collection-2026', 'katan-panjabi'],
    colorKey: 'black',
    image: '/src/assets/images/panjabi_black_collar_341_1796714485485.jpg',
    fabric: 'রয়্যাল কাতান সিল্ক-কটন ব্লেন্ড',
    colorBn: 'জেট ব্ল্যাক (Jet Black)',
    descriptionBn:
      'রাতের উৎসব ও পার্টি লুকের জন্য জেট ব্ল্যাক রয়্যাল কাতান পাঞ্জাবী। গলা ও প্লেটে গোল্ডেন পাইপিং ও পারফেক্ট কাটিং।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-338',
    titleBn: 'প্রিমিয়াম এ্যাস ডিজাইনার কোটি সেট',
    titleEn: 'Premium Ash Designer Koti Set',
    codeBn: '৩৩৮',
    codeNum: '338',
    price: 1650,
    priceFormatted: '1,650৳',
    category: ['eid-collection-2026', 'premium-koti'],
    colorKey: 'ash',
    image: '/src/assets/images/panjabi_koti_ash_338_1796714486062.jpg',
    fabric: 'হ্যান্ডলুম ভিসকস ও প্রিমিয়াম কোটি ফিনিশ',
    colorBn: 'সিলভার এ্যাস (Silver Ash)',
    descriptionBn:
      'বিয়ে, ওয়ালিমা ও ঈদ উৎসবের জন্য এক্সক্লুসিভ ডিজাইনার কোটি স্টাইল সেট। নিখুঁত ফিট এবং প্রিমিয়াম বাটন লুক।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-335',
    titleBn: 'রয়্যাল ব্লু প্রিন্ট পাঞ্জাবী',
    titleEn: 'Royal Blue Minimal Print Panjabi',
    codeBn: '৩৩৫',
    codeNum: '335',
    price: 1090,
    priceFormatted: '1,090৳',
    category: ['eid-collection-2026', 'print-panjabi'],
    colorKey: 'navy',
    image: '/src/assets/images/panjabi_print_royal_335_1796714487796.jpg',
    fabric: 'সফট ডিজিটাল প্রিন্ট কটন',
    colorBn: 'রয়্যাল ব্লু (Royal Blue)',
    descriptionBn:
      'হালকা ও বাতাস চলাচল উপযোগী প্রিন্ট কটন পাঞ্জাবী। নিয়মিত পরা কিংবা ক্যাজুয়াল উৎসবের জন্য সেরা পছন্দ।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
  {
    id: 'sps-332',
    titleBn: 'মেরুন প্রিমিয়াম কটি পাঞ্জাবী',
    titleEn: 'Maroon Classic Koti Panjabi',
    codeBn: '৩৩২',
    codeNum: '332',
    price: 1580,
    priceFormatted: '1,580৳',
    category: ['eid-collection-2026', 'premium-koti'],
    colorKey: 'maroon',
    image: '/src/assets/images/panjabi_koti_maroon_332_1796714485949.jpg',
    fabric: 'হেভি টেক্সচারড প্রিমিয়াম কটন',
    colorBn: 'রয়্যাল মেরুন (Royal Maroon)',
    descriptionBn:
      'অভিজাত মেরুন শেডের কটি স্টাইল পাঞ্জাবী, যা আপনার ব্যক্তিত্বে যোগ করবে রাজকীয় ছোঁয়া।',
    inStock: true,
    sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
  },
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'combo-pajama-351',
    titleBn: 'ডার্ক টিল পাঞ্জাবী + সাদা কটন পায়জামা কম্বো',
    subtitleBn: 'ঈদ জামাতের সম্পূর্ণ সেট একসাথে',
    regularPrice: 1450,
    comboPrice: 1280,
    savingsBn: '১৭০৳ সাশ্রয়',
    includesBn: ['ডার্ক টিল জ্যাকার্ড পাঞ্জাবী (কোড: ৩৫১)', '১০০% সুতি সাদা আলিগড় পায়জামা'],
    product: {
      id: 'combo-sps-351',
      titleBn: 'কম্বো: ডার্ক টিল পাঞ্জাবী + পায়জামা',
      titleEn: 'Dark Teal Panjabi + Pajama Combo',
      codeBn: 'সি-৩৫১',
      codeNum: 'C351',
      price: 1280,
      priceFormatted: '1,280৳',
      category: ['eid-exclusive-2026'],
      colorKey: 'teal',
      image: '/src/assets/images/panjabi_dark_teal_1796714062705.jpg',
      fabric: 'প্রিমিয়াম কটন জ্যাকার্ড + সফট টুইল কটন পায়জামা',
      colorBn: 'ডার্ক টিল ও সাদা',
      descriptionBn: 'একটি ডার্ক টিল পাঞ্জাবী (কোড ৩৫১) ও ম্যাচিং প্রিমিয়াম সুতি পায়জামা কমপ্লিট কম্বো প্যাকেজ।',
      inStock: true,
      sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
    },
  },
  {
    id: 'combo-koti-338',
    titleBn: 'অফ-হোয়াইট পাঞ্জাবী + এ্যাস ডিজাইনার কোটি কম্বো',
    subtitleBn: 'দাওয়াত ও বিয়ের জন্য কমপ্লিট রয়্যাল সেট',
    regularPrice: 1950,
    comboPrice: 1650,
    savingsBn: '৩০০৳ সাশ্রয়',
    includesBn: ['অফ-হোয়াইট টেক্সচারড পাঞ্জাবী', 'চারকোল-এ্যাস টেইলর্ড নেহরু কোটি'],
    product: PRODUCTS[7],
  },
  {
    id: 'combo-duo-eid',
    titleBn: 'ব্রাদার্স ঈদ ডুয়ো প্যাক (২টি এক্সক্লুসিভ পাঞ্জাবী)',
    subtitleBn: 'ডার্ক টিল (৩৫১) + সাদা চিকনকারি (৩৪৬)',
    regularPrice: 1970,
    comboPrice: 1750,
    savingsBn: '২২০৳ সাশ্রয়',
    includesBn: ['ডার্ক টিল জ্যাকার্ড পাঞ্জাবী (কোড: ৩৫১)', 'সাদা চিকনকারি পাঞ্জাবী (কোড: ৩৪৬)'],
    product: {
      id: 'combo-duo-351-346',
      titleBn: 'ডুয়ো কম্বো: কোড ৩৫১ + কোড ৩৪৬ (২ পিস)',
      titleEn: 'Brothers Eid Duo Combo',
      codeBn: 'ডুয়ো-০১',
      codeNum: 'DUO01',
      price: 1750,
      priceFormatted: '1,750৳',
      category: ['eid-exclusive-2026'],
      colorKey: 'white',
      image: '/src/assets/images/panjabi_white_chikan_1796714062685.jpg',
      fabric: 'কটন জ্যাকার্ড + পিওর কটন চিকনকারি',
      colorBn: 'টিল ও সাদা (২ পিস)',
      descriptionBn: 'পরিবারের দুইজনের জন্য অথবা সকাল ও বিকেলের দুই বেলার ঈদ লুকের সেরা ডুয়ো কম্বো।',
      inStock: true,
      sizes: ['M (40)', 'L (42)', 'XL (44)', 'XXL (46)'],
    },
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'তানভীর আহমেদ',
    district: 'মিরপুর, ঢাকা',
    productCodeBn: '৩৫১',
    productTitleBn: 'ডার্ক টিল কালার পাঞ্জাবী',
    rating: 5,
    comment: 'ছবির সাথে কালার ও জ্যাকার্ড কাপড় ১০০% মিলেছে। ৪২ সাইজ অর্ডার করেছিলাম, ফিটিং একদম পারফেক্ট হয়েছে।',
    dateBn: '২ দিন আগে',
    image: '/src/assets/images/panjabi_dark_teal_1796714062705.jpg',
  },
  {
    id: 'rev-2',
    name: 'মাহমুদুল হাসান রাকিব',
    district: 'হালিশহর, চট্টগ্রাম',
    productCodeBn: '৩৪৬',
    productTitleBn: 'সাদা চিকনকারি পাঞ্জাবী',
    rating: 5,
    comment: 'চিকনকারি কাজ আর গলার মেরুন এমব্রয়ডারি অসাধারণ। চট্টগ্রামে ৩ দিনের মধ্যেই ক্যাশ অন ডেলিভারিতে হাতে পেয়েছি।',
    dateBn: '৪ দিন আগে',
    image: '/src/assets/images/panjabi_white_chikan_1796714062685.jpg',
  },
  {
    id: 'rev-3',
    name: 'সাব্বির হোসেন',
    district: 'জিন্দাবাজার, সিলেট',
    productCodeBn: '৩৩৮',
    productTitleBn: 'প্রিমিয়াম এ্যাস কোটি সেট',
    rating: 5,
    comment: 'আগে ভাবতাম অনলাইনে কোটির মাপ ঠিক থাকে না, কিন্তু সাইজ হেল্পার ব্যবহার করে XL নিয়েছি—বোনের বিয়েতে সবাই প্রশংসা করেছে।',
    dateBn: '১ সপ্তাহ আগে',
    image: '/src/assets/images/panjabi_koti_ash_338_1796714486062.jpg',
  },
  {
    id: 'rev-4',
    name: 'নাঈম ইসলাম',
    district: 'সদর, কুমিল্লা',
    productCodeBn: '৩৪৩',
    productTitleBn: 'নেভী ব্লু কালার পাঞ্জাবী',
    rating: 5,
    comment: 'গরমে পরার জন্য খুবই আরামদায়ক সুতি কাপড়। সেলাই ও বাটন কোয়ালিটি দামের তুলনায় অনেক ভালো।',
    dateBn: '১ সপ্তাহ আগে',
    image: '/src/assets/images/panjabi_navy_343_clean_1796714485439.jpg',
  },
];

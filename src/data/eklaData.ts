export type MenuCategory = 'coffee' | 'dessert' | 'boxes';
export type ServingTemp = 'hot' | 'iced' | 'sweet' | 'share';

export interface AddonOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  temp: ServingTemp;
  image: string;
  highlightNote?: string;
  options?: {
    groupLabel: string;
    choices: AddonOption[];
  }[];
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  favoriteItem: string;
  rating: string;
}

export interface GalleryPost {
  id: string;
  title: string;
  caption: string;
  image: string;
  aspect: 'tall' | 'square' | 'wide';
}

export interface DaySchedule {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  dayName: string;
  openHour: number; // 24h in Asia/Riyadh
  openMinute: number;
  closeHour: number; // 25 = 1:00 AM next day, 26 = 2:00 AM next day
  closeMinute: number;
  displayHours: string;
}

export const EKLA_LINKS = {
  hungerstation:
    'https://hungerstation.com/sa-ar/restaurants/regions/%D8%A7%D9%84%D9%87%D9%81%D9%88%D9%81/%D8%A7%D9%84%D9%85%D8%AD%D9%85%D8%AF%D9%8A%D8%A9/%D8%A5%D9%8A%D9%83%D9%84%D8%A7-115327',
  googleMaps:
    'https://www.google.com/maps/place/Ekla+(+alSalmaniyah)/@25.375976,49.5589089,17z/data=!4m7!3m6!1s0x3e3797002a32ebe9:0x649e45d66ef25cd3!8m2!3d25.375976!4d49.5589089!10e9!16s%2Fg%2F11xlgbzpqv',
  googleMapsEmbed: 'https://www.google.com/maps?q=25.375976,49.5589089&z=16&output=embed',
  instagram: 'https://www.instagram.com/ekla.sa/',
  phoneDisplay: '+966 50 321 1371',
  phoneHref: 'tel:+966503211371',
  addressLine1: 'حي المحمدية (السلمانية)، الهفوف 36421',
  addressLine2: 'الأحساء، المنطقة الشرقية، المملكة العربية السعودية',
};

export const EKLA_METRICS = [
  { value: '4.7', label: 'تقييم من 296+ زائر على Google Maps' },
  { value: '4.6', label: 'تقييم المتجر على هنقرستيشن' },
  { value: '13 - 140', label: 'ريال سعودي نطاق أسعار القائمة' },
];

const IMG_HERO_CUP = '/images/ekla-hero-cup.jpg';
const IMG_PISTACHIO_TOAST = '/images/ekla-pistachio-toast.jpg';
const IMG_MATCHA = '/images/ekla-matcha.jpg';
const IMG_PECAN_CHEESECAKE = '/images/ekla-pecan-cheesecake.jpg';
const IMG_V60 = '/src/assets/images/ekla_pour_over_v60_1796551634570.jpg';
const IMG_BELGIAN_TOAST = '/src/assets/images/ekla_belgian_toast_1796551634310.jpg';
const IMG_ICED_LATTE = '/src/assets/images/ekla_iced_latte_1796552526382.jpg';
const IMG_HOT_CHOCOLATE = '/src/assets/images/ekla_hot_chocolate_1796552525194.jpg';
const IMG_HIBISCUS = '/src/assets/images/ekla_hibiscus_iced_1796552525832.jpg';
const IMG_CORTADO = '/src/assets/images/ekla_cortado_espresso_1796552526211.jpg';
const IMG_GATHERING_BOX = '/src/assets/images/ekla_gathering_boxes_1796552526652.jpg';
const IMG_CHOC_CAKE = '/src/assets/images/ekla_chocolate_cake_1796552526739.jpg';

const MILK_OPTIONS = {
  groupLabel: 'نوع الحليب',
  choices: [
    { id: 'milk-regular', label: 'حليب طازج عادي', priceDelta: 0 },
    { id: 'milk-coconut', label: 'حليب جوز الهند', priceDelta: 4 },
    { id: 'milk-oat', label: 'حليب الشوفان', priceDelta: 4 },
  ],
};

const SHOT_OPTIONS = {
  groupLabel: 'إضافات القهوة',
  choices: [
    { id: 'shot-standard', label: 'تحضير قياسي', priceDelta: 0 },
    { id: 'shot-extra', label: 'شوت إسبريسو إضافي (رواندي)', priceDelta: 4 },
  ],
};

const TOAST_SAUCE_OPTIONS = {
  groupLabel: 'صوص إضافي جانبي',
  choices: [
    { id: 'sauce-none', label: 'الصوص الأساسي فقط', priceDelta: 0 },
    { id: 'sauce-pistachio', label: 'صوص فستق إضافي', priceDelta: 5 },
    { id: 'sauce-pecan', label: 'صوص بيكان كراميل إضافي', priceDelta: 5 },
    { id: 'sauce-belgian', label: 'صوص شوكولاتة بلجيكية إضافي', priceDelta: 5 },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  // Coffee & Drinks (19 items)
  {
    id: 'coffee-today-iced',
    name: 'قهوة اليوم باردة',
    description: 'قهوة سوداء تُحضّر يومياً من محاصيل مختارة وتُقدّم مع مكعبات الثلج.',
    price: 15,
    category: 'coffee',
    temp: 'iced',
    image: IMG_ICED_LATTE,
  },
  {
    id: 'hot-chocolate-marshmallow',
    name: 'شوكولاتة ساخنة مع مارشملو',
    description: 'شوكولاتة غنية مذابة في الحليب الدافئ تُقدّم مع المارشميلو المحمّص.',
    price: 22,
    category: 'coffee',
    temp: 'hot',
    image: IMG_HOT_CHOCOLATE,
  },
  {
    id: 'latte',
    name: 'لاتيه',
    description: 'إسبريسو متوازن مع الحليب المبخر ورغوة ناعمة.',
    price: 19,
    category: 'coffee',
    temp: 'hot',
    image: IMG_HERO_CUP,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'hot-chocolate',
    name: 'شوكولاتة ساخنة',
    description: 'شوكولاتة ساخنة مذابة في الحليب بقوام كريمي دافئ.',
    price: 20,
    category: 'coffee',
    temp: 'hot',
    image: IMG_HOT_CHOCOLATE,
  },
  {
    id: 'pistachio-latte-iced',
    name: 'لاتيه فستق بارد',
    description: 'إسبريسو مع الحليب البارد وكريمة الفستق الفاخرة ومكعبات الثلج.',
    price: 22,
    category: 'coffee',
    temp: 'iced',
    image: IMG_ICED_LATTE,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'espresso-rwanda',
    name: 'إسبريسو رواندا',
    description: 'كوب مركز من حبوب رواندية مختارة بحمضية لطيفة وإيحاءات كاكاو.',
    price: 13,
    category: 'coffee',
    temp: 'hot',
    image: IMG_CORTADO,
    highlightNote: 'الأكثر مدحاً في التقييمات',
    options: [SHOT_OPTIONS],
  },
  {
    id: 'americano-iced',
    name: 'أمريكانو بارد',
    description: 'إسبريسو مزدوج مخفف بالماء البارد ومكعبات الثلج.',
    price: 17,
    category: 'coffee',
    temp: 'iced',
    image: IMG_ICED_LATTE,
    options: [SHOT_OPTIONS],
  },
  {
    id: 'americano-hot',
    name: 'أمريكانو',
    description: 'قهوة أمريكية سوداء بنكهة نظيفة ومركزة.',
    price: 16,
    category: 'coffee',
    temp: 'hot',
    image: IMG_CORTADO,
    options: [SHOT_OPTIONS],
  },
  {
    id: 'salted-caramel-iced',
    name: 'كراميل مملح بارد',
    description: 'إسبريسو مع الحليب البارد وصوص الكراميل المملح المنزلي.',
    price: 21,
    category: 'coffee',
    temp: 'iced',
    image: IMG_ICED_LATTE,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'cappuccino',
    name: 'كابتشينو',
    description: 'إسبريسو غني مع الحليب المبخر ورغوة كثيفة متوازنة.',
    price: 18,
    category: 'coffee',
    temp: 'hot',
    image: IMG_HERO_CUP,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'spanish-latte-iced',
    name: 'لاتيه سبانش بارد',
    description: 'إسبريسو مع الحليب البارد والحليب المحلّى ومكعبات الثلج.',
    price: 22,
    category: 'coffee',
    temp: 'iced',
    image: IMG_ICED_LATTE,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'spanish-latte-hot',
    name: 'لاتيه سبانش حار',
    description: 'إسبريسو مع الحليب الساخن والحليب المحلّى بقوام مخملي.',
    price: 22,
    category: 'coffee',
    temp: 'hot',
    image: IMG_HERO_CUP,
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },
  {
    id: 'hibiscus-iced',
    name: 'كركديه مثلج',
    description: 'أزهار الكركديه المنقوعة بعناية تُقدّم باردة ومنعشة مع الثلج.',
    price: 20,
    category: 'coffee',
    temp: 'iced',
    image: IMG_HIBISCUS,
  },
  {
    id: 'cortado',
    name: 'كورتادو',
    description: 'إسبريسو ممزوج بكمية مساوية تقريباً من الحليب الساخن المبخر.',
    price: 16,
    category: 'coffee',
    temp: 'hot',
    image: IMG_CORTADO,
    options: [MILK_OPTIONS],
  },
  {
    id: 'flat-white',
    name: 'فلات وايت',
    description: 'إسبريسو مزدوج مع طبقة حريرية رقيقة من الحليب المبخر.',
    price: 17,
    category: 'coffee',
    temp: 'hot',
    image: IMG_CORTADO,
    options: [MILK_OPTIONS],
  },
  {
    id: 'v60-hot',
    name: 'V60 كولومبي حار',
    description: 'قهوة مقطّرة يدوياً بطعم نظيف وحلاوة طبيعية خفيفة.',
    price: 21,
    category: 'coffee',
    temp: 'hot',
    image: IMG_V60,
    highlightNote: 'قهوة مقطّرة',
  },
  {
    id: 'v60-iced',
    name: 'V60 بارد',
    description: 'قهوة مقطّرة باردة تُستخلص مباشرة فوق الثلج للحفاظ على العطرية.',
    price: 22,
    category: 'coffee',
    temp: 'iced',
    image: IMG_V60,
  },
  {
    id: 'ice-v60-brazilian',
    name: 'آيس V60 برازيلي',
    description: 'قهوة سوداء برازيلية مقطّرة باردة بإيحاءات المكسرات والشوكولاتة.',
    price: 18,
    category: 'coffee',
    temp: 'iced',
    image: IMG_V60,
  },
  {
    id: 'matcha-iced',
    name: 'ماتشا',
    description: 'شاي ماتشا ياباني فاخر ممزوج مع الحليب بحلاوة متوازنة (متاح بحليب جوز الهند).',
    price: 23,
    category: 'coffee',
    temp: 'iced',
    image: IMG_MATCHA,
    highlightNote: 'لانتعاش مختلف',
    options: [MILK_OPTIONS, SHOT_OPTIONS],
  },

  // Gathering Boxes (3 items)
  {
    id: 'box-french-toast-small',
    name: 'علبة فرنش توست صغيرة',
    description: '15 قطعة من الفرنش توست المحمّص الطازج مثالية للجمعات الصغيرة.',
    price: 90,
    category: 'boxes',
    temp: 'share',
    image: IMG_GATHERING_BOX,
    highlightNote: '15 قطعة · تكفي 4–6 أشخاص',
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'box-french-toast-large',
    name: 'علبة فرنش توست كبيرة',
    description: '25 قطعة من الفرنش توست المحمّص مع تشكيلة صوصات للمناسبات واللقاءات.',
    price: 140,
    category: 'boxes',
    temp: 'share',
    image: IMG_GATHERING_BOX,
    highlightNote: '25 قطعة · تكفي 8–12 شخصاً',
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'box-gathering-coffee',
    name: 'قهوة الجمعات',
    description: 'ترمس / علبة قهوة اليوم الساخنة تكفي من 6 إلى 8 أكواب مع الأكواب والإضافات.',
    price: 60,
    category: 'boxes',
    temp: 'share',
    image: IMG_GATHERING_BOX,
    highlightNote: 'حافظة قهوة للجمعات',
  },

  // Desserts & French Toast (12 items)
  {
    id: 'ft-pistachio',
    name: 'فرنش توست بالفستق',
    description: 'توست بريوش فرنسي محمّص مقرمش من الخارج وطري من الداخل مغطى بكريمة الفستق.',
    price: 33,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_PISTACHIO_TOAST,
    highlightNote: 'الأكثر مبيعاً',
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-pecan',
    name: 'فرنش توست بالبيكان',
    description: 'توست فرنسي محمّص مغطى بكريمة البيكان الغنية وحبات البيكان المحمصة.',
    price: 35,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_BELGIAN_TOAST,
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-salted-caramel',
    name: 'فرنش توست بالكراميل المملح',
    description: 'توست فرنسي دافئ مغطى بصوص الكراميل المملح المتوازن.',
    price: 35,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_BELGIAN_TOAST,
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-kinder',
    name: 'فرنش توست بالكندر',
    description: 'توست فرنسي محمّص مغطى بشوكولاتة الكندر الذائبة.',
    price: 33,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_BELGIAN_TOAST,
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-belgian-thyme',
    name: 'فرنش توست بالشوكولاتة البلجيكية والزعتر',
    description: 'توليفة إكلا الخاصة: توست فرنسي بالشوكولاتة البلجيكية مع رشة زعتر عطري.',
    price: 35,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_BELGIAN_TOAST,
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-belgian',
    name: 'فرنش توست بالشوكولاتة البلجيكية',
    description: 'توست فرنسي محمّص مغطى بشوكولاتة بلجيكية فاخرة ذائبة.',
    price: 35,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_BELGIAN_TOAST,
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'ft-coffee-combo',
    name: 'فرنش توست مع قهوة اليوم',
    description: 'تشكيلة فرنش توست طازج مع قهوة اليوم وإمكانية اختيار الصوص المفضل.',
    price: 48,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_PISTACHIO_TOAST,
    highlightNote: 'ثنائي التوفير',
    options: [TOAST_SAUCE_OPTIONS],
  },
  {
    id: 'cake-crunchy-kinder',
    name: 'كرنشي كندر',
    description: 'طبقات كيك كندر مع قرمشة خفيفة وصوص الكندر الغني.',
    price: 28,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_CHOC_CAKE,
  },
  {
    id: 'cake-salted-crunchy',
    name: 'سولتد كرنشي كيك',
    description: 'كيك مقرمش مغطى بصوص السولتد كراميل المتوازن.',
    price: 32,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_CHOC_CAKE,
  },
  {
    id: 'cake-molten',
    name: 'مولتن كيك',
    description: 'كيك شوكولاتة دافئ محشي بقلب النوتيلا الذائب.',
    price: 35,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_CHOC_CAKE,
  },
  {
    id: 'cake-ekla',
    name: 'ايكلا كيك',
    description: 'كيك شوكولاتة إكلا الخاص محشي بصوص الشوكولاتة الأبيض.',
    price: 30,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_CHOC_CAKE,
  },
  {
    id: 'cheesecake-pecan',
    name: 'تشيز كيك بيكان',
    description: 'تشيز كيك بارد وخفيف بقوام كريمي مغطى بصوص البيكان المحمّص.',
    price: 34,
    category: 'dessert',
    temp: 'sweet',
    image: IMG_PECAN_CHEESECAKE,
    highlightNote: 'نجمة التقييمات',
  },
];

export const FEATURED_IDS = [
  'ft-pistachio',
  'matcha-iced',
  'cheesecake-pecan',
  'v60-hot',
];

export const VISITOR_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'تشيز كيك البيكان عندهم طعمه مختلف تماماً عن أي مكان ثاني، خفيف وبارد وموزون بشكل رهيب.',
    author: 'زائر عبر خرائط Google',
    favoriteItem: 'تشيز كيك بيكان',
    rating: '5.0 / 5',
  },
  {
    id: 'rev-2',
    quote: 'الفرنش توست ولا غلطة، محمّص صح وطري من الداخل، والإسبريسو رواندا أعطيه 10 من 10.',
    author: 'زائر عبر خرائط Google',
    favoriteItem: 'فرنش توست + إسبريسو رواندا',
    rating: '5.0 / 5',
  },
  {
    id: 'rev-3',
    quote: 'خدمة ممتازة وسريعة، وأجواء المكان هادئة ومريحة جداً للجلوس الصباحي أو سهرات القهوة المتأخرة.',
    author: 'زائر عبر خرائط Google',
    favoriteItem: 'أجواء السلمانية · المحمدية',
    rating: '4.7 / 5',
  },
];

export const INSTAGRAM_GALLERY: GalleryPost[] = [
  {
    id: 'ig-1',
    title: 'كوب إكلا اليومي',
    caption: 'لاتيه الصباح الباكر بتصميم إكلا الخاص في فرع المحمدية',
    image: IMG_HERO_CUP,
    aspect: 'tall',
  },
  {
    id: 'ig-2',
    title: 'مساحة إكلا الهادئة',
    caption: 'جلسات تجمع بين الدفء والبساطة من 6 صباحاً حتى بعد منتصف الليل',
    image: '/src/assets/images/ekla_cafe_interior_1796551636245.jpg',
    aspect: 'wide',
  },
  {
    id: 'ig-3',
    title: 'فرنش توست الفستق',
    caption: 'يُحضّر طازجاً ويُقدّم دافئاً مع كريمة الفستق المحمّصة',
    image: IMG_PISTACHIO_TOAST,
    aspect: 'square',
  },
  {
    id: 'ig-4',
    title: 'V60 وإسبريسو رواندا',
    caption: 'تقطير يدوي نظيف واستخلاص متوازن لعشاق القهوة السوداء',
    image: IMG_V60,
    aspect: 'square',
  },
  {
    id: 'ig-5',
    title: 'ماتشا مثلجة',
    caption: 'ماتشا يابانية باردة متاحة مع حليب جوز الهند لانتعاش متكامل',
    image: IMG_MATCHA,
    aspect: 'square',
  },
  {
    id: 'ig-6',
    title: 'علب الجمعات والمناسبات',
    caption: 'علب فرنش توست 15 و25 قطعة مع قهوة الجمعات الساخنة',
    image: IMG_GATHERING_BOX,
    aspect: 'square',
  },
];

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  {
    dayIndex: 0,
    dayName: 'الأحد',
    openHour: 6,
    openMinute: 0,
    closeHour: 25,
    closeMinute: 0,
    displayHours: '6:00 ص – 1:00 ص',
  },
  {
    dayIndex: 1,
    dayName: 'الاثنين',
    openHour: 6,
    openMinute: 0,
    closeHour: 25,
    closeMinute: 0,
    displayHours: '6:00 ص – 1:00 ص',
  },
  {
    dayIndex: 2,
    dayName: 'الثلاثاء',
    openHour: 6,
    openMinute: 0,
    closeHour: 25,
    closeMinute: 0,
    displayHours: '6:00 ص – 1:00 ص',
  },
  {
    dayIndex: 3,
    dayName: 'الأربعاء',
    openHour: 6,
    openMinute: 0,
    closeHour: 25,
    closeMinute: 0,
    displayHours: '6:00 ص – 1:00 ص',
  },
  {
    dayIndex: 4,
    dayName: 'الخميس',
    openHour: 6,
    openMinute: 0,
    closeHour: 26,
    closeMinute: 0,
    displayHours: '6:00 ص – 2:00 ص',
  },
  {
    dayIndex: 5,
    dayName: 'الجمعة',
    openHour: 12,
    openMinute: 0,
    closeHour: 26,
    closeMinute: 0,
    displayHours: '12:00 م – 2:00 ص',
  },
  {
    dayIndex: 6,
    dayName: 'السبت',
    openHour: 8,
    openMinute: 0,
    closeHour: 25,
    closeMinute: 0,
    displayHours: '8:00 ص – 1:00 ص',
  },
];

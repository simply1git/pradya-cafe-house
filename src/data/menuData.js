import heroCafeImg from '../assets/images/hero-cafe.jpg';
import drinkChaiImg from '../assets/images/drink-chai.jpg';
import comfortFoodsImg from '../assets/images/comfort-foods.jpg';

export const CAFE_IMAGES = {
  hero: heroCafeImg,
  chai: drinkChaiImg,
  comfort: comfortFoodsImg,
};

export const CAFE_INFO = {
  name: 'Pradya Cafe House',
  founder: 'Prajwal Kumar',
  phone: '8296507938',
  formattedPhone: '+91 8296507938',
  email: 'pradyacafehouse@gmail.com',
  tagline: 'Where every sip feels like home',
  address: 'Yelahanka, RWF West Colony, Yelahanka New Town, Bengaluru, Karnataka 560064',
  shortAddress: 'RWF West Colony, Yelahanka New Town, Bengaluru 560064',
  hours: {
    daily: '8:00 AM – 10:00 PM',
    openHour: 8,
    closeHour: 22,
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=RWF+West+Colony+Yelahanka+New+Town+Bengaluru+Karnataka+560064',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=RWF%20West%20Colony,%20Yelahanka%20New%20Town,%20Bengaluru,%20Karnataka%20560064&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const MENU_CATEGORIES = [
  { id: 'all', name: 'All Items' },
  { id: 'drinks', name: 'Hot & Brewed Drinks' },
  { id: 'bakery', name: 'Cakes & Bakery' },
  { id: 'foods', name: 'Hot Comfort Foods' },
];

export const MENU_ITEMS = [
  // Drinks (tea, coffee, lemon tea, ginger tea, black coffee)
  {
    id: 'drink-tea',
    name: 'Classic Masala Tea',
    category: 'drinks',
    price: 25,
    dietary: 'veg',
    tag: 'House Favorite',
    prepTime: '4 mins',
    description:
      'Slow-simmered Assam tea leaves infused with freshly crushed cardamom and warm milk.',
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
    fallbackImage: drinkChaiImg,
    options: ['Classic', 'Kadak (Strong)', 'Less Sugar'],
  },
  {
    id: 'drink-coffee',
    name: 'Hot Filter Coffee',
    category: 'drinks',
    price: 35,
    dietary: 'veg',
    tag: 'Signature Brew',
    prepTime: '5 mins',
    description:
      'Rich freshly brewed coffee decoction frothed with hot farm milk for a velvety finish.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['Regular', 'Strong', 'Less Sugar'],
  },
  {
    id: 'drink-ginger-tea',
    name: 'Kadak Ginger Tea',
    category: 'drinks',
    price: 30,
    dietary: 'veg',
    tag: 'Morning Ritual',
    prepTime: '5 mins',
    description:
      'Freshly pounded ginger root steeped into brisk tea leaves for a soothing, warming kick.',
    image: drinkChaiImg,
    fallbackImage: drinkChaiImg,
    options: ['Extra Ginger', 'Less Sugar', 'Normal'],
  },
  {
    id: 'drink-lemon-tea',
    name: 'Honey Lemon Tea',
    category: 'drinks',
    price: 35,
    dietary: 'veg',
    tag: 'Light & Zesty',
    prepTime: '3 mins',
    description:
      'Crisp amber black tea brightened with freshly squeezed lemon and a touch of pure honey.',
    image:
      'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=800&q=80',
    fallbackImage: drinkChaiImg,
    options: ['Hot', 'Extra Lemon', 'No Sugar'],
  },
  {
    id: 'drink-black-coffee',
    name: 'Pure Black Coffee',
    category: 'drinks',
    price: 40,
    dietary: 'veg',
    tag: 'Bold Roast',
    prepTime: '4 mins',
    description:
      'Clean, aromatic roasted coffee served pure without milk — bold body and crisp crema.',
    image:
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['No Sugar', 'Mild Sweet', 'Extra Strong'],
  },

  // Bakery (cakes, pastries, cookies, biscuits)
  {
    id: 'bakery-cakes',
    name: 'Fresh Layered Cakes',
    category: 'bakery',
    price: 90,
    dietary: 'veg',
    tag: 'Celebration Pick',
    prepTime: 'Fresh Slice',
    description:
      'Soft, moist sponge layered with rich cocoa ganache and cream — ask Prajwal for whole-cake orders.',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['Single Slice', 'Warmed', 'Pre-Order Whole Cake'],
  },
  {
    id: 'bakery-pastries',
    name: 'Oven-Fresh Pastries',
    category: 'bakery',
    price: 75,
    dietary: 'veg',
    tag: 'Daily Bake',
    prepTime: 'Ready',
    description:
      'Delicate frosted cream pastries and flaky golden bakery bakes curated fresh every day.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['Classic Cream', 'Chocolate', 'Warmed'],
  },
  {
    id: 'bakery-cookies',
    name: 'Choco-Chunk Cookies',
    category: 'bakery',
    price: 40,
    dietary: 'veg',
    tag: 'Crisp & Chewy',
    prepTime: 'Ready',
    description:
      'Golden butter cookies baked with dark chocolate chunks — perfect alongside filter coffee.',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['Pack of 2', 'Pack of 4', 'Warm Up'],
  },
  {
    id: 'bakery-biscuits',
    name: 'Classic Tea Biscuits',
    category: 'bakery',
    price: 30,
    dietary: 'veg',
    tag: 'Chai Companion',
    prepTime: 'Ready',
    description:
      'Melt-in-the-mouth butter and salted tea biscuits baked for dipping into hot masala chai.',
    image:
      'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80',
    fallbackImage: heroCafeImg,
    options: ['Plate of 4', 'With Tea'],
  },

  // Comfort Foods (maggie, bread omlette)
  {
    id: 'food-maggi',
    name: 'Cafe Masala Maggi',
    category: 'foods',
    price: 60,
    dietary: 'veg',
    tag: 'All-Time Favorite',
    prepTime: '7 mins',
    description:
      'Steaming hot noodles tossed with butter, crunchy garden veggies, and classic house masala.',
    image: comfortFoodsImg,
    fallbackImage: comfortFoodsImg,
    options: ['Classic Masala', 'Extra Cheese', 'Spicy Tadka'],
  },
  {
    id: 'food-bread-omelette',
    name: 'Toasted Bread Omelette',
    category: 'foods',
    price: 70,
    dietary: 'egg',
    tag: 'Hearty & Hot',
    prepTime: '8 mins',
    description:
      'Fluffy spiced double-egg omelette with onion, green chilli, and herbs folded into butter-toasted bread.',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    fallbackImage: comfortFoodsImg,
    options: ['Classic Butter', 'With Cheese', 'Extra Spicy'],
  },
];

/**
 * Space reserved for real, verified customer reviews.
 * Add real guest reviews here as they arrive from Google Maps or WhatsApp.
 */
export const VERIFIED_REVIEWS = [];

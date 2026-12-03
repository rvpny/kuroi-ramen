export const MENU_TABS = [
  { id: 'ramen', label: 'Ramen Kuah', jp: 'ラーメン' },
  { id: 'tsukemen', label: 'Tsukemen & Dry', jp: 'つけ麺' },
  { id: 'sides', label: 'Gyoza & Sides', jp: '一品料理' },
  { id: 'drinks', label: 'Minuman', jp: 'お飲み物' },
];

export const SPICE_LEVELS = [
  { id: 'normal', label: 'Normal', jp: '普通' },
  { id: 'karai', label: 'Karai (Pedas)', jp: '辛い' },
  { id: 'jigoku', label: 'Jigoku (Extra)', jp: '地獄' },
];

export const NOODLE_FIRMNESS = [
  { id: 'katame', label: 'Katame (Kenyal)', jp: '硬め' },
  { id: 'futsu', label: 'Futsu (Standar)', jp: '普通' },
];

export const MENU_DATA = {
  ramen: [
    {
      id: 'kuro-tonkotsu',
      name: 'Kuroi Black Garlic Tonkotsu',
      jpName: '黒マー油豚骨ラーメン',
      price: 78000,
      richness: 5,
      badge: 'Signature',
      desc: 'Kaldu tulang & kolagen pekat dimasak 18 jam, minyak bawang putih hitam bakar (mayu), torched chashu, ajitama, dan daun bawang.',
      image:
        'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'aka-tantanmen',
      name: 'Aka Spicy Tantanmen',
      jpName: '特製赤担々麺',
      price: 75000,
      richness: 4,
      badge: 'Pedas Populer',
      desc: 'Kuah wijen sangrai kental dengan minyak cabai ra-yu buatan sendiri, daging cincang bumbu miso manis, pakcoy, dan kacang mede.',
      image:
        'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'shoyu-classic',
      name: 'Tokyo Shoyu Chintan',
      jpName: '東京醤油ラーメン',
      price: 68000,
      richness: 2,
      badge: 'Light Broth',
      desc: 'Kaldu bening ayam kampung & dashi kombu-katsuobushi dengan kecap asin shoyu tua 3 tahun, rebung menma, nori, dan narutomaki.',
      image:
        'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'tori-paitan',
      name: 'Golden Tori Paitan',
      jpName: '濃厚鶏白湯',
      price: 72000,
      richness: 4,
      badge: 'No Pork / Chicken',
      desc: 'Kaldu ayam putih creamy tanpa santan maupun susu, dilengkapi dada ayam sous-vide panggang, minyak yuzu, dan jamur kikurage.',
      image:
        'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=900&q=80',
    },
  ],
  tsukemen: [
    {
      id: 'gyokai-tsukemen',
      name: 'Rich Gyokai Tsukemen',
      jpName: '濃厚魚介つけ麺',
      price: 82000,
      richness: 5,
      badge: 'Dipping Ramen',
      desc: 'Mie tebal dingin kenyal disajikan terpisah dengan mangkuk kuah celup super kental berbasis kaldu & bubuk ikan bonito.',
      image:
        'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'abura-soba',
      name: 'Mazesoba Dry Ramen',
      jpName: '特製油そば',
      price: 70000,
      richness: 3,
      badge: 'No Broth',
      desc: 'Mie tanpa kuah diaduk dengan saus tare rahasia, kuning telur omega, chashu dadu, nori hancur, dan perasan jeruk sudachi.',
      image:
        'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=900&q=80',
    },
  ],
  sides: [
    {
      id: 'yaki-gyoza',
      name: 'Hanetsuki Yaki Gyoza (5 pcs)',
      jpName: '羽根つき焼き餃子',
      price: 38000,
      richness: 2,
      badge: 'Crispy Wing',
      desc: 'Pangsit panggang dengan sayap tepung renyah di bagian bawah, disajikan dengan saus ponzu cuka hitam dan minyak cabai.',
      image:
        'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'karaage',
      name: 'Tori Karaage Yuzu Mayo',
      jpName: '鶏の唐揚げ',
      price: 42000,
      richness: 3,
      badge: 'Izakaya Classic',
      desc: 'Paha ayam marinasi jahe-bawang putih digoreng dua kali hingga renyah, disajikan bersama saus mayo yuzu segar.',
      image:
        'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80',
    },
  ],
  drinks: [
    {
      id: 'cold-mugicha',
      name: 'Roasted Mugicha (Barley Tea)',
      jpName: '冷やし麦茶',
      price: 22000,
      richness: 1,
      badge: 'Free Refill',
      desc: 'Teh jelai panggang dingin bebas kafein yang menyegarkan langit-langit mulut setelah menyantap kaldu kental.',
      image:
        'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'yuzu-highball',
      name: 'Yuzu Soda Sparkle',
      jpName: 'ゆずソーダ',
      price: 34000,
      richness: 1,
      badge: 'Zero Alcohol',
      desc: 'Sirup kulit jeruk yuzu Kochi dengan air soda berkarbonasi tinggi dan daun shiso segar.',
      image:
        'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
    },
  ],
};

export const EXTRA_TOPPINGS = [
  { id: 'ajitama', name: 'Ajitama Egg', jp: '味玉', price: 14000 },
  { id: 'chashu', name: 'Torched Chashu (2x)', jp: '炙り焼豚', price: 24000 },
  { id: 'nori', name: 'Ariake Nori (4x)', jp: '有明海苔', price: 10000 },
  { id: 'menma', name: 'Seasoned Menma', jp: 'メンマ', price: 12000 },
  { id: 'mayu', name: 'Black Garlic Oil', jp: '黒マー油', price: 9000 },
];

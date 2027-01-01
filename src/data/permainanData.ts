export type GameModeId = 'rumah' | 'makanan' | 'peta' | 'kuis';

export interface HouseGameQuestion {
  id: string;
  image: string;
  regionHint: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FoodMatchPair {
  id: string;
  food: string;
  region: string;
  image: string;
}

export interface MapFindRound {
  id: string;
  prompt: string;
  targetRegionId: string;
  targetName: string;
  explanation: string;
}

export interface KuisShowQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  pandoHint: string;
  explanation: string;
}

export const HOUSE_GAME_QUESTIONS: HouseGameQuestion[] = [
  {
    id: 'hg-1',
    image: '/images/pengetahuan/sumatra_budaya.jpg',
    regionHint: 'Sumatra Barat',
    question: 'Perhatikan foto rumah adat beratap runcing ini! Apa namanya?',
    options: ['Rumah Gadang', 'Rumah Joglo', 'Rumah Honai', 'Rumah Baileo'],
    correctIndex: 0,
    explanation: 'Rumah Gadang berasal dari Sumatra Barat dengan atap gonjong yang runcing.',
  },
  {
    id: 'hg-2',
    image: '/images/pengetahuan/kalimantan_budaya.jpg',
    regionHint: 'Kalimantan',
    question: 'Rumah adat berukuran panjang yang dihuni bersama di Kalimantan adalah...',
    options: ['Rumah Tongkonan', 'Rumah Betang', 'Rumah Gadang', 'Rumah Limas'],
    correctIndex: 1,
    explanation: 'Rumah Betang (Rumah Panjang) adalah rumah adat khas Suku Dayak di Kalimantan.',
  },
  {
    id: 'hg-3',
    image: '/images/pengetahuan/sulawesi_daerah.jpg',
    regionHint: 'Toraja, Sulawesi Selatan',
    question: 'Rumah adat beratap melengkung seperti perahu dari Toraja ini disebut...',
    options: ['Rumah Honai', 'Rumah Joglo', 'Rumah Tongkonan', 'Rumah Baileo'],
    correctIndex: 2,
    explanation: 'Rumah Tongkonan berasal dari Toraja, Sulawesi Selatan.',
  },
  {
    id: 'hg-4',
    image: '/images/pengetahuan/papua_budaya.jpg',
    regionHint: 'Papua',
    question: 'Rumah adat berbentuk bundar beratap jerami agar hangat ini berasal dari Papua. Namanya...',
    options: ['Rumah Honai', 'Rumah Betang', 'Rumah Gadang', 'Mbaru Niang'],
    correctIndex: 0,
    explanation: 'Rumah Honai adalah rumah adat khas Papua yang menjaga suhu di dalam tetap hangat.',
  },
];

export const FOOD_MATCH_PAIRS: FoodMatchPair[] = [
  {
    id: 'fm-1',
    food: 'Rendang',
    region: 'Sumatra Barat',
    image: '/images/pengetahuan/sumatra_kuliner.jpg',
  },
  {
    id: 'fm-2',
    food: 'Gudeg',
    region: 'Yogyakarta (Jawa)',
    image: '/images/pengetahuan/jawa_kuliner.jpg',
  },
  {
    id: 'fm-3',
    food: 'Soto Banjar',
    region: 'Kalimantan Selatan',
    image: '/images/pengetahuan/kalimantan_kuliner.jpg',
  },
  {
    id: 'fm-4',
    food: 'Coto Makassar',
    region: 'Sulawesi Selatan',
    image: '/images/pengetahuan/sulawesi_kuliner.jpg',
  },
  {
    id: 'fm-5',
    food: 'Papeda',
    region: 'Papua & Maluku',
    image: '/images/pengetahuan/papua_kuliner.jpg',
  },
];

export const MAP_FIND_ROUNDS: MapFindRound[] = [
  {
    id: 'mf-1',
    prompt: 'Klik pulau yang bentuknya mirip huruf K di peta Indonesia!',
    targetRegionId: 'sulawesi',
    targetName: 'Pulau Sulawesi',
    explanation: 'Benar! Pulau Sulawesi mudah dikenali karena bentuknya mirip huruf K.',
  },
  {
    id: 'mf-2',
    prompt: 'Klik pulau paling barat Indonesia yang terkenal dengan Danau Toba!',
    targetRegionId: 'sumatra',
    targetName: 'Pulau Sumatra',
    explanation: 'Tepat! Pulau Sumatra berada di paling barat Indonesia.',
  },
  {
    id: 'mf-3',
    prompt: 'Klik pulau yang menjadi habitat asli Orangutan dan Sungai Kapuas!',
    targetRegionId: 'kalimantan',
    targetName: 'Pulau Kalimantan',
    explanation: 'Hebat! Kalimantan memiliki Sungai Kapuas dan hutan hujan tropis luas.',
  },
  {
    id: 'mf-4',
    prompt: 'Klik pulau paling timur Indonesia yang memiliki Raja Ampat dan Puncak Jaya!',
    targetRegionId: 'papua',
    targetName: 'Pulau Papua',
    explanation: 'Keren! Pulau Papua berada di bagian paling timur Indonesia.',
  },
];

export const KUIS_SHOW_QUESTIONS: KuisShowQuestion[] = [
  {
    id: 'ks-1',
    question: 'Di peta, arah mata angin yang menunjuk ke bagian atas adalah...',
    options: ['Selatan', 'Utara', 'Timur', 'Barat'],
    correctIndex: 1,
    pandoHint: 'Hurufnya diawali huruf U!',
    explanation: 'Pada peta, arah atas selalu menunjuk ke arah Utara.',
  },
  {
    id: 'ks-2',
    question: 'Sate khas Bali yang dagingnya dililitkan pada batang serai disebut...',
    options: ['Sate Lilit', 'Pempek', 'Rendang', 'Gudeg'],
    correctIndex: 0,
    pandoHint: 'Namanya sesuai dengan cara membuatnya yang dililit!',
    explanation: 'Sate Lilit khas Bali dililitkan pada batang serai atau bambu.',
  },
  {
    id: 'ks-3',
    question: 'Alat musik tradisional dari bambu asal Jawa Barat yang digoyangkan adalah...',
    options: ['Tifa', 'Sasando', 'Angklung', 'Kolintang'],
    correctIndex: 2,
    pandoHint: 'Alat musik ini sudah diakui UNESCO!',
    explanation: 'Angklung adalah alat musik bambu khas Jawa Barat.',
  },
  {
    id: 'ks-4',
    question: 'Kepulauan yang terkenal sebagai penghasil rempah cengkeh dan pala adalah...',
    options: ['Pulau Jawa', 'Kepulauan Maluku', 'Pulau Bali', 'Pulau Sumatra'],
    correctIndex: 1,
    pandoHint: 'Terletak di antara Pulau Sulawesi dan Papua!',
    explanation: 'Maluku dijuluki Kepulauan Rempah karena cengkeh dan palanya.',
  },
];

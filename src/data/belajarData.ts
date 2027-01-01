export interface MapSymbolItem {
  id: string;
  name: string;
  category: string;
  color: string;
  meaning: string;
  example: string;
}

export interface CompassDirection {
  id: string;
  short: string;
  name: string;
  angle: number;
  tip: string;
}

export interface BelajarQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MAP_SYMBOLS: MapSymbolItem[] = [
  {
    id: 'gunung',
    name: 'Segitiga Gunung',
    category: 'Simbol Wilayah Tinggi',
    color: 'bg-[#FF6E42]',
    meaning: 'Menunjukkan letak gunung atau pegunungan di suatu daerah.',
    example: 'Contoh: Gunung Bromo di Jawa Timur dan Gunung Kerinci di Sumatra.',
  },
  {
    id: 'sungai',
    name: 'Garis Biru Berkelok',
    category: 'Simbol Perairan',
    color: 'bg-[#3AB4F2]',
    meaning: 'Menunjukkan aliran sungai yang mengalir dari hulu ke laut.',
    example: 'Contoh: Sungai Kapuas di Kalimantan dan Bengawan Solo di Jawa.',
  },
  {
    id: 'ibukota',
    name: 'Bintang atau Lingkaran Merah',
    category: 'Simbol Kota',
    color: 'bg-[#FFD53D]',
    meaning: 'Menunjukkan letak ibu kota negara atau ibu kota provinsi.',
    example: 'Contoh: Jakarta, Bandung, Semarang, Surabaya, dan Makassar.',
  },
  {
    id: 'hutan',
    name: 'Warna Hijau Dataran',
    category: 'Simbol Daratan',
    color: 'bg-[#2FC27A]',
    meaning: 'Menunjukkan dataran rendah yang subur atau kawasan hutan hijau.',
    example: 'Contoh: Dataran rendah tempat petani menanam padi dan sayuran.',
  },
];

export const COMPASS_DIRECTIONS: CompassDirection[] = [
  {
    id: 'utara',
    short: 'U',
    name: 'Utara',
    angle: 0,
    tip: 'Pada peta, arah Utara selalu berada di bagian atas. Dari Pulau Jawa, ke arah Utara adalah Pulau Kalimantan!',
  },
  {
    id: 'timur-laut',
    short: 'TL',
    name: 'Timur Laut',
    angle: 45,
    tip: 'Timur Laut berada di antara Utara dan Timur. Dari Kalimantan, menuju Kepulauan Maluku arahnya ke Timur Laut/Timur!',
  },
  {
    id: 'timur',
    short: 'T',
    name: 'Timur',
    angle: 90,
    tip: 'Matahari terbit di sebelah Timur! Pulau Papua berada di bagian paling Timur Indonesia.',
  },
  {
    id: 'tenggara',
    short: 'TG',
    name: 'Tenggara',
    angle: 135,
    tip: 'Tenggara berada di antara Timur dan Selatan. Gugusan Nusa Tenggara berada di bagian selatan-tenggara Indonesia!',
  },
  {
    id: 'selatan',
    short: 'S',
    name: 'Selatan',
    angle: 180,
    tip: 'Arah Selatan berada di bagian bawah peta, berlawanan dengan Utara. Pulau Jawa berada di bagian Selatan Indonesia!',
  },
  {
    id: 'barat-daya',
    short: 'BD',
    name: 'Barat Daya',
    angle: 225,
    tip: 'Barat Daya berada di antara Selatan dan Barat.',
  },
  {
    id: 'barat',
    short: 'B',
    name: 'Barat',
    angle: 270,
    tip: 'Matahari terbenam di sebelah Barat! Pulau Sumatra berada di bagian paling Barat Indonesia.',
  },
  {
    id: 'barat-laut',
    short: 'BL',
    name: 'Barat Laut',
    angle: 315,
    tip: 'Barat Laut berada di antara Barat dan Utara, mengarah ke ujung Aceh di Pulau Sumatra.',
  },
];

export const BELAJAR_QUIZ: BelajarQuizItem[] = [
  {
    id: 'b-1',
    question: 'Pada gambar peta, arah mata angin yang menunjuk ke bagian atas adalah...',
    options: ['Selatan', 'Utara', 'Timur', 'Barat'],
    correctIndex: 1,
    explanation: 'Arah Utara selalu berada di bagian atas peta.',
  },
  {
    id: 'b-2',
    question: 'Simbol garis biru berkelok pada peta biasanya menggambarkan...',
    options: ['Gunung berapi', 'Jalan raya', 'Sungai', 'Ibu kota'],
    correctIndex: 2,
    explanation: 'Garis biru berkelok pada peta melambangkan aliran sungai.',
  },
  {
    id: 'b-3',
    question: 'Sikap yang tepat saat melihat teman berbeda budaya dan bahasa daerah adalah...',
    options: [
      'Saling menghormati dan berteman baik',
      'Mengejek logat bahasanya',
      'Tidak mau bermain bersama',
    ],
    correctIndex: 0,
    explanation:
      'Keberagaman Indonesia membuat kita saling belajar dan tetap bersatu.',
  },
];

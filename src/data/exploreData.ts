export type ExploreTab =
  | 'daerah'
  | 'budaya'
  | 'kuliner'
  | 'alam'
  | 'masyarakat';

export interface ChallengeQuestion {
  id: string;
  type: 'rumah' | 'kuliner' | 'alam' | 'pakaian' | 'peta';
  prompt: string;
  options: {
    label: string;
    hint: string;
  }[];
  correctIndex: number;
  explanation: string;
}

export interface RegionData {
  id: string;
  name: string;
  shortName: string;
  color: string;
  hoverColor: string;
  sideColor: string;
  badgeBg: string;
  locationOnMap: string;
  summary: string;
  provinces: string[];
  budaya: {
    rumahAdat: string;
    pakaianAdat: string;
    tarian: string;
    alatMusik: string;
  };
  kuliner: {
    nama: string;
    deskripsi: string;
    asal: string;
  }[];
  alam: {
    nama: string;
    jenis: string;
    deskripsi: string;
  }[];
  masyarakat: {
    pekerjaan: string[];
    kebiasaan: string;
  };
  keunikan: string;
  challenges: ChallengeQuestion[];
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  tab: ExploreTab;
  accentBg: string;
  accentBorder: string;
  iconBg: string;
  buttonColor: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  requiredRegions: number;
  requiredChallenges: number;
  color: string;
}

export interface ExploreProgress {
  visitedRegions: string[];
  studiedMaterials: string[];
  completedChallenges: string[];
  perfectQuizCount: number;
  xp: number;
  stars: number;
  unlockedBadges: string[];
}

export const EXPLORE_CATEGORIES: CategoryItem[] = [
  {
    id: 'pulau-daerah',
    title: 'Pulau dan Daerah',
    description: 'Mengenal pulau, wilayah, dan provinsi yang ada di Indonesia.',
    tab: 'daerah',
    accentBg: 'bg-[#FFFDF4]',
    accentBorder: 'border-[#F3E4BC]',
    iconBg: 'bg-[#FFD53D]',
    buttonColor: 'bg-[#E59B00] hover:bg-[#CC8A00]',
  },
  {
    id: 'budaya-nusantara',
    title: 'Budaya Nusantara',
    description: 'Mengenal pakaian adat, rumah adat, tarian, dan alat musik daerah.',
    tab: 'budaya',
    accentBg: 'bg-[#FFF9F6]',
    accentBorder: 'border-[#F7D7C8]',
    iconBg: 'bg-[#FF6E42]',
    buttonColor: 'bg-[#FF6B2C] hover:bg-[#E8581C]',
  },
  {
    id: 'kuliner-daerah',
    title: 'Kuliner Daerah',
    description: 'Mengenal makanan khas lezat dari berbagai wilayah Indonesia.',
    tab: 'kuliner',
    accentBg: 'bg-[#F6FFF9]',
    accentBorder: 'border-[#C9EED8]',
    iconBg: 'bg-[#2FC27A]',
    buttonColor: 'bg-[#22A866] hover:bg-[#1B8F56]',
  },
  {
    id: 'alam-indonesia',
    title: 'Alam Indonesia',
    description: 'Mengenal gunung, pantai, sungai, danau, dan hutan Nusantara.',
    tab: 'alam',
    accentBg: 'bg-[#F4FAFF]',
    accentBorder: 'border-[#CBE6FA]',
    iconBg: 'bg-[#3AB4F2]',
    buttonColor: 'bg-[#2096D4] hover:bg-[#177FB8]',
  },
  {
    id: 'kehidupan-masyarakat',
    title: 'Kehidupan Masyarakat',
    description: 'Mengenal pekerjaan dan kegiatan masyarakat sesuai tempat tinggalnya.',
    tab: 'masyarakat',
    accentBg: 'bg-[#FAF6FF]',
    accentBorder: 'border-[#E2D4FA]',
    iconBg: 'bg-[#9D6BFF]',
    buttonColor: 'bg-[#8650F2] hover:bg-[#713CE0]',
  },
  {
    id: 'keunikan-nusantara',
    title: 'Keunikan Nusantara',
    description: 'Mengenal fakta menarik dan keistimewaan tiap daerah Indonesia.',
    tab: 'daerah',
    accentBg: 'bg-[#FFF6FA]',
    accentBorder: 'border-[#F7D2E2]',
    iconBg: 'bg-[#FF5D8F]',
    buttonColor: 'bg-[#E54476] hover:bg-[#CC3162]',
  },
];

export const ADVENTURE_BADGES: BadgeItem[] = [
  {
    id: 'penjelajah-pemula',
    title: 'Penjelajah Pemula',
    description: 'Mengunjungi 1 kawasan pertama kali (+5 poin).',
    requiredRegions: 1,
    requiredChallenges: 0,
    color: 'bg-[#FFE047] text-[#7A5000]',
  },
  {
    id: 'sahabat-pando',
    title: 'Sahabat Pando',
    description: 'Menyelesaikan 2 tantangan mini (+20 poin bonus).',
    requiredRegions: 2,
    requiredChallenges: 2,
    color: 'bg-[#FF6B2C] text-white',
  },
  {
    id: 'juara_kuis',
    title: 'Juara Kuis',
    description: 'Menjawab seluruh soal kuis dengan benar dalam 1 tantangan.',
    requiredRegions: 1,
    requiredChallenges: 1,
    color: 'bg-[#2FC27A] text-white',
  },
  {
    id: 'penjelajah_nusantara',
    title: 'Penjelajah Nusantara',
    description: 'Mengunjungi seluruh 7 kawasan Indonesia bersama Pando!',
    requiredRegions: 7,
    requiredChallenges: 0,
    color: 'bg-[#9D6BFF] text-white',
  },
];

export const REGIONS_DATA: RegionData[] = [
  {
    id: 'sumatra',
    name: 'Pulau Sumatra',
    shortName: 'Sumatra',
    color: '#0F93AA',
    hoverColor: '#16ACC6',
    sideColor: '#086778',
    badgeBg: 'bg-[#E3F8FC] text-[#0B6D7E]',
    locationOnMap: 'Bagian paling barat Indonesia, membentang dari Aceh hingga Lampung.',
    summary:
      'Pulau Sumatra terkenal dengan hutan tropis yang luas, danau vulkanik terbesar di dunia, serta budaya yang ramah dan kaya.',
    provinces: [
      'Aceh',
      'Sumatra Utara',
      'Sumatra Barat',
      'Riau',
      'Kepulauan Riau',
      'Jambi',
      'Sumatra Selatan',
      'Bangka Belitung',
      'Bengkulu',
      'Lampung',
    ],
    budaya: {
      rumahAdat: 'Rumah Gadang (Sumatra Barat) dengan atap runcing seperti tanduk kerbau.',
      pakaianAdat: 'Bundo Kanduang dan Ulos (kain tenun khas Batak).',
      tarian: 'Tari Saman (Aceh) dan Tari Piring (Sumatra Barat).',
      alatMusik: 'Talempong dan Saluang.',
    },
    kuliner: [
      {
        nama: 'Rendang',
        asal: 'Sumatra Barat',
        deskripsi: 'Olahan daging berbumbu rempah dan santan yang terkenal lezat.',
      },
      {
        nama: 'Pempek',
        asal: 'Sumatra Selatan',
        deskripsi: 'Makanan kenyal dari ikan dan sagu yang disantap dengan kuah cuko.',
      },
    ],
    alam: [
      {
        nama: 'Danau Toba',
        jenis: 'Danau Vulkanik',
        deskripsi: 'Danau terluas di Indonesia yang di tengahnya terdapat Pulau Samosir.',
      },
      {
        nama: 'Gunung Kerinci',
        jenis: 'Gunung Berapi',
        deskripsi: 'Gunung berapi tertinggi di Indonesia yang berada di perbatasan Jambi dan Sumbar.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Petani kelapa sawit & kopi', 'Nelayan pesisir', 'Pedagang', 'Perajin tenun'],
      kebiasaan: 'Masyarakat hidup rukun dengan tradisi gotong royong dan musyawarah adat.',
    },
    keunikan:
      'Di hutan Sumatra tumbuh bunga raksasa Rafflesia arnoldii dan hidup satwa langka Harimau Sumatra.',
    challenges: [
      {
        id: 'sumatra-1',
        type: 'rumah',
        prompt: 'Rumah adat dari Sumatra Barat yang atapnya runcing seperti tanduk kerbau disebut...',
        options: [
          { label: 'Rumah Gadang', hint: 'Atap melengkung runcing' },
          { label: 'Rumah Joglo', hint: 'Atap limasan dari Jawa' },
          { label: 'Rumah Honai', hint: 'Atap bulat dari Papua' },
        ],
        correctIndex: 0,
        explanation: 'Rumah Gadang berasal dari Sumatra Barat dan memiliki atap gonjong yang runcing.',
      },
      {
        id: 'sumatra-2',
        type: 'alam',
        prompt: 'Danau vulkanik terluas di Indonesia yang berada di Sumatra Utara adalah...',
        options: [
          { label: 'Danau Sentani', hint: 'Berada di Papua' },
          { label: 'Danau Toba', hint: 'Ada Pulau Samosir di tengahnya' },
          { label: 'Danau Poso', hint: 'Berada di Sulawesi' },
        ],
        correctIndex: 1,
        explanation: 'Danau Toba berada di Sumatra Utara dan terkenal dengan Pulau Samosir di tengahnya.',
      },
    ],
  },
  {
    id: 'jawa',
    name: 'Pulau Jawa',
    shortName: 'Jawa',
    color: '#7AC142',
    hoverColor: '#8ED455',
    sideColor: '#528B25',
    badgeBg: 'bg-[#ECF9E2] text-[#3B7315]',
    locationOnMap: 'Bagian selatan Indonesia, di antara Pulau Sumatra dan Pulau Bali.',
    summary:
      'Pulau Jawa memiliki banyak gunung berapi subur, candi bersejarah, serta beragam seni tradisional yang mendunia.',
    provinces: [
      'Banten',
      'DKI Jakarta',
      'Jawa Barat',
      'Jawa Tengah',
      'DI Yogyakarta',
      'Jawa Timur',
    ],
    budaya: {
      rumahAdat: 'Rumah Joglo (Jawa Tengah & Yogyakarta) dengan empat tiang penyangga utama.',
      pakaianAdat: 'Kebaya, Beskap, dan Kain Batik.',
      tarian: 'Tari Jaipong (Jawa Barat) dan Tari Pendet/Serimpi.',
      alatMusik: 'Angklung (bambu dari Jawa Barat) dan Gamelan.',
    },
    kuliner: [
      {
        nama: 'Gudeg',
        asal: 'Yogyakarta',
        deskripsi: 'Masakan nangka muda manis gurih yang dimasak dengan santan.',
      },
      {
        nama: 'Rawon',
        asal: 'Jawa Timur',
        deskripsi: 'Sup daging berkuah hitam khas dari buah kluwek.',
      },
    ],
    alam: [
      {
        nama: 'Gunung Bromo',
        jenis: 'Gunung Berapi',
        deskripsi: 'Gunung terkenal di Jawa Timur yang dikelilingi lautan pasir luas.',
      },
      {
        nama: 'Sungai Bengawan Solo',
        jenis: 'Sungai',
        deskripsi: 'Sungai terpanjang di Pulau Jawa yang mengairi banyak sawah.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Petani padi & sayur', 'Perajin batik', 'Karyawan & pedagang', 'Seniman'],
      kebiasaan: 'Banyak warga bekerja di sawah subur, pusat kota, serta menjaga tradisi membatik.',
    },
    keunikan:
      'Batik dan alat musik Angklung dari Pulau Jawa telah diakui dunia sebagai warisan budaya UNESCO.',
    challenges: [
      {
        id: 'jawa-1',
        type: 'pakaian',
        prompt: 'Alat musik tradisional dari bambu asal Jawa Barat yang dimainkan dengan digoyangkan adalah...',
        options: [
          { label: 'Angklung', hint: 'Terbuat dari bambu' },
          { label: 'Tifa', hint: 'Alat musik pukul dari Papua' },
          { label: 'Sasando', hint: 'Alat musik petik dari NTT' },
        ],
        correctIndex: 0,
        explanation: 'Angklung berasal dari Jawa Barat dan menghasilkan nada indah saat digoyangkan.',
      },
      {
        id: 'jawa-2',
        type: 'kuliner',
        prompt: 'Makanan khas Yogyakarta yang terbuat dari nangka muda dan santan adalah...',
        options: [
          { label: 'Papeda', hint: 'Terbuat dari sagu' },
          { label: 'Gudeg', hint: 'Rasanya manis gurih' },
          { label: 'Rendang', hint: 'Berasal dari Sumatra Barat' },
        ],
        correctIndex: 1,
        explanation: 'Gudeg adalah kuliner legendaris asal Yogyakarta yang terbuat dari nangka muda.',
      },
    ],
  },
  {
    id: 'kalimantan',
    name: 'Pulau Kalimantan',
    shortName: 'Kalimantan',
    color: '#D5DC35',
    hoverColor: '#E3EA4A',
    sideColor: '#9FA61C',
    badgeBg: 'bg-[#F9FAE0] text-[#6E730B]',
    locationOnMap: 'Bagian tengah-utara Indonesia, di sebelah utara Pulau Jawa.',
    summary:
      'Kalimantan dijuluki Pulau Seribu Sungai karena memiliki banyak sungai besar yang menjadi jalur transportasi dan pasar terapung.',
    provinces: [
      'Kalimantan Barat',
      'Kalimantan Tengah',
      'Kalimantan Selatan',
      'Kalimantan Timur',
      'Kalimantan Utara',
    ],
    budaya: {
      rumahAdat: 'Rumah Betang / Rumah Panjang yang ditinggali bersama banyak keluarga.',
      pakaianAdat: 'King Baba & King Bibinge serta kain Sasirangan.',
      tarian: 'Tari Hudoq dan Tari Kancet Papatai.',
      alatMusik: 'Sampe (alat musik petik khas Suku Dayak).',
    },
    kuliner: [
      {
        nama: 'Soto Banjar',
        asal: 'Kalimantan Selatan',
        deskripsi: 'Soto ayam beraroma kayu manis dan cengkeh dengan ketupat.',
      },
      {
        nama: 'Bubur Pedas',
        asal: 'Kalimantan Barat',
        deskripsi: 'Bubur sayuran segar dengan campuran rempah khas Sambas.',
      },
    ],
    alam: [
      {
        nama: 'Sungai Kapuas',
        jenis: 'Sungai',
        deskripsi: 'Sungai terpanjang di Indonesia yang berada di Kalimantan Barat.',
      },
      {
        nama: 'Hutan Hujan Tropis',
        jenis: 'Hutan',
        deskripsi: 'Hutan lebat habitat asli orangutan dan bekantan.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Pedagang pasar terapung', 'Petani karet', 'Nelayan sungai', 'Perajin anyaman rotan'],
      kebiasaan: 'Banyak kegiatan jual beli dilakukan di atas perahu di Pasar Terapung.',
    },
    keunikan:
      'Di Kalimantan Selatan terdapat Pasar Terapung Lok Baintan di mana pedagang berjualan di atas perahu jukung.',
    challenges: [
      {
        id: 'kalimantan-1',
        type: 'alam',
        prompt: 'Sungai terpanjang di Indonesia yang berada di Pulau Kalimantan adalah...',
        options: [
          { label: 'Sungai Musi', hint: 'Berada di Sumatra Selatan' },
          { label: 'Sungai Kapuas', hint: 'Berada di Kalimantan Barat' },
          { label: 'Sungai Brantas', hint: 'Berada di Jawa Timur' },
        ],
        correctIndex: 1,
        explanation: 'Sungai Kapuas di Kalimantan Barat adalah sungai terpanjang di Indonesia.',
      },
      {
        id: 'kalimantan-2',
        type: 'rumah',
        prompt: 'Rumah adat berukuran panjang dari Kalimantan yang dihuni bersama banyak keluarga disebut...',
        options: [
          { label: 'Rumah Betang', hint: 'Disebut juga Rumah Panjang' },
          { label: 'Rumah Tongkonan', hint: 'Berasal dari Sulawesi' },
          { label: 'Rumah Limas', hint: 'Berasal dari Sumatra Selatan' },
        ],
        correctIndex: 0,
        explanation: 'Rumah Betang merupakan rumah adat khas Suku Dayak di Kalimantan.',
      },
    ],
  },
  {
    id: 'sulawesi',
    name: 'Pulau Sulawesi',
    shortName: 'Sulawesi',
    color: '#E36F2A',
    hoverColor: '#F3823E',
    sideColor: '#A94B13',
    badgeBg: 'bg-[#FFF0E6] text-[#B84C10]',
    locationOnMap: 'Di antara Pulau Kalimantan dan Kepulauan Maluku, bentuknya mirip huruf K.',
    summary:
      'Pulau Sulawesi memiliki bentuk unik seperti huruf K, terkenal dengan pelaut ulung pembuat Kapal Pinisi dan satwa langka.',
    provinces: [
      'Sulawesi Utara',
      'Gorontalo',
      'Sulawesi Tengah',
      'Sulawesi Barat',
      'Sulawesi Selatan',
      'Sulawesi Tenggara',
    ],
    budaya: {
      rumahAdat: 'Rumah Tongkonan (Toraja) dengan atap melengkung menyerupai perahu.',
      pakaianAdat: 'Baju Bodo dari Sulawesi Selatan yang berwarna cerah.',
      tarian: 'Tari Kipas Pakarena dan Tari Maengket.',
      alatMusik: 'Kolintang (alat musik pukul kayu dari Sulawesi Utara).',
    },
    kuliner: [
      {
        nama: 'Coto Makassar',
        asal: 'Sulawesi Selatan',
        deskripsi: 'Sup daging sapi berkuah kacang sangrai yang gurih.',
      },
      {
        nama: 'Tinutuan',
        asal: 'Sulawesi Utara',
        deskripsi: 'Bubur Manado hangat berisi jagung, labu kuning, dan bayam.',
      },
    ],
    alam: [
      {
        nama: 'Taman Laut Bunaken',
        jenis: 'Taman Laut',
        deskripsi: 'Surga terumbu karang dan ikan warna-warni di Sulawesi Utara.',
      },
      {
        nama: 'Danau Poso',
        jenis: 'Danau',
        deskripsi: 'Danau jernih berpasir putih di Sulawesi Tengah.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Pembuat kapal Pinisi', 'Nelayan laut dalam', 'Petani cengkeh & kopi', 'Penyelam wisata'],
      kebiasaan: 'Masyarakat Bugis dan Makassar terkenal sebagai pelaut tangguh di Nusantara.',
    },
    keunikan:
      'Kapal layar tradisional Pinisi buatan masyarakat Sulawesi Selatan terkenal hingga ke mancanegara.',
    challenges: [
      {
        id: 'sulawesi-1',
        type: 'peta',
        prompt: 'Pulau di Indonesia yang bentuknya paling mudah dikenali karena mirip huruf K adalah...',
        options: [
          { label: 'Pulau Kalimantan', hint: 'Berbentuk lebar' },
          { label: 'Pulau Sulawesi', hint: 'Memiliki 4 semenanjung mirip huruf K' },
          { label: 'Pulau Jawa', hint: 'Berbentuk memanjang' },
        ],
        correctIndex: 1,
        explanation: 'Pulau Sulawesi memiliki empat semenanjung sehingga bentuknya menyerupai huruf K.',
      },
      {
        id: 'sulawesi-2',
        type: 'rumah',
        prompt: 'Rumah adat dari Toraja, Sulawesi Selatan, yang atapnya melengkung seperti perahu adalah...',
        options: [
          { label: 'Rumah Tongkonan', hint: 'Khas masyarakat Toraja' },
          { label: 'Rumah Gadang', hint: 'Khas Sumatra Barat' },
          { label: 'Rumah Honai', hint: 'Khas Papua' },
        ],
        correctIndex: 0,
        explanation: 'Rumah Tongkonan adalah rumah adat masyarakat Toraja di Sulawesi Selatan.',
      },
    ],
  },
  {
    id: 'balinusra',
    name: 'Bali & Nusa Tenggara',
    shortName: 'Bali & Nusra',
    color: '#DCB42C',
    hoverColor: '#EDC53D',
    sideColor: '#A38114',
    badgeBg: 'bg-[#FFF6DA] text-[#8D6800]',
    locationOnMap: 'Deretan pulau di sebelah timur Pulau Jawa hingga Pulau Timor.',
    summary:
      'Wilayah ini memadukan keindahan pantai, terasering sawah yang rapi, seni tari yang hidup, dan habitat asli Komodo.',
    provinces: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'],
    budaya: {
      rumahAdat: 'Gapura Candi Bentar (Bali) dan Mbaru Niang (Wae Rebo, NTT).',
      pakaianAdat: 'Payas Agung (Bali) dan Kain Tenun Ikat (NTT/NTB).',
      tarian: 'Tari Kecak dan Tari Pendet dari Bali.',
      alatMusik: 'Sasando (alat musik petik dari daun lontar khas Rote, NTT).',
    },
    kuliner: [
      {
        nama: 'Ayam Taliwang',
        asal: 'Lombok, NTB',
        deskripsi: 'Ayam bakar berbumbu gurih pedas khas Pulau Lombok.',
      },
      {
        nama: 'Sate Lilit',
        asal: 'Bali',
        deskripsi: 'Sate ikan atau daging cincang yang dililitkan pada batang serai.',
      },
    ],
    alam: [
      {
        nama: 'Pulau Komodo',
        jenis: 'Taman Nasional',
        deskripsi: 'Satu-satunya habitat asli kadal purba raksasa Komodo di dunia.',
      },
      {
        nama: 'Danau Kelimutu',
        jenis: 'Danau Tiga Warna',
        deskripsi: 'Danau kawah di Flores yang airnya dapat berubah warna.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Pemandu wisata', 'Perajin tenun ikat', 'Petani subak', 'Nelayan'],
      kebiasaan: 'Petani di Bali menggunakan sistem irigasi tradisional bernama Subak.',
    },
    keunikan:
      'Di Nusa Tenggara Timur terdapat Desa Wae Rebo di atas pegunungan dengan rumah adat kerucut Mbaru Niang.',
    challenges: [
      {
        id: 'balinusra-1',
        type: 'alam',
        prompt: 'Hewan langka kadal raksasa yang hanya hidup alami di Nusa Tenggara Timur adalah...',
        options: [
          { label: 'Orangutan', hint: 'Hidup di Kalimantan & Sumatra' },
          { label: 'Komodo', hint: 'Hidup di Pulau Komodo, NTT' },
          { label: 'Cenderawasih', hint: 'Burung indah dari Papua' },
        ],
        correctIndex: 1,
        explanation: 'Komodo adalah satwa purba endemik yang hanya hidup alami di Taman Nasional Komodo, NTT.',
      },
      {
        id: 'balinusra-2',
        type: 'kuliner',
        prompt: 'Sate khas Bali yang dagingnya dililitkan pada batang serai disebut...',
        options: [
          { label: 'Sate Lilit', hint: 'Menggunakan batang serai' },
          { label: 'Pempek', hint: 'Dari Sumatra Selatan' },
          { label: 'Soto Banjar', hint: 'Dari Kalimantan Selatan' },
        ],
        correctIndex: 0,
        explanation: 'Sate Lilit khas Bali dibuat dengan melilitkan adonan daging berbumbu pada batang serai.',
      },
    ],
  },
  {
    id: 'maluku',
    name: 'Kepulauan Maluku',
    shortName: 'Maluku',
    color: '#4BA6B8',
    hoverColor: '#5EBBD0',
    sideColor: '#2E7989',
    badgeBg: 'bg-[#E8F7FA] text-[#1D6D7D]',
    locationOnMap: 'Terdiri dari ratusan pulau di antara Pulau Sulawesi dan Pulau Papua.',
    summary:
      'Kepulauan Maluku terkenal di seluruh dunia sebagai Kepulauan Rempah yang kaya akan cengkeh, pala, dan laut yang jernih.',
    provinces: ['Maluku', 'Maluku Utara'],
    budaya: {
      rumahAdat: 'Rumah Baileo yang menjadi tempat musyawarah masyarakat.',
      pakaianAdat: 'Baju Cele (kain bercorak kotak-kotak cerah khas Maluku).',
      tarian: 'Tari Cakalele (tarian semangat khas Maluku).',
      alatMusik: 'Tifa Totobuang dan Tahuri (alat musik tiup dari kerang).',
    },
    kuliner: [
      {
        nama: 'Ikan Kuah Kuning',
        asal: 'Maluku',
        deskripsi: 'Ikan laut segar berkuah kunyit dan serai yang harum.',
      },
      {
        nama: 'Kue Sagu Kenari',
        asal: 'Ambon',
        deskripsi: 'Kue kering renyah dari tepung sagu dan kacang kenari.',
      },
    ],
    alam: [
      {
        nama: 'Laut Banda',
        jenis: 'Lautan',
        deskripsi: 'Laut dalam yang terkenal dengan terumbu karang dan ikan hiasnya.',
      },
      {
        nama: 'Pantai Ora',
        jenis: 'Pantai',
        deskripsi: 'Pantai berair sebening kaca di Pulau Seram, Maluku.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Petani cengkeh & pala', 'Nelayan', 'Pengolah sagu', 'Pelaku wisata bahari'],
      kebiasaan: 'Masyarakat Maluku menjaga tradisi persaudaraan bernama Pela Gandong.',
    },
    keunikan:
      'Rempah pala dan cengkeh dari Maluku dulu menjadi komoditas paling dicari oleh pelaut dari seluruh dunia.',
    challenges: [
      {
        id: 'maluku-1',
        type: 'kuliner',
        prompt: 'Kepulauan Maluku sejak dulu dijuluki sebagai Kepulauan...',
        options: [
          { label: 'Kepulauan Es', hint: 'Bukan daerah bersalju' },
          { label: 'Kepulauan Rempah', hint: 'Penghasil pala dan cengkeh' },
          { label: 'Kepulauan Gurun', hint: 'Indonesia beriklim tropis' },
        ],
        correctIndex: 1,
        explanation: 'Maluku dijuluki Kepulauan Rempah karena menghasilkan cengkeh dan pala berkualitas tinggi.',
      },
      {
        id: 'maluku-2',
        type: 'rumah',
        prompt: 'Rumah adat masyarakat Maluku yang digunakan sebagai tempat berkumpul dan bermusyawarah adalah...',
        options: [
          { label: 'Rumah Baileo', hint: 'Rumah panggung terbuka khas Maluku' },
          { label: 'Rumah Joglo', hint: 'Dari Pulau Jawa' },
          { label: 'Rumah Betang', hint: 'Dari Kalimantan' },
        ],
        correctIndex: 0,
        explanation: 'Rumah Baileo adalah rumah adat Maluku yang berfungsi sebagai balai pertemuan warga.',
      },
    ],
  },
  {
    id: 'papua',
    name: 'Pulau Papua',
    shortName: 'Papua',
    color: '#D7AD25',
    hoverColor: '#E9BE32',
    sideColor: '#9F7C11',
    badgeBg: 'bg-[#FFF7DC] text-[#8A6800]',
    locationOnMap: 'Bagian paling timur Indonesia, berbentuk menyerupai burung yang terbang.',
    summary:
      'Pulau Papua memiliki pegunungan tinggi bersalju abadi, hutan lebat rumah bagi Burung Cenderawasih, serta tradisi ukir kayu yang indah.',
    provinces: [
      'Papua',
      'Papua Barat',
      'Papua Selatan',
      'Papua Tengah',
      'Papua Pegunungan',
      'Papua Barat Daya',
    ],
    budaya: {
      rumahAdat: 'Rumah Honai berbentuk bulat beratap jerami untuk menjaga kehangatan.',
      pakaianAdat: 'Rok rumbai-rumbai dan tas anyaman tradisional Noken.',
      tarian: 'Tari Sajojo dan Tari Selamat Datang.',
      alatMusik: 'Tifa (alat musik pukul dari kayu berukir).',
    },
    kuliner: [
      {
        nama: 'Papeda',
        asal: 'Papua',
        deskripsi: 'Bubur sagu bening bertekstur kenyal yang lezat disantap dengan ikan kuah kuning.',
      },
      {
        nama: 'Kue Lontar',
        asal: 'Papua',
        deskripsi: 'Pai susu manis lembut berbentuk bundar khas Papua.',
      },
    ],
    alam: [
      {
        nama: 'Puncak Jaya',
        jenis: 'Pegunungan',
        deskripsi: 'Puncak gunung tertinggi di Indonesia yang diselimuti salju abadi.',
      },
      {
        nama: 'Raja Ampat',
        jenis: 'Kepulauan & Laut',
        deskripsi: 'Gugusan pulau karang indah dengan keanekaragaman laut terkaya di dunia.',
      },
    ],
    masyarakat: {
      pekerjaan: ['Petani umbi & sagu', 'Nelayan pesisir', 'Pengukir kayu Asmat', 'Perajin Noken'],
      kebiasaan: 'Tas Noken khas Papua dipakai di kepala atau bahu dan telah diakui UNESCO.',
    },
    keunikan:
      'Di Papua terdapat Puncak Jaya yang memiliki salju abadi meski Indonesia berada di daerah tropis.',
    challenges: [
      {
        id: 'papua-1',
        type: 'rumah',
        prompt: 'Rumah adat Papua yang berbentuk bundar dan beratap jerami agar tetap hangat disebut...',
        options: [
          { label: 'Rumah Honai', hint: 'Bentuknya bundar seperti jamur' },
          { label: 'Rumah Tongkonan', hint: 'Dari Sulawesi' },
          { label: 'Rumah Gadang', hint: 'Dari Sumatra' },
        ],
        correctIndex: 0,
        explanation: 'Rumah Honai berbentuk bundar dan tanpa jendela agar udara di dalam tetap hangat.',
      },
      {
        id: 'papua-2',
        type: 'kuliner',
        prompt: 'Makanan pokok khas Papua dan Maluku yang terbuat dari tepung sagu dan bertekstur kenyal adalah...',
        options: [
          { label: 'Gudeg', hint: 'Dari Yogyakarta' },
          { label: 'Papeda', hint: 'Cocok dimakan bersama ikan kuah kuning' },
          { label: 'Coto', hint: 'Dari Makassar' },
        ],
        correctIndex: 1,
        explanation: 'Papeda adalah bubur sagu khas Papua yang biasa disajikan dengan ikan kuah kuning.',
      },
    ],
  },
];

const STORAGE_KEY = 'jelajahnusa_explore_progress_v1';

export const DEFAULT_PROGRESS: ExploreProgress = {
  visitedRegions: [],
  studiedMaterials: [],
  completedChallenges: [],
  perfectQuizCount: 0,
  xp: 0,
  stars: 0,
  unlockedBadges: [],
};

export function loadExploreProgress(): ExploreProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ExploreProgress>;
    return {
      visitedRegions: Array.isArray(parsed.visitedRegions) ? parsed.visitedRegions : [],
      studiedMaterials: Array.isArray(parsed.studiedMaterials)
        ? parsed.studiedMaterials
        : [],
      completedChallenges: Array.isArray(parsed.completedChallenges)
        ? parsed.completedChallenges
        : [],
      perfectQuizCount:
        typeof parsed.perfectQuizCount === 'number' ? parsed.perfectQuizCount : 0,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveExploreProgress(progress: ExploreProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeUnlockedBadges(progress: ExploreProgress): string[] {
  return ADVENTURE_BADGES.filter((b) => {
    if (b.id === 'juara_kuis') {
      return progress.perfectQuizCount >= 1;
    }
    return (
      progress.visitedRegions.length >= b.requiredRegions &&
      progress.completedChallenges.length >= b.requiredChallenges
    );
  }).map((b) => b.id);
}

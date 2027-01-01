const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';

export type PeranUser = 'SISWA' | 'GURU' | 'ADMIN';

export type JenisPermainan =
  | 'TEBAK_RUMAH_ADAT'
  | 'COCOKKAN_MAKANAN'
  | 'TEMUKAN_PULAU'
  | 'TEBAK_PAKAIAN_ADAT'
  | 'KUIS_NUSANTARA';

export interface SiswaUser {
  id: number;
  namaPanggilan: string;
  peran: 'SISWA';
  kelas: {
    id: number;
    nama: string;
    tingkat: number;
    kodeKelas: string;
  };
}

export interface StaffUser {
  id: number;
  nama: string;
  username: string;
  peran: 'GURU' | 'ADMIN';
}

export type AuthUser = SiswaUser | StaffUser;

export interface ApiKawasan {
  id: number;
  nama: string;
  slug: string;
  deskripsi: string;
  jumlahProvinsi: number;
  urutan: number;
  jumlahMateri?: number;
}

export interface ApiKategori {
  id: number;
  nama: string;
  slug: string;
  urutan: number;
}

export interface ApiMateri {
  id: number;
  judul: string;
  isi: string;
  gambarUrl: string | null;
  sumber: string;
  kategori: {
    id: number;
    nama: string;
    slug: string;
  };
}

export interface ApiPermainan {
  id: number;
  judul: string;
  jenis: JenisPermainan;
  kawasan: { id: number; nama: string; slug: string } | null;
  jumlahSoal: number;
}

export interface ApiSoalOpsi {
  id: number;
  teks: string;
  kawasanId: number | null;
}

export interface ApiSoal {
  id: number;
  pertanyaan: string;
  gambarUrl: string | null;
  urutan: number;
  opsi: ApiSoalOpsi[];
}

export interface ApiBadge {
  id: number;
  kode: string;
  nama: string;
  deskripsi: string;
  syarat: string;
  ikonUrl: string | null;
}

export interface ApiProgresSiswa {
  totalPoin: number;
  badge: ApiBadge[];
  kunjunganKawasan: { kawasanId: number }[];
  jumlahKunjungan: number;
  totalKawasan: number;
  materiDibaca: { materiId: number }[];
  jumlahMateriDibaca: number;
  riwayatPercobaan: {
    id: number;
    permainanId: number;
    skor: number;
    selesaiPada: string | null;
  }[];
}

export interface ApiGuruKelas {
  id: number;
  nama: string;
  tingkat: number;
  kodeKelas: string;
  jumlahSiswa?: number;
  createdAt?: string;
}

export interface ApiGuruSiswa {
  id: number;
  namaPanggilan: string;
  izinOrtuPada: string | null;
  terkunci?: boolean;
  terkunciSampai?: string | null;
  totalPoin: number;
  jumlahKunjungan: number;
  jumlahBadge: number;
  jumlahMateriDibaca: number;
  createdAt?: string;
}

export class ApiRequestError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = code;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  const data = text ? (JSON.parse(text) as Record<string, unknown>) : {};

  if (!res.ok) {
    const errObj = data.error as { code?: string; message?: string } | undefined;
    throw new ApiRequestError(
      res.status,
      errObj?.code || 'UNKNOWN_ERROR',
      errObj?.message || 'Terjadi kesalahan saat menghubungi server.'
    );
  }

  return data as T;
}

export const api = {
  // Health
  getHealth: () =>
    request<{ status: string; database: string; timestamp: string }>('/health'),

  // Auth
  loginSiswa: (payload: {
    kodeKelas: string;
    namaPanggilan: string;
    pin: string;
  }) =>
    request<{ user: SiswaUser }>('/auth/siswa/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  loginStaff: (payload: { username: string; password: string }) =>
    request<{ user: StaffUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () =>
    request<{ message: string }>('/auth/logout', { method: 'POST' }),

  getMe: () => request<{ user: AuthUser }>('/auth/me'),

  // Kawasan & Materi (Publik)
  getKawasan: () =>
    request<{
      totalProvinsi: number;
      kawasan: ApiKawasan[];
      kategori: ApiKategori[];
    }>('/kawasan'),

  getKawasanMateri: (slug: string, kategori?: string) => {
    const qs = kategori ? `?kategori=${encodeURIComponent(kategori)}` : '';
    return request<{ kawasan: ApiKawasan; materi: ApiMateri[] }>(
      `/kawasan/${encodeURIComponent(slug)}/materi${qs}`
    );
  },

  // Permainan & Mode Tamu (Publik)
  getPermainan: (params?: { jenis?: JenisPermainan; kawasanId?: number }) => {
    const search = new URLSearchParams();
    if (params?.jenis) search.set('jenis', params.jenis);
    if (params?.kawasanId) search.set('kawasanId', String(params.kawasanId));
    const qs = search.toString() ? `?${search.toString()}` : '';
    return request<{ permainan: ApiPermainan[] }>(`/permainan${qs}`);
  },

  getPermainanSoal: (permainanId: number) =>
    request<{ permainan: ApiPermainan; soal: ApiSoal[] }>(
      `/permainan/${permainanId}/soal`
    ),

  cekSoalTamu: (soalId: number, opsiId: number) =>
    request<{ benar: boolean; kunciOpsiId: number; penjelasan: string }>(
      `/soal/${soalId}/cek`,
      {
        method: 'POST',
        body: JSON.stringify({ opsiId }),
      }
    ),

  // Percobaan & Progres Siswa
  mulaiPercobaan: (permainanId: number) =>
    request<{
      percobaan: {
        id: number;
        permainanId: number;
        skor: number;
        mulaiPada: string;
        selesaiPada: string | null;
        jumlahSoal: number;
      };
    }>(`/permainan/${permainanId}/percobaan`, { method: 'POST' }),

  kirimJawaban: (percobaanId: number, soalId: number, opsiId: number) =>
    request<{
      benar: boolean;
      kunciOpsiId: number;
      penjelasan: string;
      poinDiperoleh: number;
    }>(`/percobaan/${percobaanId}/jawaban`, {
      method: 'POST',
      body: JSON.stringify({ soalId, opsiId }),
    }),

  selesaiPercobaan: (percobaanId: number) =>
    request<{
      percobaan: {
        id: number;
        permainanId: number;
        skor: number;
        jumlahSoal: number;
        jumlahDijawab: number;
        jumlahBenar: number;
      };
      bonusPoin: number;
      totalPoin: number;
      badgeBaru: ApiBadge[];
      sudahSelesaiSebelumnya: boolean;
    }>(`/percobaan/${percobaanId}/selesai`, { method: 'POST' }),

  catatKunjunganKawasan: (kawasanId: number) =>
    request<{
      kawasanId: number;
      kunjunganBaru: boolean;
      poinDiperoleh: number;
      jumlahKunjungan: number;
      totalKawasan: number;
      badgeBaru: ApiBadge[];
    }>(`/me/kunjungan/${kawasanId}`, { method: 'PUT' }),

  catatMateriDibaca: (materiId: number) =>
    request<{ materiId: number; baruDibaca: boolean }>(
      `/me/materi/${materiId}`,
      { method: 'PUT' }
    ),

  getProgresSiswa: () => request<ApiProgresSiswa>('/me/progres'),

  // Guru
  getGuruKelas: () => request<{ kelas: ApiGuruKelas[] }>('/guru/kelas'),

  createGuruKelas: (payload: { nama: string; tingkat: number }) =>
    request<{ kelas: ApiGuruKelas }>('/guru/kelas', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getKelasSiswa: (kelasId: number) =>
    request<{ kelas: ApiGuruKelas; siswa: ApiGuruSiswa[] }>(
      `/guru/kelas/${kelasId}/siswa`
    ),

  createSiswa: (
    kelasId: number,
    payload: { namaPanggilan: string; pin: string; izinOrtu?: boolean }
  ) =>
    request<{ siswa: ApiGuruSiswa }>(`/guru/kelas/${kelasId}/siswa`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateSiswa: (
    siswaId: number,
    payload: {
      namaPanggilan?: string;
      pin?: string;
      izinOrtu?: boolean;
      bukaKunci?: boolean;
    }
  ) =>
    request<{ siswa: ApiGuruSiswa }>(`/guru/siswa/${siswaId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteSiswa: (siswaId: number) =>
    request<{ message: string }>(`/guru/siswa/${siswaId}`, {
      method: 'DELETE',
    }),

  getSiswaProgres: (siswaId: number) =>
    request<{ siswa: ApiGuruSiswa; progres: ApiProgresSiswa }>(
      `/guru/siswa/${siswaId}/progres`
    ),
};

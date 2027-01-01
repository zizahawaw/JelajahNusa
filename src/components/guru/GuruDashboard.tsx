import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Eye,
  KeyRound,
  Loader2,
  Plus,
  Trash2,
  Unlock,
  Users,
} from 'lucide-react';
import {
  api,
  ApiRequestError,
  type ApiGuruKelas,
  type ApiGuruSiswa,
  type ApiProgresSiswa,
  type StaffUser,
} from '../../services/api';

interface GuruDashboardProps {
  user: StaffUser;
  onBackHome: () => void;
}

export function GuruDashboard({ user, onBackHome }: GuruDashboardProps) {
  const [kelasList, setKelasList] = useState<ApiGuruKelas[]>([]);
  const [selectedKelas, setSelectedKelas] = useState<ApiGuruKelas | null>(null);
  const [siswaList, setSiswaList] = useState<ApiGuruSiswa[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Create class form
  const [newKelasNama, setNewKelasNama] = useState('');
  const [newKelasTingkat, setNewKelasTingkat] = useState(4);

  // Create student form
  const [newSiswaNama, setNewSiswaNama] = useState('');
  const [newSiswaPin, setNewSiswaPin] = useState('');
  const [newSiswaIzin, setNewSiswaIzin] = useState(true);

  // Student progress inspection modal
  const [inspected, setInspected] = useState<{
    siswa: ApiGuruSiswa;
    progres: ApiProgresSiswa;
  } | null>(null);

  const loadSiswa = useCallback(async (kelas: ApiGuruKelas) => {
    setSelectedKelas(kelas);
    try {
      const res = await api.getKelasSiswa(kelas.id);
      setSiswaList(res.siswa);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError
          ? err.message
          : 'Gagal memuat daftar siswa.'
      );
    }
  }, []);

  useEffect(() => {
    let active = true;
    api
      .getGuruKelas()
      .then((res) => {
        if (!active) return;
        setKelasList(res.kelas);
        if (res.kelas.length > 0) {
          const first = res.kelas[0];
          setSelectedKelas(first);
          return api.getKelasSiswa(first.id).then((sRes) => {
            if (active) setSiswaList(sRes.siswa);
          });
        }
        return undefined;
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMsg(
          err instanceof ApiRequestError
            ? err.message
            : 'Tidak dapat terhubung ke server backend di port 3000.'
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreateKelas = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKelasNama.trim()) return;
    setErrorMsg(null);
    try {
      const res = await api.createGuruKelas({
        nama: newKelasNama.trim(),
        tingkat: newKelasTingkat,
      });
      setNewKelasNama('');
      setKelasList((prev) => [...prev, res.kelas]);
      await loadSiswa(res.kelas);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError ? err.message : 'Gagal membuat kelas.'
      );
    }
  };

  const handleCreateSiswa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKelas || !newSiswaNama.trim() || !newSiswaPin.trim()) return;
    setErrorMsg(null);
    try {
      await api.createSiswa(selectedKelas.id, {
        namaPanggilan: newSiswaNama.trim(),
        pin: newSiswaPin.trim(),
        izinOrtu: newSiswaIzin,
      });
      setNewSiswaNama('');
      setNewSiswaPin('');
      await loadSiswa(selectedKelas);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError ? err.message : 'Gagal menambah siswa.'
      );
    }
  };

  const handleUnlockSiswa = async (siswaId: number) => {
    if (!selectedKelas) return;
    try {
      await api.updateSiswa(siswaId, { bukaKunci: true });
      await loadSiswa(selectedKelas);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError ? err.message : 'Gagal membuka kunci.'
      );
    }
  };

  const handleResetPin = async (siswaId: number) => {
    if (!selectedKelas) return;
    const pinBaru = window.prompt('Masukkan PIN baru (6 angka):', '123456');
    if (!pinBaru || !/^\d{6}$/.test(pinBaru)) return;
    try {
      await api.updateSiswa(siswaId, { pin: pinBaru });
      await loadSiswa(selectedKelas);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError ? err.message : 'Gagal mereset PIN.'
      );
    }
  };

  const handleDeleteSiswa = async (siswaId: number, nama: string) => {
    if (!selectedKelas) return;
    if (!window.confirm(`Hapus siswa "${nama}" dari kelas?`)) return;
    try {
      await api.deleteSiswa(siswaId);
      await loadSiswa(selectedKelas);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError ? err.message : 'Gagal menghapus siswa.'
      );
    }
  };

  const handleInspectProgres = async (siswaId: number) => {
    try {
      const res = await api.getSiswaProgres(siswaId);
      setInspected(res);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiRequestError
          ? err.message
          : 'Gagal mengambil progres siswa.'
      );
    }
  };

  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <span className="rounded-full bg-[#F0E6FF] px-4 py-1.5 text-xs font-extrabold text-[#6E3AD6]">
            Dasbor Guru • {user.nama}
          </span>
        </div>

        <div className="clay-card rounded-[32px] border-4 border-white bg-[#FFFEFA] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EFE6D5] pb-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#24201C] sm:text-3xl">
                Kelola Kelas & Progres Siswa
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#62584D]">
                Buat kelas, tambah akun siswa, pantau kunjungan kawasan, dan
                reset PIN bila diperlukan.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-4 rounded-2xl bg-[#FFF0EC] px-4 py-3 text-xs font-bold text-[#B82828] sm:text-sm">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm font-bold text-[#62584D]">
              <Loader2 className="h-5 w-5 animate-spin text-[#9D6BFF]" />
              <span>Memuat data kelas...</span>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Column: Kelas List + Create Kelas */}
              <div className="space-y-4 lg:col-span-4">
                <div className="rounded-[24px] border-2 border-[#EFE6D5] bg-[#FAF6ED] p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#24201C]">
                    <BookOpen className="h-4 w-4 text-[#FF6B2C]" />
                    <span>Daftar Kelas ({kelasList.length})</span>
                  </div>

                  <div className="mt-3 space-y-2">
                    {kelasList.map((k) => {
                      const active = selectedKelas?.id === k.id;
                      return (
                        <button
                          key={k.id}
                          type="button"
                          onClick={() => void loadSiswa(k)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-3.5 py-2.5 text-left transition-all ${
                            active
                              ? 'border-[#FF6B2C] bg-white shadow-sm'
                              : 'border-transparent bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-extrabold text-[#24201C]">
                              {k.nama}
                            </p>
                            <p className="text-[11px] font-bold text-[#62584D]">
                              Kelas {k.tingkat} • Kode: {k.kodeKelas}
                            </p>
                          </div>
                          {typeof k.jumlahSiswa === 'number' && (
                            <span className="rounded-full bg-[#FFE69A] px-2.5 py-0.5 text-xs font-extrabold text-[#7A5000]">
                              {k.jumlahSiswa}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Create Kelas */}
                  <form onSubmit={handleCreateKelas} className="mt-4 space-y-2.5 border-t border-[#E7DAC3] pt-4">
                    <p className="text-xs font-extrabold text-[#463F37]">
                      Buat Kelas Baru
                    </p>
                    <input
                      type="text"
                      required
                      placeholder="Nama kelas (mis. Kelas 4B)"
                      value={newKelasNama}
                      onChange={(e) => setNewKelasNama(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#E7DAC3] bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#FF6B2C]"
                    />
                    <div className="flex gap-2">
                      <select
                        value={newKelasTingkat}
                        onChange={(e) => setNewKelasTingkat(Number(e.target.value))}
                        className="rounded-xl border-2 border-[#E7DAC3] bg-white px-3 py-2 text-xs font-bold outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((t) => (
                          <option key={t} value={t}>
                            Tingkat {t}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#FF6B2C] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#E8581C]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tambah</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Right Column: Siswa List + Add Siswa */}
              <div className="space-y-4 lg:col-span-8">
                {selectedKelas ? (
                  <div className="rounded-[24px] border-2 border-[#EFE6D5] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-[#9D6BFF]" />
                        <h2 className="font-display text-xl font-bold text-[#24201C]">
                          Siswa {selectedKelas.nama} (Kode:{' '}
                          <span className="text-[#FF6B2C]">
                            {selectedKelas.kodeKelas}
                          </span>
                          )
                        </h2>
                      </div>
                    </div>

                    {/* Add Siswa Form */}
                    <form
                      onSubmit={handleCreateSiswa}
                      className="mt-4 grid grid-cols-1 gap-2.5 rounded-2xl bg-[#FAF6ED] p-3.5 sm:grid-cols-12"
                    >
                      <input
                        type="text"
                        required
                        placeholder="Nama panggilan siswa"
                        value={newSiswaNama}
                        onChange={(e) => setNewSiswaNama(e.target.value)}
                        className="rounded-xl border-2 border-[#E7DAC3] bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#9D6BFF] sm:col-span-4"
                      />
                      <input
                        type="text"
                        required
                        maxLength={6}
                        pattern="\d{6}"
                        placeholder="PIN 6 angka"
                        value={newSiswaPin}
                        onChange={(e) => setNewSiswaPin(e.target.value)}
                        className="rounded-xl border-2 border-[#E7DAC3] bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#9D6BFF] sm:col-span-3"
                      />
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#463F37] sm:col-span-3">
                        <input
                          type="checkbox"
                          checked={newSiswaIzin}
                          onChange={(e) => setNewSiswaIzin(e.target.checked)}
                        />
                        <span>Izin Ortu</span>
                      </label>
                      <button
                        type="submit"
                        className="flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#9D6BFF] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#8650F2] sm:col-span-2"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tambah</span>
                      </button>
                    </form>

                    {/* Siswa List */}
                    <div className="mt-4 space-y-2.5">
                      {siswaList.length === 0 ? (
                        <p className="py-6 text-center text-sm font-semibold text-[#7C7165]">
                          Belum ada siswa di kelas ini.
                        </p>
                      ) : (
                        siswaList.map((s) => (
                          <div
                            key={s.id}
                            className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#EFE6D5] bg-[#FFFDF9] p-3.5 sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-extrabold text-[#24201C]">
                                  {s.namaPanggilan}
                                </p>
                                {s.terkunci && (
                                  <span className="rounded-full bg-[#FFECEC] px-2 py-0.5 text-[10px] font-extrabold text-[#B82828]">
                                    Terkunci
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs font-bold text-[#62584D]">
                                {s.totalPoin} Poin • {s.jumlahKunjungan}/7 Kawasan •{' '}
                                {s.jumlahBadge} Badge
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleInspectProgres(s.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#E8F7FA] px-2.5 py-1.5 text-xs font-extrabold text-[#16679A]"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Progres</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleResetPin(s.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#FFF6DA] px-2.5 py-1.5 text-xs font-extrabold text-[#8D6800]"
                              >
                                <KeyRound className="h-3.5 w-3.5" />
                                <span>PIN</span>
                              </button>
                              {s.terkunci && (
                                <button
                                  type="button"
                                  onClick={() => void handleUnlockSiswa(s.id)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#E6FAEE] px-2.5 py-1.5 text-xs font-extrabold text-[#15844E]"
                                >
                                  <Unlock className="h-3.5 w-3.5" />
                                  <span>Buka</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  void handleDeleteSiswa(s.id, s.namaPanggilan)
                                }
                                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#FFF0EC] px-2.5 py-1.5 text-xs font-extrabold text-[#B82828]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[24px] border-2 border-[#EFE6D5] bg-white p-8 text-center text-sm font-bold text-[#62584D]">
                    Buat kelas terlebih dahulu di sebelah kiri.
                  </div>
                )}

                {inspected && (
                  <div className="rounded-[24px] border-2 border-[#CBE6FA] bg-[#F4FAFF] p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold text-[#24201C]">
                        Detail Progres: {inspected.siswa.namaPanggilan}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setInspected(null)}
                        className="cursor-pointer text-xs font-extrabold text-[#FF6B2C]"
                      >
                        Tutup
                      </button>
                    </div>
                    <p className="mt-2 text-xs font-bold text-[#463F37] sm:text-sm">
                      Total Poin: {inspected.progres.totalPoin} • Kawasan:{' '}
                      {inspected.progres.jumlahKunjungan}/
                      {inspected.progres.totalKawasan} • Materi Dibaca:{' '}
                      {inspected.progres.jumlahMateriDibaca} • Badge:{' '}
                      {inspected.progres.badge.length}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

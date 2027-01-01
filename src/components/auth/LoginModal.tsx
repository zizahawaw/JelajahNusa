import { useState } from 'react';
import { X, GraduationCap, UserCheck, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api, ApiRequestError, type AuthUser } from '../../services/api';
import pandoImg from '../../assets/pando.png';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
  const [tab, setTab] = useState<'siswa' | 'staff'>('siswa');
  const [kodeKelas, setKodeKelas] = useState('');
  const [namaPanggilan, setNamaPanggilan] = useState('');
  const [pin, setPin] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      if (tab === 'siswa') {
        const res = await api.loginSiswa({
          kodeKelas: kodeKelas.trim().toUpperCase(),
          namaPanggilan: namaPanggilan.trim(),
          pin: pin.trim(),
        });
        onSuccess(res.user);
      } else {
        const res = await api.loginStaff({
          username: username.trim(),
          password,
        });
        onSuccess(res.user);
      }
      onClose();
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg(
          'Tidak dapat terhubung ke server backend (pastikan backend berjalan di port 3000).'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24201C]/45 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[32px] border-4 border-white bg-[#FAF6ED] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup login"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C5349] shadow-sm hover:text-[#FF6B2C]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center text-center">
              <img
                src={pandoImg}
                alt="Pando"
                className="h-20 w-20 object-contain"
              />
              <h3 className="font-display mt-2 text-2xl font-bold text-[#24201C]">
                Masuk ke JelajahNusa
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#62584D] sm:text-sm">
                Simpan poin, bintang, dan lencana petualanganmu!
              </p>
            </div>

            {/* Role Tabs */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-[#EFE6D5] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setTab('siswa');
                  setErrorMsg(null);
                }}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all sm:text-sm ${
                  tab === 'siswa'
                    ? 'bg-white text-[#FF6B2C] shadow-sm'
                    : 'text-[#62584D]'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>Siswa</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('staff');
                  setErrorMsg(null);
                }}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all sm:text-sm ${
                  tab === 'staff'
                    ? 'bg-white text-[#9D6BFF] shadow-sm'
                    : 'text-[#62584D]'
                }`}
              >
                <UserCheck className="h-4 w-4" />
                <span>Guru / Admin</span>
              </button>
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#FFF0EC] p-3 text-xs font-bold text-[#B82828]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {tab === 'siswa' ? (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-extrabold text-[#463F37]">
                      Kode Kelas
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: NUSA01"
                      value={kodeKelas}
                      onChange={(e) => setKodeKelas(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#E7DAC3] bg-white px-4 py-2.5 text-sm font-bold text-[#24201C] outline-none focus:border-[#FF6B2C]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-extrabold text-[#463F37]">
                      Nama Panggilan
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi"
                      value={namaPanggilan}
                      onChange={(e) => setNamaPanggilan(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#E7DAC3] bg-white px-4 py-2.5 text-sm font-bold text-[#24201C] outline-none focus:border-[#FF6B2C]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-extrabold text-[#463F37]">
                      PIN (6 Angka)
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      placeholder="••••••"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#E7DAC3] bg-white px-4 py-2.5 text-sm font-bold text-[#24201C] outline-none focus:border-[#FF6B2C]"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-extrabold text-[#463F37]">
                      Username
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: guru1"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#E7DAC3] bg-white px-4 py-2.5 text-sm font-bold text-[#24201C] outline-none focus:border-[#9D6BFF]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-extrabold text-[#463F37]">
                      Kata Sandi
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#E7DAC3] bg-white px-4 py-2.5 text-sm font-bold text-[#24201C] outline-none focus:border-[#9D6BFF]"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`clay-button mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white transition-colors disabled:opacity-70 sm:text-base ${
                  tab === 'siswa'
                    ? 'bg-[#FF6B2C] hover:bg-[#F55D1E]'
                    : 'bg-[#9D6BFF] hover:bg-[#8750F2]'
                }`}
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{loading ? 'Memproses...' : 'Masuk Sekarang'}</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

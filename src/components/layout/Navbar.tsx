import { useState } from 'react';
import { Compass, Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AuthUser } from '../../services/api';

interface NavbarProps {
  onStartAdventure: () => void;
  onNavigate?: (href: string) => void;
  user?: AuthUser | null;
  onOpenLogin?: () => void;
  onOpenDashboard?: () => void;
  onLogout?: () => void;
}

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Jelajahi', href: '#jelajahi' },
  { label: 'Belajar', href: '#belajar' },
  { label: 'Permainan', href: '#permainan' },
  { label: 'Tentang', href: '#tentang' },
];

export function Navbar({
  onStartAdventure,
  onNavigate,
  user,
  onOpenLogin,
  onOpenDashboard,
  onLogout,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName = user
    ? user.peran === 'SISWA'
      ? user.namaPanggilan
      : user.nama
    : null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EDE4D3]/80 bg-[#FAF6ED]/90 backdrop-blur-md">
      <div className="relative flex w-full items-center justify-between px-4 py-3.5 sm:px-8 lg:px-12">
        {/* Logo - mepet kiri */}
        <a
          href="#beranda"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="JELAJAHNUSA Beranda"
        >
          <motion.div
            whileHover={{ rotate: -10, scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FF6B2C] text-white shadow-[0_4px_0_#D84E14] transition-transform"
          >
            <Compass className="h-5 w-5 stroke-[2.5]" />
          </motion.div>
          <span className="font-display text-xl font-bold tracking-tight text-[#24201C] sm:text-2xl">
            JELAJAH<span className="text-[#FF6B2C]">NUSA</span>
          </span>
        </a>

        {/* Desktop Nav - tepat di tengah */}
        <nav
          className="hidden items-center gap-7 md:absolute md:left-1/2 md:flex md:-translate-x-1/2 lg:gap-9"
          aria-label="Navigasi Utama"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(link.href);
                }
              }}
              className="text-sm font-bold text-[#5C5349] transition-colors hover:text-[#FF6B2C] lg:text-[15px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA - mepet kanan */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          {user ? (
            <div className="flex items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-3 py-1.5 text-xs font-extrabold text-[#24201C]">
              <button
                type="button"
                onClick={onOpenDashboard}
                title="Buka Dasbor"
                className="flex cursor-pointer items-center gap-1.5 hover:text-[#FF6B2C]"
              >
                <User className="h-3.5 w-3.5 text-[#FF6B2C]" />
                <span>{displayName}</span>
              </button>
              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  title="Keluar"
                  className="ml-1 cursor-pointer rounded-full p-1 text-[#7C7165] hover:bg-[#FFF0EC] hover:text-[#FF6B2C]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ) : (
            onOpenLogin && (
              <button
                type="button"
                onClick={onOpenLogin}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] lg:text-sm"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Masuk</span>
              </button>
            )
          )}

          <motion.button
            type="button"
            onClick={onStartAdventure}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="clay-button cursor-pointer rounded-full bg-[#FF6B2C] px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-[#F55D1E]"
          >
            Mulai Petualangan
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#24201C] shadow-sm border border-[#EDE4D3] md:hidden"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#EDE4D3] bg-[#FAF6ED] md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.href);
                    }
                  }}
                  className="rounded-xl px-3 py-2.5 text-base font-bold text-[#463F37] transition-colors hover:bg-[#F2E9D8] hover:text-[#FF6B2C]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartAdventure();
                }}
                className="clay-button mt-2 w-full cursor-pointer rounded-full bg-[#FF6B2C] px-5 py-3 text-base font-extrabold text-white"
              >
                Mulai Petualangan
              </button>
              {user ? (
                onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="mt-1 w-full cursor-pointer rounded-full border-2 border-[#E7DAC3] bg-white px-5 py-2.5 text-sm font-extrabold text-[#463F37]"
                  >
                    Keluar ({displayName})
                  </button>
                )
              ) : (
                onOpenLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenLogin();
                    }}
                    className="mt-1 w-full cursor-pointer rounded-full border-2 border-[#E7DAC3] bg-white px-5 py-2.5 text-sm font-extrabold text-[#463F37]"
                  >
                    Masuk Akun Siswa / Guru
                  </button>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

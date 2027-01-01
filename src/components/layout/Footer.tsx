import { Compass } from 'lucide-react';
import { motion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

const footerLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Jelajahi', href: '#jelajahi' },
  { label: 'Belajar', href: '#belajar' },
  { label: 'Permainan', href: '#permainan' },
  { label: 'Tentang', href: '#tentang' },
];

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="tentang"
      className="relative overflow-hidden bg-[#FFE135] pt-14 pb-12 text-[#24201C]"
    >
      {/* Organic Clay Blobs inspired by Lumpy reference */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.04, 1], rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-56 rounded-[55%_45%_60%_40%/50%_60%_40%_50%] bg-[#FF6C9A] shadow-[inset_0_8px_16px_rgba(255,255,255,0.35)] sm:h-56 sm:w-72"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-48 rounded-[45%_55%_40%_60%/60%_40%_60%_40%] bg-[#3AB4F2] shadow-[inset_0_-6px_12px_rgba(0,0,0,0.12)] sm:h-36 sm:w-60"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="pointer-events-none absolute -right-8 -bottom-20 h-44 w-72 rounded-[60%_40%_45%_55%/50%_50%_50%_50%] bg-[#9B5DE5] shadow-[inset_0_8px_14px_rgba(255,255,255,0.28)] sm:h-52 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[12%] hidden h-9 w-9 rounded-full bg-[#FF6B2C] shadow-[0_6px_10px_rgba(0,0,0,0.16),inset_0_3px_4px_rgba(255,255,255,0.45)] sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[18%] hidden h-7 w-7 rounded-full bg-[#9B5DE5] shadow-[0_5px_8px_rgba(0,0,0,0.16),inset_0_2px_4px_rgba(255,255,255,0.45)] sm:block"
      />

      <div className="relative z-10 flex w-full flex-col items-center justify-between gap-8 px-5 sm:px-8 md:flex-row lg:px-12">
        {/* Left: Logo mepet kiri */}
        <div className="flex shrink-0 flex-col items-center text-center md:items-start md:text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#24201C] text-[#FFE135]">
              <Compass className="h-5 w-5 stroke-[2.5]" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight text-[#24201C]">
              JELAJAHNUSA
            </span>
          </div>
          <p className="mt-2 max-w-[230px] text-xs font-bold text-[#5C4E1F]">
            Media Pembelajaran Interaktif IPAS untuk Siswa SD Kelas 1–4
          </p>
        </div>

        {/* Center: Navigasi & Tagline */}
        <div className="flex flex-col items-center text-center">
          <nav
            className="flex flex-wrap items-center justify-center gap-5 lg:gap-8"
            aria-label="Navigasi Footer"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(link.href);
                  }
                }}
                className="text-sm font-extrabold text-[#362E18] transition-colors hover:text-[#D84E14] lg:text-[15px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="font-display mt-3 text-lg font-bold text-[#3D3314] sm:text-xl">
            Belajar Seru, Jelajahi Nusantara!
          </p>
        </div>

        {/* Right: Decorative Pando Illustration tanpa background putih */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex shrink-0 flex-col items-center"
        >
          <div className="w-28 select-none sm:w-32">
            <img
              src={pandoImg}
              alt="Ilustrasi dekoratif Pando di footer JelajahNusa"
              className="h-auto w-full object-contain drop-shadow-[0_10px_14px_rgba(36,32,28,0.18)]"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

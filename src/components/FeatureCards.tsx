import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface FeatureCardsProps {
  onSelectFeature: (targetId: string, openQuiz?: boolean) => void;
}

function ClayIslandIcon() {
  return (
    <div className="clay-icon-squircle flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFD53D]">
      <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-sm" fill="none">
        {/* Ocean circle */}
        <circle cx="40" cy="42" r="26" fill="#46B8FF" />
        <ellipse cx="32" cy="30" rx="8" ry="3.5" fill="#7CD0FF" opacity="0.7" />
        {/* Green islands */}
        <path
          d="M21 44C24 38 31 37 35 41C38 44 35 50 29 51C23 52 19 48 21 44Z"
          fill="#2FC27A"
        />
        <path
          d="M41 37C46 33 56 35 58 41C60 47 53 52 46 50C40 48 38 41 41 37Z"
          fill="#35D486"
        />
        {/* Little volcano/hill */}
        <path d="M45 43L49 34L54 43H45Z" fill="#1FA362" />
        {/* Pin */}
        <circle cx="49" cy="24" r="6" fill="#FF5E3A" />
        <circle cx="49" cy="24" r="2.3" fill="#FFF7EC" />
      </svg>
    </div>
  );
}

function ClayCompassMapIcon() {
  return (
    <div className="clay-icon-squircle flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FF6E42]">
      <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-sm" fill="none">
        {/* Map card */}
        <rect x="16" y="22" width="48" height="36" rx="10" fill="#FFF4DF" />
        {/* Route dashed line */}
        <path
          d="M25 46C31 36 41 47 53 33"
          stroke="#FF8A3D"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="5 5"
        />
        {/* Compass badge */}
        <circle cx="52" cy="46" r="13" fill="#FFD53D" />
        <circle cx="52" cy="46" r="9" fill="#FFFBF2" />
        <path d="M52 39L55 46L52 53L49 46L52 39Z" fill="#FF4B3E" />
        {/* Start dot */}
        <circle cx="26" cy="46" r="4.5" fill="#2FC27A" />
      </svg>
    </div>
  );
}

function ClayTrophyGameIcon() {
  return (
    <div className="clay-icon-squircle flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#9D6BFF]">
      <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-sm" fill="none">
        {/* Trophy cup */}
        <path
          d="M26 23H54V36C54 44.5 47.7 51 40 51C32.3 51 26 44.5 26 36V23Z"
          fill="#2FC27A"
        />
        {/* Handles */}
        <path
          d="M26 27H21C19 27 18 29 18 32C18 36 21 39 26 39"
          stroke="#35D486"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M54 27H59C61 27 62 29 62 32C62 36 59 39 54 39"
          stroke="#35D486"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Stem & Base */}
        <rect x="36" y="50" width="8" height="7" rx="2" fill="#22A866" />
        <rect x="29" y="56" width="22" height="7" rx="3.5" fill="#FFD53D" />
        {/* Star */}
        <path
          d="M40 28L42.3 32.8L47.5 33.5L43.7 37.2L44.6 42.4L40 39.9L35.4 42.4L36.3 37.2L32.5 33.5L37.7 32.8L40 28Z"
          fill="#FFE45E"
        />
      </svg>
    </div>
  );
}

const features = [
  {
    id: 'jelajahi',
    title: 'Jelajahi Nusantara',
    description: 'Jelajahi berbagai pulau dan kenali wilayah Indonesia.',
    accentBg: 'bg-[#FFFDF6]',
    accentBorder: 'border-[#F3E6C8]',
    badgeColor: 'text-[#C87D00]',
    targetId: 'jelajahi',
    openQuiz: false,
    icon: <ClayIslandIcon />,
  },
  {
    id: 'belajar',
    title: 'Belajar Bersama',
    description: 'Pelajari peta, arah mata angin, simbol, dan keberagaman daerah.',
    accentBg: 'bg-[#FFFDFB]',
    accentBorder: 'border-[#F5DDD3]',
    badgeColor: 'text-[#E35326]',
    targetId: 'belajar',
    openQuiz: false,
    icon: <ClayCompassMapIcon />,
  },
  {
    id: 'permainan',
    title: 'Main dan Berpetualang',
    description: 'Selesaikan misi, jawab kuis, dan kumpulkan penghargaan.',
    accentBg: 'bg-[#FCFAFF]',
    accentBorder: 'border-[#E6DCFA]',
    badgeColor: 'text-[#7B4AE2]',
    targetId: 'permainan',
    openQuiz: true,
    icon: <ClayTrophyGameIcon />,
  },
];

export function FeatureCards({ onSelectFeature }: FeatureCardsProps) {
  return (
    <section
      id="belajar"
      className="relative z-20 rounded-t-[36px] border-t-2 border-[#EFE6D5] bg-[#FFFEFA] py-14 shadow-[0_-12px_32px_rgba(74,57,36,0.04)] sm:rounded-t-[48px] sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {features.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => onSelectFeature(item.targetId, item.openQuiz)}
              className={`clay-card group flex cursor-pointer flex-col items-start justify-between rounded-[30px] border-2 ${item.accentBorder} ${item.accentBg} p-7 text-left transition-colors`}
            >
              <div className="w-full">
                <motion.div
                  whileHover={{ rotate: [-2, 4, -2, 0], scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="mb-6 flex justify-center sm:justify-start"
                >
                  {item.icon}
                </motion.div>

                <h2 className="font-display text-2xl font-bold leading-snug text-[#24201C]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[15px] font-semibold leading-relaxed text-[#675D52]">
                  {item.description}
                </p>
              </div>

              <div
                className={`mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold ${item.badgeColor}`}
              >
                <span>{item.openQuiz ? 'Mainkan Kuis' : 'Lihat Materi'}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

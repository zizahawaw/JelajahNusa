import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ExploreTab } from '../../lib/storage';
import type { ApiKategori } from '../../services/api';

interface ExploreCategoriesProps {
  categories: ApiKategori[];
  onSelectCategory: (tab: ExploreTab) => void;
}

const STYLE_BY_TAB: Record<
  ExploreTab,
  {
    accentBg: string;
    accentBorder: string;
    iconBg: string;
    buttonColor: string;
  }
> = {
  daerah: {
    accentBg: 'bg-[#FFFDF4]',
    accentBorder: 'border-[#F3E4BC]',
    iconBg: 'bg-[#FFD53D]',
    buttonColor: 'bg-[#E59B00] hover:bg-[#CC8A00]',
  },
  budaya: {
    accentBg: 'bg-[#FFF9F6]',
    accentBorder: 'border-[#F7D7C8]',
    iconBg: 'bg-[#FF6E42]',
    buttonColor: 'bg-[#FF6B2C] hover:bg-[#E8581C]',
  },
  kuliner: {
    accentBg: 'bg-[#F6FFF9]',
    accentBorder: 'border-[#C9EED8]',
    iconBg: 'bg-[#2FC27A]',
    buttonColor: 'bg-[#22A866] hover:bg-[#1B8F56]',
  },
  alam: {
    accentBg: 'bg-[#F4FAFF]',
    accentBorder: 'border-[#CBE6FA]',
    iconBg: 'bg-[#3AB4F2]',
    buttonColor: 'bg-[#2096D4] hover:bg-[#177FB8]',
  },
  masyarakat: {
    accentBg: 'bg-[#FAF6FF]',
    accentBorder: 'border-[#E2D4FA]',
    iconBg: 'bg-[#9D6BFF]',
    buttonColor: 'bg-[#8650F2] hover:bg-[#713CE0]',
  },
};

const KEUNIKAN_STYLE = {
  accentBg: 'bg-[#FFF6FA]',
  accentBorder: 'border-[#F7D2E2]',
  iconBg: 'bg-[#FF5D8F]',
  buttonColor: 'bg-[#E54476] hover:bg-[#CC3162]',
};

function CategoryClayIcon({
  tab,
  slug,
  bg,
}: {
  tab: ExploreTab;
  slug: string;
  bg: string;
}) {
  return (
    <div
      className={`clay-icon-squircle flex h-18 w-18 items-center justify-center rounded-[22px] ${bg}`}
    >
      {slug === 'keunikan-nusantara' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path
            d="M32 10L37.8 24.2L53 25.5L41.5 35.5L45 50.5L32 42.5L19 50.5L22.5 35.5L11 25.5L26.2 24.2L32 10Z"
            fill="#FFE047"
          />
          <circle cx="32" cy="31" r="6" fill="#FFF8E3" />
          <circle cx="50" cy="14" r="3" fill="#FFFFFF" />
          <circle cx="14" cy="16" r="2.5" fill="#FFE69A" />
        </svg>
      )}
      {slug !== 'keunikan-nusantara' && tab === 'daerah' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <circle cx="32" cy="34" r="20" fill="#46B8FF" />
          <path d="M18 35C22 29 30 30 33 35C30 41 20 41 18 35Z" fill="#2FC27A" />
          <path d="M35 28C41 24 48 28 48 35C44 40 36 37 35 28Z" fill="#35D486" />
          <circle cx="42" cy="18" r="5" fill="#FF5E3A" />
        </svg>
      )}
      {tab === 'budaya' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M14 34L32 16L50 34H14Z" fill="#FFE047" />
          <rect x="20" y="34" width="24" height="16" rx="4" fill="#FFF4DF" />
          <rect x="28" y="39" width="8" height="11" rx="2" fill="#9B5DE5" />
        </svg>
      )}
      {tab === 'kuliner' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M14 32H50C50 43 42 50 32 50C22 50 14 43 14 32Z" fill="#FFF6E6" />
          <circle cx="26" cy="27" r="6" fill="#FF7B39" />
          <circle cx="38" cy="27" r="6" fill="#FFD53D" />
          <circle cx="32" cy="23" r="5" fill="#57B847" />
        </svg>
      )}
      {tab === 'alam' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M10 48L26 22L42 48H10Z" fill="#2FC27A" />
          <path d="M28 48L42 26L54 48H28Z" fill="#1FA362" />
          <circle cx="46" cy="18" r="6" fill="#FFE047" />
        </svg>
      )}
      {tab === 'masyarakat' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <circle cx="24" cy="24" r="7" fill="#FFD53D" />
          <circle cx="40" cy="24" r="7" fill="#FFE799" />
          <path d="M14 46C14 38 34 38 34 46H14Z" fill="#4EA8FF" />
          <path d="M30 46C30 38 50 38 50 46H30Z" fill="#FF6B2C" />
        </svg>
      )}
    </div>
  );
}

export function ExploreCategories({
  categories,
  onSelectCategory,
}: ExploreCategoriesProps) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-7 text-center sm:text-left">
          <span className="inline-block rounded-full bg-[#FFE69A] px-3.5 py-1 text-xs font-extrabold text-[#7A5000]">
            Kategori Eksplorasi
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#24201C] sm:text-4xl">
            Apa yang Ingin Kamu Pelajari Hari Ini?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, idx) => {
            const tab: ExploreTab = cat.tabKey ?? 'daerah';
            const style =
              cat.slug === 'keunikan-nusantara'
                ? KEUNIKAN_STYLE
                : STYLE_BY_TAB[tab];
            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className={`clay-card flex flex-col justify-between rounded-[28px] border-2 ${style.accentBorder} ${style.accentBg} p-6`}
              >
                <div>
                  <div className="mb-4">
                    <CategoryClayIcon
                      tab={tab}
                      slug={cat.slug}
                      bg={style.iconBg}
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#24201C]">
                    {cat.nama}
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#62584D]">
                    {cat.deskripsi || `Pelajari ${cat.nama.toLowerCase()} dari berbagai kawasan Indonesia.`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(tab)}
                  className={`mt-5 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors sm:text-sm ${style.buttonColor}`}
                >
                  <span>Jelajahi</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

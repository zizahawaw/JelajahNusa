import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPLORE_CATEGORIES, type CategoryItem, type ExploreTab } from '../../data/exploreData';

interface ExploreCategoriesProps {
  onSelectCategory: (tab: ExploreTab) => void;
}

function CategoryClayIcon({ id, bg }: { id: string; bg: string }) {
  return (
    <div
      className={`clay-icon-squircle flex h-18 w-18 items-center justify-center rounded-[22px] ${bg}`}
    >
      {id === 'pulau-daerah' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <circle cx="32" cy="34" r="20" fill="#46B8FF" />
          <path d="M18 35C22 29 30 30 33 35C30 41 20 41 18 35Z" fill="#2FC27A" />
          <path d="M35 28C41 24 48 28 48 35C44 40 36 37 35 28Z" fill="#35D486" />
          <circle cx="42" cy="18" r="5" fill="#FF5E3A" />
        </svg>
      )}
      {id === 'budaya-nusantara' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M14 34L32 16L50 34H14Z" fill="#FFE047" />
          <rect x="20" y="34" width="24" height="16" rx="4" fill="#FFF4DF" />
          <rect x="28" y="39" width="8" height="11" rx="2" fill="#9B5DE5" />
        </svg>
      )}
      {id === 'kuliner-daerah' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M14 32H50C50 43 42 50 32 50C22 50 14 43 14 32Z" fill="#FFF6E6" />
          <circle cx="26" cy="27" r="6" fill="#FF7B39" />
          <circle cx="38" cy="27" r="6" fill="#FFD53D" />
          <circle cx="32" cy="23" r="5" fill="#57B847" />
        </svg>
      )}
      {id === 'alam-indonesia' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <path d="M10 48L26 22L42 48H10Z" fill="#2FC27A" />
          <path d="M28 48L42 26L54 48H28Z" fill="#1FA362" />
          <circle cx="46" cy="18" r="6" fill="#FFE047" />
        </svg>
      )}
      {id === 'kehidupan-masyarakat' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <circle cx="24" cy="24" r="7" fill="#FFD53D" />
          <circle cx="40" cy="24" r="7" fill="#FFE799" />
          <path d="M14 46C14 38 34 38 34 46H14Z" fill="#4EA8FF" />
          <path d="M30 46C30 38 50 38 50 46H30Z" fill="#FF6B2C" />
        </svg>
      )}
      {id === 'keunikan-nusantara' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
          <circle cx="32" cy="32" r="18" fill="#FFF5DF" />
          <circle cx="32" cy="32" r="10" fill="#FFD53D" />
          <path d="M32 14V20M32 44V50M14 32H20M44 32H50" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function ExploreCategories({ onSelectCategory }: ExploreCategoriesProps) {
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
          {EXPLORE_CATEGORIES.map((cat: CategoryItem, idx: number) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className={`clay-card flex flex-col justify-between rounded-[28px] border-2 ${cat.accentBorder} ${cat.accentBg} p-6`}
            >
              <div>
                <div className="mb-4">
                  <CategoryClayIcon id={cat.id} bg={cat.iconBg} />
                </div>
                <h3 className="font-display text-xl font-bold text-[#24201C]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-[#62584D]">
                  {cat.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategory(cat.tab)}
                className={`mt-5 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors sm:text-sm ${cat.buttonColor}`}
              >
                <span>Jelajahi</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

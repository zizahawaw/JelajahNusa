import { useState } from 'react';
import { Compass, CheckCircle2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { RegionData } from '../../data/exploreData';
import petaIndonesiaImg from '../../assets/peta-indonesia.jpg';

interface IndonesiaMapProps {
  regions: RegionData[];
  selectedRegionId: string | null;
  visitedRegions: string[];
  onSelectRegion: (region: RegionData) => void;
}

interface RegionHotspot {
  id: string;
  x: string;
  y: string;
  hitWidth: string;
  hitHeight: string;
}

const REGION_HOTSPOTS: RegionHotspot[] = [
  { id: 'sumatra', x: '15%', y: '51%', hitWidth: '20%', hitHeight: '38%' },
  { id: 'jawa', x: '34%', y: '79%', hitWidth: '22%', hitHeight: '14%' },
  { id: 'kalimantan', x: '41%', y: '45%', hitWidth: '20%', hitHeight: '34%' },
  { id: 'sulawesi', x: '57%', y: '51%', hitWidth: '16%', hitHeight: '32%' },
  { id: 'balinusra', x: '55%', y: '84%', hitWidth: '20%', hitHeight: '14%' },
  { id: 'maluku', x: '73%', y: '53%', hitWidth: '13%', hitHeight: '28%' },
  { id: 'papua', x: '89%', y: '62%', hitWidth: '18%', hitHeight: '32%' },
];

export function IndonesiaMap({
  regions,
  selectedRegionId,
  visitedRegions,
  onSelectRegion,
}: IndonesiaMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const regionMap = new Map(regions.map((r) => [r.id, r]));

  return (
    <section id="peta-nusantara" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#E3F5FF] px-3.5 py-1 text-xs font-extrabold text-[#16679A]">
              Peta Nusantara Interaktif
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#24201C] sm:text-4xl">
              Pilih Pulau yang Ingin Kamu Jelajahi!
            </h2>
          </div>

          {/* Mobile/Tablet friendly Zoom controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(2))))}
              aria-label="Perkecil peta"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#E5EEF5] bg-white text-[#24201C] shadow-sm hover:border-[#FF6B2C]"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(2))))}
              aria-label="Perbesar peta"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#E5EEF5] bg-white text-[#24201C] shadow-sm hover:border-[#FF6B2C]"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom peta"
                className="flex h-9 cursor-pointer items-center gap-1 rounded-full border-2 border-[#E5EEF5] bg-white px-3 text-xs font-extrabold text-[#5C5349] shadow-sm hover:border-[#FF6B2C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Map Canvas Container */}
        <div className="clay-card relative overflow-hidden rounded-[34px] border-4 border-white bg-[#2E86C1] p-4 sm:p-6">
          {/* Compass Rose */}
          <div
            aria-label="Arah Mata Angin"
            className="absolute top-6 right-6 z-20 hidden h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-white bg-[#FFF8E6] text-[10px] font-black text-[#8B5A12] shadow-sm sm:flex"
          >
            <span>U</span>
            <div className="flex w-full items-center justify-between px-1.5">
              <span>B</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B2C]" />
              <span>T</span>
            </div>
            <span>S</span>
          </div>

          {/* Scrollable wrapper for zoomed mobile view */}
          <div className="overflow-x-auto pb-2">
            <div
              style={{ width: `${zoom * 100}%`, minWidth: '580px' }}
              className="relative mx-auto overflow-hidden rounded-[24px] border-4 border-white/85 shadow-lg transition-[width] duration-200 select-none"
            >
              <img
                src={petaIndonesiaImg}
                alt="Peta Kepulauan Indonesia"
                className="block h-auto w-full object-cover"
              />

              {/* Clickable Regional Hotspots */}
              {REGION_HOTSPOTS.map((spot) => {
                const region = regionMap.get(spot.id);
                if (!region) return null;
                const isSelected = selectedRegionId === spot.id;
                const isHovered = hoveredId === spot.id;
                const isVisited = visitedRegions.includes(spot.id);

                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => onSelectRegion(region)}
                    onMouseEnter={() => setHoveredId(spot.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-label={`Jelajahi ${region.name}`}
                    style={{
                      left: spot.x,
                      top: spot.y,
                      width: spot.hitWidth,
                      height: spot.hitHeight,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                  >
                    {/* Pin Marker */}
                    <span className="relative inline-flex items-center justify-center">
                      {!isSelected && !isVisited && (
                        <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-[#FFE047]/70 sm:h-8 sm:w-8" />
                      )}
                      {isVisited ? (
                        <span
                          className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-120 sm:h-7 sm:w-7 ${
                            isSelected ? 'scale-120 bg-[#FF6B2C]' : 'bg-[#2FC27A]'
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </span>
                      ) : (
                        <span
                          className={`relative inline-flex h-4 w-4 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125 sm:h-5 sm:w-5 ${
                            isSelected ? 'scale-125 bg-[#FF6B2C]' : 'bg-[#FFD53D]'
                          }`}
                        />
                      )}
                    </span>

                    {/* Hover or Selected Tooltip */}
                    <AnimatePresence>
                      {(isHovered || isSelected) && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          className={`pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white px-3 py-1 text-[11px] font-extrabold text-white shadow-lg sm:-top-10 sm:px-3.5 sm:text-xs ${
                            isSelected ? 'bg-[#FF6B2C]' : 'bg-[#24201C]'
                          }`}
                        >
                          {region.name}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Region Pills below Map for instant tap on any screen */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {regions.map((region) => {
              const isSelected = selectedRegionId === region.id;
              const isVisited = visitedRegions.includes(region.id);
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => onSelectRegion(region)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all sm:text-sm ${
                    isSelected
                      ? 'border-[#24201C] bg-[#24201C] text-white shadow-sm'
                      : 'border-white bg-white/95 text-[#463F37] hover:border-[#FF6B2C]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: region.color }}
                  />
                  <span>{region.shortName}</span>
                  {isVisited && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        isSelected ? 'text-[#73E2A7]' : 'text-[#2FC27A]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-white/95">
            <Compass className="h-3.5 w-3.5 text-[#FFE047]" />
            <span>Klik pulau pada peta atau pilih tombol wilayah di atas!</span>
          </div>
        </div>
      </div>
    </section>
  );
}

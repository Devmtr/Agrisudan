import { useState } from 'react';
import { MAP_STATES } from '../data';
import { ProductionMapState } from '../types';
import { MapPin, Info, ArrowLeftRight, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InteractiveMap() {
  const [selectedState, setSelectedState] = useState<ProductionMapState>(MAP_STATES[0]);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="mb-6">
        <span className="text-xs font-bold tracking-wider text-[#F7941E] uppercase bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full">
          الخارطة التفاعلية
        </span>
        <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white mt-2">
          خريطة الإنتاج الزراعي السوداني
        </h3>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          انقر على الولايات الملونة أو دبابيس التحديد لاستكشاف المحاصيل الرئيسية وحجم الإنتاج السنوي المعتمد.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Map Visualization (Left/Top on Mobile) */}
        <div className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-900 relative min-h-[350px] md:min-h-[420px] flex items-center justify-center overflow-hidden">
          
          {/* Abstract stylized Sudan map using CSS/SVGs for maximum fidelity and stability */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#F7941E_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full max-w-[400px] max-h-[400px] text-zinc-300 dark:text-zinc-800 transition-colors"
            id="sudania-vector-map"
          >
            {/* Highly stylized shape representing simplified map of Sudan */}
            <path
              d="M150,120 L280,70 L350,90 L420,150 L450,220 L380,300 L320,380 L290,450 L220,440 L160,400 L120,350 L100,280 L120,200 Z"
              fill="currentColor"
              stroke="#F7941E"
              strokeWidth="2"
              strokeDasharray="4 4"
              className="opacity-40"
            />
            
            {/* Regional division guidelines */}
            <path d="M120,200 Q250,220 380,300" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-20" />
            <path d="M160,400 Q250,300 350,90" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-20" />
            
            {/* Port Sudan Sea Line */}
            <path d="M420,150 Q460,120 480,90" fill="none" stroke="#FBB040" strokeWidth="3" className="opacity-60" />
            <text x="440" y="80" className="text-[10px] fill-zinc-500 font-bold">البحر الأحمر</text>
          </svg>

          {/* Interactive State Pins */}
          {MAP_STATES.map((state) => {
            const isSelected = selectedState.stateNameAr === state.stateNameAr;
            return (
              <button
                key={state.stateNameAr}
                onClick={() => setSelectedState(state)}
                style={{ left: `${state.coordinates.x}%`, top: `${state.coordinates.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none transition-all duration-300 z-10"
                id={`pin-${state.stateNameAr}`}
              >
                <div className="relative flex items-center justify-center">
                  <span className={`absolute inline-flex h-10 w-10 rounded-full opacity-35 animate-ping ${
                    isSelected ? 'bg-[#F7941E]' : 'bg-[#FBB040] group-hover:bg-[#F7941E]'
                  }`} />
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center shadow-md transition-all border ${
                    isSelected 
                      ? 'bg-[#F7941E] border-white text-white scale-125' 
                      : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-[#F7941E] group-hover:scale-110'
                  }`}>
                    <MapPin size={16} />
                  </div>
                  
                  {/* Tooltip Label */}
                  <span className={`absolute bottom-9 bg-[#1A1A1A] text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none font-bold ${
                    isSelected ? 'opacity-100 bg-[#F7941E]' : ''
                  }`}>
                    {state.stateNameAr}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Simplified legend */}
          <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg p-2 text-[11px] flex flex-col gap-1 shadow-sm">
            <div className="flex items-center gap-1.5 font-bold text-zinc-700 dark:text-zinc-300">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F7941E]" />
              ولايات الإنتاج المعتمدة
            </div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              الموانئ اللوجستية الرئيسيّة
            </div>
          </div>
        </div>

        {/* Selected State Details panel (Right/Bottom on Mobile) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedState.stateNameAr}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-900 shadow-inner"
              id="selected-state-card"
            >
              <div className="flex items-start justify-between border-b border-zinc-200/60 dark:border-zinc-800/60 pb-4 mb-4">
                <div>
                  <h4 className="text-xl font-bold text-[#1A1A1A] dark:text-white flex items-center gap-2">
                    <span className="inline-block w-2.5 h-6 bg-[#F7941E] rounded" />
                    {selectedState.stateNameAr}
                  </h4>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium font-mono mt-0.5">
                    {selectedState.stateNameEn}
                  </p>
                </div>
                <div className="p-2 bg-orange-50 dark:bg-orange-950/30 text-[#F7941E] rounded-xl text-xs font-bold">
                  ولاية زراعية نشطة
                </div>
              </div>

              {/* Volume Indicator */}
              <div className="mb-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-[#F7941E] flex items-center justify-center shrink-0">
                  <ArrowLeftRight size={18} />
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-400 font-bold">الطاقة الإنتاجية التقريبية</span>
                  <span className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-200">
                    {selectedState.productionVolumeAr}
                  </span>
                </div>
              </div>

              {/* Crops list inside this state */}
              <div>
                <span className="block text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-3 uppercase tracking-wider">
                  أبرز المحاصيل والمنتجات الزراعية:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedState.cropsAr.map((crop, index) => (
                    <div
                      key={crop}
                      className="flex items-center gap-1.5 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 px-3 py-1.5 rounded-xl shadow-xs transition-colors hover:border-[#F7941E]/40"
                    >
                      <Leaf size={12} className="text-[#F7941E]" />
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-200">{crop}</span>
                      <span className="text-[10px] text-zinc-400 font-mono">({selectedState.cropsEn[index]})</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <Info size={14} className="text-orange-400 shrink-0" />
                <span>البيانات معتمدة من الإحصاء الزراعي ومراجعة دورياً.</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

import { useRef } from "react";
import { MapPin, Phone, Users } from "lucide-react";
import { Lang } from "./i18n";
import ganesha from "@/assets/ganesha.png";

interface Props {
  lang: Lang;
  scale: number;
  opacity: number;
  p: number;
}

const range = (v: number, min: number, max: number) => Math.max(0, Math.min(1, (v - min) / (max - min)));
const ease = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const InvitationCard = ({ lang, scale, opacity, p }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Unroll Progress (Sync with user scroll)
  const unroll = ease(range(p, 0.72, 0.95));
  
  // Internal content timings
  const step1 = ease(range(p, 0.74, 0.80)); // Ganesha & Title
  const step2 = ease(range(p, 0.79, 0.87)); // Names (RED + Zoom)
  const step3 = ease(range(p, 0.85, 0.94)); // Details (Maroon)

  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-4 overflow-hidden z-[100] py-[10vh]"
      style={{ opacity, pointerEvents: opacity > 0.5 ? "auto" : "none" }}
    >
      {/* Outer Deep Royal Red Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(123,0,0,0.1)_0%,rgba(74,4,4,0.3)_100%)] pointer-events-none" />

      <div
        className="relative w-full max-w-[480px] h-full flex flex-col items-center"
        style={{ transform: `scale(${scale})`, transformStyle: "preserve-3d" }}
      >
        {/* Top Roller (Gold) */}
        <div 
          className="absolute top-0 z-50 w-[110%] h-[32px] rounded-full shadow-2xl flex items-center justify-center"
          style={{ 
            background: "linear-gradient(to bottom, #a67c00, #ffd700, #a67c00)",
            border: "2px solid #5d0000"
          }}
        >
          <div className="w-[95%] h-[4px] bg-[#5d0000]/30 rounded-full" />
        </div>

        {/* Scroll Body / Parchment */}
        <div 
          className="relative w-full overflow-hidden bg-[#fffdf5] shadow-2xl"
          style={{ 
            height: `${unroll * 100}%`,
            minHeight: unroll > 0.1 ? "40px" : "0",
            borderLeft: "8px solid #d4af37",
            borderRight: "8px solid #d4af37",
            backgroundImage: "url('https://www.transparenttextures.com/patterns/paper-fibers.png')",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4), inset 0 0 50px rgba(212,175,55,0.05)"
          }}
        >
          {/* Internal Content Wrapper */}
          <div className="absolute inset-0 flex flex-col items-center pt-10 pb-20 px-[10%] text-center overflow-y-auto no-scrollbar">
            
            {/* Step 1: Vinayaka (Ganesha) & Header Title */}
            <div 
              className="w-full flex flex-col items-center mb-10"
              style={{ opacity: step1, transform: `translateY(${lerp(15, 0, step1)}px)`, transition: "all 0.6s ease-out" }}
            >
              {/* Calligraphic Vinayaka (Ganesha) Image */}
              <div className="w-20 h-20 mb-4 drop-shadow-[0_0_8px_rgba(204,0,0,0.2)]">
                <img src={ganesha} alt="Vinayaka" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="text-[#3b0000] font-telugu text-[13px] md:text-base font-black mb-3 tracking-wide">
                శ్రీరస్తు! శుభమస్తు!! అవిఘ్నమస్తు!!!
              </div>
              <div className="bg-[#5d0000] text-[#fffdf5] font-telugu py-2.5 px-6 text-sm md:text-lg font-black rounded-sm border-2 border-[#d4af37] shadow-xl mb-6">
                పాల వారి వివాహ మహోత్సవ ఆహ్వాన శుభపత్రిక
              </div>
              <div className="text-[#3b0000] font-telugu text-[13px] md:text-base font-black leading-relaxed">
                కీ॥శే॥ పాల పుష్పమ్మ - కీ॥శే॥ ఉపేందర్ గార్ల దివ్య ఆశీస్సులతో...
              </div>
            </div>

            {/* Step 2: Couple Names (RED Highlight + Zoom) */}
            <div 
              className="w-full flex flex-col items-center gap-10 my-4"
              style={{ 
                opacity: step2, 
                transform: `scale(${lerp(0.9, 1.1, step2)})`,
                transition: "all 0.8s cubic-bezier(0.17, 0.84, 0.44, 1)"
              }}
            >
              <div className="space-y-3">
                <div className="text-[#3b0000]/60 font-telugu text-[11px] font-black">
                  పాల పద్మ - జయప్రకాష్ దంపతుల ప్రథమ పుత్రిక
                </div>
                <div 
                  className="font-telugu text-[8vw] md:text-6xl font-black tracking-wide leading-tight text-[#cc0000] drop-shadow-sm"
                  style={{ textShadow: `0 0 ${lerp(0, 15, step2)}px rgba(204,0,0,0.15)` }}
                >
                  సౌ॥ శ్రీ సౌమ్య
                </div>
              </div>

              <div className="flex items-center justify-center w-full gap-6">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
                <span className="font-script text-4xl text-[#a67c00] italic font-bold">weds</span>
                <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#d4af37] to-transparent" />
              </div>

              <div className="space-y-3">
                <div className="text-[#3b0000]/60 font-telugu text-[11px] font-black">
                  తవిడిశెట్టి రవీందర్ - నాగలక్ష్మి గార్ల ప్రథమ పుత్రుడు
                </div>
                <div 
                  className="font-telugu text-[8vw] md:text-6xl font-black tracking-wide leading-tight text-[#cc0000] drop-shadow-sm"
                  style={{ textShadow: `0 0 ${lerp(0, 15, step2)}px rgba(204,0,0,0.15)` }}
                >
                  చి॥ గిరీష్
                </div>
              </div>
            </div>

            {/* Step 3: Ceremony Details (Dark Maroon) */}
            <div 
              className="w-full mt-14 space-y-12"
              style={{ opacity: step3, transform: `translateY(${lerp(25, 0, step3)}px)`, transition: "all 0.7s ease-out" }}
            >
              <div 
                className="p-8 rounded-lg border-2 border-[#d4af37]/40 bg-[#5d0000]/5 shadow-inner"
                style={{ boxShadow: step3 > 0.5 ? "0 0 30px rgba(212,175,55,0.1)" : "none" }}
              >
                <div className="font-telugu text-[#3b0000] text-sm md:text-lg font-black mb-3">
                  📅 08-05-2026, శుక్రవారం
                </div>
                <div className="font-telugu text-[#3b0000] text-2xl md:text-3xl font-black mb-3">
                  ఉదయం గం|| 9:26 ని||లకు
                </div>
                <div className="font-telugu text-[#3b0000] text-[13px] md:text-base font-black italic">
                  ఉత్తరాషాఢ నక్షత్రయుక్త మిథున లగ్న సుముహూర్తమున
                </div>
              </div>

              <div className="space-y-4">
                <div className="font-telugu text-2xl text-[#3b0000] font-black border-b-2 border-[#d4af37] pb-2 inline-block">వేదిక</div>
                <div className="font-telugu text-lg md:text-xl font-black text-[#3b0000]">శ్రీ వేంకటేశ్వర కళ్యాణ మండపం</div>
                <div className="font-telugu text-sm md:text-base font-black opacity-90 leading-relaxed text-[#3b0000]">
                  కంఠాయపాలెం రోడ్, గ్రా: & మం; తొర్రూర్,<br/>జి: మహబూబాబాద్.
                </div>
              </div>

              <div className="pt-10 border-t-2 border-[#d4af37]/20 space-y-5">
                <div className="font-telugu text-[10px] uppercase tracking-[0.4em] text-[#a67c00] font-black">ఆహ్వానించువారు</div>
                <div className="font-telugu text-2xl font-black text-[#3b0000]">పాల పద్మ - జయప్రకాష్</div>
                <div className="font-telugu text-[13px] md:text-base font-black italic text-[#3b0000] opacity-80">విందు: వివాహానంతరం...</div>
                
                <div className="flex flex-col items-center gap-3 mt-6">
                  <div className="flex items-center gap-3 font-mono text-lg font-black text-[#a67c00] tracking-widest bg-white/50 px-6 py-2 rounded-full border border-[#d4af37]/30 shadow-sm">
                    <Phone className="h-4 w-4" />
                    <span>9652924316, 9640962477</span>
                  </div>
                  <div className="font-telugu text-[11px] font-black text-[#3b0000] opacity-60">
                    గొల్లపల్లె (చంద్రుగొండ), వెక్కొండ, వరంగల్.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Roller */}
        <div 
          className="relative z-50 w-[110%] h-[32px] rounded-full shadow-2xl flex items-center justify-center mt-[-16px]"
          style={{ 
            background: "linear-gradient(to bottom, #a67c00, #ffd700, #a67c00)",
            border: "2px solid #5d0000",
            transform: `translateY(${(1 - unroll) * -100}%)`,
            transition: "transform 0.1s linear"
          }}
        >
          <div className="w-[95%] h-[4px] bg-[#5d0000]/30 rounded-full" />
        </div>
      </div>
    </div>
  );
};
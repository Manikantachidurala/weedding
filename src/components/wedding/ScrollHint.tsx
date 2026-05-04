import { ChevronDown, Mouse } from "lucide-react";
import { Lang, t } from "./i18n";

interface Props {
  lang: Lang;
  visible: boolean;
}

export const ScrollHint = ({ lang, visible }: Props) => {
  if (!visible) return null;

  const ArrowStack = () => (
    <div className="flex flex-col items-center -space-y-4">
      <div className="text-[#d4af37] text-4xl animate-bounce opacity-20 drop-shadow-glow" style={{ animationDuration: '2s', animationDelay: '0s' }}>↓</div>
      <div className="text-[#d4af37] text-4xl animate-bounce opacity-50 drop-shadow-glow" style={{ animationDuration: '2s', animationDelay: '0.2s' }}>↓</div>
      <div className="text-[#d4af37] text-4xl animate-bounce drop-shadow-glow" style={{ animationDuration: '2s', animationDelay: '0.4s' }}>↓</div>
    </div>
  );

  return (
    <>
      {/* Left Side Arrows */}
      <div className="fixed left-6 bottom-[15%] z-[120] flex flex-col items-center gap-4 pointer-events-none animate-in fade-in slide-in-from-left-4 duration-1000">
        <ArrowStack />
        <p className="font-display text-[8px] tracking-[0.4em] text-[#d4af37]/40 [writing-mode:vertical-lr] uppercase">Scroll</p>
      </div>

      {/* Right Side Arrows */}
      <div className="fixed right-6 bottom-[15%] z-[120] flex flex-col items-center gap-4 pointer-events-none animate-in fade-in slide-in-from-right-4 duration-1000">
        <ArrowStack />
        <p className="font-display text-[8px] tracking-[0.4em] text-[#d4af37]/40 [writing-mode:vertical-lr] uppercase rotate-180">Scroll</p>
      </div>

      {/* Center Label (Only at the very start) */}
      <div className="fixed bottom-8 inset-x-0 z-[120] flex justify-center pointer-events-none">
        <div className="flex flex-col items-center animate-in fade-in duration-1000">
          <p className="font-telugu text-base text-[#d4af37]/60 glow-gold drop-shadow-lg font-bold">
            {t("scrollHint", lang)}
          </p>
        </div>
      </div>
    </>
  );
};

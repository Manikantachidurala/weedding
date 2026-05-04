import { useState, useRef, MouseEvent } from "react";
import { MapPin, Calendar, Clock, Sparkles, RotateCw } from "lucide-react";
import card from "@/assets/invitation-card.png";
import { Lang, t } from "./i18n";

interface Props {
  lang: Lang;
  scale: number;
  opacity: number;
}

export const InvitationCard = ({ lang, scale, opacity }: Props) => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, mx: 50, my: 50 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      x: (py - 0.5) * -14,
      y: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0, mx: 50, my: 50 });

  const addToCalendar = () => {
    // 08-05-2026 09:26 IST → UTC 03:56
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Somya weds Girish
DTSTART:20260508T035600Z
DTEND:20260508T070000Z
LOCATION:Sri Venkateswara Kalyana Mandapam, Torrur
DESCRIPTION:With your blessings — శుభముహూర్తం
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "somya-girish-wedding.ics"; a.click();
    URL.revokeObjectURL(url);
  };

  const openMap = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Sri+Venkateswara+Kalyana+Mandapam+Torrur",
      "_blank"
    );
  };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-4"
      style={{ opacity, pointerEvents: opacity > 0.5 ? "auto" : "none" }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative cursor-pointer"
        style={{
          transform: `scale(${scale}) perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.18s ease-out",
        }}
      >
        {/* Outer glow */}
        <div
          className="absolute -inset-8 rounded-2xl blur-2xl animate-glow-pulse"
          style={{
            background: "radial-gradient(circle, hsl(45 100% 70% / 0.6), transparent 70%)",
          }}
        />

        {/* Sparkle corner accents */}
        {[0, 1, 2, 3].map((i) => (
          <Sparkles
            key={i}
            className="absolute h-5 w-5 text-[hsl(var(--gold))] animate-shimmer"
            style={{
              top: i < 2 ? "-14px" : "auto",
              bottom: i >= 2 ? "-14px" : "auto",
              left: i % 2 === 0 ? "-14px" : "auto",
              right: i % 2 === 1 ? "-14px" : "auto",
              animationDelay: `${i * 0.4}s`,
              filter: "drop-shadow(0 0 8px hsl(45 100% 70%))",
            }}
          />
        ))}

        {/* Flip container */}
        <div
          className="relative w-[88vw] max-w-[460px] aspect-[9/16] rounded-md shadow-divine"
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: `rotateY(${flipped ? 180 : 0}deg)`,
          }}
          onClick={() => setFlipped((f) => !f)}
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 rounded-md overflow-hidden"
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <img src={card} alt="Wedding Invitation" className="absolute inset-0 h-full w-full object-cover" />

            {/* Mouse-following golden shimmer */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-overlay"
              style={{
                background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, hsl(45 100% 75% / 0.55), transparent 45%)`,
              }}
            />

            {/* Card text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[14%] pt-[18%] pb-[16%]">
              <div className="text-[hsl(var(--maroon-deep))]/80 font-display text-[10px] md:text-xs tracking-[0.4em]">
                {t("invocation", lang)}
              </div>

              <div className="mt-[5%] font-telugu text-[hsl(var(--maroon-deep))] text-xl md:text-2xl">
                {t("brideLabel", lang)}
              </div>
              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-2xl md:text-4xl font-bold mt-1">
                సౌ॥ సోమ్య
              </div>

              <div className="my-[4%] flex items-center gap-3 text-[hsl(var(--gold))]">
                <span className="h-px w-10 bg-current" />
                <span className="font-script text-2xl md:text-3xl">&amp;</span>
                <span className="h-px w-10 bg-current" />
              </div>

              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-xl md:text-2xl">
                {t("groomLabel", lang)}
              </div>
              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-2xl md:text-4xl font-bold mt-1">
                చి॥ శ్రీ గిరీష్
              </div>

              <div className="mt-[6%] space-y-1 text-[hsl(var(--maroon-deep))]">
                <div className="font-display text-[10px] md:text-xs tracking-[0.25em]">
                  {t("date", lang)}
                </div>
                <div className="font-telugu text-base md:text-xl font-semibold">
                  08-05-2026 · ఉదయం 9:26
                </div>
                <div className="font-telugu text-xs md:text-sm mt-1 leading-snug px-2">
                  శ్రీ వేంకటేశ్వర కళ్యాణ మండపం, తొర్రూర్
                </div>
              </div>

              <div className="absolute bottom-[6%] inset-x-0 flex items-center justify-center gap-1.5 text-[hsl(var(--maroon-deep))]/60">
                <RotateCw className="h-3 w-3" />
                <span className="font-display text-[9px] tracking-[0.3em]">TAP TO FLIP</span>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-md overflow-hidden bg-gradient-to-br from-[hsl(var(--maroon-deep))] to-[hsl(0_70%_18%)] border-2 border-[hsl(var(--gold))]/60"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* decorative border */}
            <div className="absolute inset-3 border border-[hsl(var(--gold))]/40 rounded-sm" />
            <div className="absolute inset-5 border border-[hsl(var(--gold))]/20 rounded-sm" />

            <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-center text-[hsl(var(--cream))]">
              <div className="font-script text-4xl md:text-5xl gradient-text-gold glow-gold mb-1">
                Save the Date
              </div>
              <div className="font-telugu text-xl md:text-2xl text-[hsl(var(--gold))]/90 mb-8">
                శుభముహూర్తం
              </div>

              <div className="w-full space-y-5 max-w-xs">
                <button
                  onClick={(e) => { e.stopPropagation(); addToCalendar(); }}
                  className="w-full flex items-center gap-3 p-3 rounded-md bg-[hsl(var(--gold))]/10 border border-[hsl(var(--gold))]/40 hover:bg-[hsl(var(--gold))]/20 transition-colors group"
                >
                  <Calendar className="h-5 w-5 text-[hsl(var(--gold))] group-hover:scale-110 transition-transform" />
                  <div className="text-left flex-1">
                    <div className="font-display text-[10px] tracking-[0.3em] text-[hsl(var(--gold))]/80">DATE</div>
                    <div className="font-telugu text-base">08 మే 2026 · శుక్రవారం</div>
                  </div>
                </button>

                <div className="flex items-center gap-3 p-3 rounded-md bg-[hsl(var(--gold))]/10 border border-[hsl(var(--gold))]/40">
                  <Clock className="h-5 w-5 text-[hsl(var(--gold))]" />
                  <div className="text-left flex-1">
                    <div className="font-display text-[10px] tracking-[0.3em] text-[hsl(var(--gold))]/80">MUHURTAM</div>
                    <div className="font-telugu text-base">ఉదయం 9:26</div>
                  </div>
                </div>

                <button
                  onClick={(e) => { e.stopPropagation(); openMap(); }}
                  className="w-full flex items-center gap-3 p-3 rounded-md bg-[hsl(var(--gold))]/10 border border-[hsl(var(--gold))]/40 hover:bg-[hsl(var(--gold))]/20 transition-colors group"
                >
                  <MapPin className="h-5 w-5 text-[hsl(var(--gold))] group-hover:scale-110 transition-transform" />
                  <div className="text-left flex-1">
                    <div className="font-display text-[10px] tracking-[0.3em] text-[hsl(var(--gold))]/80">VENUE</div>
                    <div className="font-telugu text-sm leading-tight">శ్రీ వేంకటేశ్వర కళ్యాణ మండపం, తొర్రూర్</div>
                  </div>
                </button>
              </div>

              <div className="mt-8 font-script text-base md:text-lg text-[hsl(var(--cream))]/80">
                With your blessings 💐
              </div>

              <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 text-[hsl(var(--cream))]/50">
                <RotateCw className="h-3 w-3" />
                <span className="font-display text-[9px] tracking-[0.3em]">TAP TO FLIP BACK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

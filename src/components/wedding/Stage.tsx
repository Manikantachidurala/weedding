import templeDoors from "@/assets/temple-doors.png";
import mandapam from "@/assets/mandapam.jpg";
import card from "@/assets/invitation-card.png";
import groom from "@/assets/groom.png";
import bride from "@/assets/bride.png";
import { ease, lerp, range, useScrollProgress } from "./useScroll";
import { Lang, t } from "./i18n";

interface Props {
  lang: Lang;
}

export const Stage = ({ lang }: Props) => {
  const p = useScrollProgress();

  // Stage timings (with slight overlaps for seamless feel)
  const door = ease(range(p, 0.0, 0.22));      // door opens 0..1
  const bgWarm = ease(range(p, 0.05, 0.3));    // dark -> warm
  const couple = ease(range(p, 0.22, 0.48));   // entry
  const meet = ease(range(p, 0.45, 0.7));      // come to center
  const mandapamFade = ease(range(p, 0.42, 0.6));
  const mantraIn = ease(range(p, 0.55, 0.72));
  const cardIn = ease(range(p, 0.72, 0.95));

  // Door split — translateX percentage of own width
  const doorTx = door * 60; // 0 -> 60%
  const doorScale = lerp(1, 1.12, door);

  // Couple positions — start far off-screen edges, move to center
  const groomX = lerp(-55, -8, couple) + lerp(0, 8, meet); // vw
  const brideX = lerp(55, 8, couple) + lerp(0, -8, meet);  // vw
  const coupleOpacity = couple;
  const coupleFadeOut = 1 - ease(range(p, 0.78, 0.95));

  // Card
  const cardScale = lerp(0.7, 1, cardIn);
  const cardOpacity = cardIn;

  return (
    <div className="fixed inset-0 z-10 overflow-hidden">
      {/* BG: dark temple -> warm gradient */}
      <div
        className="absolute inset-0 transition-none"
        style={{
          background: `radial-gradient(ellipse at center,
            hsl(42 80% ${lerp(8, 35, bgWarm)}% / ${lerp(0.4, 0.85, bgWarm)}),
            hsl(0 70% ${lerp(4, 10, bgWarm)}%) 75%)`,
        }}
      />

      {/* Mandapam back layer (fades in stage 3) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${mandapam})`,
          opacity: mandapamFade * 0.85,
          transform: `scale(${lerp(1.15, 1, mandapamFade)})`,
          filter: `blur(${lerp(8, 0, mandapamFade)}px) brightness(${lerp(0.5, 0.9, mandapamFade)})`,
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, hsl(30 25% 4% / 0.85) 100%)" }} />

      {/* DOOR — splits open then fades */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          opacity: 1 - ease(range(p, 0.18, 0.32)),
          transform: `scale(${doorScale})`,
        }}
      >
        <div className="relative h-full max-h-[100vh] aspect-[9/16] flex">
          {/* Left half */}
          <div
            className="relative h-full w-1/2 overflow-hidden"
            style={{ transform: `translateX(-${doorTx}%)`, transformOrigin: "right center" }}
          >
            <img
              src={templeDoors}
              alt=""
              className="absolute inset-0 h-full w-[200%] object-cover"
              style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.7))" }}
            />
          </div>
          {/* Right half */}
          <div
            className="relative h-full w-1/2 overflow-hidden"
            style={{ transform: `translateX(${doorTx}%)`, transformOrigin: "left center" }}
          >
            <img
              src={templeDoors}
              alt=""
              className="absolute inset-0 h-full w-[200%] -translate-x-1/2 object-cover"
              style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.7))" }}
            />
          </div>
          {/* Light beam between doors */}
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: `${lerp(2, 60, door)}vw`,
              background: "radial-gradient(ellipse at center, hsl(45 100% 80% / 0.9), transparent 70%)",
              opacity: lerp(0.6, 1, door),
              filter: `blur(${lerp(4, 20, door)}px)`,
            }}
          />
        </div>
      </div>

      {/* COUPLE */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none"
        style={{ opacity: coupleOpacity * coupleFadeOut }}
      >
        {/* Groom */}
        <img
          src={groom}
          alt="Groom"
          className="absolute bottom-[2vh] h-[78vh] max-h-[720px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(calc(-50% + ${groomX}vw))`,
            filter: `drop-shadow(0 20px 40px rgba(0,0,0,0.6)) drop-shadow(0 0 ${lerp(0, 40, meet)}px hsl(45 100% 70% / 0.6))`,
          }}
        />
        {/* Bride */}
        <img
          src={bride}
          alt="Bride"
          className="absolute bottom-[2vh] h-[78vh] max-h-[720px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(calc(-50% + ${brideX}vw))`,
            filter: `drop-shadow(0 20px 40px rgba(0,0,0,0.6)) drop-shadow(0 0 ${lerp(0, 40, meet)}px hsl(45 100% 70% / 0.6))`,
          }}
        />
      </div>

      {/* DIVINE GLOW behind couple at meeting */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "70vmin",
          height: "70vmin",
          opacity: meet * 0.9 * coupleFadeOut,
          background: "radial-gradient(circle, hsl(45 100% 75% / 0.55), transparent 65%)",
          filter: "blur(20px)",
        }}
      />

      {/* MANTRA TEXT — center */}
      <div
        className="absolute inset-x-0 top-[14vh] flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        style={{
          opacity: mantraIn * (1 - ease(range(p, 0.78, 0.9))),
          transform: `translateY(${lerp(20, 0, mantraIn)}px)`,
        }}
      >
        <p className="font-telugu text-5xl md:text-7xl gradient-text-gold glow-gold">
          శుభముహూర్తం
        </p>
        <p className="font-display mt-3 text-lg md:text-2xl tracking-[0.3em] text-[hsl(var(--cream))]/80">
          AUSPICIOUS WEDDING MOMENT
        </p>
      </div>

      {/* INVITATION CARD */}
      <div
        className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none"
        style={{ opacity: cardOpacity }}
      >
        <div
          className="relative animate-glow-pulse"
          style={{
            transform: `scale(${cardScale})`,
            transformOrigin: "center",
          }}
        >
          <div className="relative w-[88vw] max-w-[460px] aspect-[9/16] rounded-md overflow-hidden shadow-divine">
            <img src={card} alt="Wedding Invitation" className="absolute inset-0 h-full w-full object-cover" />
            {/* Card text overlay — centered within the inner cream area */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[14%] pt-[18%] pb-[18%]">
              <div className="text-[hsl(var(--maroon-deep))]/80 font-display text-[10px] md:text-xs tracking-[0.4em]">
                {t("invocation", lang)}
              </div>

              <div className="mt-[6%] font-telugu text-[hsl(var(--maroon-deep))] text-2xl md:text-3xl">
                {t("brideLabel", lang)}
              </div>
              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-3xl md:text-5xl font-bold mt-1">
                సౌ॥ సోమ్య
              </div>

              <div className="my-[5%] flex items-center gap-3 text-[hsl(var(--gold))]">
                <span className="h-px w-10 bg-current" />
                <span className="font-script text-2xl md:text-3xl">&</span>
                <span className="h-px w-10 bg-current" />
              </div>

              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-2xl md:text-3xl">
                {t("groomLabel", lang)}
              </div>
              <div className="font-telugu text-[hsl(var(--maroon-deep))] text-3xl md:text-5xl font-bold mt-1">
                చి॥ శ్రీ గిరీష్
              </div>

              <div className="mt-[7%] space-y-1 text-[hsl(var(--maroon-deep))]">
                <div className="font-display text-xs md:text-sm tracking-[0.25em]">
                  {t("date", lang)}
                </div>
                <div className="font-telugu text-lg md:text-2xl font-semibold">
                  08-05-2026 · ఉదయం 9:26
                </div>
                <div className="font-telugu text-sm md:text-base mt-2 leading-snug px-2">
                  శ్రీ వేంకటేశ్వర కళ్యాణ మండపం, తొర్రూర్
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import templeDoors from "@/assets/temple-doors.png";
import mandapam from "@/assets/mandapam.jpg";
import groom from "@/assets/groom.png";
import bride from "@/assets/bride.png";
import couple from "@/assets/couple.png";
import { ease, lerp, range, useScrollProgress } from "./useScroll";
import { Lang, t } from "./i18n";
import { InvitationCard } from "./InvitationCard";
import ganesha from "@/assets/ganesha.png";

interface Props {
  lang: Lang;
}

export const Stage = ({ lang }: Props) => {
  const p = useScrollProgress();

  // Stage timings (Shifted earlier to start immediately)
  const bgWarm = ease(range(p, 0.0, 0.25));
  const couplePhase = ease(range(p, 0.0, 0.35));   // entry starts at 0
  const meetPhase = ease(range(p, 0.3, 0.5));      // crossfade starts earlier
  const mandapamFade = ease(range(p, 0.3, 0.5));
  const mantraIn = ease(range(p, 0.45, 0.65));
  const cardIn = ease(range(p, 0.65, 0.95));

  // Couple entry positions (closer together)
  const groomX = lerp(-40, -5, couplePhase) + lerp(0, 3, meetPhase);
  const brideX = lerp(40, 5, couplePhase) + lerp(0, -3, meetPhase);

  // Crossfade between separate figures and the combined couple png
  const separateOpacity = (1 - meetPhase) * couplePhase;
  const combinedOpacity = meetPhase * (1 - ease(range(p, 0.78, 0.92)));
  const coupleScale = lerp(1, 1.1, meetPhase);

  return (
    <div className="fixed inset-0 z-10 overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center,
            hsl(42 80% ${lerp(8, 35, bgWarm)}% / ${lerp(0.4, 0.85, bgWarm)}),
            hsl(0 70% ${lerp(4, 10, bgWarm)}%) 75%)`,
        }}
      />

      {/* Mandapam */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${mandapam})`,
          opacity: mandapamFade * 0.85,
          transform: `scale(${lerp(1.15, 1, mandapamFade)})`,
          filter: `blur(${lerp(8, 0, mandapamFade)}px) brightness(${lerp(0.5, 0.9, mandapamFade)})`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, hsl(30 25% 4% / 0.85) 100%)" }}
      />

      {/* SEPARATE figures (entry starts immediately) */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none"
        style={{ opacity: separateOpacity }}
      >
        <img
          src={groom}
          alt="Groom"
          className="absolute bottom-[2vh] h-[72vh] max-h-[680px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(calc(-50% + ${groomX}vw))`,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
          }}
        />
        <img
          src={bride}
          alt="Bride"
          className="absolute bottom-[2vh] h-[72vh] max-h-[680px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(calc(-50% + ${brideX}vw))`,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
          }}
        />
      </div>

      {/* COMBINED couple */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none"
        style={{ opacity: combinedOpacity }}
      >
        <img
          src={couple}
          alt="Sri Soumya and Girish"
          className="absolute bottom-[2vh] h-[76vh] max-h-[720px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(-50%) scale(${coupleScale})`,
            transformOrigin: "bottom center",
            filter: `drop-shadow(0 25px 50px rgba(0,0,0,0.7)) drop-shadow(0 0 ${lerp(0, 60, meetPhase)}px hsl(45 100% 70% / 0.7))`,
          }}
        />
      </div>

      {/* Divine glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "75vmin",
          height: "75vmin",
          opacity: meetPhase * 0.9 * (1 - ease(range(p, 0.78, 0.92))),
          background: "radial-gradient(circle, hsl(45 100% 75% / 0.55), transparent 65%)",
          filter: "blur(20px)",
        }}
      />

      {/* MANTRA & VINAYAKA (Starts immediately at top) */}
      <div
        className="absolute inset-x-0 top-[5vh] flex flex-col items-center text-center px-6 pointer-events-none"
        style={{
          opacity: (1 - ease(range(p, 0.45, 0.6))),
          transform: `translateY(${lerp(0, -20, p)}px)`,
        }}
      >
        {/* Red Vinayaka Image at the top of the scroll story */}
        <div className="w-20 h-20 mb-6 filter drop-shadow-[0_0_10px_rgba(204,0,0,0.3)]">
          <img src={ganesha} alt="Vinayaka" className="w-full h-full object-contain mix-blend-multiply" />
        </div>

        <p className="font-telugu text-4xl md:text-6xl gradient-text-gold glow-gold mb-4" style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.9))" }}>
          శుభముహూర్తం
        </p>
        <p className="font-telugu text-base md:text-xl tracking-[0.1em] text-[hsl(var(--cream))]/80" style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.8))" }}>
          ఉత్తరాషాఢ నక్షత్రయుక్త మిథున లగ్న సుముహూర్తం
        </p>
      </div>

      {/* INTERACTIVE INVITATION CARD */}
      <InvitationCard
        lang={lang}
        scale={lerp(0.7, 1, cardIn)}
        opacity={cardIn}
        p={p}
      />
    </div>
  );
};

import templeDoors from "@/assets/temple-doors.png";
import mandapam from "@/assets/mandapam.jpg";
import groom from "@/assets/groom.png";
import bride from "@/assets/bride.png";
import couple from "@/assets/couple.png";
import { ease, lerp, range, useScrollProgress } from "./useScroll";
import { Lang, t } from "./i18n";
import { InvitationCard } from "./InvitationCard";

interface Props {
  lang: Lang;
}

export const Stage = ({ lang }: Props) => {
  const p = useScrollProgress();

  // Stage timings
  const door = ease(range(p, 0.0, 0.22));
  const bgWarm = ease(range(p, 0.05, 0.3));
  const couplePhase = ease(range(p, 0.22, 0.45));   // entry from sides
  const meetPhase = ease(range(p, 0.42, 0.6));      // crossfade individuals -> combined
  const mandapamFade = ease(range(p, 0.42, 0.6));
  const mantraIn = ease(range(p, 0.55, 0.72));
  const cardIn = ease(range(p, 0.72, 0.95));

  // Couple entry positions
  const groomX = lerp(-55, -10, couplePhase) + lerp(0, 6, meetPhase);
  const brideX = lerp(55, 10, couplePhase) + lerp(0, -6, meetPhase);

  // Crossfade between separate figures and the combined couple png
  const separateOpacity = (1 - meetPhase) * couplePhase;
  const combinedOpacity = meetPhase * (1 - ease(range(p, 0.78, 0.92)));
  const coupleScale = lerp(0.92, 1, meetPhase);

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

      {/* DOOR */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          opacity: 1 - ease(range(p, 0.18, 0.32)),
          transform: `scale(${lerp(1, 1.12, door)})`,
        }}
      >
        <div className="relative h-full max-h-[100vh] aspect-[9/16] flex">
          <div
            className="relative h-full w-1/2 overflow-hidden"
            style={{ transform: `translateX(-${door * 60}%)`, transformOrigin: "right center" }}
          >
            <img src={templeDoors} alt="" className="absolute inset-0 h-full w-[200%] object-cover"
              style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.7))" }} />
          </div>
          <div
            className="relative h-full w-1/2 overflow-hidden"
            style={{ transform: `translateX(${door * 60}%)`, transformOrigin: "left center" }}
          >
            <img src={templeDoors} alt="" className="absolute inset-0 h-full w-[200%] -translate-x-1/2 object-cover"
              style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.7))" }} />
          </div>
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

      {/* SEPARATE figures (entry) */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none"
        style={{ opacity: separateOpacity }}
      >
        <img
          src={groom}
          alt="Groom"
          className="absolute bottom-[2vh] h-[78vh] max-h-[720px] w-auto object-contain"
          style={{
            left: "50%",
            transform: `translateX(calc(-50% + ${groomX}vw))`,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
          }}
        />
        <img
          src={bride}
          alt="Bride"
          className="absolute bottom-[2vh] h-[78vh] max-h-[720px] w-auto object-contain"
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
          alt="Somya and Girish"
          className="absolute bottom-[2vh] h-[82vh] max-h-[760px] w-auto object-contain"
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

      {/* MANTRA */}
      <div
        className="absolute inset-x-0 top-[10vh] flex flex-col items-center text-center px-6 pointer-events-none"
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

      {/* INTERACTIVE INVITATION CARD */}
      <InvitationCard
        lang={lang}
        scale={lerp(0.7, 1, cardIn)}
        opacity={cardIn}
      />
    </div>
  );
};

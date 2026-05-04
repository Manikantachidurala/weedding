import petalRed from "@/assets/petal.png";
import petalGold from "@/assets/petal-gold.png";

const PETALS = Array.from({ length: 28 }, (_, i) => i);

export const PetalRain = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {PETALS.map((i) => {
        const isGold = i % 3 === 0;
        const left = (i * 37) % 100;
        const delay = (i * 0.7) % 12;
        const duration = 9 + ((i * 1.3) % 8);
        const size = 18 + ((i * 7) % 22);
        const drift = ((i % 2 === 0 ? 1 : -1) * (40 + (i * 11) % 80)) + "px";
        return (
          <img
            key={i}
            src={isGold ? petalGold : petalRed}
            alt=""
            aria-hidden="true"
            className="absolute opacity-80"
            style={{
              left: `${left}%`,
              top: 0,
              width: `${size}px`,
              height: `${size}px`,
              // @ts-ignore custom prop
              "--drift": drift,
              animation: `petal-fall ${duration}s linear ${delay}s infinite`,
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
            }}
          />
        );
      })}
    </div>
  );
};

export const Particles = () => {
  const dots = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {dots.map((i) => {
        const left = (i * 53) % 100;
        const top = (i * 41) % 100;
        const delay = (i * 0.4) % 6;
        const size = 2 + ((i * 3) % 6);
        return (
          <div
            key={i}
            className="absolute rounded-full animate-float-particle"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: "radial-gradient(circle, hsl(45 100% 75% / 0.9), transparent 70%)",
              animationDelay: `${delay}s`,
              boxShadow: "0 0 12px hsl(45 100% 70% / 0.8)",
            }}
          />
        );
      })}
    </div>
  );
};

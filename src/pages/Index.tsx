import { useEffect, useRef, useState } from "react";
import { Music, Music2, Languages, Share2, Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Stage } from "@/components/wedding/Stage";
import { PetalRain, Particles } from "@/components/wedding/Atmosphere";
import { useScrollProgress } from "@/components/wedding/useScroll";
import { Lang, t } from "@/components/wedding/i18n";

const Index = () => {
  const [started, setStarted] = useState(false);
  const [lang, setLang] = useState<Lang>("te");
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const p = useScrollProgress();

  // 4 viewport-heights of scroll = ~3-4 scrolls total
  const SCROLL_VH = 4;

  useEffect(() => {
    if (started) {
      // Soft scroll cue
      window.scrollTo({ top: 1, behavior: "smooth" });
    }
  }, [started]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (muted) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
    setMuted(!muted);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const text = "Somya weds Girish · 08-05-2026 · శుభముహూర్తం";
    if (navigator.share) {
      try { await navigator.share({ title: "Wedding Invitation", text, url }); }
      catch { /* canceled */ }
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      toast.success("Link copied to clipboard");
    }
  };

  const handleDownload = () => {
    window.print();
    toast.message("Use 'Save as PDF' in the print dialog");
  };

  const showFinalActions = p > 0.82;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Hidden ambient audio (royalty-free temple-bell ambience placeholder; user can swap) */}
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/download/audio/2022/10/18/audio_8e3b2e0a4a.mp3?filename=indian-temple-bells-loop-127138.mp3"
      />

      {/* Persistent atmosphere */}
      <Particles />
      <PetalRain />

      {/* Stage (fixed, scroll-driven) */}
      <Stage lang={lang} />

      {/* Scroll spacer — defines total scroll length */}
      <div style={{ height: `${SCROLL_VH * 100}vh` }} aria-hidden="true" />

      {/* HEADER controls */}
      <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 pointer-events-none">
        <div className="font-script text-2xl md:text-3xl gradient-text-gold pointer-events-auto">
          S &amp; G
        </div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLang(lang === "te" ? "en" : "te")}
            className="border-[hsl(var(--gold))]/40 bg-background/40 backdrop-blur-md text-[hsl(var(--cream))] hover:bg-[hsl(var(--gold))]/20"
          >
            <Languages className="h-4 w-4 mr-1.5" />
            {lang === "te" ? "EN" : "తె"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleMusic}
            aria-label="Toggle music"
            className="border-[hsl(var(--gold))]/40 bg-background/40 backdrop-blur-md text-[hsl(var(--cream))] hover:bg-[hsl(var(--gold))]/20"
          >
            {muted ? <Music2 className="h-4 w-4" /> : <Music className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Intro overlay — Enter the Story */}
      {!started && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[hsl(var(--background))]/80 backdrop-blur-sm animate-shimmer">
          <div className="text-center px-6 max-w-2xl">
            <div className="font-display text-xs md:text-sm tracking-[0.5em] text-[hsl(var(--gold))]/80 mb-4">
              ॐ · శుభం · ॐ
            </div>
            <h1 className="font-telugu text-5xl md:text-7xl gradient-text-gold glow-gold mb-3">
              సోమ్య &amp; గిరీష్
            </h1>
            <p className="font-script text-3xl md:text-5xl text-[hsl(var(--cream))]/90 mb-8">
              Somya &amp; Girish
            </p>
            <p className="font-display text-sm md:text-base tracking-[0.25em] text-[hsl(var(--cream))]/70 mb-10">
              08 · 05 · 2026
            </p>
            <Button
              size="lg"
              onClick={() => setStarted(true)}
              className="bg-gradient-to-b from-[hsl(45_100%_70%)] to-[hsl(42_78%_50%)] text-[hsl(var(--maroon-deep))] hover:opacity-90 font-display tracking-[0.2em] px-8 py-6 shadow-gold border border-[hsl(var(--gold))]"
            >
              {t("enter", lang)}
            </Button>
            <div className="mt-12 flex flex-col items-center gap-2 text-[hsl(var(--cream))]/60">
              <ChevronDown className="h-5 w-5 animate-bounce" />
              <p className="font-display text-[10px] tracking-[0.4em]">{t("scrollHint", lang)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Scroll hint while exploring */}
      {started && p < 0.05 && (
        <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-1 text-[hsl(var(--cream))]/70">
            <ChevronDown className="h-5 w-5 animate-bounce" />
            <p className="font-display text-[10px] tracking-[0.4em]">SCROLL</p>
          </div>
        </div>
      )}

      {/* Final actions */}
      {showFinalActions && (
        <div className="fixed bottom-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
          <div className="pointer-events-auto flex gap-3 bg-background/60 backdrop-blur-md border border-[hsl(var(--gold))]/40 rounded-full px-3 py-2 shadow-gold">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-[hsl(var(--cream))] hover:bg-[hsl(var(--gold))]/20 rounded-full"
            >
              <Share2 className="h-4 w-4 mr-2" />
              {t("share", lang)}
            </Button>
            <div className="w-px bg-[hsl(var(--gold))]/30" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-[hsl(var(--cream))] hover:bg-[hsl(var(--gold))]/20 rounded-full"
            >
              <Download className="h-4 w-4 mr-2" />
              {t("download", lang)}
            </Button>
          </div>
        </div>
      )}

      {/* Closing blessing line */}
      {p > 0.92 && (
        <div className="fixed top-[8vh] inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
          <p className="font-script text-xl md:text-2xl text-[hsl(var(--gold))]/90 text-center max-w-md">
            {t("blessings", lang)}
          </p>
        </div>
      )}

      {/* Progress bar */}
      <div className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--accent))]"
        style={{ width: `${p * 100}%` }} />
    </main>
  );
};

export default Index;

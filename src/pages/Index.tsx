import { useEffect, useState } from "react";
import { Music, Music2, Languages, Share2, Download, ChevronDown, Volume2, VolumeX, Mouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Stage } from "@/components/wedding/Stage";
import { PetalRain, Particles } from "@/components/wedding/Atmosphere";
import { ScrollHint } from "@/components/wedding/ScrollHint";
import { useScrollProgress } from "@/components/wedding/useScroll";
import { Lang, t } from "@/components/wedding/i18n";
import { startAmbience, stopAmbience } from "@/components/wedding/ambience";
import ganesha from "@/assets/ganesha.png";

const Index = () => {
  const [started, setStarted] = useState(false);
  const [lang, setLang] = useState<Lang>("te");
  const [muted, setMuted] = useState(false);
  const p = useScrollProgress();

  // 4 viewport-heights of scroll = ~3-4 scrolls total
  const SCROLL_VH = 4;

  useEffect(() => {
    if (started) {
      window.scrollTo({ top: 1, behavior: "smooth" });
    }
    return () => stopAmbience();
  }, [started]);

  const toggleMusic = () => {
    if (muted) {
      startAmbience();
      setMuted(false);
    } else {
      stopAmbience();
      setMuted(true);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    const text = "Sri Sri Soumya weds Girish · 08-05-2026 · శుభముహూర్తం";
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
      {/* Procedural ambient sound is handled in src/components/wedding/ambience.ts */}
      {/* Persistent atmosphere */}
      <Particles />
      <PetalRain />

      {/* Stage (fixed, scroll-driven) */}
      <Stage lang={lang} />

      {/* Scroll spacer — defines total scroll length */}
      <div style={{ height: `${SCROLL_VH * 100}vh` }} aria-hidden="true" />

      {/* Header removed as per user request */}

      {/* Simple Start Screen (No doors) */}
      {!started && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#4a0404] to-[#7b0000] overflow-hidden">
          {/* Decorative Borders */}
          <div className="absolute inset-6 border-2 border-[#d4af37]/30 rounded-sm pointer-events-none" />
          
          <div className="relative z-30 flex flex-col items-center text-center px-6">
            {/* Calligraphic Vinayaka (Ganesha) Image */}
            <div className="w-32 h-32 mb-8 filter drop-shadow-[0_0_15px_rgba(204,0,0,0.4)]">
              <img src={ganesha} alt="Vinayaka" className="w-full h-full object-contain mix-blend-multiply" />
            </div>

            <h1 className="font-telugu text-5xl md:text-7xl text-[#d4af37] font-black mb-16 tracking-wider drop-shadow-lg glow-gold">
              పాల వారి పెళ్లి పిలుపు
            </h1>

            <Button
              size="lg"
              onClick={() => setStarted(true)}
              className="bg-gradient-to-b from-[#f9e1a1] to-[#d4af37] text-[#4a0404] hover:scale-110 transition-all duration-300 font-display tracking-[0.3em] px-16 py-10 text-xl rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-2 border-[#d4af37] mb-12"
            >
              OPEN INVITATION
            </Button>

            {/* Hint for landing page - Left & Right */}
            <div className="absolute left-10 bottom-[10%] flex flex-col items-center -space-y-4 animate-in fade-in slide-in-from-left-4 duration-1000 delay-700 opacity-40">
              <div className="text-[#d4af37] text-3xl animate-bounce" style={{ animationDelay: '0s' }}>↓</div>
              <div className="text-[#d4af37] text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}>↓</div>
            </div>
            <div className="absolute right-10 bottom-[10%] flex flex-col items-center -space-y-4 animate-in fade-in slide-in-from-right-4 duration-1000 delay-700 opacity-40">
              <div className="text-[#d4af37] text-3xl animate-bounce" style={{ animationDelay: '0s' }}>↓</div>
              <div className="text-[#d4af37] text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}>↓</div>
            </div>
          </div>
        </div>
      )}

      {/* Background Music (YouTube Player) */}
      {started && (
        <div className="fixed bottom-4 right-4 z-[110]">
          {!muted && (
            <iframe
              width="1"
              height="1"
              src="https://www.youtube.com/embed/W-MVs_GZyLM?autoplay=1&start=10&loop=1&playlist=W-MVs_GZyLM"
              title="Background Music"
              allow="autoplay; encrypted-media"
              className="hidden"
            />
          )}
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full bg-black/40 backdrop-blur-md border-[#d4af37]/50 text-[#d4af37] w-12 h-12 shadow-xl hover:bg-black/60 transition-all"
            onClick={() => setMuted(!muted)}
          >
            {muted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6 animate-pulse" />}
          </Button>
        </div>
      )}

      {/* Enhanced Scroll Hint - Persistent until the end of the unroll */}
      <ScrollHint lang={lang} visible={started && p < 0.9} />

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


      {/* Progress bar */}
      <div className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--accent))]"
        style={{ width: `${p * 100}%` }} />
    </main>
  );
};

export default Index;

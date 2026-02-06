import { useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const FRAME_COUNT = 72;
const FRAME_RATE = 24;
const FRAME_PREFIX = "/ezgif-frame-";
const FRAME_EXTENSION = ".jpg";
const FRAME_PAD = 3;

const formatFrame = (index) => String(index).padStart(FRAME_PAD, "0");

export default function Hero({ onJoinClick, onWatchClick }) {
  const [subs, setSubs] = useState(120340);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const loadedFrames = useRef(new Set());
  const rafRef = useRef(null);

  const frames = useMemo(
    () =>
      Array.from({ length: FRAME_COUNT }, (_, idx) => {
        const frameNumber = formatFrame(idx + 1);
        return `${FRAME_PREFIX}${frameNumber}${FRAME_EXTENSION}`;
      }),
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setSubs((prev) => prev + Math.floor(Math.random() * 6));
    }, 750);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleVisibility = () => setIsPaused(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const preloadInitial = frames.slice(0, 6);
    preloadInitial.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedFrames.current.add(src);
        setIsLoaded(true);
      };
    });

    frames.slice(6).forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => loadedFrames.current.add(src);
    });
  }, [frames]);

  useEffect(() => {
    let lastTime = 0;
    const frameDuration = 1000 / FRAME_RATE;

    const tick = (time) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;

      if (!isPaused && delta >= frameDuration) {
        setCurrentFrame((prev) => (prev >= FRAME_COUNT ? 1 : prev + 1));
        lastTime = time;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused]);

  const currentSrc = frames[currentFrame - 1];
  const fallbackSrc = frames[0];

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-24 pt-20">
      <div className="absolute inset-0">
        <img
          src={isLoaded ? currentSrc : fallbackSrc}
          alt="Cyber animation"
          className="h-full w-full object-cover opacity-60 transition-opacity duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/70 to-black" />
      </div>

      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/30 blur-[120px]" />
      <div className="absolute right-6 top-16 h-24 w-24 rounded-full bg-yellow-500/30 blur-[60px]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-black/60 px-4 py-2 text-xs font-semibold text-accent">
          <Sparkles size={14} className="animate-pulse" />
          Cyber Creator • Shorts Only
        </div>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-gradient sm:text-5xl md:text-6xl">
          HEY, I’M RIKI
        </h1>
        <p className="mt-4 max-w-xl text-sm text-gray-200 md:text-base">
          High-energy tech, lifestyle, and fun — straight into your feed. Every short is a spark.
        </p>

        <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-accent/70 px-5 py-2 text-sm font-semibold text-accent shadow-[0_0_20px_rgba(234,179,8,0.2)]">
          🔴 Live Subscribers: {subs.toLocaleString()}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button onClick={onWatchClick} className="btn-primary">
            Watch Now
          </button>
          <button onClick={onJoinClick} className="btn-secondary">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

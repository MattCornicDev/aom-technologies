"use client";

import { useEffect, useState } from "react";
import LogoWithRings from "@/components/LogoWithRings";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const animatedPhrase = "La technologie à votre service";
const expertiseAreas = [
  "Électricité générale",
  "IRVE",
  "Énergies renouvelables",
  "Télécommunications & fibre optique",
  "Centre de formation agréé",
];

type FireworkParticle = {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  velocityX: number;
  velocityY: number;
  color: string;
  alpha: number;
  decay: number;
};

function NewYearFireworks() {
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("[data-new-year-fireworks]");
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let nextFirework = 0;
    let startedAt: number | null = null;
    let particles: FireworkParticle[] = [];
    const showDuration = 3000;
    const fadeDuration = 4000;

    const colors = ["#FFD700", "#FF4D6D", "#00B8D9", "#8B5CF6", "#FFFFFF", "#3B82F6"];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const createFirework = () => {
      const x = width * (0.12 + Math.random() * 0.76);
      const y = height * (0.12 + Math.random() * 0.5);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = window.innerWidth < 768 ? 64 : 112;

      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.12;
        const speed = 3.2 + Math.random() * 6.2;
        particles.push({
          x,
          y,
          previousX: x,
          previousY: y,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed,
          color: index % 5 === 0 ? "#FFFFFF" : color,
          alpha: 1,
          decay: 0.006 + Math.random() * 0.008,
        });
      }
    };

    const animate = (timestamp: number) => {
      startedAt ??= timestamp;
      const elapsed = timestamp - startedAt;
      if (elapsed >= showDuration + fadeDuration) {
        context.clearRect(0, 0, width, height);
        return;
      }
      const fadeProgress = Math.min(Math.max((elapsed - showDuration) / fadeDuration, 0), 1);
      const fadeOpacity = 1 - fadeProgress;

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      if (elapsed < showDuration && timestamp > nextFirework) {
        createFirework();
        if (Math.random() > 0.6) createFirework();
        nextFirework = timestamp + 650 + Math.random() * 500;
      }

      particles = particles.filter((particle) => particle.alpha > 0);
      for (const particle of particles) {
        particle.previousX = particle.x;
        particle.previousY = particle.y;
        particle.velocityX *= 0.99;
        particle.velocityY = particle.velocityY * 0.99 + 0.025;
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        particle.alpha -= particle.decay * (fadeProgress > 0 ? 0.3 : 1);

        context.beginPath();
        context.moveTo(particle.previousX, particle.previousY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = particle.color;
        context.globalAlpha = Math.max(particle.alpha * fadeOpacity, 0);
        context.lineWidth = 1.4;
        context.lineCap = "round";
        context.shadowColor = particle.color;
        context.shadowBlur = 12;
        context.stroke();

        context.beginPath();
        context.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.fill();
      }
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      context.globalCompositeOperation = "source-over";

      frameId = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      data-new-year-fireworks
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[45] h-full w-full"
    />
  );
}

function NewYearBadge({ mobile = false }: { mobile?: boolean }) {
  return (
    <span
      className={`new-year-badge ${mobile ? "new-year-badge-mobile" : ""}`}
      aria-label="Bonne année 2027"
    >
      <span aria-hidden="true" className="new-year-spark new-year-spark-left">✦</span>
      <span className="new-year-copy">
        <span className="new-year-intro">
          Toute l&apos;équipe AOM vous souhaite une
        </span>
        <span className="new-year-title">merveilleuse année</span>
        <strong className="new-year-year">2027 !</strong>
      </span>
      <span aria-hidden="true" className="new-year-spark new-year-spark-right">✦</span>
    </span>
  );
}

function StyledAom() {      
  return (
    <span aria-label="AOM">
      AOM
    </span>
    
  );
}

export default function HeroSection() {
  const [typedPhrase, setTypedPhrase] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let characterIndex = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    let cycleTimeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      characterIndex += 1;
      setTypedPhrase(animatedPhrase.slice(0, characterIndex));

      if (characterIndex === animatedPhrase.length) {
        cycleTimeoutId = setTimeout(() => {
          setTypedPhrase("");
          characterIndex = 0;
          timeoutId = setTimeout(tick, 250);
        }, 5000);
        return;
      }

      timeoutId = setTimeout(tick, 90);
    };

    timeoutId = setTimeout(tick, 400);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(cycleTimeoutId);
    };
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((visible) => !visible);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section
      id="home"
      className="
        relative w-full h-screen flex items-center justify-start overflow-hidden
        bg-[#020817]
      "
      style={{
        background:
          "radial-gradient(ellipse at 50% 28%, rgba(12, 74, 125, 0.62), transparent 58%), linear-gradient(135deg, #020617 0%, #061a33 48%, #020817 100%)",
      }}
    >
      <NewYearFireworks />
      {/* Logo */}
      <div className="absolute top-6 left-6 z-50">
        <LogoWithRings />
      </div>
      {/* Glow électrique bleu */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 18% 68%, rgba(0, 126, 229, 0.14), transparent 35%), radial-gradient(ellipse at 82% 24%, rgba(0, 184, 217, 0.12), transparent 32%)",
        }}
      ></div>

      {/* Texte */}
      <div
        className={`${orbitron.className} absolute inset-0 z-40 hidden flex-col items-center justify-center pointer-events-none lg:flex`}
      >
        <div className="w-full max-w-6xl px-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2
              className="
                text-center font-extrabold leading-tight text-white
                drop-shadow-[0_4px_24px_rgba(0,184,217,0.25)]
              "
            >
              <span className="block text-7xl sm:text-8xl lg:text-[110px]">
                <StyledAom />
              </span>
              <span className="mt-2 block text-xl tracking-[0.12em] text-cyan-100 sm:text-2xl lg:text-5xl">
                TECHNOLOGIES <span className="text-cyan-400">&amp;</span> SERVICES
              </span>
            </h2>

            <div className="mt-6 flex justify-center">
              <NewYearBadge />
            </div>

            <div className="mt-8 max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">
                Nos expertises
              </p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {expertiseAreas.map((expertise) => (
                  <li
                    key={expertise}
                    className="rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-medium text-slate-100 shadow-sm backdrop-blur-sm sm:text-sm"
                  >
                    {expertise}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="absolute bottom-8 right-6 min-h-7 text-right text-xs font-semibold tracking-[0.14em] text-cyan-200 sm:bottom-10 sm:right-10 sm:text-sm lg:bottom-12 lg:right-16 lg:text-base">
            {typedPhrase}
            {cursorVisible && <span className="ml-1 inline-block">|</span>}
          </p>
        </div>
      </div>

      {/* Effet électrique */}
      <div className="absolute inset-0 hidden h-full pointer-events-none z-0 lg:block">
       
      </div>

      <div className="relative z-10 flex min-h-screen w-full items-center px-6 pt-24 pb-12 md:px-12 lg:hidden">
        <div className="w-full max-w-sm md:max-w-2xl">
          <h1 className="-translate-y-4 text-center font-bold leading-tight text-white">
            <span className="block text-6xl drop-shadow-[0_4px_20px_rgba(0,184,217,0.3)] md:text-7xl">
              <StyledAom />
            </span>
            <span className="mt-3 block text-lg tracking-[0.08em] text-cyan-100 md:text-2xl">
              TECHNOLOGIES <span className="text-cyan-400">&amp;</span> SERVICES
            </span>
          </h1>
          <p className="mt-4 mb-6 min-h-6 text-center text-sm font-semibold tracking-[0.1em] text-cyan-300 md:text-base">
            {typedPhrase}
            {cursorVisible && <span className="ml-1 inline-block">|</span>}
          </p>

          <div className="mb-6 flex justify-center">
            <NewYearBadge mobile />
          </div>
          
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-lg backdrop-blur-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
              Nos expertises
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {expertiseAreas.map((expertise) => (
                <li
                  key={expertise}
                  className="rounded-full border border-cyan-100/15 bg-[#061a33]/80 px-3 py-2 text-xs font-medium text-slate-100"
                >
                  {expertise}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0"></div>
    </section>
  );
}

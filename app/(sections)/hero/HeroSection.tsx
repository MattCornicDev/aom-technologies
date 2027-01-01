"use client";

import { useEffect, useState } from "react";
import LogoWithRings from "@/components/LogoWithRings";
import SiteTwinkles from "@/components/SiteTwinkles";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const animatedPhrase = "La technologie à votre service";

function NewYearBanner() {
  return (
    <div className="new-year-banner" role="note" aria-label="Bonne année 2027">
      <span className="new-year-firework new-year-firework-left" aria-hidden="true" />
      <span className="new-year-firework new-year-firework-right" aria-hidden="true" />
      <div className="new-year-ribbon">
        <span className="new-year-ribbon-message">Toute l&apos;équipe AOM vous souhaite</span>
        <span className="new-year-ribbon-title">
          Bonne année <strong>2027</strong> !
        </span>
      </div>
    </div>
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
        relative flex min-h-screen w-full items-center justify-start overflow-hidden
        bg-white
        lg:h-screen
      "
    >
      {/* Logo */}
      <div className="absolute top-6 left-6 z-50">
        <LogoWithRings />
      </div>
      <SiteTwinkles variant={0} />
      {/* Glow électrique bleu */}
      <div
        className="absolute inset-0"
        style={{
          background: "",
          filter: "blur(60px)",
        }}
      ></div>

      {/* Texte */}
      <div
        className={`${orbitron.className} absolute inset-0 z-40 hidden flex-col items-center justify-center pointer-events-none lg:flex`}
      >
        <div className="w-full max-w-6xl px-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <NewYearBanner />
            <h2
              className="
                text-[40px]
                lg:text-[110px]
                font-extrabold
                text-black
                leading-tight
                text-center
              "
            >
              <StyledAom />
              <span className="block whitespace-nowrap lg:text-[70px]">TECHNOLOGIES &amp; SERVICES</span>
            </h2>

            <div className="mt-8 max-w-xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-800">
                Nos expertises
              </p>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Électricité Générale <br /> IRVE (Infrastructure de Recharge pour Véhicules Électriques)
                <br />
                 E.N.R. Énergies Nouvelles Renouvelables <br />Résaux de Télcommunications / Fibre Optique <br />Centre de Formations Agréé
              </p>
            </div>
          </div>
        </div>
        <p className="absolute bottom-16 left-6 min-h-6 text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#000000] sm:left-10 lg:left-16 lg:text-base">
          {typedPhrase}
          {cursorVisible && <span className="ml-1 inline-block">|</span>}
        </p>
      </div>

      {/* Effet électrique */}
      <div className="absolute inset-0 hidden h-full pointer-events-none z-0 lg:block">
       
      </div>

      <div className={`${orbitron.className} relative z-10 flex min-h-screen w-full items-center px-6 pt-20 pb-16 sm:pt-24 md:px-12 lg:hidden`}>
        <div className="w-full max-w-sm md:max-w-2xl">
          <NewYearBanner />
          <h1 className="text-center text-4xl font-bold leading-tight text-[#111827] md:text-5xl">
            <StyledAom />
            <br />
            <span className="mt-4 block text-lg leading-snug sm:text-xl md:text-3xl">
              TECHNOLOGIES & SERVICES
            </span>
          </h1>
          <div className="mt-8 border-l-2 border-[#007ee5] pl-4">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-800">
              Nos expertises
            </p>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Électricité Générale <br /> IRVE (Infrastructure de Recharge pour Véhicules Électriques)
              <br />
              E.N.R. Énergies Nouvelles Renouvelables <br />Résaux de Télcommunications / Fibre Optique <br />Centre de Formations Agréé
            </p>

          </div>
        </div>
        <p className="absolute bottom-8 left-6 min-h-6 text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#007ee5] sm:left-10 sm:text-sm">
          {typedPhrase}
          {cursorVisible && <span className="ml-1 inline-block">|</span>}
        </p>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0"></div>
    </section>
  );
}

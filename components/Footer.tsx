"use client";

import { useState } from "react";
import Image from "next/image";
import LogoWithRings from "@/components/LogoWithRings";
import SiteTwinkles from "@/components/SiteTwinkles";
import {
  FaArrowUp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

export default function Footer() {
  const [isMapChoiceOpen, setIsMapChoiceOpen] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-[#f4f4f4] pt-20 pb-10">
      <SiteTwinkles variant={4} />
      <div className="container relative z-10 mx-auto px-6 md:px-12">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">

          {/* COL 1 — LOGO + TEXTE */}
          <div className="flex flex-col items-center md:items-start">
            <div className="scale-[1.6] md:scale-100 mb-4">
              <LogoWithRings />
            </div>

            <p className="text-[14px] text-gray-600 mt-4 max-w-xs">
              AOM TECHNOLOGIES & SERVICES <br />
              Votre partenaire agréé. 
              
            </p>

            <div className="text-[14px] text-[#007ee5] mt-4 max-w-xs font-bold">
              <a href="/images/brochure.pdf" className="inline-flex items-center gap-2">
               
                <span>Récupérer la brochure</span>
                 <FaDownload aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* COL 2 — CERTIFICATIONS */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[14px] text-[#007de4] font-semibold uppercase tracking-wide mb-4">
              Certifications
            </h4>

            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <a
                href="https://travail-emploi.gouv.fr/qualiopi-marque-de-certification-qualite-des-prestataires-de-formation"
                target="_blank"
                rel="noreferrer"
                aria-label="En savoir plus sur la certification Qualiopi"
              >
                <Image src="/images/logos/qualiopi.webp" alt="Certification Qualiopi" width={150} height={100} className="object-contain" />
              </a>
              <a
                href="https://www.qualifelec.fr"
                target="_blank"
                rel="noreferrer"
                aria-label="Visiter le site de Qualifelec"
              >
                <Image src="/images/logos/qualifelec-irve.png" alt="Certification Qualifelec" width={150} height={150} className="object-contain" />
              </a>
              <Image src="/images/logos/artisan-reference-MAAF.webp" alt="Artisan Référence MAAF" width={100} height={60} className="object-contain" />
            </div>
          </div>

          {/* COL 3 — MENU LÉGAL */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[14px] text-[#007de4] font-semibold uppercase tracking-wide mb-4">
              Informations
            </h4>

            <ul className="space-y-2 text-[14px] text-gray-600">
              <li><a href="/mentions-legales" className="hover:text-[#007de4] transition">Mentions légales</a></li>
              <li><a href="/confidentialite" className="hover:text-[#007de4] transition">Confidentialité</a></li>
              <li><a href="/politique" className="hover:text-[#007de4] transition">Politique</a></li>
              <li><a href="/cookies" className="hover:text-[#007de4] transition">Cookies</a></li>
            </ul>
          </div>

          {/* COL 4 — CONTACT + LINKEDIN */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <h4 className="text-[14px] text-[#007de4] font-semibold uppercase tracking-wide mb-4">
              Contact
            </h4>

            <div className="space-y-4 text-[14px] text-gray-600 leading-relaxed">

              {/* Téléphones */}
              <div className="flex flex-col items-center md:items-end gap-2">
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-[#007de4] text-lg" />
                  <a href="tel:+33627436418" className="hover:text-[#007de4] transition">
                    +33 (0)3 27 43 64 18
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <FaMobileAlt className="text-[#007de4] text-xl" />
                  <a href="tel:+33767859581" className="hover:text-[#007de4] transition">
                    +33 (0)7 67 85 95 81
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center md:justify-end gap-3">
                <FaEnvelope className="text-[#007de4] text-lg" />
                <a
                  href="mailto:contact@aomtechnologies.com"
                  className="hover:text-[#007de4] transition"
                >
                  contact@aomtechnologies.com
                </a>
              </div>

              {/* Adresse */}
              <div className="flex items-start md:justify-end gap-3 max-w-[220px] md:max-w-[260px]">
                <FaMapMarkerAlt className="text-[#007de4] text-lg" />
                <button
                  type="button"
                  onClick={() => setIsMapChoiceOpen(true)}
                  className="text-left hover:text-[#007de4] transition"
                  aria-haspopup="dialog"
                  aria-label="Choisir une application pour ouvrir l'adresse"
                >
                  Parc d'Activités des six Mariannes<br />
                  9 rue des entrepreneurs<br />
                  59124 Escaudain
                </button>
              </div>

              {/* LINKEDIN */}
<div className="flex items-center justify-center md:justify-end gap-3">
  <a
    href="https://fr.linkedin.com/in/camel-tiboura-8ba352ab"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 hover:text-[#007de4] transition"
  >
    <FaLinkedin className="text-[#007de4] text-xl" />
    <span className="text-[14px]">LinkedIn</span>
  </a>
</div>


            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-[#e5e5e5] my-8"></div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[#9a9a9a] text-[12px] tracking-wide">
            © {new Date().getFullYear()} AOM TECHNOLOGIES & SERVICES — Tous droits réservés.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[#007de4] uppercase text-[11px] flex items-center gap-2 hover:opacity-80 transition"
          >
            Retour en haut
            <FaArrowUp className="text-[#007de4] text-sm" />
          </button>
        </div>
      </div>

      {isMapChoiceOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
          role="presentation"
          onClick={() => setIsMapChoiceOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white p-6 text-center shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="map-choice-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="map-choice-title" className="text-lg font-semibold text-gray-800">
              Ouvrir l'adresse avec
            </h2>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Z.A%20des%20six%20Mariannes%2C%209%20rue%20des%20entrepreneurs%2C%2059124%20Escaudain"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMapChoiceOpen(false)}
                className="bg-[#007de4] px-4 py-2 text-sm text-white hover:bg-[#006abd] transition"
              >
                Google Maps
              </a>
              <a
                href="https://www.waze.com/ul?q=Z.A%20des%20six%20Mariannes%2C%209%20rue%20des%20entrepreneurs%2C%2059124%20Escaudain&navigate=yes"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMapChoiceOpen(false)}
                className="bg-[#33ccff] px-4 py-2 text-sm text-white hover:bg-[#20afd9] transition"
              >
                Waze
              </a>
              <a
                href="https://maps.apple.com/?address=Z.A%20des%20six%20Mariannes%2C%209%20rue%20des%20entrepreneurs%2C%2059124%20Escaudain"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMapChoiceOpen(false)}
                className="bg-[#33ccff] px-4 py-2 text-sm text-white hover:bg-[#20afd9] transition"
              >
                Plan
              </a>
            </div>
            <button
              type="button"
              onClick={() => setIsMapChoiceOpen(false)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-800 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

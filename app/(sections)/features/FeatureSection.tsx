"use client";
import { FaBolt, FaWifi, FaLeaf } from "react-icons/fa";
import NoelDecoration from "@/components/NoelDecoration";
import SiteTwinkles from "@/components/SiteTwinkles";

export default function FeatureSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#f4f4f4] py-28 md:py-32"
    >
      <NoelDecoration
        src="/images/noel/boule-de-noel.png"
        width={1047}
        height={1280}
        className="left-8 top-8 z-0 w-16 opacity-90 md:right-16 md:top-12 md:w-24"
      />
      <SiteTwinkles variant={2} />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h4 className="uppercase text-[#007ee5] text-2xl md:text-3xl font-semibold">
            Nos expertises
          </h4>
          <h5 className="text-[#007ee5] text-xl md:text-2xl font-light mt-4">
            Des solutions adaptées à vos besoins
          </h5>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Feature 1 */}
          <div className="flex items-start gap-4 feature-with-icon">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#007ee5]">
              <FaBolt className="text-lg text-[#007ee5]" />
            </div>
            <div>
              <h6 className="text-[#007ee5] text-xl font-semibold mb-2">
                Électricité générale
              </h6>
              <p className="text-gray-700 text-[16px] leading-relaxed">
                Installation, maintenance et dépannage pour particuliers,
                professionnels et collectivités.
              </p>
            </div>
          </div>

           {/* Feature 3 */}
          <div className="flex items-start gap-4 feature-with-icon">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#007ee5]">
              <FaLeaf className="text-lg text-[#007ee5]" />
            </div>
            <div>
              <h6 className="text-[#007ee5] text-xl font-semibold mb-2">
                Énergies renouvelables
              </h6>
              <p className="text-gray-700 text-[16px] leading-relaxed">
                Solutions durables : IRVE, bornes de recharge, nouvelles energies renouvelable, photovoltaïque. 
                .
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-4 feature-with-icon">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#007ee5]">
              <FaWifi className="text-lg text-[#007ee5]" />
            </div>
            <div>
              <h6 className="text-[#007ee5] text-xl font-semibold mb-2">
                Télécommunications & Fibre
              </h6>
              <p className="text-gray-700 text-[16px] leading-relaxed">
                Déploiement, Raccordement et Maintenance des Réseaux de Télcommunications et Fibre Optique.
              </p>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}

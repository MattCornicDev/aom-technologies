"use client";
import BlogCard from "@/components/BlogCard";
import NoelDecoration from "@/components/NoelDecoration";
import SiteTwinkles from "@/components/SiteTwinkles";

export default function BlogSection() {
  const posts = [
    {
      image: "/images/borne.webp",
      title: "Nouvelle pause de borne chaque jour.",
      date: "",
    },
    {
      image: "/images/office.webp",
      title: "Centre de formation : IRVE P1/P2/P3...",
      date: "",
    },
    {
      image: "/images/fibre.webp",
      title: "Déploiement, Raccordement et Maintenance.",
      date: "",
    },
  ];

  return (
    <section
      id="blog"
      className="
        relative
        overflow-hidden
        section-news 
        py-20 md:py-24 lg:py-32
        bg-gradient-to-br 
        from-[#ffffff] 
        via-[#a6ede3] 
        to-[#0059ff]
        bg-[length:200%_200%]
        animate-gradientFlow
      "
    >
      <NoelDecoration
        src="/images/noel/pere-noel.png"
        width={1059}
        height={1280}
        className="left-4 top-4 z-0 w-24 opacity-90 md:right-12 md:top-8 md:w-40"
      />
      <SiteTwinkles variant={6} />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <h3 className="mb-12 text-center text-3xl font-semibold uppercase text-[#0059ff] md:mb-14 md:text-4xl lg:mb-20">
          Actualités
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-12">
          {posts.map((post, i) => (
            <BlogCard key={i} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}

import SiteTwinkles from "@/components/SiteTwinkles";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#f7f7f7] px-4 py-16">
      <SiteTwinkles variant={3} />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#007de4]">
          Votre avis compte
        </p>
        <h3 className="mt-3 text-2xl font-extrabold text-gray-800 md:text-3xl uppercase">
          Partagez votre expérience !
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 md:text-base">
          Vous avez fait appel à nos équipes ? Laissez-nous un avis sur Google
          pour aider d&apos;autres personnes à découvrir notre expertise.
        </p>
        <a
          href="https://www.google.com/search?client=firefox-b-d&sca_esv=ced816b397beb484&sxsrf=APpeQntq41dCFEaAob79BH-DyT6WscMnLw:1789216769210&q=avis+sur+aom+technologies+et+services+escaudain&uds=AJ5uw1_a2D0D09lxm8gpKKOTUn4rqSnAA49QOFeU1_Vii_plUUk9ZApDYRY_btfq1bDWlVRBSOEYi2-fiGdxcrlcgW_-sq7BNgtgXV_6hHMte9IZ5rYyrSMksqyPFmLmF-Et-42KBFjBoke0f1pA2AWdyzQlK43-DWGIQUzKf34N2aX0vz9FEBXukuEgd6-oKV1s43rYFwgNob1XtRpoxh7W16rMhVy6mg&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_6bXJM0_swY84SJPKej2QPqzlD6yQSQZhXjI5PTsX7ygNTn9IvtV3kaFDK9F2plUPO7fS5PGWwjnoEjy6dU-nY1WPOKyvbA58OMzONrgcofGLiItu-ccK_8Z-y0BimQBMi_v7SQ%3D&sa=X&ved=2ahUKEwjKudHvh-mWAxX1UaQEHZDMJBIQxKsJKAN6BAgOEAE&ictx=1&stq=1&cs=0&lei=AUilaoq1DPWjkdUPkJmTkQE"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block bg-[#007de4] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#0069c7]"
        >
          Laisser un avis Google
        </a>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import HomepageHero from "@/components/homepage-hero";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HomepageHero />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[.18em] text-[#f73e5d]">Discover SkillKwiz</p>
            <h2 className="text-3xl font-bold text-[#00418d] md:text-4xl">Explore Our Assessment Solutions</h2>
          </div>
          <LetterCarousel />
        </div>
      </section>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />

      <section className="bg-[#f4f8fd] py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[.18em] text-[#f73e5d]">See how it works</p>
            <h2 className="mb-4 text-3xl font-bold text-[#00418d]">A clearer view of skill assessment</h2>
            <p className="mb-6 leading-7 text-slate-600">Discover how SkillKwiz helps organizations assess skills, simplify hiring and make confident talent decisions.</p>
            <Link href="/services?signup=employee" className="inline-flex rounded-full bg-[#00418d] px-7 py-3 font-semibold text-white transition hover:bg-[#00336f]">Sign Up</Link>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#061b43] shadow-xl">
            <video className="aspect-video w-full object-cover" controls playsInline preload="metadata" poster="/images/aboutpage/about_video.png">
              <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </div>
      </section>

      <LoginSection />
    </div>
  );
}

import CarBackground from "@/components/CarBackground";
import HeroSection from "@/components/HeroSection";
import ProfileSection from "@/components/ProfileSection";
import ScrollHint from "@/components/ScrollHint";
import GallerySection from "@/components/GallerySection";
import ProductCard from "@/components/ProductCard";

// 소셜 프루프 카운터 — 숫자 올라오면 여기 업데이트
const SIGNUP_COUNT = 0;

export default function Home() {
  return (
    <main className="relative">
      <CarBackground />

      <div className="relative z-10 flex flex-col items-center px-5 py-16">
        <div className="w-full max-w-sm">

          {/* 1. Hero */}
          <HeroSection />

          {/* 2. Profile + credibility */}
          <ProfileSection />

          {/* 3. Scroll hint */}
          <ScrollHint />

          {/* 4. Gallery */}
          <GallerySection />

          {/* 5. Social proof */}
          {SIGNUP_COUNT > 0 && (
            <p className="mb-6 text-center text-[11px] text-white/30">
              🔥 {SIGNUP_COUNT} creators already signed up
            </p>
          )}

          {/* 6. Product cards */}
          <ProductCard
            variant="primary"
            badge="Prompt Pack"
            title="Car Reel Prompt Pack"
            description="5 reel scripts · captions · hashtags"
            type="prompt"
            ctaLabel="Get Early Access →"
          />

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.05]" />
            <span className="text-[11px] text-white/20">or</span>
            <div className="h-px flex-1 bg-white/[0.05]" />
          </div>

          <ProductCard
            variant="secondary"
            badge="Done For You"
            title="I'll Make It For You"
            description="Send me your photo — I create the reel"
            type="custom"
            ctaLabel="Request a Spot"
          />

          <p className="mt-8 text-center text-[11px] text-white/20">
            <a
              href="https://instagram.com/davis_cho"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/40 transition-colors"
            >
              instagram.com/davis_cho
            </a>
          </p>

        </div>
      </div>
    </main>
  );
}

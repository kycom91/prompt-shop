import CarBackground from "@/components/CarBackground";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";

const FORMSPREE_ID_5 = "FORMSPREE_5";
const FORMSPREE_ID_37 = "FORMSPREE_37";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CarBackground />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-16">
        <div className="w-full max-w-sm">
          <HeroSection />

          <ProductCard
            variant="primary"
            badge="Prompt Pack"
            title="Car Reel Prompt Pack"
            description="5 reel scripts · captions · hashtags"
            price="$5"
            formId={FORMSPREE_ID_5}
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
            price="$37"
            formId={FORMSPREE_ID_37}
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

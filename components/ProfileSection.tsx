"use client";

export default function ProfileSection() {
  return (
    <div className="mb-8 text-center">
      {/* Avatar */}
      <div
        className="mx-auto mb-4 overflow-hidden rounded-full"
        style={{
          width: 72,
          height: 72,
          border: "2px solid rgba(255,255,255,0.15)",
          background: "rgba(255,255,255,0.05)",
        }}
      >
        <img
          src="https://unavatar.io/instagram/davis_cho"
          alt="davis_cho"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://ui-avatars.com/api/?name=Davis&background=111&color=fff&size=72";
          }}
        />
      </div>

      {/* Name + handle */}
      <div className="mb-3">
        <p className="text-[15px] font-bold text-white">Davis</p>
        <p className="text-[11px] text-white/40">@davis_cho</p>
      </div>

      {/* Stats */}
      <div className="mx-auto flex w-fit gap-6">
        <div className="text-center">
          <p className="text-[16px] font-black text-white">6K+</p>
          <p className="text-[9px] uppercase tracking-widest text-white/30">YouTube</p>
        </div>
        <div
          className="w-px self-stretch"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
        <div className="text-center">
          <p className="text-[16px] font-black text-white">2K+</p>
          <p className="text-[9px] uppercase tracking-widest text-white/30">Instagram</p>
        </div>
        <div
          className="w-px self-stretch"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
        <div className="text-center">
          <p className="text-[16px] font-black text-white">100+</p>
          <p className="text-[9px] uppercase tracking-widest text-white/30">AI Reels</p>
        </div>
      </div>

      {/* Bio */}
      <p className="mx-auto mt-4 max-w-[260px] text-[11px] leading-relaxed text-white/35">
        Car creator making AI-generated reels with Higgsfield & GPT Image.
        These are the exact prompts I use.
      </p>
    </div>
  );
}

const CLIPS = [
  "/videos/clip1.mp4",
  "/videos/clip2.mp4",
  "/videos/clip3.mp4",
  "/videos/clip4.mp4",
  "/videos/clip5.mp4",
  "/videos/clip7.mp4",
  "/videos/clip8.mp4",
];

export default function GallerySection() {
  return (
    <div className="mb-10">
      <p className="mb-3 text-center text-[10px] tracking-[0.2em] uppercase text-white/30">
        Made with these prompts
      </p>

      {/* Horizontal scroll gallery */}
      <div
        className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {CLIPS.map((src, i) => (
          <div
            key={i}
            className="shrink-0 snap-center overflow-hidden rounded-2xl"
            style={{
              width: 140,
              height: 248,
              border: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <video
              src={src}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <p className="mt-2 text-center text-[9px] text-white/15">
        swipe →
      </p>
    </div>
  );
}

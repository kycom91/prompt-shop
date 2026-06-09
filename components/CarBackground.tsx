export default function CarBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Ambient orb */}
      <div
        className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 300,
          height: 300,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Car silhouette bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0a0a0a 0%, transparent 40%, transparent 70%, #0a0a0a 100%)",
          }}
        />
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{
            width: 280,
            height: 90,
            background: "rgba(255,255,255,0.015)",
            borderRadius: "50% 50% 12px 12px",
            border: "1px solid rgba(255,255,255,0.03)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: 320,
            height: 36,
            background: "rgba(255,255,255,0.01)",
            borderRadius: 6,
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: 72,
            left: "calc(50% - 90px)",
            width: 22,
            height: 10,
            background: "rgba(255,255,255,0.1)",
            borderRadius: "50%",
            boxShadow: "0 0 16px rgba(255,255,255,0.08)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: 72,
            left: "calc(50% + 68px)",
            width: 22,
            height: 10,
            background: "rgba(255,255,255,0.1)",
            borderRadius: "50%",
            boxShadow: "0 0 16px rgba(255,255,255,0.08)",
          }}
        />
      </div>
    </div>
  );
}

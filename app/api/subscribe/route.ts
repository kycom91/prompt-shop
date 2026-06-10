import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 간단 in-process rate limit (단일 인스턴스 내 보호)
const ipMap = new Map<string, { count: number; reset: number }>();
const LIMIT = 5;       // 최대 요청 수
const WINDOW = 60_000; // 1분

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipMap.get(ip);
  if (!entry || now > entry.reset) {
    ipMap.set(ip, { count: 1, reset: now + WINDOW });
    return false;
  }
  if (entry.count >= LIMIT) return true;
  entry.count++;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const { email, type, honeypot } = await req.json();

    // 허니팟 — 봇이 채우면 조용히 무시
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    if (type !== "prompt" && type !== "custom") {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    console.log(`[signup] type=${type} email=${email} ip=${ip}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("subscribe error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

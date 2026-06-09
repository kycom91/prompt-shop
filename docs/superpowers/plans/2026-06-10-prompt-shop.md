# Prompt Shop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first landing page for @davis_cho's AI prompt products that collects emails via Formspree and deploys to Vercel.

**Architecture:** Single-page Next.js 15 app (SSG) with four components — CarBackground, HeroSection, ProductCard, EmailForm — assembled in page.tsx. No client-side state beyond form submission. Two separate Formspree endpoints for the $5 and $37 products.

**Tech Stack:** Next.js 15 (App Router, SSG), Tailwind CSS v4, Formspree (free tier), Vercel

---

## File Map

| File | Responsibility |
|------|---------------|
| `app/layout.tsx` | HTML shell, OG meta tags, Google Fonts |
| `app/page.tsx` | Assemble all sections |
| `app/globals.css` | Tailwind base + glassmorphism utilities |
| `components/CarBackground.tsx` | SVG car silhouette + ambient orb, absolutely positioned |
| `components/HeroSection.tsx` | @davis_cho badge + headline |
| `components/ProductCard.tsx` | Reusable glass card — accepts title, price, description, formId, variant |
| `components/EmailForm.tsx` | Controlled email input + submit → Formspree |

---

### Task 1: Project Scaffold

**Files:**
- Create: `~/Projects/prompt-shop/` (Next.js project root)

- [ ] **Step 1: Scaffold Next.js project**

```bash
cd ~/Projects
npx create-next-app@latest prompt-shop \
  --typescript --tailwind --app --no-src-dir \
  --no-eslint --import-alias "@/*"
cd prompt-shop
```

- [ ] **Step 2: Verify dev server starts**

```bash
npm run dev
```
Expected: `ready on http://localhost:3000`

- [ ] **Step 3: Remove boilerplate**

Delete the contents of `app/page.tsx` — replace with:
```tsx
export default function Home() {
  return <main>prompt shop</main>;
}
```

Delete `public/vercel.svg`, `public/next.svg`.
Clear `app/globals.css` to just:
```css
@import "tailwindcss";
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js project"
```

---

### Task 2: Global Styles & Layout

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write globals.css**

```css
@import "tailwindcss";

* {
  -webkit-font-smoothing: antialiased;
}

body {
  background-color: #0a0a0a;
  color: #fff;
}

.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.glass-card-dim {
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
}
```

- [ ] **Step 2: Write layout.tsx**

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Car Reel Prompts — @davis_cho",
  description:
    "The exact AI prompts I use to create viral car reels. Get early access.",
  openGraph: {
    title: "AI Car Reel Prompts — @davis_cho",
    description: "The exact AI prompts I use to create viral car reels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Verify builds without errors**

```bash
npm run build
```
Expected: Build succeeds, no TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: global styles and layout with OG meta"
```

---

### Task 3: CarBackground Component

**Files:**
- Create: `components/CarBackground.tsx`

- [ ] **Step 1: Create component**

```tsx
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
        {/* Fade overlay — top of car area fades to transparent */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0a0a0a 0%, transparent 40%, transparent 70%, #0a0a0a 100%)",
          }}
        />
        {/* Car body */}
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
        {/* Car base */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: 320,
            height: 36,
            background: "rgba(255,255,255,0.01)",
            borderRadius: 6,
          }}
        />
        {/* Left headlight */}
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
        {/* Right headlight */}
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
```

- [ ] **Step 2: Add to page.tsx and verify rendering**

```tsx
import CarBackground from "@/components/CarBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CarBackground />
      <div className="relative z-10 p-4">prompt shop</div>
    </main>
  );
}
```

Open `http://localhost:3000` — should see faint car silhouette at bottom.

- [ ] **Step 3: Commit**

```bash
git add components/CarBackground.tsx app/page.tsx
git commit -m "feat: car silhouette background with ambient orb"
```

---

### Task 4: EmailForm Component

**Files:**
- Create: `components/EmailForm.tsx`

- [ ] **Step 1: Sign up for Formspree**

Go to https://formspree.io → New Form → create two forms:
- "Prompt Pack $5" → copy form ID (e.g. `xpwzabcd`)
- "Done For You $37" → copy form ID (e.g. `xrgzefgh`)

Save both IDs — needed in Task 5.

- [ ] **Step 2: Create EmailForm component**

```tsx
"use client";

import { useState } from "react";

interface EmailFormProps {
  formId: string;
  ctaLabel: string;
}

export default function EmailForm({ formId, ctaLabel }: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="py-3 text-center text-sm text-white/60">
        ✓ You&apos;re on the list!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg px-3 py-2.5 text-sm
          bg-white/[0.04] border border-white/[0.08]
          text-white placeholder:text-white/25
          focus:outline-none focus:border-white/20"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg py-2.5 text-sm font-bold
          bg-white text-black
          disabled:opacity-50 active:scale-[0.98] transition-transform"
      >
        {status === "loading" ? "..." : ctaLabel}
      </button>
      {status === "error" && (
        <p className="text-center text-xs text-red-400">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/EmailForm.tsx
git commit -m "feat: email form with Formspree submission"
```

---

### Task 5: ProductCard Component

**Files:**
- Create: `components/ProductCard.tsx`

- [ ] **Step 1: Create component**

```tsx
import EmailForm from "./EmailForm";

interface ProductCardProps {
  variant: "primary" | "secondary";
  badge: string;
  title: string;
  description: string;
  price: string;
  formId: string;
  ctaLabel: string;
}

export default function ProductCard({
  variant,
  badge,
  title,
  description,
  price,
  formId,
  ctaLabel,
}: ProductCardProps) {
  const cardClass =
    variant === "primary" ? "glass-card p-5" : "glass-card-dim p-4";

  return (
    <div className={cardClass}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span
            className="inline-block rounded px-1.5 py-0.5 mb-2
            text-[10px] tracking-widest uppercase
            bg-white/[0.07] text-white/50"
          >
            {badge}
          </span>
          <h2
            className={`font-bold text-white leading-snug ${
              variant === "primary" ? "text-[15px]" : "text-[13px]"
            }`}
          >
            {title}
          </h2>
          <p className="mt-1 text-[11px] text-white/35">{description}</p>
        </div>
        <div
          className={`shrink-0 font-black text-white tabular-nums ${
            variant === "primary" ? "text-[28px]" : "text-[20px]"
          }`}
        >
          {price}
        </div>
      </div>
      <EmailForm formId={formId} ctaLabel={ctaLabel} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ProductCard.tsx
git commit -m "feat: ProductCard glassmorphism component"
```

---

### Task 6: HeroSection Component

**Files:**
- Create: `components/HeroSection.tsx`

- [ ] **Step 1: Create component**

```tsx
export default function HeroSection() {
  return (
    <div className="mb-7 text-center">
      <span
        className="inline-block rounded-full px-3 py-1 mb-4
        bg-white/[0.05] border border-white/[0.08]
        text-[10px] tracking-[0.2em] uppercase text-white/50"
      >
        @davis_cho
      </span>
      <h1 className="text-[26px] font-black leading-[1.15] tracking-tight text-white">
        Make Car Reels<br />with AI
      </h1>
      <p className="mt-3 text-[12px] text-white/30 leading-relaxed">
        The exact prompts I use — get early access
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/HeroSection.tsx
git commit -m "feat: HeroSection with badge and headline"
```

---

### Task 7: Assemble page.tsx

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace page.tsx with full assembly**

Replace `FORMSPREE_ID_5` and `FORMSPREE_ID_37` with your actual Formspree IDs from Task 4.

```tsx
import CarBackground from "@/components/CarBackground";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";

const FORMSPREE_ID_5 = "xpwzabcd";   // ← replace with real ID
const FORMSPREE_ID_37 = "xrgzefgh";  // ← replace with real ID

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
```

- [ ] **Step 2: Run dev server and verify full page**

```bash
npm run dev
```

Open `http://localhost:3000` on mobile viewport (Chrome DevTools → iPhone 14 Pro).
Check:
- Car silhouette visible at bottom
- Glass cards render correctly
- Both email forms visible
- "or" divider between cards

- [ ] **Step 3: Test form submission**

Enter a test email in the $5 form and submit.
Expected: "✓ You're on the list!" message appears.
Check https://formspree.io dashboard — submission should appear.

- [ ] **Step 4: Build check**

```bash
npm run build
```
Expected: Builds successfully, no errors.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble full landing page"
```

---

### Task 8: Deploy to Vercel

**Files:** None (config only)

- [ ] **Step 1: Push to GitHub**

```bash
gh repo create prompt-shop --public --source=. --push
```

- [ ] **Step 2: Deploy on Vercel**

Go to https://vercel.com/new → Import `prompt-shop` repo → Deploy.
No env vars needed (Formspree IDs are hardcoded).

- [ ] **Step 3: Verify live URL**

Open the Vercel URL on your phone.
Test both email forms — check kycom91@gmail.com for notifications.

- [ ] **Step 4: Add to Instagram bio**

Copy the Vercel URL (or set a custom domain).
Paste into @davis_cho bio link.

- [ ] **Step 5: Commit final**

```bash
git add -A
git commit -m "chore: production ready"
```

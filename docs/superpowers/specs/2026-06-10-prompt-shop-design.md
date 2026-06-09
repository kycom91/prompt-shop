# Prompt Shop — Design Spec
Date: 2026-06-10

## Goal
Instagram Reels (@davis_cho) → link click → mobile landing page to gauge demand.
No payment for now — collect emails only. Paddle payment to be added after validation.

## Products
| Product | Price | Description |
|---------|-------|-------------|
| Car Reel Prompt Pack | $5 | 5 reel scripts + captions + hashtags (digital file) |
| Done For You | $37 | Send your photo — Davis creates the AI reel |

## Layout
- $5 main card (hero) — email capture form
- Divider "or"
- $37 sub card — separate email capture form
- Instagram footer link

## 비주얼 디자인
- **스타일:** 다크 글래스모피즘 (반투명 카드 + backdrop-filter blur)
- **배경:** 어두운 자동차 실루엣 (하단 배치, 헤드라이트 글로우)
- **앰비언트:** 중앙 흐릿한 빛 구체
- **컬러:** #0A0A0A 배경, rgba(255,255,255,0.05) 카드, 흰색 CTA 버튼
- **타이포:** 시스템 sans-serif, 헤딩 900 weight

## 기술 스택
- Next.js 15 (App Router, SSG)
- Tailwind CSS
- Formspree — $5용, $37용 각각 별도 폼 엔드포인트
- Vercel 배포 (무료)

## Email Collection
- $5 signup → kycom91@gmail.com notification (Formspree)
- $37 signup → kycom91@gmail.com notification (Formspree, separate form)

## 페이지 구조
```
app/
  page.tsx          — 메인 랜딩 (단일 페이지)
  layout.tsx        — 메타태그, OG 이미지
  globals.css       — 기본 스타일
components/
  HeroSection.tsx   — 헤더 (@davis_cho 배지 + 타이틀)
  ProductCard.tsx   — 글래스 카드 (재사용, $5/$37 공용)
  EmailForm.tsx     — Formspree 폼
  CarBackground.tsx — 자동차 실루엣 SVG 배경
```

## 향후 확장 (오늘은 제외)
- Paddle 결제 연동 ($5 자동 파일 전달, $37 수동 제작)
- 후기 섹션
- 다국어 (한/영)

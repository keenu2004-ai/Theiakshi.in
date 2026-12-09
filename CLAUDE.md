# CLAUDE.md — THEIAKSHI INDIA Pvt. Ltd. Web Portal Rules

## 1. Engineering Discipline (Andrej Karpathy Coding Principles)
- **Think before coding:** Read `src/types/index.ts`, `src/data/products.ts`, `src/data/site.ts`, and `qa/qa.py` completely before modifying any file.
- **Surgical, minimal diffs:** Never rewrite working architecture, routing (`src/routes.tsx`), build scripts (`scripts/postbuild.ts`), or QA harnesses (`qa/qa.py`) unless explicitly required to fix a regression. Keep every diff clean, atomic, and traceable via `git diff`.
- **No scope creep:** Do not add unrequested dependencies to `package.json`. Use existing Tailwind CSS (`tailwind.config.js`), React, and TypeScript setups.
- **Zero pricing rule:** Never display prices, MRPs, discounts, or currency symbols anywhere in the UI or product data. Use institutional enquiry CTAs instead.

## 2. Visual & Theme Direction (Leica Microsystems × Apple × Google Pixel)
- **Aesthetic:** Clean, unboxed, gallery-spacious hardware showcase. Reject cluttered SaaS card grids, heavy drop shadows, thick borders, and jarring color transitions.
- **Color Palette:**
  - Primary canvas: Pure White (`#FFFFFF`) alternating with warm gallery off-white (`#F5F5F7` / `#F8F9FA`) for section rhythm—never harsh high-contrast boxes.
  - Primary ink: Deep charcoal/black (`#111111` / `#1D1D1F`) for headlines and primary specs; neutral slate (`#6E6E73`) for secondary metadata.
  - Signature accent: Leica precision red (`#E30613` / `#D90429`) reserved strictly for primary CTAs, active indicators, and subtle brand marks.
  - Hairline dividers: Ultra-thin `1px solid #E5E5EA` rules instead of boxed containers.
- **Typography & Spacing:**
  - Apple/Pixel display hierarchy: Tight tracking (`-0.02em` to `-0.03em`) on bold hero and product titles, generous vertical breathing room (`py-20` to `py-28`), and max-width reading measures (`max-w-3xl`) for technical descriptions.
  - Tabular numbers (`tabular-nums`) for all optical, mechanical, and sensor specifications.
- **Branding:**
  - Feature **THEIAKSHI INDIA Pvt. Ltd.** cleanly in `Header.tsx` and `Footer.tsx`, paired with the tagline: *"Price is what you pay, Value is what you get."*

## 3. Product Catalogue & Data Integrity (`src/data/products.ts`)
- Preserve all existing TypeScript types in `src/types/index.ts` and helper exports in `src/lib/catalogue.ts`.
- Every product entry must contain complete, authentic technical specifications (optical system, magnification/zoom range, illumination, camera/sensor compatibility, ergonomics/clearance, software compatibility, and typical institutional/industrial applications) without fabricated pricing.
- Ensure `npm run build` and `python qa/qa.py` pass with zero errors after all changes.

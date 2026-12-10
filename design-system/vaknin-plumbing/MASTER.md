# Vaknin Plumbing — Design System (MASTER)

> Global source of truth. Page files in `pages/` override this file.
> Generated with UI UX Pro Max (`--design-system`, variance 7 / motion 6 / density 4) and then
> **edited by hand**: the generator's typography and its "flat, no shadows" style were rejected (reasons below).
> The raw generator output is kept in `generator-output.md`. Code tokens live in `src/index.css` (`@theme`).

---

## 1. Direction — "Copper & Ink" (נחושת ודיו)

The business is one tradesman (Kobi Vaknin) who does infrastructure-grade work: trenches, sewer cameras,
PPR systems, smart-cable descaling. The old site looked like a generic SaaS/AI template: glossy 3D icons,
water-splash checkmarks, three-colour headlines, glass cards. The new language borrows from
**engineering drawings and the materials of the trade**:

- **Ink**: deep navy from technical drawings, close to the logo's blue
- **Paper**: warm drafting paper instead of cold SaaS white
- **Copper**: the real material of pipes and fittings, used as the single action colour
- **Water**: a teal that appears only where water or flow is being shown

Structural ideas:

- **One continuous pipe** threads through the home page. Water fills it as the visitor scrolls, and each
  section is a "fitting" on the line.
- **Drawing annotations**: section indices (01, 02 …), hairline rules, dimension ticks, leader lines on the
  hero photo. These make the site feel measured and precise without adding marketing copy.
- **Real photography first**: Kobi, the job sites, the equipment.

The pattern from the generator, "Trust & Authority + Conversion", is kept: proof early, accent colour for
the CTA only, contact visible at all times.

## 2. Colour

| Token | Hex | Use | Contrast (measured) |
|---|---|---|---|
| `--color-ink` | `#0B1F3A` | headings, dark sections, nav | 16.5:1 on white, 14.7:1 on paper |
| `--color-ink-2` | `#132C52` | raised surfaces on dark | — |
| `--color-paper` | `#F5F1EA` | warm page sections | — |
| `--color-paper-2` | `#ECE6DB` | wells, hairlines on paper | — |
| `--color-steel` | `#5B6475` | secondary text | 5.3:1 on paper |
| `--color-copper` | `#B4532A` | **CTA only** | white text 4.99:1 |
| `--color-copper-deep` | `#9A4422` | CTA hover, copper text on light | white 6.5:1 |
| `--color-copper-light` | `#E7A37A` | copper on dark | 7.8:1 on ink |
| `--color-water` | `#0E7490` | water/flow accents, content links | 5.4:1 on white |
| `--color-water-light` | `#7DD3FC` | water on dark | 9.9:1 on ink |
| `--color-whatsapp` | `#25D366` | WhatsApp, **with ink icon/text** | ink 8.3:1 (white was 1.98, failed) |

### The orange decision
Measured, the old orange **failed accessibility where it was used most**:

- white on `#EE4B2B` (nav CTA): 3.70:1, which is AA for large text only
- white on the `#FF7A47 → #EE4B2B` gradient ("למידע נוסף" on every card): 2.58:1, which fails

Orange was also doing three jobs at once (a headline word, every card button, the call CTA), so it signalled
nothing. **Verdict: orange is replaced. Its warm role moves to copper, and copper is used for the call CTA only.**
Copper keeps the warmth and urgency, ties to the trade's own material, passes AA, and sets the site apart from
the many orange-and-blue plumber sites.

### Alternatives considered
1. **Copper & Ink** *(chosen)*: see above.
2. **Clean Water Tech**: white, deep petrol `#0F4C5C`, aqua `#22D3EE`, ink CTA, no orange. Hygienic and modern,
   but it reads as a water-filter brand or SaaS, loses urgency, and fights the blue logo.
3. **Industrial Graphite**: graphite `#1C1F24`, concrete `#E7E5E1`, safety orange `#FF5A1F` with **dark** text
   (5.3:1), CTA only. Memorable, but it reads as demolition or heavy construction and is cold for a home visit.

## 3. Typography (override of the generator)
The generator proposed Inter + Playfair Display, which have no Hebrew glyphs, so they were rejected. Its
Hebrew pairing, Noto Sans Hebrew, is anonymous.

- **Display: Birzia** (self-hosted, already in the project) at 900/700. The brand's most characterful asset.
- **Body: Assistant** 400/600/700, 17px, line-height 1.7.
- **Annotations**: Assistant 700, tabular numerals, letter-spaced (section indices, labels).
- h1 `clamp(2.75rem, 7vw, 5.75rem)`, h2 `clamp(2rem, 4.2vw, 3.5rem)`.
- One colour per headline. Emphasis comes from weight and scale, not a rainbow.

## 4. Space, shape, depth
- 8px grid. Section padding `clamp(4rem, 9vw, 8rem)`.
- Radii: 6px for controls, 14px for media, 999px for pills. The 32–40px "bubble" radii are retired.
- Depth comes from layering real photos over drawn lines and masks. One shadow token:
  `0 18px 40px -24px rgba(11,31,58,.45)`.
- Hairlines: `1px solid rgba(11,31,58,.12)`.

## 5. Motion
- Easing `cubic-bezier(.2,.8,.2,1)`. 180ms for UI, 600–900ms for reveals.
- The scroll-driven pipe is decorative (`aria-hidden`) and updated with rAF from a passive scroll listener.
- `prefers-reduced-motion: reduce`: no reveals or ripples, and the pipe is drawn full.
- Hero text is never hidden at load (LCP, works without JS).

## 6. Components
- Buttons: `.btn-call` (copper), `.btn-wa` (WhatsApp green, ink text), `.btn-ghost` (ink outline).
  Minimum height 48px. Visible 3px water-colour focus ring.
- Section head: index number, hairline and title, aligned to the start (right) edge.
- Services: a numbered **schedule** with authored line icons, not a grid of identical glossy cards.
- Mobile action bar: always visible, call plus WhatsApp, safe-area aware.

## 7. Anti-patterns
- 3D/glossy AI icons, emoji icons, water-splash checkmarks
- Multi-colour headlines, gradient buttons, glassmorphism cards
- Identical card grids in consecutive sections
- New claims, numbers or testimonials (content stays as it is on the site)
- Animations that hide content before JS runs

## 8. Pre-delivery checklist
- [ ] Contrast at least 4.5:1, measured
- [ ] Visible focus everywhere
- [ ] `prefers-reduced-motion` honoured
- [ ] No horizontal scroll at 360 / 390 / 768 / 1024 / 1440
- [ ] One `<h1>` per page
- [ ] Call and WhatsApp one tap away on mobile
- [ ] SEO invariants diff clean (`tools/invariants.mjs`)

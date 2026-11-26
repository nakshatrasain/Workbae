# Workbae — design pass

Written before any component. Every component reads from `styles/tokens.css` (exposed to Tailwind in `tailwind.config.ts`).

## 1. Brief (5 lines)

1. **User:** a founder, freelancer, agency or team lead in Jaipur who just tapped a link on WhatsApp/Instagram. Mid-range Android, mobile data, a 2-minute gap.
2. **Feeling:** quiet luxury. Calm, warm, "a serious place for serious work."
3. **Hero moment:** a white architectural maquette of the building, warm light inside, that you can turn with a finger and that comes apart floor by floor as you scroll.
4. **Primary action:** "Book a visit" → enquiry form. The only terracotta-filled thing on any screen, plus a sticky bar on mobile.
5. **Reference vibe:** Aesop interiors (restraint, warm materials) · Apple product pages (scroll-driven 3D) · The Office Group / Second Home (calm workspace photography). Jaipur cue: sandstone / terracotta, used sparingly.

## 2. System

| | Value | Why |
|---|---|---|
| Background | bone `#F5F1EA` | warm paper; never pure white behind text |
| Surfaces | `#FFFFFF`, sand `#ECE6DC` | two steps, separated by tone not borders |
| Text | `#161412` / `#4A4540` / muted `#8A837A` | muted is **≥18px or decorative only** (3.4:1 on bone) |
| Accent | terracotta `#B5532E` → hover `#9C4524` | the one warm "do this" colour. White text on it = 5.1:1 |
| Dark variant | charcoal `#161412` bg, bone text, accent-on-dark `#E08A63` for small text | hero 3D, enquiry form |
| Type | Fraunces (display, opsz/soft axes) + Inter Tight (text) | serif with character = "made it"; grotesk = calm utility |
| Scale | 1.25 ratio from 16px; display clamps up to 96px | |
| Spacing | 8pt only (4 allowed for hairline gaps inside controls) | |
| Radius | 8 / 16 / 28 / full, concentric (outer = inner + padding) | |
| Elevation | 3 levels, all offset **+x +y** (light top-left) | |
| Motion | 150 / 300 / 600ms, one easing `cubic-bezier(0.22,1,0.36,1)` | arrives fast, settles slowly, like a heavy door |

## 3. Geometry & light

- **Light: top-left, everywhere.** UI shadows fall down-right; placeholder gradients highlight top-left; the 3D key light sits up-left of the building; photo grade lifts top-left.
- **Angle family:** orthogonal UI + one signature angle, **30°**. The building is viewed from a ~30° elevation; the hairline "section rules" and the map's one diagonal road are 30°. Nothing else rotates.
- **Grid:** 12 col, 24px gutter, 1280 max, 20px mobile side padding. Only the hero 3D breaks it (full bleed).
- **Eye path:** hero headline → CTA (left column) → building on the right, whose 30° slant points back down-left into the CTA. Every section ends on its button, aligned to the left text edge so the eye drops straight onto it.

## 4. Image direction

- Ratios: **4:5** portrait cards, **16:9** wide scenes, **1:1** details. `object-fit: cover` + explicit `object-position` per photo.
- Grade: one shared CSS overlay (`.photo-grade`): warm multiply + lifted shadows + soft top-left light. Mixed phone photos read as one family.
- Placeholders: warm blurred gradients in the exact ratio, with a small caption naming the shot (from `PHOTO_SHOTLIST.md`). No grey boxes.

## 5. Interaction states (form)

Empty (chips teach the options) · focus (terracotta ring) · inline error (human sentence, under the field) · submitting (button label changes, quiet pulse, no spinner) · failed (message + retry, input kept) · success (warm confirmation, WhatsApp with prefilled message, add-to-calendar if a date was chosen).

# Design Rules — sizes, spacing and parts used on every page

Added 22 December 2026. The rules live in one file, `src/styles/theme.css` ("DESIGN RULES"). Change a value there and
the whole website follows. **Do not write sizes by hand on a page** (`text-[17px]`, `py-[93px]` …). Use a class below.

## Text

| Class | Use | Phone → desktop |
|---|---|---|
| `t-h1` | The one big page title | 36 → 80 px |
| `t-h1-long` | Page title that is a sentence, a course, a retreat or an article | 32 → 64 px |
| `t-h2` | Section title | 28 → 56 px |
| `t-h2-sm` | Section title inside a narrow column | 24 → 40 px |
| `t-h3` / `t-h4` / `t-h5` | Card title / list title / name | 20 → 28 · 18 → 22 · 16 → 18 px |
| `t-quote` | Large quote or introduction | 20 → 30 px |
| `t-lead` / `t-body` / `t-small` / `t-note` | Reading text | 16 → 20 · 16 → 18 · 14 → 16 · 13 px |
| `t-eyebrow` / `t-label` | Small capital line above a title / tiny label | 13 → 16 · 13 px |
| `accent` | The teal Playfair italic words | takes the size around it |

One `<h1>` per page, then h2, then h3, without skipping. Nothing is smaller than 12 px.

## Layout

- Section: `<section className="sec">` with `<div className="wrap">` inside. Side margins 16 → 40 px, content at most 1440 px wide,
  same room above and below everywhere. The menu, page headers, sections and footer share the same left edge.
- Groups of cards: `grid-cards`. White card: `card`. Corners are 20 px; buttons and one-line fields are fully round.

## Parts (reuse, don't rebuild)

| Part | Where |
|---|---|
| `PageHero`, `PhotoCard`, `TeacherCard`, `ArticleCard`, `CardRow`, `PrevNext`, `BookingBox`, `DatePicker`, `TimePicker` | `Kit.tsx` |
| `SelectMenu`, `SectionBadge`, `GreenButton`, `OutlinedButton`, `ArrowCircleButton`, menu, footer | `ZenShared.tsx` |
| `TextField`, `CheckedField`, `FaqSection`, `PrimaryButton`, form sending | `SiteExtras.tsx` |

- Buttons: `btn` plus `btn-teal` (send a form), `btn-sage` (normal), `btn-outline` (second choice) or `btn-white` (with the arrow circle).
- Round icon buttons: `icon-btn`. Tags: `tag` (lilac, small corners; the same on photos). Lilac is never used for a button, green never for a tag.
- Fields: `CheckedField` or `TextField`, never a bare `<input>`, so mistakes get a message.
- Never use `<input type="date">`, `<input type="time">` or `<select>`: every browser draws its own. Use the pickers above.
- Icons come from `lucide-react`: 18 px in buttons and text, 20 px in round buttons and lists, 28 px in the phone menu.
- Every button must lead somewhere. `GreenButton` and the others need a `to`.

## Logo colours

Mark: `#ff1a05` (centre) → `#e0170c` → `#6b1f1d` (outer leaves). Words: `#5a1a19`. These are the original colours; saffron was tried on 22 December 2026 and taken back.
If the logo changes, also redo `favicon.ico`, `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png` and `og-cover.jpg`, and raise the `?v=` number in `index.html` and `SiteExtras.tsx`.

## Movement

0.2 s for colours, 0.3 s for things that open, 0.5 s for photos and panels. Visitors who switch on "reduce motion" see none.
`SmoothScroll.tsx` is not to be changed. The page's own scroll bar is hidden; lists in dropdowns use `ScrollList` (its bar stays visible, also on phones).

## Accessibility (WCAG 2.2 AA)

- Text on cream or white: `#151515`, `#434a4a` or `#074240`. The muted `#8b8a82` is for lines only, never for text.
- Every field has a name (`aria-label` or a visible label); every picture has `alt` (empty when it is only decoration).
- Everything works with Tab, Enter, Esc and the arrow keys. Touch targets are about 44 px.
- Moving rows stop under the mouse, a finger or the keyboard (the pause button was removed on request).

# CampusOS prototype: build conventions

The prototype is a separate Vite + React 19 + TypeScript + Tailwind v4 app in `prototype/`. It never touches the live Next.js app in the repo root.

## Source of truth

- **The brief:** `/private/tmp/claude-501/-Users-sjsiam-Servers-campusos/8d2fca1f-48bf-43a3-828a-87bb6c700e63/scratchpad/design-zip/`
  - PROMPT.md: the master instruction.
  - DESIGN.md: tokens, components, motion, accessibility and copy rules.
  - PROTOTYPE.md: routes, state matrix and fixtures.
  - WIREFRAME.md: content order for each page.
  - RESPONSIVE.md: behaviour at each screen size.
  - WORKFLOW.md: flows and the UAT checklist.
- **The screenshots** in `page-references/` contain **real people's names and NIMs**. Use them only to understand structure. Never copy names, NIMs or photos into the UI. Every person and course in the UI comes from `src/lib/fixtures.ts`.

## Language and copy

- The UI is in **Indonesian**, natural and plain. Use sentence case.
- Copy rules:
  - No exclamation marks.
  - No em dashes in UI copy.
  - No marketing fluff.
  - No promises of real-time data, grades, real attendance, integrations or AI.
- Simulated results are always labelled as demo, e.g. "Tercatat (demo)", or with `<DemoTag/>`.
- Dates come from the helpers in `src/lib/format.ts`. The demo clock is `DEMO_NOW`, Senin 30 November 2026, 09.20 WIB. Never use `new Date()` for "now".

## Building blocks (use these, don't re-invent)

Import shared building blocks from:
- `src/components/ui/Button.tsx`: `Button` (variants primary/secondary/tertiary/destructive/on-forest; `loading`, `disabledReason`, `icon`), `ButtonLink`, `IconButton` (always has a `label`).
- `src/components/ui/forms.tsx`: `Field`, `TextInput`, `TextArea`, `PasswordInput`, `SearchInput` (debounced, clear button), `Switch`, `Segmented` (exclusive choice, radiogroup), `Combobox` (select; add `searchable` for the semester combobox), `Checkbox`.
- `src/components/ui/overlay.tsx`: `Dialog` (variant `dialog` | `sheet` | `drawer`; `busy` blocks closing while a mock request runs), `Menu`, `Popover`, `Tooltip`.
- `src/components/ui/display.tsx`:
  - containers and headers: `Card`, `SectionHeader`, `PageHeader` (one H1 per page), `Breadcrumb`;
  - status: `Badge` (tones neutral/success/warning/danger/info/brand), `DemoTag`, `Alert`;
  - states: `EmptyState`, `ErrorState` (offline-aware, with `onRetry`), `Skeleton`, `SkeletonList`, `SyncNote` ("Data terakhir diperbarui …" plus refresh, stale variant);
  - data: `Avatar`, `Tabs` (roving focus), `Accordion`, `Pagination`, `ResponsiveTable` (a table at ≥1024px, label/value cards below), `AttachmentRow`.
- `src/lib/demo.tsx`:
  - `useDemo()`: `user`, `online`, `toast(text, tone)`, `install`, `lastSync`, `markSynced`.
  - `useViewState()`: returns `"normal" | "loading" | "empty" | "error" | "stale"` from the Demo panel or `?state=`.
  - `useMockAction()`: returns a promise that resolves after ~900ms, or rejects when offline or with `{fail:true}`.
  - `usePref(key, default)`: persists non-sensitive UI preferences.
- Icons: **lucide-react only** for product icons (outline, `size-5` or `size-6`, plus `aria-hidden`). Bootstrap Icons (`<i class="bi bi-…">`) only for social-media glyphs.

If a building block is missing, write it **inside your own page file** or in `src/components/<area>/`. **Do not edit** these files:
- `src/components/ui/*`
- `src/layouts/*`
- `src/lib/*` (exception: the public pages agent owns `src/lib/docs.ts`)
- `src/main.tsx`
- `src/styles.css`

If one of them genuinely needs changing, say so in your report.

## Page pattern

Every data page handles **every** state from PROTOTYPE §4:

```tsx
const view = useViewState();             // normal | loading | empty | error | stale
const { online } = useDemo();
if (view === "loading") return <><PageHeader …/><SkeletonList rows={4} /></>;
if (view === "error") return <><PageHeader …/><ErrorState onRetry={() => …} /></>;
const rows = view === "empty" ? [] : fixtureRows;
// stale → <SyncNote stale onRefresh=…/>; offline → disable network actions with a disabledReason.
```

- Default export a component from the existing stub file (`src/pages/app/X.tsx` or `src/pages/public/X.tsx`). Keep the file name.
- The app shell already provides the header, back button on mobile, breadcrumb on desktop, bottom nav, rail and sidebar. Pages render only their content and start with `PageHeader` (H1). Don't add another page-level back button on mobile, since the header has one. On desktop the breadcrumb covers it.
- Layout:
  - Mobile is the primary design. Tablet and desktop *recompose* the layout rather than stretching it. Use `md:` (≥768) and `lg:` (≥1024).
  - Lists and forms use `max-w-[760px]`–`max-w-[900px]`. Grids use up to the full width.
  - Use `min-w-0` on flex and grid children, `[overflow-wrap:anywhere]` for long codes and URLs, and `grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))]` for card grids.
  - There must be no horizontal page overflow at 320px.
- Visual direction: "an organised study space". It's like a white notebook with green and yellow markers.
  - Forest green (`bg-forest`) is a *focus panel*, used at most once per page, usually the summary or hero.
  - Yellow is for due-soon and attention only. Never use yellow text on white; use `text-yellow-ink` on `bg-yellow-soft`.
  - Mostly neutral surfaces: `bg-surface` cards with `border-line`, radius `rounded-lg` (16px) for cards and `rounded-md` (12px) for controls.
  - No gradients, glows, glassmorphism, emoji icons, fintech metaphors, fake stats or testimonials.
  - No grids of identical cards without hierarchy.
- Typography tokens: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-label`, `text-caption`. Weights: 700 for headings, 600 for labels, 400–500 for body. Use `tabular` for times and counts.
- Status is always **icon plus text**, never colour alone. Touch targets are ≥44px. Every control has a visible focus ring (the default; don't remove outlines).
- Motion: only the Tailwind animate tokens (`animate-pop-in`, `animate-sheet-up`, `animate-fade-in`) or transitions of colour, opacity and transform at 120–240ms. Hover effects only on `hover:`, which Tailwind v4 already limits to hover-capable devices.
- Every button does something: a mock action with feedback (toast or inline status), navigation, or an explanation dialog for out-of-scope actions. No dead buttons.
- Offline: actions that need a network are `disabled` with `disabledReason="Perlu koneksi internet"`. Never queue attendance or submissions.

## Checks before you report

- `cd /Users/sjsiam/Servers/campusos/prototype && npx tsc -b` must pass with no errors.
- The dev server is already running at http://localhost:5173.
  - To sign in, set `localStorage.setItem('cos.session', JSON.stringify('student'))` (or `'student-assistant'`), or use /login once it's built.
  - Check your pages at 390, 834 and 1440 widths if you have a browser tool. Otherwise state "not visually checked".
- Report:
  - the files changed;
  - each route, with the states it demos;
  - anything you couldn't do or that needs a shared-file change.

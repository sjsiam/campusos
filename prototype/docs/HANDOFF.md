# CampusOS prototype handoff

**Built:** 1 December 2026
**From:** the "CampusOS – Claude Design" brief (PROMPT, DESIGN, PROTOTYPE, WIREFRAME, RESPONSIVE, WORKFLOW)
**Scope:** a navigable, high-fidelity frontend prototype with mock data.
- There is no backend.
- It makes no requests to campus systems.
- It is separate from the live CampusOS app (`/app` in the repo root is untouched).

## Running it

```bash
cd prototype
npm install
npm run dev
```

The dev command opens http://localhost:5173. `npm run build` produces `dist/`.

- **Sign in:** use `/login` and any non-empty password. Two demo accounts are available: Mahasiswa, or Asisten lab, which unlocks the assistant routes.
- **Demo panel:** open it from the account menu, the Lainnya page, the public footer or the login page. It switches:
  - the account role;
  - online/offline;
  - "update available";
  - the install state;
  - the page state: normal, loading, empty, error or stale.

  You can also deep-link a page state with `?state=empty`, `?state=loading` and so on.
- **Demo clock:** fixed at **Senin, 30 November 2026, 09.20 WIB**, so states are reproducible. At that time Pemrograman Dasar is in progress and attendance is open.

## Stack and structure

- **Stack:** Vite 8, React 19, React Router 7, TypeScript, Tailwind v4 (tokens as CSS variables in `src/styles.css`), lucide-react, Lenis (public pages on desktop only), and Plus Jakarta Sans served from the app's own build.
- **Social icons:** Bootstrap Icons from a pinned CDN, used for social glyphs only.
- **Folders:**
  - `src/lib/`: tokens, helpers, fixtures (`fixtures.ts`, all fictional), docs content, nav model and the demo runtime.
  - `src/components/ui/`: shared building blocks (button, forms, combobox, dialog/sheet/drawer, menu, popover, tooltip, tabs, accordion, responsive table, states).
  - `src/layouts/`: three shells.
    - **Public:** sticky header that collapses while scrolling, footer, Lenis.
    - **App:** bottom nav with 5 tabs on mobile; 72px rail plus drawer on tablet; sidebar that collapses from 256px to 72px on desktop; global search (Ctrl/⌘ K); offline and update banners.
    - **Login.**
- **Docs:** `docs/AUDIT.md` maps REF01–REF27 to routes and holds the skill log. `CONVENTIONS.md` has the build rules.

## Screen inventory (46 routes)

| Shell | Routes |
|---|---|
| **Public** (P01–P05) | `/`, `/docs`, `/docs/:slug` (14 articles), `/changelog`, `/changelog/:version`, 404 |
| **Auth** (A01) | `/login`: demo accounts, validation, offline error, `?expired=1`, return to `next` |
| **Home and schedule** (H01, S01–S03) | `/app`, `/app/jadwal`, `/app/jadwal/semester`, `/app/kalender` |
| **Academic** (A02–A04, L01–L02, O10) | `/app/absensi`, `/app/rps`, `/app/kontrak-kuliah`, `/app/asisten-lab/absensi`, `/app/asisten-lab/jadwal` (role-guarded), `/app/akademik`, `/app/akademik/:module` |
| **Classes** (C01–C05) | `/app/kelas`, `/app/kelas/arsip`, `/app/kelas/:id` (Sesi, Asesmen, Peserta via `?tab=peserta`, Kelompok, Info), `/app/kelas/:id/presensi` |
| **Tasks** (T01–T02) | `/app/tugas`, `/app/tugas/:id` (a shared task store, so a task marked done updates the list and Beranda) |
| **Secondary** (O01–O14) | `/app/lainnya`, `/app/jelajah`, `/app/obrolan` + `/:id` (split view on desktop), `/app/berita` + `/:id`, `/app/profil`, `/app/akun`, `/app/pengaturan`, `/app/notifikasi`, `/app/media`, `/app/alat-belajar`, `/app/bantuan`, `/app/sosial`, `/app/install`, in-app 404 |

## QA results

These were run on 1 December 2026 in the Claude desktop browser pane (Chromium). Anything not run says **NOT TESTED**.

| ID | Check | Result | Evidence or notes |
|---|---|---|---|
| U01 | Landing → login demo → protected route → logout | **PASS** | `/app/tugas/t1` while signed out redirects to `/login?next=…`. An empty password gives an inline error and focus moves to the field. After sign-in you return to the task. Logout goes through a confirmation. |
| U02 | Beranda empty, loading, stale | **PASS** | `?state=empty` shows "Tidak ada kelas hari ini", the loading skeleton keeps the layout in place, and the stale note offers a refresh. |
| U03 | Semester filter apply, search, pagination | PASS (code review), partly visual | Shared `TermList`: the draft filter applies only on "Tampilkan data", and a newer request always wins. |
| U04 | Calendar week, filters, event detail | **PASS** (visual at 1280) | Week grid, now line at 09.20 and deadline row checked. Overlapping events on Rabu were checked visually. |
| U05 | Attendance not yet, offline, eligible | **PASS** | Offline: "Absen sekarang" is disabled with "Perlu koneksi internet". Eligible opens a confirmation that can't be submitted twice. Nothing is queued. |
| U06 | Classes, detail, participants | **PASS** (visual at 390) | Tabs stay in sync with `?tab=`. Participant names are fictional. |
| U07 | Task detail: mark done → list | **PASS** | After the confirmation, Ditugaskan 5→4 and Selesai 2→3. Escape closes the dialog and focus returns to the trigger. |
| U08 | Assistant vs student role guard | **PASS** | As a student, the assistant routes render "Akses tidak tersedia" (with an H1). |
| U09 | Settings toggle save, rollback | NOT TESTED in browser | Implemented: optimistic save, then saved or error with rollback, announced in a live region. |
| U10 | Docs search, anchors, previous/next, mobile drawer | Partly visual | Rendered at 320 and 834. Keyboard check of the table of contents NOT TESTED. |
| U11 | Changelog demo, stale, error, detail | Partly visual | No fake sync time. The GitHub source is plain text that can't be clicked. |
| U12 | PWA offline, update, install | **PASS** (simulated) | The offline banner appears on the `offline` event. The update banner asks before reloading. The manifest and versioned service worker are in the build. Real install was **NOT TESTED** on a device. |
| U13 | No page overflow at 320 / 834 | **PASS** | All 46 routes were scanned at 320px and 20 at 834px. scrollWidth equals the viewport, and every page has exactly one H1. Three overflow bugs were found and fixed: the landing hero grid, the Absensi side column, and the long badge on Akun. |
| U14 | Keyboard, contrast, reduced motion | **PASS**, partial | Skip link is first in tab order. Focus rings are visible. Token contrast was computed: body text 6.0–14.9:1, control border 3.6:1, focus ring 6.0:1. Disabled buttons were restyled for readability. `prefers-reduced-motion` and the in-app "Kurangi gerakan" both turn motion off. A full axe/screen-reader audit is **NOT TESTED**: the automated axe run was blocked in this environment. |
| U15 | Skill preflight, visual audit | **PASS** | All 9 repos were loaded and logged in `docs/AUDIT.md`. No fintech visuals were used. |

**Not tested at all:**
- real iOS/Android devices;
- Safari and Firefox;
- 200% zoom;
- forced colours;
- Lighthouse/performance;
- screen readers (VoiceOver/TalkBack).

## Acceptance criteria (PROMPT §10)

- **REF01–REF27 mapped:** yes, in `docs/AUDIT.md`. Items seen only as menu entries are labelled placeholders.
- **Landing, Docs, Changelog, login and every module in PROTOTYPE.md:** yes, 46 routes.
- **Mobile-first, with tablet and desktop recomposed:** yes. No global overflow was found at 320 or 834. 390, 768, 1024 and 1440 were checked visually only for key screens.
- **White–green–yellow, no unexplained financial elements:** yes.
- **States:** loading, empty, error, offline, permission and disabled-with-reason all exist. No real sync is claimed; everything is labelled "Data contoh" or "(demo)".
- **Custom UI:**
  - **Yes:** combobox, menu, tabs, sheet, toast, accordion, switch and custom scrollbar.
  - **Lenis:** public pages on desktop only, with a fallback.
  - **Header:** collapses on scroll and shows again on focus.
  - **Sidebar:** collapses from 256px to 72px with a 220ms transition.
  - **Reduced motion:** respected.
- **No real personal data, testimonials, dead-looking links or credentials:** yes. The social hub is empty until links are verified.
- **Skill log:** complete. The test report marks NOT TESTED honestly.

## Differences from the brief (and why)

1. **The prototype runs on its own demo clock** (30 Nov 2026, 09.20). This was needed for reproducible states.
2. **No floating demo button.** It covered content on phones, so the panel opens from the account menu, Lainnya, the footer and the login page.
3. **Docs table of contents.** The sticky TOC appears only from 1280px. Below that it is a "Di halaman ini" accordion, because at 1024px three columns left the article about 430px wide.
4. **Calendar event details** open in a sheet at every size (centred from 768px), not a desktop popover. It works the same way with keyboard and touch.
5. **Mobile semester filter** is stacked inline rather than in a filter sheet. A combobox inside a scrolling sheet would be clipped.
6. **Text size preference** is stored and previewed but not applied app-wide, because the type scale uses px tokens.
7. **One JS bundle** (190 KB gzip). Routes aren't code-split yet, which would be a quick LCP win if needed.

## Open decisions (BELUM DIPUTUSKAN)

- Final name and logo.
- Authentication provider and official APIs for SIM Kuliah, EdLink and Google Classroom.
- Data ownership and permissions.
- Attendance and submission rules, including late work.
- AI provider for Alat belajar.
- Verified social links.
- GitHub release webhook storage.
- Backend and deploy.
- Caching of private data and push permission.
- How this prototype relates to the live CampusOS app (class-rep updates, push reminders, EN/ID, Google sign-in). It covers none of those, as the brief didn't include them.

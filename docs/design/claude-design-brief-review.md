# Review: "CampusOS – Claude Design" brief

**Reviewed:** 1 December 2026
**What was reviewed:** the zip containing PROMPT, DESIGN, PROTOTYPE, WIREFRAME, RESPONSIVE and WORKFLOW, 27 page screenshots and 4 style pictures.
**Compared against:** the live app (v1.0 "First Bell"), the approved design (board v3) and the next-release plan (v1.1 / v1.2 / v1.3).

---

## In short

The brief does two things at once:

1. **It gives CampusOS a new look:** white, forest green and gold, the Plus Jakarta Sans font, calmer cards, and clear accessibility rules. This part is good and worth considering.
2. **It changes what CampusOS is.** Instead of "your schedule, assignments and verified class changes", it becomes **one app that copies SIM Kuliah, EdLink and Google Classroom together**, with about 40 screens: attendance, RPS, kontrak kuliah, class participants, chat, news, AI study tools, and more.

**Part 2 is the problem.** We have no way to get real data from SIM Kuliah or EdLink, so most of those screens would show made-up data. The brief also **leaves out the features that make CampusOS different**, such as verified class-rep updates and push reminders.

**Recommendation:**
- Take the visual style, after a mock-up the team approves.
- Take a few ideas that already fit our plan.
- Don't build the full 40-screen copy.
- Before the brief is uploaded anywhere, fix the privacy problem described in section 5.

---

## 1. Worth taking

| From the brief | Where it fits |
|---|---|
| White / forest green / gold colour scheme, Plus Jakarta Sans, softer cards | A **"new look"** for the screens we already have. Needs a mock-up and approval first, because board v3 (teal) is the approved design today. |
| Clear colour and contrast rules (no yellow text on white, focus rings, 44 px touch targets) | Matches what we already follow. Keep. |
| 5-tab bottom bar: **Beranda, Jadwal, Kelas, Tugas, Lainnya** | Today we have 3 tabs (Today, Assignments, Updates). A **Kelas** (my classes) tab and a **Lainnya** (more) tab make sense as the app grows. Updates would sit inside Beranda and Kelas. |
| Week calendar with filters | Already in our plan (v1.2, week view). |
| Assignment tabs: *Ditugaskan / Belum diserahkan / Selesai*, plus a "no deadline" group | Matches "Mark as done" (v1.1). |
| Public **Docs/Help** page and **Changelog** page from GitHub releases | Matches the public feedback/changelog idea (v1.2) and the help page (v1.3). |
| Install guide page, "update available", clear offline states | Matches "Works offline" (v1.2). |
| Notification settings per class | Matches "Choose your reminders" (v1.2). |

## 2. Would only be fake

We can't get this data. SIM Kuliah and EdLink have no public connection for outside apps. Logging in with students' passwords, or copying data from those sites, would be unsafe and against campus rules. The brief itself says these must be demo-only.

- **Absensi** (attendance), for students and for lab assistants
- **RPS** and **Kontrak Kuliah** documents
- Class **participants** and attendance counts (hadir / sakit / izin / alpa)
- **Obrolan** (chat), **Berita** (news), **Jelajah** (Kelas Merdeka / SPADA), **Media**
- **MyAcademic** shortcuts: KRS, KHS, Keuangan, Kartu Mahasiswa, Tugas Akhir…
- **Alat belajar** (AI study tools copied from Classroom's Gemini menu)

Showing judges or students screens full of fake data that look real is risky. It hurts trust when people find out nothing behind them works.

**One exception:** Google Classroom does have an official, permitted connection. A student could choose to link their Classroom so their assignments appear in CampusOS automatically. That would be real, not fake. It's a good candidate for a later release, and it needs Google's approval process.

## 3. What the brief drops from today's app

This is the biggest issue. Building the brief as written would **remove** these:

| Today's CampusOS | In the brief |
|---|---|
| **Verified class-rep updates** (lecturer absent, room changed): our main feature and the case requirement (c) | Not mentioned at all |
| **Push reminders and alerts** (30 min before class, 24 h / 1 h before deadlines, change alerts), tested on iPhone | Only a settings page, with no reminders described |
| **English + Indonesian** (and the global plan) | Indonesian only |
| **Dark mode** | "Not requested" |
| **Google sign-in** | A demo email/NIM + password form |
| **Fill from KRS** | Not mentioned |
| **Real USK timetable** (11 classes) | Made-up sample data |

## 4. Clashes with what we agreed

- **Board v3** was approved by Siam on 26 November. A new colour scheme replaces it, which is fine, but it's a decision the team should make on purpose.
- **Cuts agreed on 26 November** (no changelog page, no week timetable for now) come back. Fine for v1.2, but not before.
- The **next-release plan** (v1.1 "Roll Call") focuses on class reps, editing assignments and marking them done. The brief doesn't cover these.
- **Size:** about 40 screens × 3 screen sizes × every loading/empty/error state. That's **weeks of work**, not days.
- New tools the brief asks for (smooth-scroll library, a second icon set from a CDN) aren't needed for our app. They're small, but each one is extra to maintain.

## 5. Privacy problem: fix before sharing

The screenshots show **real personal data**:
- the full names and NIMs of classmates in a participant list (40 students);
- Alfiz's name on the SIM Kuliah screen;
- possibly more in the other screenshots.

These people didn't agree to be shared. **Before uploading the zip to Claude Design or anywhere else:**
1. **Blur or crop** the names, NIMs, photos and any other personal details in every screenshot.
2. **Never commit these screenshots** to our GitHub repo. It's public.

The brief already says not to use real personal data in the design, but the screenshots themselves still contain it.

---

## Suggested next steps

1. **Team decides what CampusOS is:**
   - **(a)** our app: schedule, assignments, verified class changes and reminders, made beautiful; or
   - **(b)** an all-in-one replacement for SIM Kuliah, EdLink and Classroom.

   We recommend **(a)**: it's real, it works today, and it matches the case. Ideas from (b) can join later, only where a real data source exists, like Google Classroom.
2. If (a): the **Designer mocks up the new green/gold look on our real screens** (Today, Assignments, Updates, the sign-in flow and a class page), plus the 5-tab layout. The team approves it before anything is built.
3. If the brief still goes to Claude Design, **edit it first**:
   - blur the screenshots;
   - add our core features (class-rep updates, reminders, Fill from KRS);
   - keep English + Indonesian and dark mode;
   - keep Google sign-in;
   - mark attendance, RPS, chat and the other unreachable modules as "future idea, not built".

## Questions for the team

- [ ] Do we stay with **(a) our app, new look** or go to **(b) all-in-one**?
- [ ] Do we like **green + gold** better than the current **teal**?
- [ ] Should **Kelas** and **Lainnya** tabs be added (5 tabs instead of 3)?
- [ ] Is **Google Classroom sync** worth adding to the plan (v1.2 or v1.3)?
- [ ] Who will **blur the screenshots** before the brief is shared?

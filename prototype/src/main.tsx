import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, useLocation } from "react-router-dom";
import "./styles.css";
import { DemoProvider, useDemo } from "./lib/demo";
import { courseById, conversations, news, taskById, academicModules } from "./lib/fixtures";
import { docBySlug } from "./lib/docs";
import type { RouteHandle } from "./lib/hooks";
import { PublicLayout } from "./layouts/PublicLayout";
import { RequireAuth } from "./layouts/AppLayout";
import { EmptyState } from "./components/ui/display";
import { ButtonLink } from "./components/ui/Button";
import { ShieldOff } from "lucide-react";

import Landing from "./pages/public/Landing";
import Docs from "./pages/public/Docs";
import DocArticle from "./pages/public/DocArticle";
import Changelog from "./pages/public/Changelog";
import ChangelogVersion from "./pages/public/ChangelogVersion";
import Login from "./pages/public/Login";
import NotFound from "./pages/public/NotFound";

import Home from "./pages/app/Home";
import ScheduleToday from "./pages/app/ScheduleToday";
import ScheduleSemester from "./pages/app/ScheduleSemester";
import Calendar from "./pages/app/Calendar";
import Attendance from "./pages/app/Attendance";
import Rps from "./pages/app/Rps";
import Contract from "./pages/app/Contract";
import AssistantAttendance from "./pages/app/AssistantAttendance";
import AssistantSchedule from "./pages/app/AssistantSchedule";
import Classes from "./pages/app/Classes";
import ClassesArchive from "./pages/app/ClassesArchive";
import ClassDetail from "./pages/app/ClassDetail";
import ClassPresence from "./pages/app/ClassPresence";
import Tasks from "./pages/app/Tasks";
import TaskDetail from "./pages/app/TaskDetail";
import More from "./pages/app/More";
import Explore from "./pages/app/Explore";
import Chat from "./pages/app/Chat";
import ChatThread from "./pages/app/ChatThread";
import News from "./pages/app/News";
import NewsDetail from "./pages/app/NewsDetail";
import Profile from "./pages/app/Profile";
import Account from "./pages/app/Account";
import Settings from "./pages/app/Settings";
import Notifications from "./pages/app/Notifications";
import Media from "./pages/app/Media";
import Academic from "./pages/app/Academic";
import AcademicModule from "./pages/app/AcademicModule";
import StudyTools from "./pages/app/StudyTools";
import Help from "./pages/app/Help";
import Social from "./pages/app/Social";
import Install from "./pages/app/Install";

/** Role guard for lab-assistant routes (WORKFLOW §2: guard, not just a hidden menu). */
function RequireAssistant() {
  const { user } = useDemo();
  if (user?.role !== "student-assistant")
    return (
      <>
      <h1 className="sr-only">Akses tidak tersedia</h1>
      <EmptyState icon={<ShieldOff />} title="Akses tidak tersedia" action={<ButtonLink to="/app" variant="secondary">Kembali ke beranda</ButtonLink>}>
        Halaman ini hanya untuk akun dengan peran asisten lab. Akun demo Anda saat ini berperan sebagai mahasiswa.
      </EmptyState>
      </>
    );
  return <Outlet />;
}

function LoginGate() {
  const { user } = useDemo();
  const loc = useLocation();
  const next = new URLSearchParams(loc.search).get("next");
  if (user) return <Navigate to={next && next.startsWith("/app") ? next : "/app"} replace />;
  return <Login />;
}

const h = (title: RouteHandle["title"], parent?: RouteHandle["parent"]): RouteHandle => ({ title, parent });
const lainnya = { label: "Lainnya", to: "/app/lainnya" };

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Landing />, handle: h("CampusOS") },
      { path: "/docs", element: <Docs />, handle: h("Dokumentasi") },
      { path: "/docs/:slug", element: <DocArticle />, handle: h((p) => docBySlug(p.slug!)?.title ?? "Panduan tidak ditemukan", { label: "Dokumentasi", to: "/docs" }) },
      { path: "/changelog", element: <Changelog />, handle: h("Changelog") },
      { path: "/changelog/:version", element: <ChangelogVersion />, handle: h((p) => `Versi ${p.version}`, { label: "Changelog", to: "/changelog" }) },
    ],
  },
  { path: "/login", element: <LoginGate />, handle: h("Masuk") },
  {
    path: "/app",
    element: <RequireAuth />,
    children: [
      { index: true, element: <Home />, handle: h("Beranda") },
      { path: "jadwal", element: <ScheduleToday />, handle: h("Jadwal") },
      { path: "jadwal/semester", element: <ScheduleSemester />, handle: h("Jadwal semester", { label: "Jadwal", to: "/app/jadwal" }) },
      { path: "kalender", element: <Calendar />, handle: h("Kalender", { label: "Jadwal", to: "/app/jadwal" }) },
      { path: "absensi", element: <Attendance />, handle: h("Absensi", lainnya) },
      { path: "rps", element: <Rps />, handle: h("RPS", lainnya) },
      { path: "kontrak-kuliah", element: <Contract />, handle: h("Kontrak kuliah", lainnya) },
      {
        path: "asisten-lab",
        element: <RequireAssistant />,
        children: [
          { path: "absensi", element: <AssistantAttendance />, handle: h("Absensi asisten lab", lainnya) },
          { path: "jadwal", element: <AssistantSchedule />, handle: h("Jadwal asisten lab", lainnya) },
        ],
      },
      { path: "kelas", element: <Classes />, handle: h("Kelas") },
      { path: "kelas/arsip", element: <ClassesArchive />, handle: h("Kelas diarsipkan", { label: "Kelas", to: "/app/kelas" }) },
      { path: "kelas/:id", element: <ClassDetail />, handle: h((p) => courseById(p.id!)?.title ?? "Kelas tidak ditemukan", { label: "Kelas", to: "/app/kelas" }) },
      { path: "kelas/:id/presensi", element: <ClassPresence />, handle: h("Detail presensi", { label: "Kelas", to: "/app/kelas" }) },
      { path: "tugas", element: <Tasks />, handle: h("Tugas") },
      { path: "tugas/:id", element: <TaskDetail />, handle: h((p) => taskById(p.id!)?.title ?? "Tugas tidak ditemukan", { label: "Tugas", to: "/app/tugas" }) },
      { path: "lainnya", element: <More />, handle: h("Lainnya") },
      { path: "jelajah", element: <Explore />, handle: h("Jelajah", lainnya) },
      { path: "obrolan", element: <Chat />, handle: h("Obrolan", lainnya) },
      { path: "obrolan/:id", element: <ChatThread />, handle: h((p) => conversations.find((c) => c.id === p.id)?.name ?? "Percakapan", { label: "Obrolan", to: "/app/obrolan" }) },
      { path: "berita", element: <News />, handle: h("Berita", lainnya) },
      { path: "berita/:id", element: <NewsDetail />, handle: h((p) => news.find((n) => n.id === p.id)?.title ?? "Berita", { label: "Berita", to: "/app/berita" }) },
      { path: "profil", element: <Profile />, handle: h("Profil", lainnya) },
      { path: "akun", element: <Account />, handle: h("Kelola akun", lainnya) },
      { path: "pengaturan", element: <Settings />, handle: h("Pengaturan", lainnya) },
      { path: "notifikasi", element: <Notifications />, handle: h("Notifikasi", lainnya) },
      { path: "media", element: <Media />, handle: h("Media", lainnya) },
      { path: "akademik", element: <Academic />, handle: h("MyAcademic", lainnya) },
      { path: "akademik/:module", element: <AcademicModule />, handle: h((p) => academicModules.find((m) => m.slug === p.module)?.title ?? "Modul", { label: "MyAcademic", to: "/app/akademik" }) },
      { path: "alat-belajar", element: <StudyTools />, handle: h("Alat belajar", lainnya) },
      { path: "bantuan", element: <Help />, handle: h("Bantuan", lainnya) },
      { path: "sosial", element: <Social />, handle: h("Sosial", lainnya) },
      { path: "install", element: <Install />, handle: h("Pasang aplikasi", lainnya) },
      { path: "*", element: <NotFound inApp />, handle: h("Halaman tidak ditemukan") },
    ],
  },
  { element: <PublicLayout />, children: [{ path: "*", element: <NotFound />, handle: h("Halaman tidak ditemukan") }] },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoProvider>
      <RouterProvider router={router} />
    </DemoProvider>
  </StrictMode>,
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => { /* prototype still works without it */ }));
}

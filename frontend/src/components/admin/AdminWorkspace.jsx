"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { resetAdminStore, useAdminStore } from "@/lib/adminStore";
import AdminDashboardTab from "./AdminDashboardTab";
import AdminLessonsTab from "./AdminLessonsTab";
import AdminLessonWizard from "./AdminLessonWizard";
import AdminQuizTab from "./AdminQuizTab";
import AdminUsersTab from "./AdminUsersTab";

const NAV_ITEMS = [
  { id: "dashboard", label: "Tổng quan", icon: "📊" },
  { id: "lessons", label: "Quản lý bài học", icon: "📚" },
  { id: "create", label: "Tạo bài học mới", icon: "✨" },
  { id: "quiz", label: "Ngân hàng Quiz", icon: "❓" },
  { id: "users", label: "Người dùng & Tiến độ", icon: "👥" },
];

export default function AdminWorkspace() {
  const store = useAdminStore();
  const [activeNav, setActiveNav] = useState("dashboard");
  const [editingLesson, setEditingLesson] = useState(null);
  const [wizardInitialStep, setWizardInitialStep] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 3500);
  };

  const openCreateWizard = () => {
    setEditingLesson(null);
    setWizardInitialStep(0);
    setActiveNav("create");
    setMobileMenuOpen(false);
  };

  const openEditWizard = (lesson, initialStep = 0) => {
    setEditingLesson(lesson);
    setWizardInitialStep(initialStep);
    setActiveNav("create");
    setMobileMenuOpen(false);
  };

  const handleLessonSaved = (saved, wasEditing) => {
    setEditingLesson(null);
    setActiveNav("lessons");
    showToast(
      wasEditing
        ? `Đã cập nhật bài học "${saved.title}".`
        : `Đã tạo thành công bài học "${saved.title}".`
    );
  };

  const handleResetSeed = () => {
    if (
      window.confirm(
        "Khôi phục toàn bộ dữ liệu quản trị về 50 bài học gốc ban đầu?"
      )
    ) {
      resetAdminStore();
      setEditingLesson(null);
      showToast("Đã khôi phục dữ liệu mặc định (50 bài học gốc).");
    }
  };

  const pageHeading =
    activeNav === "dashboard"
      ? "Tổng quan hệ thống STEM Lab"
      : activeNav === "lessons"
        ? "Quản lý Bài học & Thí nghiệm"
        : activeNav === "create"
          ? editingLesson
            ? "Chỉnh sửa bài học (5 bước)"
            : "Tạo bài học mới (5 bước)"
          : activeNav === "quiz"
            ? "Quản lý Ngân hàng Câu hỏi Quiz"
            : "Quản lý Người dùng & Tiến độ học tập";

  return (
    <div className="flex min-h-screen bg-background">
      {/* ===== SIDEBAR TRÁI (DESKTOP) ===== */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border/80 bg-surface lg:flex">
        <div className="flex items-center gap-2.5 border-b border-border/70 px-5 py-4">
          <Image
            src="/images/header/logo-icon.png"
            alt="STEM Lab"
            width={34}
            height={34}
            className="h-8 w-8 object-contain"
          />
          <div>
            <p className="text-sm font-black tracking-tight text-primary-dark">
              STEM LAB
            </p>
            <p className="text-[11px] font-semibold text-text-muted">
              Admin Dashboard
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Menu quản trị">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === "create") {
                    openCreateWizard();
                  } else {
                    setEditingLesson(null);
                    setActiveNav(item.id);
                  }
                }}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-primary text-white shadow-xs"
                    : "text-text-secondary hover:bg-secondary-light hover:text-primary-dark"
                }`}
              >
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-border/70 p-4">
          <button
            type="button"
            onClick={handleResetSeed}
            className="w-full cursor-pointer rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-secondary transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
          >
            ↺ Khôi phục dữ liệu mẫu
          </button>
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-secondary-light px-3 py-2 text-xs font-bold text-primary-dark transition-colors hover:bg-primary hover:text-white"
          >
            ← Về giao diện học sinh
          </Link>
        </div>
      </aside>

      {/* ===== KHU VỰC NỘI DUNG CHÍNH ===== */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-surface/95 px-4 py-3.5 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu quản trị"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-sm font-bold text-text-primary lg:hidden"
            >
              ☰
            </button>
            <div>
              <h1 className="text-base font-extrabold text-text-primary sm:text-lg">
                {pageHeading}
              </h1>
              <p className="hidden text-xs text-text-muted sm:block">
                Quản lý nội dung bài học, mô phỏng, câu hỏi củng cố và tài khoản
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeNav !== "create" && (
              <button
                type="button"
                onClick={openCreateWizard}
                className="cursor-pointer rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
              >
                + Tạo bài học
              </button>
            )}
            <Link
              href="/lop-8/khtn"
              className="hidden rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-secondary hover:border-primary/40 hover:text-primary sm:inline-flex"
            >
              Xem trang học ↗
            </Link>
          </div>
        </header>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="border-b border-border bg-surface p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === "create") {
                      openCreateWizard();
                    } else {
                      setEditingLesson(null);
                      setActiveNav(item.id);
                      setMobileMenuOpen(false);
                    }
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                    activeNav === item.id
                      ? "bg-primary text-white"
                      : "bg-background text-text-secondary"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={handleResetSeed}
                className="flex-1 cursor-pointer rounded-xl border border-border bg-background py-2 text-xs font-semibold text-text-secondary"
              >
                ↺ Khôi phục mẫu
              </button>
              <Link
                href="/"
                className="flex-1 rounded-xl bg-secondary-light py-2 text-center text-xs font-bold text-primary-dark"
              >
                ← Trang học sinh
              </Link>
            </div>
          </div>
        )}

        {/* Toast thông báo */}
        {toast && (
          <div className="mx-4 mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900 sm:mx-6">
            ✓ {toast}
          </div>
        )}

        {/* Main tab content */}
        <main className="flex-1 p-4 sm:p-6">
          {activeNav === "dashboard" && (
            <AdminDashboardTab
              lessons={store.lessons}
              users={store.users}
              onCreateLesson={openCreateWizard}
              onEditLesson={openEditWizard}
              onNavigate={setActiveNav}
            />
          )}

          {activeNav === "lessons" && (
            <AdminLessonsTab
              lessons={store.lessons}
              onCreateLesson={openCreateWizard}
              onEditLesson={openEditWizard}
            />
          )}

          {activeNav === "create" && (
            <AdminLessonWizard
              key={editingLesson?.id || "new-lesson"}
              initialLesson={editingLesson}
              initialStep={wizardInitialStep}
              existingIds={store.lessons.map((l) => l.id)}
              onCancel={() => {
                setEditingLesson(null);
                setActiveNav("lessons");
              }}
              onSaved={handleLessonSaved}
            />
          )}

          {activeNav === "quiz" && (
            <AdminQuizTab
              lessons={store.lessons}
              onEditLesson={openEditWizard}
            />
          )}

          {activeNav === "users" && (
            <AdminUsersTab
              users={store.users}
              totalLessons={store.lessons.length}
            />
          )}
        </main>
      </div>
    </div>
  );
}

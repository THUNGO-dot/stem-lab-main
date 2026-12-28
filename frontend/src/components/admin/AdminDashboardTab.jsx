"use client";

import { SIMULATION_REGISTRY } from "@/components/simulations/registry";

const GRADES = ["6", "7", "8", "9"];

export default function AdminDashboardTab({
  lessons,
  users,
  onCreateLesson,
  onEditLesson,
  onNavigate,
}) {
  const publishedCount = lessons.filter((l) => l.status === "published").length;
  const draftCount = lessons.length - publishedCount;
  const simReadyCount = lessons.filter(
    (l) => Boolean(SIMULATION_REGISTRY[l.simulationKey || l.id])
  ).length;
  const totalQuizQuestions = lessons.reduce(
    (sum, l) => sum + (Array.isArray(l.quiz) ? l.quiz.length : 0),
    0
  );
  const activeStudents = users.filter(
    (u) => u.role === "student" && u.status === "active"
  ).length;

  const gradeStats = GRADES.map((g) => {
    const list = lessons.filter((l) => l.grade === g);
    const khtn = list.filter((l) => l.subjectId === "khtn").length;
    const toan = list.filter((l) => l.subjectId === "toan").length;
    const cn = list.filter((l) => l.subjectId === "cong-nghe").length;
    return { grade: g, total: list.length, khtn, toan, cn };
  });

  const maxGradeTotal = Math.max(1, ...gradeStats.map((g) => g.total));

  const incompleteLessons = lessons
    .filter(
      (l) =>
        !l.theory?.length ||
        !l.quiz?.length ||
        !SIMULATION_REGISTRY[l.simulationKey || l.id]
    )
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">
              Tổng số bài học
            </span>
            <span className="rounded-lg bg-primary-light px-2 py-0.5 text-[11px] font-bold text-primary-dark">
              Lớp 6–9
            </span>
          </div>
          <p className="mt-2 text-3xl font-black text-text-primary">
            {lessons.length}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            <span className="font-semibold text-primary-dark">
              {publishedCount} đã xuất bản
            </span>{" "}
            • {draftCount} bản nháp
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">
              Mô phỏng đã gắn
            </span>
            <span className="rounded-lg bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">
              Registry
            </span>
          </div>
          <p className="mt-2 text-3xl font-black text-sky-700">
            {simReadyCount}
            <span className="text-base font-bold text-text-muted">
              /{lessons.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Tự động đồng bộ từ <code className="font-mono">grade6..9</code>
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">
              Câu hỏi củng cố (Quiz)
            </span>
            <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
              Ngân hàng
            </span>
          </div>
          <p className="mt-2 text-3xl font-black text-amber-600">
            {totalQuizQuestions}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Trên {lessons.filter((l) => l.quiz?.length > 0).length} bài đã có
            Quiz thật
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">
              Tài khoản hệ thống
            </span>
            <span className="rounded-lg bg-violet-100 px-2 py-0.5 text-[11px] font-bold text-violet-800">
              Người dùng
            </span>
          </div>
          <p className="mt-2 text-3xl font-black text-violet-700">
            {users.length}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            {activeStudents} học sinh đang hoạt động
          </p>
        </div>
      </div>

      {/* Biểu đồ phân bổ + Bài cần bổ sung */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-text-primary sm:text-base">
                Phân bổ bài học theo khối lớp
              </h2>
              <p className="text-xs text-text-muted">
                Thống kê số lượng bài theo KHTN, Toán học và Công nghệ
              </p>
            </div>
            <button
              type="button"
              onClick={onCreateLesson}
              className="cursor-pointer rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover"
            >
              + Tạo bài
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {gradeStats.map((item) => {
              const widthPct = Math.round((item.total / maxGradeTotal) * 100);
              return (
                <div key={item.grade} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-text-primary">
                      Lớp {item.grade}
                    </span>
                    <span className="text-text-muted">
                      KHTN: <strong>{item.khtn}</strong> • Toán:{" "}
                      <strong>{item.toan}</strong>
                      {item.cn > 0 && (
                        <>
                          {" "}
                          • CN: <strong>{item.cn}</strong>
                        </>
                      )}{" "}
                      —{" "}
                      <strong className="text-primary-dark">
                        {item.total} bài
                      </strong>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-300"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-text-primary sm:text-base">
                Bài học cần bổ sung nội dung
              </h2>
              <p className="text-xs text-text-muted">
                Các bài còn thiếu lý thuyết chi tiết, câu hỏi Quiz hoặc chưa gắn
                mô phỏng
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("lessons")}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              Xem tất cả →
            </button>
          </div>

          <div className="mt-4 divide-y divide-border/60">
            {incompleteLessons.map((lesson) => {
              const missing = [];
              if (!lesson.theory?.length) missing.push("Lý thuyết");
              if (!lesson.quiz?.length) missing.push("Quiz");
              if (!SIMULATION_REGISTRY[lesson.simulationKey || lesson.id]) {
                missing.push("Mô phỏng");
              }

              return (
                <div
                  key={lesson.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-text-primary sm:text-sm">
                      {lesson.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
                        Lớp {lesson.grade}
                      </span>
                      {missing.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-amber-50 px-1.5 py-0.5 font-medium text-amber-800"
                        >
                          Thiếu {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditLesson(lesson, 2)}
                    className="shrink-0 cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1.5 text-xs font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white"
                  >
                    Bổ sung →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

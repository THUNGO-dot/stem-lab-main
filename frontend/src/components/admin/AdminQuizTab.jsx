"use client";

import { useMemo, useState } from "react";

export default function AdminQuizTab({ lessons, onEditLesson }) {
  const [gradeFilter, setGradeFilter] = useState("all");
  const [onlyMissing, setOnlyMissing] = useState(false);

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      if (gradeFilter !== "all" && l.grade !== gradeFilter) return false;
      if (onlyMissing && l.quiz?.length > 0) return false;
      return true;
    });
  }, [lessons, gradeFilter, onlyMissing]);

  const totalQuestions = lessons.reduce(
    (sum, l) => sum + (l.quiz?.length || 0),
    0
  );
  const lessonsWithQuiz = lessons.filter((l) => l.quiz?.length > 0).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
        <div>
          <h2 className="text-sm font-extrabold text-text-primary sm:text-base">
            Ngân hàng câu hỏi củng cố (Quiz)
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Tổng cộng <strong>{totalQuestions}</strong> câu hỏi trên{" "}
            <strong>
              {lessonsWithQuiz}/{lessons.length}
            </strong>{" "}
            bài học
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Lọc theo khối lớp"
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-primary outline-none focus:border-primary"
          >
            <option value="all">Tất cả lớp</option>
            <option value="6">Lớp 6</option>
            <option value="7">Lớp 7</option>
            <option value="8">Lớp 8</option>
            <option value="9">Lớp 9</option>
          </select>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-secondary">
            <input
              type="checkbox"
              checked={onlyMissing}
              onChange={(e) => setOnlyMissing(e.target.checked)}
              className="accent-primary"
            />
            Chỉ hiện bài chưa có Quiz
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((lesson) => {
          const count = lesson.quiz?.length || 0;
          return (
            <div
              key={lesson.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface p-4 shadow-xs"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                    Lớp {lesson.grade}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-bold ${
                      count > 0
                        ? "bg-primary-light text-primary-dark"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {count > 0 ? `${count} câu hỏi` : "Chưa có Quiz"}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-1 text-xs font-bold text-text-primary sm:text-sm">
                  {lesson.title}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-text-muted">
                  {lesson.textbookRef}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEditLesson(lesson, 4)}
                className="shrink-0 cursor-pointer rounded-xl border border-primary/30 bg-secondary-light px-3 py-2 text-xs font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white"
              >
                {count > 0 ? "Sửa Quiz →" : "+ Soạn Quiz"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

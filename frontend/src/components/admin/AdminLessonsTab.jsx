"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExperimentIllustration } from "@/components/grade/SubjectIcons";
import { SIMULATION_REGISTRY } from "@/components/simulations/registry";
import {
  deleteAdminLesson,
  duplicateAdminLesson,
  toggleAdminLessonStatus,
} from "@/lib/adminStore";

const SUBJECT_LABELS = {
  khtn: "KHTN",
  toan: "Toán học",
  "cong-nghe": "Công nghệ",
};

const DIFFICULTY_STYLES = {
  "Cơ bản": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Trung bình": "bg-amber-50 text-amber-700 border-amber-200",
  "Nâng cao": "bg-rose-50 text-rose-700 border-rose-200",
};

export default function AdminLessonsTab({
  lessons,
  onCreateLesson,
  onEditLesson,
}) {
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [previewLesson, setPreviewLesson] = useState(null);

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lessons.filter((item) => {
      if (gradeFilter !== "all" && item.grade !== gradeFilter) return false;
      if (subjectFilter !== "all" && item.subjectId !== subjectFilter) {
        return false;
      }
      if (difficultyFilter !== "all" && item.difficulty !== difficultyFilter) {
        return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${item.title} ${item.id} ${item.textbookRef} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    lessons,
    search,
    gradeFilter,
    subjectFilter,
    difficultyFilter,
    statusFilter,
  ]);

  const handleDelete = (lesson) => {
    if (
      window.confirm(
        `Bạn có chắc muốn xóa bài học "${lesson.title}" không? (Có thể bấm Khôi phục dữ liệu mẫu nếu cần lấy lại)`
      )
    ) {
      deleteAdminLesson(lesson.id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Thanh lọc & tìm kiếm */}
      <div className="rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên bài, mã ID, chương SGK..."
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-text-primary outline-none transition-colors focus:border-primary sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:col-span-8">
            <select
              aria-label="Lọc theo khối lớp"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
            >
              <option value="all">Tất cả lớp</option>
              <option value="6">Lớp 6</option>
              <option value="7">Lớp 7</option>
              <option value="8">Lớp 8</option>
              <option value="9">Lớp 9</option>
            </select>

            <select
              aria-label="Lọc theo môn học"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
            >
              <option value="all">Tất cả môn</option>
              <option value="khtn">Khoa học tự nhiên</option>
              <option value="toan">Toán học</option>
              <option value="cong-nghe">Công nghệ</option>
            </select>

            <select
              aria-label="Lọc theo mức độ"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
            >
              <option value="all">Mọi mức độ</option>
              <option value="Cơ bản">Cơ bản</option>
              <option value="Trung bình">Trung bình</option>
              <option value="Nâng cao">Nâng cao</option>
            </select>

            <select
              aria-label="Lọc theo trạng thái"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="published">Đã xuất bản</option>
              <option value="draft">Bản nháp</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
          <span>
            Đang hiển thị{" "}
            <strong className="text-text-primary">
              {filteredLessons.length}
            </strong>{" "}
            / {lessons.length} bài học
          </span>
          <button
            type="button"
            onClick={onCreateLesson}
            className="cursor-pointer rounded-xl bg-primary px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
          >
            + Tạo bài học mới
          </button>
        </div>
      </div>

      {/* Bảng danh sách bài học */}
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead className="border-b border-border bg-background text-[11px] font-bold uppercase tracking-wide text-text-muted">
              <tr>
                <th className="px-4 py-3">Bài học &amp; Tham chiếu SGK</th>
                <th className="px-3 py-3">Lớp / Môn</th>
                <th className="px-3 py-3">Mức độ</th>
                <th className="px-3 py-3">Nội dung</th>
                <th className="px-3 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredLessons.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-text-muted"
                  >
                    Không tìm thấy bài học nào khớp với bộ lọc hiện tại.
                  </td>
                </tr>
              ) : (
                filteredLessons.map((lesson) => {
                  const hasSim = Boolean(
                    SIMULATION_REGISTRY[lesson.simulationKey || lesson.id]
                  );
                  return (
                    <tr
                      key={lesson.id}
                      className="transition-colors hover:bg-secondary-light/35"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/70 bg-background p-1">
                            <div className="scale-[0.38]">
                              <ExperimentIllustration
                                name={lesson.illustration}
                              />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-1 font-bold text-text-primary">
                              {lesson.title}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-[11px] text-text-muted">
                              <code className="font-mono text-primary-dark">
                                {lesson.id}
                              </code>{" "}
                              • {lesson.textbookRef}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                          Lớp {lesson.grade}
                        </span>
                        <span className="ml-1.5 text-text-secondary">
                          {SUBJECT_LABELS[lesson.subjectId] || lesson.subjectId}
                        </span>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                            DIFFICULTY_STYLES[lesson.difficulty] ||
                            "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {lesson.difficulty}
                        </span>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap text-[11px]">
                        <div className="flex flex-wrap gap-1">
                          <span
                            className={`rounded px-1.5 py-0.5 font-semibold ${
                              lesson.theory?.length
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            LT: {lesson.theory?.length || 0}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-semibold ${
                              lesson.quiz?.length
                                ? "bg-violet-50 text-violet-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            Quiz: {lesson.quiz?.length || 0}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-semibold ${
                              hasSim
                                ? "bg-sky-50 text-sky-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {hasSim ? "Sim ✓" : "Chưa Sim"}
                          </span>
                        </div>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleAdminLessonStatus(lesson.id)}
                          title="Nhấn để chuyển đổi Xuất bản / Bản nháp"
                          className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                            lesson.status === "published"
                              ? "bg-primary-light text-primary-dark hover:bg-emerald-200"
                              : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          }`}
                        >
                          {lesson.status === "published"
                            ? "● Đã xuất bản"
                            : "○ Bản nháp"}
                        </button>
                      </td>

                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPreviewLesson(lesson)}
                            className="cursor-pointer rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text-secondary hover:border-primary/40 hover:text-primary"
                          >
                            Xem
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditLesson(lesson, 0)}
                            className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-2.5 py-1 text-[11px] font-semibold text-primary-dark hover:bg-primary hover:text-white"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateAdminLesson(lesson.id)}
                            className="cursor-pointer rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text-secondary hover:bg-background"
                          >
                            Nhân bản
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(lesson)}
                            className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-600 hover:text-white"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal xem trước bài học */}
      {previewLesson && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setPreviewLesson(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border bg-secondary-light/60 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-primary-light px-2.5 py-0.5 font-bold text-primary-dark">
                    Lớp {previewLesson.grade} •{" "}
                    {SUBJECT_LABELS[previewLesson.subjectId]}
                  </span>
                  <span className="font-medium text-text-muted">
                    {previewLesson.stepsCount} bước • {previewLesson.duration}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-text-primary">
                  {previewLesson.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLesson(null)}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 px-6 py-5 text-xs sm:text-sm">
              <div className="flex justify-center rounded-xl border border-border/70 bg-background py-4">
                <ExperimentIllustration name={previewLesson.illustration} />
              </div>

              <p className="leading-relaxed text-text-secondary">
                {previewLesson.description}
              </p>

              <div className="rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs">
                <strong>SGK:</strong> {previewLesson.textbookRef}
              </div>

              <div>
                <h4 className="font-bold text-text-primary">
                  Mục tiêu ({previewLesson.objectives?.length || 0})
                </h4>
                <ul className="mt-1.5 space-y-1 text-text-secondary">
                  {(previewLesson.objectives || []).map((obj) => (
                    <li key={obj}>✓ {obj}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-text-primary">
                  Dụng cụ ({previewLesson.materials?.length || 0})
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {(previewLesson.materials || []).map((mat) => (
                    <span
                      key={mat}
                      className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs text-text-secondary"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {previewLesson.theory?.length > 0 && (
                <div>
                  <h4 className="font-bold text-text-primary">
                    Khối lý thuyết ({previewLesson.theory.length})
                  </h4>
                  <div className="mt-1.5 space-y-2">
                    {previewLesson.theory.map((blk, i) => (
                      <div
                        key={blk.heading || i}
                        className="rounded-xl border border-border bg-background p-3"
                      >
                        <p className="font-bold text-text-primary">
                          {blk.heading}
                        </p>
                        <p className="mt-0.5 text-xs text-text-secondary">
                          {blk.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {previewLesson.quiz?.length > 0 && (
                <p className="rounded-xl bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800">
                  Đã thiết lập {previewLesson.quiz.length} câu hỏi trắc nghiệm
                  củng cố.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-6 py-3.5">
              {previewLesson.isBuiltIn ? (
                <Link
                  href={`/lop-${previewLesson.grade}/${previewLesson.subjectId}/${previewLesson.id}`}
                  target="_blank"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Mở trang học sinh thật ↗
                </Link>
              ) : (
                <span className="text-xs text-text-muted">
                  Bài học tạo mới (đang lưu cục bộ trên trình duyệt)
                </span>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = previewLesson;
                    setPreviewLesson(null);
                    onEditLesson(target, 0);
                  }}
                  className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                >
                  Chỉnh sửa bài này
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewLesson(null)}
                  className="cursor-pointer rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

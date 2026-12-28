"use client";

import { useState } from "react";
import { ExperimentIllustration } from "@/components/grade/SubjectIcons";
import { SIMULATION_REGISTRY } from "@/components/simulations/registry";
import {
  ILLUSTRATION_OPTIONS,
  SUBJECTS_BY_GRADE,
  saveAdminLesson,
  slugifyLessonId,
} from "@/lib/adminStore";

const WIZARD_STEPS = [
  { id: 0, short: "Thông tin chung", desc: "Lớp, môn, tên bài & minh họa" },
  { id: 1, short: "Mục tiêu & Dụng cụ", desc: "Objectives, vật liệu, an toàn" },
  { id: 2, short: "Lý thuyết", desc: "Khái niệm, công thức, ví dụ" },
  { id: 3, short: "Mô phỏng & Bước", desc: "Gắn simulation & quy trình" },
  { id: 4, short: "Quiz & Xuất bản", desc: "Câu hỏi củng cố & hoàn tất" },
];

function createEmptyLesson() {
  return {
    id: "",
    grade: "8",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "measurement",
    title: "",
    description: "",
    textbookRef: "",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [""],
    materials: [""],
    activities: [],
    safetyNote: "",
    theory: [],
    simulationKey: "",
    steps: [],
    quiz: [],
    status: "published",
  };
}

function hydrateLesson(lesson) {
  if (!lesson) return createEmptyLesson();
  return {
    ...createEmptyLesson(),
    ...lesson,
    objectives: lesson.objectives?.length ? [...lesson.objectives] : [""],
    materials: lesson.materials?.length ? [...lesson.materials] : [""],
    activities: Array.isArray(lesson.activities)
      ? lesson.activities.map((a) => ({ ...a }))
      : [],
    theory: Array.isArray(lesson.theory)
      ? lesson.theory.map((t) => ({ ...t }))
      : [],
    steps: Array.isArray(lesson.steps)
      ? lesson.steps.map((s) =>
          typeof s === "string" ? { title: "", text: s } : { ...s }
        )
      : [],
    quiz: Array.isArray(lesson.quiz)
      ? lesson.quiz.map((q) => ({ ...q, options: [...(q.options || ["", "", "", ""])] }))
      : [],
  };
}

export default function AdminLessonWizard({
  initialLesson = null,
  initialStep = 0,
  existingIds = [],
  onCancel,
  onSaved,
}) {
  const isEditing = Boolean(initialLesson);
  const [step, setStep] = useState(initialStep);
  const [form, setForm] = useState(() => hydrateLesson(initialLesson));
  const [idTouched, setIdTouched] = useState(isEditing);
  const [error, setError] = useState("");

  const availableSubjects = SUBJECTS_BY_GRADE[form.grade] || SUBJECTS_BY_GRADE[6];
  const registeredSims = Object.keys(SIMULATION_REGISTRY);

  const updateField = (key, value) => {
    setError("");
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "grade") {
        const subjectsForGrade = SUBJECTS_BY_GRADE[value] || SUBJECTS_BY_GRADE[6];
        if (!subjectsForGrade.some((s) => s.id === next.subjectId)) {
          next.subjectId = subjectsForGrade[0].id;
        }
      }
      if (!isEditing && !idTouched && (key === "title" || key === "grade" || key === "subjectId")) {
        next.id = slugifyLessonId(next.grade, next.subjectId, next.title);
      }
      return next;
    });
  };

  const updateListItem = (field, index, value) => {
    setForm((prev) => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  };

  const addListItem = (field, emptyValue) => {
    setForm((prev) => ({
      ...prev,
      [field]: [...prev[field], emptyValue],
    }));
  };

  const removeListItem = (field, index) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const validateStep1 = () => {
    if (!form.title.trim()) {
      setError("Vui lòng nhập tên bài học trước khi tiếp tục.");
      return false;
    }
    if (!form.id.trim()) {
      setError("Vui lòng nhập mã ID cho bài học.");
      return false;
    }
    if (!isEditing && existingIds.includes(form.id.trim())) {
      setError(`Mã ID "${form.id.trim()}" đã tồn tại. Hãy đổi mã khác.`);
      return false;
    }
    if (!form.description.trim()) {
      setError("Vui lòng nhập mô tả ngắn cho bài học.");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep1()) return;
    setError("");
    setStep((prev) => Math.min(WIZARD_STEPS.length - 1, prev + 1));
  };

  const handleSave = (targetStatus) => {
    if (!validateStep1()) {
      setStep(0);
      return;
    }

    const cleanedObjectives = form.objectives
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanedMaterials = form.materials
      .map((s) => s.trim())
      .filter(Boolean);

    if (cleanedObjectives.length === 0) {
      setError("Bài học cần ít nhất 1 mục tiêu kiến thức cần đạt.");
      setStep(1);
      return;
    }

    const cleanedActivities = form.activities
      .filter((a) => a.title?.trim() || a.description?.trim())
      .map((a, idx) => ({
        id: a.id || `act-${idx + 1}`,
        title: a.title.trim() || `Hoạt động ${idx + 1}`,
        description: a.description.trim(),
      }));

    const cleanedTheory = form.theory
      .filter((t) => t.heading?.trim() || t.body?.trim())
      .map((t) => ({
        heading: t.heading.trim(),
        body: t.body.trim(),
      }));

    const cleanedSteps = form.steps
      .filter((s) => s.title?.trim() || s.text?.trim())
      .map((s) => ({
        title: s.title.trim(),
        text: s.text.trim(),
      }));

    const cleanedQuiz = form.quiz
      .filter((q) => q.question?.trim())
      .map((q, idx) => ({
        id: q.id || `q-${idx + 1}`,
        question: q.question.trim(),
        options: (q.options || ["", "", "", ""]).map((o) => o.trim()),
        correctIndex: Number(q.correctIndex) || 0,
        explanation: (q.explanation || "").trim(),
      }));

    const payload = {
      ...form,
      id: form.id.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      textbookRef: form.textbookRef.trim() || `Lớp ${form.grade} • Bài học mới`,
      stepsCount: Math.max(1, Number(form.stepsCount) || 4),
      duration: form.duration.trim() || "12 phút",
      objectives: cleanedObjectives,
      materials:
        cleanedMaterials.length > 0
          ? cleanedMaterials
          : ["Bộ dụng cụ mô phỏng tiêu chuẩn"],
      activities: cleanedActivities.length > 0 ? cleanedActivities : undefined,
      safetyNote: form.safetyNote.trim() || undefined,
      theory: cleanedTheory,
      steps: cleanedSteps,
      quiz: cleanedQuiz,
      status: targetStatus,
    };

    const saved = saveAdminLesson(payload, isEditing ? initialLesson.id : null);
    onSaved?.(saved, isEditing);
  };

  return (
    <div className="space-y-5">
      {/* Header Form */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface px-5 py-4 shadow-xs">
        <div>
          <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primary-dark">
            {isEditing ? "Chỉnh sửa bài học" : "Tạo bài học mới"}
          </span>
          <h2 className="mt-1.5 text-lg font-extrabold text-text-primary sm:text-xl">
            {form.title.trim() || "Bài học STEM mới"}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-secondary hover:bg-background"
        >
          ← Quay lại danh sách
        </button>
      </div>

      {/* Thanh Stepper 5 bước tuần tự */}
      <nav
        aria-label="Các bước tạo bài học"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-border/80 bg-surface p-3 shadow-xs sm:grid-cols-5"
      >
        {WIZARD_STEPS.map((item) => {
          const isActive = step === item.id;
          const isPast = step > item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id > 0 && step === 0 && !validateStep1()) return;
                setError("");
                setStep(item.id);
              }}
              className={`flex cursor-pointer items-start gap-2 rounded-xl border p-2.5 text-left transition-colors ${
                isActive
                  ? "border-primary bg-secondary-light/80"
                  : isPast
                    ? "border-emerald-200/80 bg-background/60 hover:border-primary/40"
                    : "border-transparent bg-background/50 hover:border-border"
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isActive
                    ? "bg-primary text-white"
                    : isPast
                      ? "bg-primary-light text-primary-dark"
                      : "bg-slate-200 text-text-muted"
                }`}
              >
                {isPast ? "✓" : item.id + 1}
              </span>
              <div className="min-w-0">
                <p
                  className={`truncate text-xs font-bold ${
                    isActive ? "text-primary-dark" : "text-text-primary"
                  }`}
                >
                  {item.short}
                </p>
                <p className="hidden truncate text-[11px] text-text-muted xl:block">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
        >
          ⚠ {error}
        </div>
      )}

      {/* Nội dung từng bước */}
      <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
        {/* ===== BƯỚC 1: THÔNG TIN CHUNG ===== */}
        {step === 0 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    1. Chọn khối lớp *
                  </label>
                  <select
                    value={form.grade}
                    onChange={(e) => updateField("grade", e.target.value)}
                    disabled={isEditing}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary disabled:opacity-60"
                  >
                    <option value="6">Lớp 6</option>
                    <option value="7">Lớp 7</option>
                    <option value="8">Lớp 8</option>
                    <option value="9">Lớp 9</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    2. Chọn môn học *
                  </label>
                  <select
                    value={form.subjectId}
                    onChange={(e) => updateField("subjectId", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                  >
                    {availableSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.shortLabel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary">
                  3. Tên bài học / thí nghiệm *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="Ví dụ: Khảo sát áp suất chất lỏng theo độ sâu"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    4. Mã ID (Slug đường dẫn) *
                  </label>
                  <input
                    type="text"
                    value={form.id}
                    disabled={isEditing}
                    onChange={(e) => {
                      setIdTouched(true);
                      updateField("id", e.target.value);
                    }}
                    placeholder="khtn8-ap-suat-chat-long"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-xs text-primary-dark outline-none focus:border-primary disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    5. Tham chiếu SGK (Chương • Bài)
                  </label>
                  <input
                    type="text"
                    value={form.textbookRef}
                    onChange={(e) => updateField("textbookRef", e.target.value)}
                    placeholder="Chương 3 • Bài 15–16 (Áp suất chất lỏng)"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary">
                  6. Mô tả ngắn gọn *
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Mô tả thao tác chính và hiện tượng học sinh sẽ khám phá trong bài..."
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    Mức độ
                  </label>
                  <select
                    value={form.difficulty}
                    onChange={(e) => updateField("difficulty", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none focus:border-primary"
                  >
                    <option value="Cơ bản">Cơ bản</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Nâng cao">Nâng cao</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    Số bước thực hành
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={form.stepsCount}
                    onChange={(e) => updateField("stepsCount", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    Thời lượng dự kiến
                  </label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                    placeholder="12 phút"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Cột phải chọn & xem trước hình minh họa SVG */}
            <div className="space-y-3 rounded-2xl border border-border/80 bg-background/70 p-4 lg:col-span-4">
              <label className="block text-xs font-bold text-text-primary">
                7. Hình minh họa thẻ bài học (SVG)
              </label>
              <div className="flex h-40 items-center justify-center rounded-xl border border-border bg-linear-to-b from-secondary-light/60 to-surface">
                <ExperimentIllustration name={form.illustration} />
              </div>
              <select
                value={form.illustration}
                onChange={(e) => updateField("illustration", e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary outline-none focus:border-primary"
              >
                {ILLUSTRATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="text-[11px] leading-relaxed text-text-muted">
                Đường dẫn trang học sinh dự kiến:{" "}
                <code className="font-mono text-primary-dark">
                  /lop-{form.grade}/{form.subjectId}/{form.id || "..."}
                </code>
              </p>
            </div>
          </div>
        )}

        {/* ===== BƯỚC 2: MỤC TIÊU, DỤNG CỤ & AN TOÀN ===== */}
        {step === 1 && (
          <div className="space-y-6">
            {/* Mục tiêu */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-bold text-text-primary">
                  Mục tiêu kiến thức cần đạt *
                </label>
                <button
                  type="button"
                  onClick={() => addListItem("objectives", "")}
                  className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white"
                >
                  + Thêm mục tiêu
                </button>
              </div>
              <div className="mt-2.5 space-y-2">
                {form.objectives.map((obj, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={obj}
                      onChange={(e) =>
                        updateListItem("objectives", idx, e.target.value)
                      }
                      placeholder="Học sinh đo được / kiểm chứng được..."
                      className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-text-primary outline-none focus:border-primary sm:text-sm"
                    />
                    {form.objectives.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeListItem("objectives", idx)}
                        className="cursor-pointer rounded-lg px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                      >
                        Xóa
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Dụng cụ */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-bold text-text-primary">
                  Dụng cụ &amp; nguyên liệu mô phỏng
                </label>
                <button
                  type="button"
                  onClick={() => addListItem("materials", "")}
                  className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white"
                >
                  + Thêm dụng cụ
                </button>
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {form.materials.map((mat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={mat}
                      onChange={(e) =>
                        updateListItem("materials", idx, e.target.value)
                      }
                      placeholder="Ví dụ: Cân điện tử (ĐCNN 0,1 g)"
                      className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs text-text-primary outline-none focus:border-primary sm:text-sm"
                    />
                    {form.materials.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeListItem("materials", idx)}
                        className="cursor-pointer rounded-lg px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Hoạt động thành phần (tùy chọn) */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <label className="text-sm font-bold text-text-primary">
                    Các hoạt động thí nghiệm thành phần (Tùy chọn)
                  </label>
                  <p className="text-xs text-text-muted">
                    Dùng khi 1 bài học gồm 2–5 thí nghiệm nhỏ độc lập
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addListItem("activities", {
                      id: `act-${form.activities.length + 1}`,
                      title: "",
                      description: "",
                    })
                  }
                  className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1 text-xs font-semibold text-text-secondary hover:border-primary/40 hover:text-primary"
                >
                  + Thêm hoạt động con
                </button>
              </div>

              {form.activities.length > 0 && (
                <div className="mt-3 space-y-3">
                  {form.activities.map((act, idx) => (
                    <div
                      key={act.id || idx}
                      className="space-y-2 rounded-xl border border-border bg-background/70 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={act.title}
                          onChange={(e) =>
                            updateListItem("activities", idx, {
                              ...act,
                              title: e.target.value,
                            })
                          }
                          placeholder={`Hoạt động ${idx + 1}: ...`}
                          className="flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-bold text-text-primary outline-none focus:border-primary"
                        />
                        <button
                          type="button"
                          onClick={() => removeListItem("activities", idx)}
                          className="cursor-pointer rounded-lg px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                        >
                          Xóa
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={act.description}
                        onChange={(e) =>
                          updateListItem("activities", idx, {
                            ...act,
                            description: e.target.value,
                          })
                        }
                        placeholder="Mô tả thao tác và kết quả của hoạt động này..."
                        className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary outline-none focus:border-primary"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Lưu ý an toàn */}
            <div>
              <label className="block text-sm font-bold text-text-primary">
                Lưu ý an toàn &amp; giới hạn khoa học (Tùy chọn)
              </label>
              <textarea
                rows={2}
                value={form.safetyNote}
                onChange={(e) => updateField("safetyNote", e.target.value)}
                placeholder="Cảnh báo hóa chất, điện, nhiệt, tia laser hoặc giới hạn của mô hình mô phỏng..."
                className="mt-1.5 w-full rounded-xl border border-amber-200 bg-amber-50/50 px-3.5 py-2.5 text-xs text-text-primary outline-none focus:border-amber-400 sm:text-sm"
              />
            </div>
          </div>
        )}

        {/* ===== BƯỚC 3: LÝ THUYẾT TRỌNG TÂM ===== */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-text-primary">
                  Các khối kiến thức trọng tâm &amp; Công thức
                </h3>
                <p className="text-xs text-text-muted">
                  Chia nội dung thành từng mục ngắn dễ đọc cho học sinh THCS
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    addListItem("theory", {
                      heading: "1. Khái niệm & Bản chất hiện tượng",
                      body: "",
                    })
                  }
                  className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1.5 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white"
                >
                  + Thêm khối lý thuyết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addListItem("theory", {
                      heading: "2. Công thức & Đơn vị đo chuẩn (SI)",
                      body: "",
                    })
                  }
                  className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-secondary hover:border-primary/40 hover:text-primary"
                >
                  + Thêm khối công thức
                </button>
              </div>
            </div>

            {form.theory.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-background p-8 text-center">
                <p className="text-xs font-semibold text-text-secondary sm:text-sm">
                  Chưa có khối lý thuyết nào.
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Bạn có thể thêm ngay bằng các nút phía trên hoặc bỏ qua để bổ
                  sung sau.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {form.theory.map((block, idx) => (
                  <div
                    key={idx}
                    className="space-y-2 rounded-xl border border-border bg-background/70 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={block.heading}
                        onChange={(e) =>
                          updateListItem("theory", idx, {
                            ...block,
                            heading: e.target.value,
                          })
                        }
                        placeholder="Tiêu đề khối kiến thức..."
                        className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-bold text-text-primary outline-none focus:border-primary sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeListItem("theory", idx)}
                        className="cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        Xóa
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={block.body}
                      onChange={(e) =>
                        updateListItem("theory", idx, {
                          ...block,
                          body: e.target.value,
                        })
                      }
                      placeholder="Nhập nội dung kiến thức, công thức, đơn vị đo và ví dụ thực tế..."
                      className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-text-secondary outline-none focus:border-primary sm:text-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== BƯỚC 4: GẮN MÔ PHỎNG & QUY TRÌNH ===== */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <label className="block text-sm font-bold text-text-primary">
                Liên kết Component Phòng thí nghiệm mô phỏng
              </label>
              <p className="mt-0.5 text-xs text-text-muted">
                Chọn mô phỏng đã được nhóm phát triển đăng ký trong{" "}
                <code className="font-mono text-primary-dark">
                  simulations/grade{form.grade}/index.js
                </code>
              </p>
              <select
                value={form.simulationKey}
                onChange={(e) => updateField("simulationKey", e.target.value)}
                className="mt-2.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-text-primary outline-none focus:border-primary sm:text-sm"
              >
                <option value="">
                  — Chưa gắn mô phỏng (hiển thị khung chờ Sắp ra mắt) —
                </option>
                {registeredSims.map((simId) => (
                  <option key={simId} value={simId}>
                    {simId}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-text-primary">
                    Quy trình thực hành từng bước
                  </h3>
                  <p className="text-xs text-text-muted">
                    Hiển thị hướng dẫn thao tác cho học sinh trong phòng thí
                    nghiệm ảo
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addListItem("steps", {
                      title: `Bước ${form.steps.length + 1}`,
                      text: "",
                    })
                  }
                  className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1.5 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white"
                >
                  + Thêm bước thực hành
                </button>
              </div>

              {form.steps.length === 0 ? (
                <div className="mt-3 rounded-xl border border-dashed border-border bg-background p-6 text-center text-xs text-text-muted">
                  Nếu để trống, trang bài học sẽ tự sinh quy trình mặc định từ
                  mô tả và hoạt động thành phần.
                </div>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {form.steps.map((s, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border border-border bg-background/70 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={s.title}
                          onChange={(e) =>
                            updateListItem("steps", idx, {
                              ...s,
                              title: e.target.value,
                            })
                          }
                          placeholder="Tên bước..."
                          className="flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-bold text-text-primary outline-none focus:border-primary"
                        />
                        <button
                          type="button"
                          onClick={() => removeListItem("steps", idx)}
                          className="cursor-pointer rounded-lg px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                        >
                          Xóa
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={s.text}
                        onChange={(e) =>
                          updateListItem("steps", idx, {
                            ...s,
                            text: e.target.value,
                          })
                        }
                        placeholder="Hướng dẫn học sinh thao tác cụ thể ở bước này..."
                        className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary outline-none focus:border-primary"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== BƯỚC 5: CÂU HỎI CỦNG CỐ (QUIZ) & XUẤT BẢN ===== */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-text-primary">
                    Ngân hàng câu hỏi củng cố (Quiz)
                  </h3>
                  <p className="text-xs text-text-muted">
                    Soạn 2–5 câu trắc nghiệm 4 đáp án A/B/C/D kèm lời giải thích
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addListItem("quiz", {
                      id: `q-${Date.now()}`,
                      question: "",
                      options: ["", "", "", ""],
                      correctIndex: 0,
                      explanation: "",
                    })
                  }
                  className="cursor-pointer rounded-lg border border-primary/30 bg-secondary-light px-3 py-1.5 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white"
                >
                  + Thêm câu hỏi Quiz
                </button>
              </div>

              {form.quiz.length === 0 ? (
                <div className="mt-3 rounded-xl border border-dashed border-border bg-background p-6 text-center text-xs text-text-muted">
                  Chưa có câu hỏi Quiz riêng. Nhấn{" "}
                  <strong>+ Thêm câu hỏi Quiz</strong> để tạo câu trắc nghiệm
                  cho bài này.
                </div>
              ) : (
                <div className="mt-3 space-y-4">
                  {form.quiz.map((q, qIdx) => (
                    <div
                      key={q.id || qIdx}
                      className="space-y-3 rounded-xl border border-border bg-background/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <input
                          type="text"
                          value={q.question}
                          onChange={(e) =>
                            updateListItem("quiz", qIdx, {
                              ...q,
                              question: e.target.value,
                            })
                          }
                          placeholder={`Câu hỏi ${qIdx + 1}: ...`}
                          className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-bold text-text-primary outline-none focus:border-primary sm:text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeListItem("quiz", qIdx)}
                          className="cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          Xóa
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {(q.options || ["", "", "", ""]).map((opt, optIdx) => (
                          <label
                            key={optIdx}
                            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 ${
                              q.correctIndex === optIdx
                                ? "border-primary bg-secondary-light/70"
                                : "border-border bg-surface"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`correct-${q.id || qIdx}`}
                              checked={q.correctIndex === optIdx}
                              onChange={() =>
                                updateListItem("quiz", qIdx, {
                                  ...q,
                                  correctIndex: optIdx,
                                })
                              }
                              className="accent-primary"
                            />
                            <span className="text-xs font-bold text-primary-dark">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => {
                                const nextOpts = [...q.options];
                                nextOpts[optIdx] = e.target.value;
                                updateListItem("quiz", qIdx, {
                                  ...q,
                                  options: nextOpts,
                                });
                              }}
                              placeholder={`Phương án ${String.fromCharCode(65 + optIdx)}`}
                              className="w-full bg-transparent text-xs text-text-primary outline-none"
                            />
                          </label>
                        ))}
                      </div>

                      <input
                        type="text"
                        value={q.explanation}
                        onChange={(e) =>
                          updateListItem("quiz", qIdx, {
                            ...q,
                            explanation: e.target.value,
                          })
                        }
                        placeholder="Giải thích ngắn gọn vì sao đáp án đúng..."
                        className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary outline-none focus:border-primary"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tóm tắt trước khi lưu */}
            <div className="rounded-xl border border-primary/30 bg-secondary-light/50 p-4 text-xs">
              <p className="font-bold text-primary-dark">
                Tóm tắt bài học trước khi lưu
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-text-secondary sm:grid-cols-4">
                <span>
                  Lớp: <strong>Lớp {form.grade}</strong>
                </span>
                <span>
                  Mục tiêu:{" "}
                  <strong>
                    {form.objectives.filter((s) => s.trim()).length}
                  </strong>
                </span>
                <span>
                  Lý thuyết:{" "}
                  <strong>
                    {form.theory.filter((t) => t.heading || t.body).length} khối
                  </strong>
                </span>
                <span>
                  Câu hỏi Quiz:{" "}
                  <strong>
                    {form.quiz.filter((q) => q.question.trim()).length} câu
                  </strong>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Thanh điều hướng chân Form */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface px-5 py-4 shadow-xs">
        <button
          type="button"
          onClick={() => (step === 0 ? onCancel?.() : setStep(step - 1))}
          className="cursor-pointer rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-background sm:text-sm"
        >
          {step === 0 ? "Hủy bỏ" : "← Quay lại bước trước"}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleSave("draft")}
            className="cursor-pointer rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 sm:text-sm"
          >
            Lưu bản nháp
          </button>

          {step < WIZARD_STEPS.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="cursor-pointer rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-primary-hover sm:text-sm"
            >
              Tiếp theo →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSave("published")}
              className="cursor-pointer rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-primary-hover sm:text-sm"
            >
              ✓ Xuất bản bài học
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

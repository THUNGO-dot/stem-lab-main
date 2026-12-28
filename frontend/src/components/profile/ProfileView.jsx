"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { GRADE_CATALOG } from "@/constants/gradeCatalog";
import { useLessonProgressStore } from "@/lib/lessonProgress";

const AVATAR_COLORS = [
  { id: "bg-primary", label: "Xanh lá" },
  { id: "bg-sky-600", label: "Xanh dương" },
  { id: "bg-violet-600", label: "Tím" },
  { id: "bg-accent-orange", label: "Cam" },
  { id: "bg-rose-600", label: "Đỏ hồng" },
  { id: "bg-teal-600", label: "Xanh ngọc" },
];

const TEACHING_SUBJECT_OPTIONS = [
  "Khoa học tự nhiên",
  "Toán học",
  "Công nghệ",
  "Vật lý",
  "Hóa học",
  "Sinh học",
];

const ACADEMIC_TITLE_OPTIONS = [
  "Giáo viên bộ môn",
  "Giáo viên chủ nhiệm",
  "Tổ trưởng chuyên môn",
  "Thạc sĩ Giáo dục STEM",
];

const MOCK_CLASS_STUDENTS = [
  { id: "st-1", name: "Phạm Gia Bảo", grade: "8", className: "8A1", completed: 9, total: 14, avgScore: 90 },
  { id: "st-2", name: "Nguyễn Thảo Vy", grade: "9", className: "9A2", completed: 12, total: 14, avgScore: 94 },
  { id: "st-3", name: "Trần Quốc Khánh", grade: "8", className: "8A1", completed: 6, total: 14, avgScore: 82 },
  { id: "st-4", name: "Lê Ngọc Hân", grade: "9", className: "9A1", completed: 10, total: 14, avgScore: 88 },
  { id: "st-5", name: "Đỗ Khánh Linh", grade: "6", className: "6A3", completed: 7, total: 10, avgScore: 86 },
  { id: "st-6", name: "Vũ Đức Huy", grade: "7", className: "7A2", completed: 5, total: 12, avgScore: 78 },
];

const ROLE_LABELS = {
  admin: { text: "Quản trị viên", cls: "bg-rose-100 text-rose-700" },
  teacher: { text: "Giáo viên", cls: "bg-sky-100 text-sky-700" },
  student: { text: "Học sinh", cls: "bg-primary-light text-primary-dark" },
};

function getInitials(fullname, username) {
  const source = (fullname || username || "U").trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function ProfileView() {
  const { user, updateProfile } = useAuth();
  const progressStore = useLessonProgressStore();
  const [activeTab, setActiveTab] = useState("info");

  const roleKey = String(user?.role || "student").toLowerCase();
  const isTeacher = roleKey === "teacher";
  const roleMeta = ROLE_LABELS[roleKey] || ROLE_LABELS.student;

  const [form, setForm] = useState(() => ({
    fullname: user?.fullname || "",
    email: user?.email || "",
    birthday: user?.birthday || "",
    gender: user?.gender || "Nam",
    grade: user?.grade || "8",
    teachingGrades: Array.isArray(user?.teachingGrades)
      ? user.teachingGrades
      : [user?.grade || "8"],
    teachingSubject: user?.teachingSubject || "Khoa học tự nhiên",
    academicTitle: user?.academicTitle || "Giáo viên bộ môn",
    yearsOfExperience: user?.yearsOfExperience || "3 năm",
    school: user?.school || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
    avatarColor: user?.avatarColor || (isTeacher ? "bg-sky-600" : "bg-primary"),
  }));

  const [saveMessage, setSaveMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [studentGradeFilter, setStudentGradeFilter] = useState("all");

  // State đổi mật khẩu
  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [pwStatus, setPwStatus] = useState({ type: "", text: "" });

  const allLessons = useMemo(() => {
    const list = [];
    for (const [grade, data] of Object.entries(GRADE_CATALOG)) {
      const slugMap = Object.fromEntries(
        data.subjects.map((s) => [
          s.id,
          { slug: s.slug, shortLabel: s.shortLabel },
        ])
      );
      for (const exp of data.experiments) {
        const sub = slugMap[exp.subjectId] || {
          slug: exp.subjectId,
          shortLabel: exp.subjectId,
        };
        const doneSections = Array.isArray(progressStore[exp.id])
          ? progressStore[exp.id]
          : [];
        list.push({
          ...exp,
          grade,
          subjectSlug: sub.slug,
          subjectShortLabel: sub.shortLabel,
          doneSectionsCount: doneSections.length,
          isCompleted:
            doneSections.includes("overview") &&
            doneSections.includes("simulation") &&
            doneSections.includes("quiz"),
        });
      }
    }
    return list;
  }, [progressStore]);

  const completedLessonsCount = useMemo(
    () => allLessons.filter((l) => l.isCompleted).length,
    [allLessons]
  );

  const totalCompletedSections = useMemo(
    () => allLessons.reduce((sum, l) => sum + l.doneSectionsCount, 0),
    [allLessons]
  );

  const gradeProgressList = useMemo(() => {
    return ["6", "7", "8", "9"].map((g) => {
      const inGrade = allLessons.filter((l) => l.grade === g);
      const done = inGrade.filter((l) => l.isCompleted).length;
      const pct = inGrade.length ? Math.round((done / inGrade.length) * 100) : 0;
      return { grade: g, total: inGrade.length, done, pct };
    });
  }, [allLessons]);

  const inProgressOrDoneLessons = useMemo(
    () => allLessons.filter((l) => l.doneSectionsCount > 0),
    [allLessons]
  );

  // Dữ liệu riêng cho Giáo viên
  const teacherLessons = useMemo(() => {
    const grades = form.teachingGrades?.length ? form.teachingGrades : ["8"];
    return allLessons.filter((l) => grades.includes(l.grade));
  }, [allLessons, form.teachingGrades]);

  const teacherStudents = useMemo(() => {
    const grades = form.teachingGrades?.length ? form.teachingGrades : ["8"];
    return MOCK_CLASS_STUDENTS.filter((st) => {
      if (!grades.includes(st.grade)) return false;
      if (studentGradeFilter !== "all" && st.grade !== studentGradeFilter) {
        return false;
      }
      return true;
    });
  }, [form.teachingGrades, studentGradeFilter]);

  const primaryTeachingGrade = form.teachingGrades?.[0] || form.grade || "8";

  const toggleTeachingGrade = (g) => {
    setForm((prev) => {
      const exists = prev.teachingGrades.includes(g);
      if (exists && prev.teachingGrades.length === 1) return prev;
      const next = exists
        ? prev.teachingGrades.filter((item) => item !== g)
        : [...prev.teachingGrades, g].sort();
      return { ...prev, teachingGrades: next, grade: next[0] };
    });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveMessage("");
    setErrorMessage("");

    if (!form.fullname.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên.");
      return;
    }

    await updateProfile({
      fullname: form.fullname.trim(),
      email: form.email.trim(),
      birthday: form.birthday,
      gender: form.gender,
      grade: isTeacher ? primaryTeachingGrade : form.grade,
      teachingGrades: isTeacher ? form.teachingGrades : undefined,
      teachingSubject: isTeacher ? form.teachingSubject : undefined,
      academicTitle: isTeacher ? form.academicTitle : undefined,
      yearsOfExperience: isTeacher ? form.yearsOfExperience.trim() : undefined,
      school: form.school.trim(),
      phone: form.phone.trim(),
      bio: form.bio.trim(),
      avatarColor: form.avatarColor,
    });

    setSaveMessage(
      isTeacher
        ? "Đã lưu cập nhật hồ sơ giáo viên thành công!"
        : "Đã lưu cập nhật thông tin cá nhân thành công!"
    );
  };

  const handleResetForm = () => {
    setForm({
      fullname: user?.fullname || "",
      email: user?.email || "",
      birthday: user?.birthday || "",
      gender: user?.gender || "Nam",
      grade: user?.grade || "8",
      teachingGrades: Array.isArray(user?.teachingGrades)
        ? user.teachingGrades
        : [user?.grade || "8"],
      teachingSubject: user?.teachingSubject || "Khoa học tự nhiên",
      academicTitle: user?.academicTitle || "Giáo viên bộ môn",
      yearsOfExperience: user?.yearsOfExperience || "3 năm",
      school: user?.school || "",
      phone: user?.phone || "",
      bio: user?.bio || "",
      avatarColor: user?.avatarColor || (isTeacher ? "bg-sky-600" : "bg-primary"),
    });
    setErrorMessage("");
    setSaveMessage("");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPwStatus({ type: "", text: "" });

    if (
      !pwForm.currentPassword ||
      !pwForm.newPassword ||
      !pwForm.confirmPassword
    ) {
      setPwStatus({
        type: "error",
        text: "Vui lòng điền đầy đủ cả 3 ô mật khẩu.",
      });
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwStatus({
        type: "error",
        text: "Mật khẩu mới phải có ít nhất 6 ký tự.",
      });
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwStatus({
        type: "error",
        text: "Xác nhận mật khẩu mới không khớp.",
      });
      return;
    }

    setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setPwStatus({
      type: "success",
      text: "Đã cập nhật mật khẩu thành công (chế độ mô phỏng frontend).",
    });
  };

  return (
    <main className="min-h-[75vh] bg-background">
      {/* Banner đầu trang */}
      <section className="border-b border-border/60 bg-linear-to-br from-secondary-light via-surface to-[#fefce8]">
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-2 text-xs font-medium text-text-muted sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-primary-dark">
              {isTeacher ? "Hồ sơ giáo viên" : "Hồ sơ cá nhân"}
            </span>
          </nav>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-text-primary sm:text-3xl">
            {isTeacher ? (
              <>
                Hồ sơ <span className="text-primary">giáo viên</span>
              </>
            ) : (
              <>
                Hồ sơ <span className="text-primary">cá nhân</span>
              </>
            )}
          </h1>
          <p className="mt-1 text-xs text-text-muted sm:text-sm">
            {isTeacher
              ? "Quản lý thông tin chuyên môn, môn học & khối lớp giảng dạy và theo dõi tiến độ học sinh."
              : "Quản lý thông tin học sinh, khối lớp đang theo học và theo dõi tiến độ hoàn thành bài học."}
          </p>
        </div>
      </section>

      {/* Nội dung 2 cột */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* CỘT TRÁI: THẺ THÔNG TIN TÓM TẮT */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-border/80 bg-surface p-6 text-center shadow-xs">
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-2xl font-black text-white shadow-sm ${
                  form.avatarColor || "bg-primary"
                }`}
              >
                {getInitials(form.fullname || user?.fullname, user?.username)}
              </div>

              <h2 className="mt-4 text-lg font-extrabold text-text-primary">
                {form.fullname || user?.fullname || "Người dùng"}
              </h2>
              <p className="text-xs text-text-muted">@{user?.username}</p>

              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${roleMeta.cls}`}
                >
                  {roleMeta.text}
                </span>
                {isTeacher ? (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {form.teachingSubject}
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    Lớp {form.grade}
                  </span>
                )}
              </div>

              {isTeacher && (
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  {form.teachingGrades.map((g) => (
                    <span
                      key={g}
                      className="rounded-md bg-secondary-light px-2 py-0.5 text-[11px] font-semibold text-primary-dark"
                    >
                      Khối {g}
                    </span>
                  ))}
                </div>
              )}

              {form.school && (
                <p className="mt-2.5 text-xs font-medium text-text-secondary">
                  🏫 {form.school}
                  {isTeacher && form.academicTitle
                    ? ` • ${form.academicTitle}`
                    : ""}
                </p>
              )}

              {form.bio && (
                <p className="mt-2 rounded-xl bg-background px-3 py-2 text-xs leading-relaxed text-text-muted">
                  {form.bio}
                </p>
              )}

              {isTeacher ? (
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-border/70 pt-4">
                  <div className="rounded-xl bg-sky-50 p-3">
                    <p className="text-lg font-black text-sky-700">
                      {teacherLessons.length}
                    </p>
                    <p className="text-[11px] font-medium text-text-muted">
                      Bài giảng phụ trách
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary-light/70 p-3">
                    <p className="text-lg font-black text-primary-dark">
                      {
                        MOCK_CLASS_STUDENTS.filter((s) =>
                          form.teachingGrades.includes(s.grade)
                        ).length
                      }
                    </p>
                    <p className="text-[11px] font-medium text-text-muted">
                      Học sinh theo dõi
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-border/70 pt-4">
                  <div className="rounded-xl bg-secondary-light/70 p-3">
                    <p className="text-lg font-black text-primary-dark">
                      {completedLessonsCount}/{allLessons.length}
                    </p>
                    <p className="text-[11px] font-medium text-text-muted">
                      Bài hoàn thành
                    </p>
                  </div>
                  <div className="rounded-xl bg-sky-50 p-3">
                    <p className="text-lg font-black text-sky-700">
                      {totalCompletedSections}
                    </p>
                    <p className="text-[11px] font-medium text-text-muted">
                      Mục đã học
                    </p>
                  </div>
                </div>
              )}

              <Link
                href={`/lop-${isTeacher ? primaryTeachingGrade : form.grade}`}
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
              >
                {isTeacher
                  ? `Mở chương trình giảng dạy Lớp ${primaryTeachingGrade} →`
                  : `Vào học chương trình Lớp ${form.grade} →`}
              </Link>
            </div>
          </aside>

          {/* CỘT PHẢI: 3 TAB CHỨC NĂNG */}
          <div className="space-y-5 lg:col-span-8">
            <div
              role="tablist"
              className="flex flex-wrap gap-2 rounded-2xl border border-border/80 bg-surface p-2 shadow-xs"
            >
              {[
                {
                  id: "info",
                  label: isTeacher ? "Hồ sơ chuyên môn" : "Thông tin cá nhân",
                },
                {
                  id: "progress",
                  label: isTeacher
                    ? "Lớp & Bài giảng phụ trách"
                    : "Tiến độ học tập",
                },
                { id: "password", label: "Đổi mật khẩu" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                    activeTab === tab.id
                      ? "bg-primary text-white shadow-xs"
                      : "text-text-secondary hover:bg-secondary-light hover:text-primary-dark"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ===== TAB 1: CHỈNH SỬA THÔNG TIN CÁ NHÂN / GIÁO VIÊN ===== */}
            {activeTab === "info" && (
              <form
                onSubmit={handleSaveProfile}
                className="space-y-5 rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6"
              >
                <div>
                  <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                    {isTeacher
                      ? "Chỉnh sửa thông tin giáo viên"
                      : "Chỉnh sửa thông tin cá nhân"}
                  </h2>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {isTeacher
                      ? "Cập nhật họ tên, ngày sinh, môn giảng dạy, các khối lớp phụ trách và trường công tác."
                      : "Cập nhật họ tên, ngày sinh, khối lớp và trường học của bạn."}
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700"
                  >
                    {errorMessage}
                  </div>
                )}

                {saveMessage && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800"
                  >
                    ✓ {saveMessage}
                  </div>
                )}

                {/* Chọn màu Avatar */}
                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    Màu ảnh đại diện
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {AVATAR_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, avatarColor: c.id }))
                        }
                        aria-label={`Chọn màu ${c.label}`}
                        className={`h-8 w-8 cursor-pointer rounded-full ${c.id} transition-transform hover:scale-110 ${
                          form.avatarColor === c.id
                            ? "ring-2 ring-text-primary ring-offset-2"
                            : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="profile-fullname"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="profile-fullname"
                      type="text"
                      value={form.fullname}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          fullname: e.target.value,
                        }))
                      }
                      placeholder="Nhập họ và tên đầy đủ"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-username"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Tên đăng nhập
                    </label>
                    <input
                      id="profile-username"
                      type="text"
                      value={user?.username || ""}
                      disabled
                      className="mt-1.5 w-full rounded-xl border border-border bg-slate-100 px-3.5 py-2.5 font-mono text-sm text-text-muted"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-birthday"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Ngày tháng năm sinh
                    </label>
                    <input
                      id="profile-birthday"
                      type="date"
                      value={form.birthday}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          birthday: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-gender"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Giới tính
                    </label>
                    <select
                      id="profile-gender"
                      value={form.gender}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, gender: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    >
                      <option value="Nam">Nam</option>
                      <option value="Nữ">Nữ</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>

                  {isTeacher ? (
                    <>
                      <div>
                        <label
                          htmlFor="profile-subject"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Môn giảng dạy chính
                        </label>
                        <select
                          id="profile-subject"
                          value={form.teachingSubject}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              teachingSubject: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        >
                          {TEACHING_SUBJECT_OPTIONS.map((sub) => (
                            <option key={sub} value={sub}>
                              {sub}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="profile-title"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Chức danh / Chuyên môn
                        </label>
                        <select
                          id="profile-title"
                          value={form.academicTitle}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              academicTitle: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        >
                          {ACADEMIC_TITLE_OPTIONS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="profile-exp"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Kinh nghiệm giảng dạy
                        </label>
                        <input
                          id="profile-exp"
                          type="text"
                          value={form.yearsOfExperience}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              yearsOfExperience: e.target.value,
                            }))
                          }
                          placeholder="Ví dụ: 5 năm"
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="profile-school"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Trường công tác
                        </label>
                        <input
                          id="profile-school"
                          type="text"
                          value={form.school}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              school: e.target.value,
                            }))
                          }
                          placeholder="Ví dụ: THCS Nguyễn Du"
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label
                          htmlFor="profile-grade"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Khối lớp đang học
                        </label>
                        <select
                          id="profile-grade"
                          value={form.grade}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              grade: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        >
                          <option value="6">Lớp 6</option>
                          <option value="7">Lớp 7</option>
                          <option value="8">Lớp 8</option>
                          <option value="9">Lớp 9</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="profile-school"
                          className="block text-xs font-bold text-text-primary"
                        >
                          Trường học
                        </label>
                        <input
                          id="profile-school"
                          type="text"
                          value={form.school}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              school: e.target.value,
                            }))
                          }
                          placeholder="Ví dụ: THCS Lê Quý Đôn"
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Email
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="email@example.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="block text-xs font-bold text-text-primary"
                    >
                      Số điện thoại
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="09xxxxxxxx"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>
                </div>

                {/* Chọn nhiều khối lớp phụ trách (riêng Giáo viên) */}
                {isTeacher && (
                  <div>
                    <label className="block text-xs font-bold text-text-primary">
                      Các khối lớp đang phụ trách giảng dạy
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["6", "7", "8", "9"].map((g) => {
                        const checked = form.teachingGrades.includes(g);
                        return (
                          <button
                            key={g}
                            type="button"
                            onClick={() => toggleTeachingGrade(g)}
                            className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition-colors ${
                              checked
                                ? "border-primary bg-primary text-white shadow-xs"
                                : "border-border bg-background text-text-secondary hover:border-primary/40 hover:text-primary"
                            }`}
                          >
                            {checked ? "✓ " : ""}Lớp {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="profile-bio"
                    className="block text-xs font-bold text-text-primary"
                  >
                    {isTeacher
                      ? "Giới thiệu chuyên môn & định hướng giảng dạy"
                      : "Giới thiệu ngắn / Mục tiêu học tập"}
                  </label>
                  <textarea
                    id="profile-bio"
                    rows={3}
                    value={form.bio}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, bio: e.target.value }))
                    }
                    placeholder={
                      isTeacher
                        ? "Ví dụ: Phụ trách thực hành KHTN khối 8–9 và hướng dẫn câu lạc bộ STEM..."
                        : "Ví dụ: Mình muốn hoàn thành toàn bộ thí nghiệm KHTN Lớp 8..."
                    }
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border/70 pt-4">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="cursor-pointer rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-background sm:text-sm"
                  >
                    Đặt lại
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            )}

            {/* ===== TAB 2: TIẾN ĐỘ HỌC TẬP (HỌC SINH) / LỚP & BÀI GIẢNG (GIÁO VIÊN) ===== */}
            {activeTab === "progress" && !isTeacher && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                  <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                    Tiến độ theo từng khối lớp
                  </h2>
                  <div className="mt-4 space-y-3.5">
                    {gradeProgressList.map((g) => (
                      <div key={g.grade} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <Link
                            href={`/lop-${g.grade}`}
                            className="font-bold text-text-primary hover:text-primary"
                          >
                            Lớp {g.grade}
                          </Link>
                          <span className="font-semibold text-text-muted">
                            {g.done}/{g.total} bài ({g.pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-primary transition-[width] duration-300"
                            style={{ width: `${g.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                  <h3 className="text-sm font-extrabold text-text-primary sm:text-base">
                    Bài học gần đây ({inProgressOrDoneLessons.length})
                  </h3>

                  {inProgressOrDoneLessons.length === 0 ? (
                    <div className="mt-3 rounded-xl border border-dashed border-border bg-background p-6 text-center text-xs text-text-muted">
                      Bạn chưa đánh dấu hoàn thành mục nào. Hãy vào{" "}
                      <Link
                        href={`/lop-${form.grade}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        Lớp {form.grade}
                      </Link>{" "}
                      để bắt đầu học nhé!
                    </div>
                  ) : (
                    <div className="mt-3 divide-y divide-border/60">
                      {inProgressOrDoneLessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-text-primary sm:text-sm">
                              {lesson.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-text-muted">
                              {lesson.subjectShortLabel} • Hoàn thành{" "}
                              <strong>{lesson.doneSectionsCount}/3</strong> mục
                            </p>
                          </div>
                          <Link
                            href={`/lop-${lesson.grade}/${lesson.subjectSlug}/${lesson.id}`}
                            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                              lesson.isCompleted
                                ? "bg-primary-light text-primary-dark"
                                : "bg-primary text-white hover:bg-primary-hover"
                            }`}
                          >
                            {lesson.isCompleted ? "✓ Đã xong" : "Học tiếp →"}
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "progress" && isTeacher && (
              <div className="space-y-5">
                {/* Các khối lớp & kho bài giảng phụ trách */}
                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                        Chương trình &amp; Bài giảng phụ trách
                      </h2>
                      <p className="mt-0.5 text-xs text-text-muted">
                        Truy cập nhanh các bài học và phòng thí nghiệm ảo của
                        khối lớp bạn đang dạy
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {form.teachingGrades.map((g) => {
                      const count = allLessons.filter(
                        (l) => l.grade === g
                      ).length;
                      return (
                        <Link
                          key={g}
                          href={`/lop-${g}`}
                          className="group flex items-center justify-between rounded-xl border border-border/80 bg-background p-4 transition-colors hover:border-primary/40 hover:bg-secondary-light/50"
                        >
                          <div>
                            <p className="text-sm font-extrabold text-text-primary group-hover:text-primary">
                              Chương trình Lớp {g}
                            </p>
                            <p className="mt-0.5 text-xs text-text-muted">
                              {count} bài học &amp; thí nghiệm mô phỏng
                            </p>
                          </div>
                          <span className="text-sm font-bold text-primary">
                            Mở →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Theo dõi tiến độ học sinh trong các lớp phụ trách */}
                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-text-primary sm:text-base">
                        Theo dõi tiến độ học sinh ({teacherStudents.length})
                      </h3>
                      <p className="mt-0.5 text-xs text-text-muted">
                        Danh sách học sinh mẫu thuộc các khối lớp bạn đang phụ
                        trách
                      </p>
                    </div>

                    <select
                      aria-label="Lọc học sinh theo khối"
                      value={studentGradeFilter}
                      onChange={(e) => setStudentGradeFilter(e.target.value)}
                      className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-primary outline-none focus:border-primary"
                    >
                      <option value="all">Tất cả khối phụ trách</option>
                      {form.teachingGrades.map((g) => (
                        <option key={g} value={g}>
                          Khối {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                      <thead className="border-b border-border bg-background text-[11px] font-bold uppercase text-text-muted">
                        <tr>
                          <th className="px-3 py-2.5">Học sinh</th>
                          <th className="px-3 py-2.5">Lớp</th>
                          <th className="px-3 py-2.5">Tiến độ bài học</th>
                          <th className="px-3 py-2.5 text-right">
                            Điểm Quiz TB
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {teacherStudents.map((st) => {
                          const pct = Math.round((st.completed / st.total) * 100);
                          return (
                            <tr
                              key={st.id}
                              className="hover:bg-secondary-light/30"
                            >
                              <td className="px-3 py-2.5 font-bold text-text-primary">
                                {st.name}
                              </td>
                              <td className="px-3 py-2.5">
                                <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                                  {st.className}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="flex items-center gap-2">
                                  <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                      className="h-full rounded-full bg-primary"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                  <span className="font-mono text-[11px] text-text-secondary">
                                    {st.completed}/{st.total} ({pct}%)
                                  </span>
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right font-mono font-bold text-primary-dark">
                                {st.avgScore}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ===== TAB 3: ĐỔI MẬT KHẨU ===== */}
            {activeTab === "password" && (
              <form
                onSubmit={handlePasswordSubmit}
                className="space-y-4 rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6"
              >
                <div>
                  <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                    Đổi mật khẩu tài khoản
                  </h2>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Nên đặt mật khẩu tối thiểu 6 ký tự gồm chữ và số để bảo vệ
                    tài khoản.
                  </p>
                </div>

                {pwStatus.text && (
                  <div
                    role={pwStatus.type === "error" ? "alert" : "status"}
                    className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
                      pwStatus.type === "error"
                        ? "border-rose-200 bg-rose-50 text-rose-700"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {pwStatus.text}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-text-primary">
                    Mật khẩu hiện tại *
                  </label>
                  <input
                    type="password"
                    value={pwForm.currentPassword}
                    onChange={(e) =>
                      setPwForm((p) => ({
                        ...p,
                        currentPassword: e.target.value,
                      }))
                    }
                    placeholder="Nhập mật khẩu hiện tại"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-text-primary">
                      Mật khẩu mới *
                    </label>
                    <input
                      type="password"
                      value={pwForm.newPassword}
                      onChange={(e) =>
                        setPwForm((p) => ({
                          ...p,
                          newPassword: e.target.value,
                        }))
                      }
                      placeholder="Tối thiểu 6 ký tự"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-primary">
                      Xác nhận mật khẩu mới *
                    </label>
                    <input
                      type="password"
                      value={pwForm.confirmPassword}
                      onChange={(e) =>
                        setPwForm((p) => ({
                          ...p,
                          confirmPassword: e.target.value,
                        }))
                      }
                      placeholder="Nhập lại mật khẩu mới"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex justify-end border-t border-border/70 pt-4">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
                  >
                    Cập nhật mật khẩu
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { GRADE_CATALOG } from "@/constants/gradeCatalog";

const STORAGE_KEY = "stem-lab-admin-store-v1";
const CHANGE_EVENT = "stem-lab-admin-store-change";

export const ILLUSTRATION_OPTIONS = [
  { value: "measurement", label: "Phép đo cơ bản (Thước, nhiệt kế, đồng hồ)" },
  { value: "phase-change", label: "Sự chuyển thể rắn – lỏng – khí" },
  { value: "force-spring", label: "Lò xo & lực đàn hồi" },
  { value: "oxygen-air", label: "Thành phần oxygen trong không khí" },
  { value: "separation", label: "Hòa tan & tách chất" },
  { value: "microscope", label: "Kính hiển vi quang học" },
  { value: "cells", label: "Quan sát tế bào" },
  { value: "microbes", label: "Vi khuẩn & nguyên sinh vật" },
  { value: "symmetry", label: "Tính đối xứng hình phẳng" },
  { value: "probability", label: "Xác suất & xúc xắc" },
  { value: "speed-graph", label: "Đo tốc độ & đồ thị s–t" },
  { value: "sound-wave", label: "Sóng âm" },
  { value: "light-mirror", label: "Phản xạ ánh sáng & gương phẳng" },
  { value: "electromagnet", label: "Nam châm & từ trường" },
  { value: "bohr-atom", label: "Mô hình nguyên tử Bohr" },
  { value: "molecule-bond", label: "Phân tử & liên kết hóa học" },
  { value: "photosynthesis", label: "Quang hợp ở thực vật" },
  { value: "cellular-respiration", label: "Hô hấp tế bào" },
  { value: "plant-water", label: "Vận chuyển nước ở thực vật" },
  { value: "triangle-concurrency", label: "Đường đồng quy trong tam giác" },
  { value: "prism-3d", label: "Hình hộp & lăng trụ đứng 3D" },
  { value: "density-measure", label: "Đo khối lượng riêng (m/V)" },
  { value: "liquid-pressure", label: "Áp suất chất lỏng theo độ sâu" },
  { value: "archimedes", label: "Lực đẩy Archimedes" },
  { value: "lever-moment", label: "Moment lực & đòn bẩy" },
  { value: "simple-circuit", label: "Mạch điện đơn giản" },
  { value: "thermal-expansion", label: "Truyền nhiệt & nở vì nhiệt" },
  { value: "mass-conservation", label: "Bảo toàn khối lượng" },
  { value: "solution-rate", label: "Dung dịch & tốc độ phản ứng" },
  { value: "ph-scale", label: "Acid – Base & thang pH" },
  { value: "gear-mechanism", label: "Truyền & biến đổi chuyển động cơ khí" },
  { value: "orthographic-view", label: "Hình chiếu vuông góc" },
  { value: "linear-graph", label: "Đồ thị hàm số bậc nhất" },
  { value: "thales-theorem", label: "Định lí Thalès" },
  { value: "pythagore-similar", label: "Pythagore & tam giác đồng dạng" },
  { value: "mechanical-energy", label: "Động năng – thế năng – cơ năng" },
  { value: "ohm-circuit", label: "Định luật Ohm & mạch điện" },
  { value: "electromagnetic-induction", label: "Cảm ứng điện từ" },
  { value: "optics-lens", label: "Quang học & thấu kính" },
  { value: "metal-reactivity", label: "Dãy hoạt động kim loại" },
  { value: "organic-chemistry", label: "Hợp chất hữu cơ" },
  { value: "mendel-genetics", label: "Di truyền Mendel" },
  { value: "dna-helix", label: "Cấu trúc DNA & phiên mã" },
  { value: "cell-division", label: "Nguyên phân & giảm phân" },
  { value: "trig-height", label: "Tỉ số lượng giác & đo chiều cao" },
  { value: "circle-angles", label: "Đường tròn & góc nội tiếp" },
  { value: "parabola-graph", label: "Parabol & phương trình bậc hai" },
  { value: "solids-3d", label: "Hình trụ, hình nón, hình cầu" },
];

export const SUBJECTS_BY_GRADE = {
  6: [
    { id: "khtn", slug: "khtn", name: "Khoa học tự nhiên", shortLabel: "KHTN 6" },
    { id: "toan", slug: "toan", name: "Toán học", shortLabel: "Toán 6" },
  ],
  7: [
    { id: "khtn", slug: "khtn", name: "Khoa học tự nhiên", shortLabel: "KHTN 7" },
    { id: "toan", slug: "toan", name: "Toán học", shortLabel: "Toán 7" },
  ],
  8: [
    { id: "khtn", slug: "khtn", name: "Khoa học tự nhiên", shortLabel: "KHTN 8" },
    { id: "cong-nghe", slug: "cong-nghe", name: "Công nghệ", shortLabel: "Công nghệ 8" },
    { id: "toan", slug: "toan", name: "Toán học", shortLabel: "Toán 8" },
  ],
  9: [
    { id: "khtn", slug: "khtn", name: "Khoa học tự nhiên", shortLabel: "KHTN 9" },
    { id: "toan", slug: "toan", name: "Toán học", shortLabel: "Toán 9" },
  ],
};

const INITIAL_USERS = [
  {
    id: "usr-01",
    name: "Nguyễn Như Trung",
    email: "admin@stemlab.edu.vn",
    role: "admin",
    grade: "Tất cả",
    status: "active",
    completedLessons: 50,
    avgQuizScore: 100,
    joinedAt: "2026-09-01",
  },
  {
    id: "usr-02",
    name: "Trần Minh Anh",
    email: "minhanh.gv@stemlab.edu.vn",
    role: "teacher",
    grade: "Lớp 8–9",
    status: "active",
    completedLessons: 28,
    avgQuizScore: 96,
    joinedAt: "2026-09-05",
  },
  {
    id: "usr-03",
    name: "Lê Hoàng Nam",
    email: "hoangnam.gv@stemlab.edu.vn",
    role: "teacher",
    grade: "Lớp 6–7",
    status: "active",
    completedLessons: 22,
    avgQuizScore: 94,
    joinedAt: "2026-09-10",
  },
  {
    id: "usr-04",
    name: "Phạm Gia Bảo",
    email: "giabao.hs8@stemlab.edu.vn",
    role: "student",
    grade: "Lớp 8",
    status: "active",
    completedLessons: 9,
    avgQuizScore: 88,
    joinedAt: "2026-10-02",
  },
  {
    id: "usr-05",
    name: "Nguyễn Thảo Vy",
    email: "thaovy.hs9@stemlab.edu.vn",
    role: "student",
    grade: "Lớp 9",
    status: "active",
    completedLessons: 12,
    avgQuizScore: 92,
    joinedAt: "2026-10-08",
  },
  {
    id: "usr-06",
    name: "Đỗ Khánh Linh",
    email: "khanhlinh.hs6@stemlab.edu.vn",
    role: "student",
    grade: "Lớp 6",
    status: "active",
    completedLessons: 6,
    avgQuizScore: 85,
    joinedAt: "2026-10-15",
  },
  {
    id: "usr-07",
    name: "Vũ Đức Huy",
    email: "duchuy.hs7@stemlab.edu.vn",
    role: "student",
    grade: "Lớp 7",
    status: "locked",
    completedLessons: 2,
    avgQuizScore: 60,
    joinedAt: "2026-11-01",
  },
];

function buildInitialSeed() {
  const lessons = [];
  for (const [grade, data] of Object.entries(GRADE_CATALOG)) {
    for (const exp of data.experiments) {
      lessons.push({
        ...exp,
        grade: String(grade),
        status: "published",
        simulationKey: "",
        theory: [],
        steps: [],
        quiz: [],
        isBuiltIn: true,
        updatedAt: "2026-12-24",
      });
    }
  }
  return {
    lessons,
    users: INITIAL_USERS,
  };
}

const DEFAULT_SEED = buildInitialSeed();

let cachedRaw = null;
let cachedStore = DEFAULT_SEED;

function readStore() {
  if (typeof window === "undefined") return DEFAULT_SEED;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SEED;
    if (raw === cachedRaw) return cachedStore;
    cachedRaw = raw;
    cachedStore = JSON.parse(raw);
    return cachedStore;
  } catch {
    return DEFAULT_SEED;
  }
}

function writeStore(nextStore) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextStore);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedStore = nextStore;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Bỏ qua nếu localStorage bị giới hạn
  }
}

function subscribe(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useAdminStore() {
  return useSyncExternalStore(subscribe, readStore, () => DEFAULT_SEED);
}

export function saveAdminLesson(lessonData, editingId = null) {
  const store = readStore();
  const today = new Date().toISOString().slice(0, 10);
  const payload = {
    ...lessonData,
    updatedAt: today,
  };

  if (editingId) {
    const nextLessons = store.lessons.map((item) =>
      item.id === editingId ? { ...item, ...payload } : item
    );
    writeStore({ ...store, lessons: nextLessons });
    return payload;
  }

  writeStore({
    ...store,
    lessons: [{ ...payload, isBuiltIn: false }, ...store.lessons],
  });
  return payload;
}

export function deleteAdminLesson(lessonId) {
  const store = readStore();
  writeStore({
    ...store,
    lessons: store.lessons.filter((item) => item.id !== lessonId),
  });
}

export function duplicateAdminLesson(lessonId) {
  const store = readStore();
  const target = store.lessons.find((item) => item.id === lessonId);
  if (!target) return null;

  const suffix = Math.floor(100 + Math.random() * 900);
  const copy = {
    ...target,
    id: `${target.id}-ban-sao-${suffix}`,
    title: `${target.title} (Bản sao)`,
    status: "draft",
    isBuiltIn: false,
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  writeStore({
    ...store,
    lessons: [copy, ...store.lessons],
  });
  return copy;
}

export function toggleAdminLessonStatus(lessonId) {
  const store = readStore();
  writeStore({
    ...store,
    lessons: store.lessons.map((item) =>
      item.id === lessonId
        ? {
            ...item,
            status: item.status === "published" ? "draft" : "published",
            updatedAt: new Date().toISOString().slice(0, 10),
          }
        : item
    ),
  });
}

export function updateAdminUserRole(userId, nextRole) {
  const store = readStore();
  writeStore({
    ...store,
    users: store.users.map((u) =>
      u.id === userId ? { ...u, role: nextRole } : u
    ),
  });
}

export function toggleAdminUserStatus(userId) {
  const store = readStore();
  writeStore({
    ...store,
    users: store.users.map((u) =>
      u.id === userId
        ? { ...u, status: u.status === "active" ? "locked" : "active" }
        : u
    ),
  });
}

export function resetAdminStore() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  cachedRaw = null;
  cachedStore = DEFAULT_SEED;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function slugifyLessonId(grade, subjectId, title) {
  const prefix =
    subjectId === "cong-nghe" ? `cn${grade}` : `${subjectId}${grade}`;
  const slug = String(title || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);

  return slug ? `${prefix}-${slug}` : `${prefix}-bai-moi`;
}

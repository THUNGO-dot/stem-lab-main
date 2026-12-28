"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "stem-lab-lesson-progress-v1";
const ACTIVITIES_BUCKET_KEY = "__simActivities";
const CHANGE_EVENT = "stem-lab-lesson-progress-change";
const EMPTY_STORE = {};

let cachedRaw = null;
let cachedParsed = EMPTY_STORE;

function readStore() {
  if (typeof window === "undefined") return EMPTY_STORE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? JSON.parse(raw) : EMPTY_STORE;
    return cachedParsed;
  } catch {
    return EMPTY_STORE;
  }
}

function writeStore(nextStore) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextStore);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = nextStore;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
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

export function useLessonProgressStore() {
  return useSyncExternalStore(subscribe, readStore, () => EMPTY_STORE);
}

/**
 * Làm tròn tỉ lệ phần trăm đến 1 chữ số thập phân (bỏ .0 nếu chẵn).
 * Ví dụ: 1/4 -> 25, 1/3 -> 33.3, 2/3 -> 66.7, 3/3 -> 100.
 */
export function formatProgressPercent(completedCount, totalCount) {
  const total = Math.max(1, Number(totalCount) || 1);
  const done = Math.min(total, Math.max(0, Number(completedCount) || 0));
  if (done >= total) return 100;
  return Math.round((done / total) * 1000) / 10;
}

export function formatActivityUnitWeight(totalCount) {
  const total = Math.max(1, Number(totalCount) || 1);
  return Math.round((100 / total) * 10) / 10;
}

/**
 * Đọc tiến độ chi tiết các hoạt động mô phỏng (k/N) của một bài học.
 */
export function getSimulationActivityProgress(
  store,
  experimentId,
  validActivityIds = null,
  fallbackTotal = 1
) {
  const bucket = store?.[ACTIVITIES_BUCKET_KEY]?.[experimentId];
  const rawCompleted = Array.isArray(bucket?.completedIds)
    ? bucket.completedIds
    : [];

  const hasValidList =
    Array.isArray(validActivityIds) && validActivityIds.length > 0;

  const totalCount = hasValidList
    ? validActivityIds.length
    : Math.max(1, Number(bucket?.totalCount) || Number(fallbackTotal) || 1);

  const completedIds = hasValidList
    ? validActivityIds.filter((id) => rawCompleted.includes(id))
    : rawCompleted;

  const completedCount = Math.min(totalCount, completedIds.length);
  const isAllCompleted = completedCount >= totalCount && totalCount > 0;
  const percent = formatProgressPercent(completedCount, totalCount);
  const unitWeight = formatActivityUnitWeight(totalCount);

  return {
    completedIds,
    completedCount,
    totalCount,
    percent,
    unitWeight,
    isAllCompleted,
  };
}

function writeUpdatedActivityProgress(
  current,
  experimentId,
  nextCompletedIds,
  allActivityIds
) {
  const normalizedAll =
    Array.isArray(allActivityIds) && allActivityIds.length > 0
      ? allActivityIds
      : ["__main__"];

  const validCompleted = normalizedAll.filter((id) =>
    nextCompletedIds.includes(id)
  );
  const isAllDone = validCompleted.length >= normalizedAll.length;

  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  const hasSimSection = prevSections.includes("simulation");
  const nextSections = isAllDone
    ? hasSimSection
      ? prevSections
      : [...prevSections, "simulation"]
    : prevSections.filter((id) => id !== "simulation");

  const prevBucket = current[ACTIVITIES_BUCKET_KEY] || {};

  writeStore({
    ...current,
    [experimentId]: nextSections,
    [ACTIVITIES_BUCKET_KEY]: {
      ...prevBucket,
      [experimentId]: {
        completedIds: validCompleted,
        totalCount: normalizedAll.length,
      },
    },
  });
}

export function markSimulationActivityCompleted(
  experimentId,
  activityId,
  allActivityIds
) {
  if (!experimentId || !activityId) return;
  const current = readStore();
  const prevCompleted = Array.isArray(
    current?.[ACTIVITIES_BUCKET_KEY]?.[experimentId]?.completedIds
  )
    ? current[ACTIVITIES_BUCKET_KEY][experimentId].completedIds
    : [];

  if (prevCompleted.includes(activityId)) {
    // Vẫn đồng bộ lại totalCount nếu lần đầu mở bài
    const prevTotal =
      current?.[ACTIVITIES_BUCKET_KEY]?.[experimentId]?.totalCount;
    if (
      Array.isArray(allActivityIds) &&
      prevTotal === allActivityIds.length
    ) {
      return;
    }
  }

  const nextCompleted = prevCompleted.includes(activityId)
    ? prevCompleted
    : [...prevCompleted, activityId];

  writeUpdatedActivityProgress(
    current,
    experimentId,
    nextCompleted,
    allActivityIds
  );
}

export function toggleSimulationActivityCompleted(
  experimentId,
  activityId,
  allActivityIds
) {
  if (!experimentId || !activityId) return;
  const current = readStore();
  const prevCompleted = Array.isArray(
    current?.[ACTIVITIES_BUCKET_KEY]?.[experimentId]?.completedIds
  )
    ? current[ACTIVITIES_BUCKET_KEY][experimentId].completedIds
    : [];

  const nextCompleted = prevCompleted.includes(activityId)
    ? prevCompleted.filter((id) => id !== activityId)
    : [...prevCompleted, activityId];

  writeUpdatedActivityProgress(
    current,
    experimentId,
    nextCompleted,
    allActivityIds
  );
}

export function resetSimulationActivityProgress(experimentId, totalCount = 1) {
  if (!experimentId) return;
  const current = readStore();
  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  const prevBucket = current[ACTIVITIES_BUCKET_KEY] || {};

  writeStore({
    ...current,
    [experimentId]: prevSections.filter((id) => id !== "simulation"),
    [ACTIVITIES_BUCKET_KEY]: {
      ...prevBucket,
      [experimentId]: {
        completedIds: [],
        totalCount: Math.max(1, Number(totalCount) || 1),
      },
    },
  });
}

export function toggleSectionCompletion(experimentId, sectionId) {
  const current = readStore();
  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  const exists = prevSections.includes(sectionId);
  const nextSections = exists
    ? prevSections.filter((id) => id !== sectionId)
    : [...prevSections, sectionId];

  writeStore({
    ...current,
    [experimentId]: nextSections,
  });
}

export function markSectionCompleted(experimentId, sectionId) {
  const current = readStore();
  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  if (prevSections.includes(sectionId)) return;

  writeStore({
    ...current,
    [experimentId]: [...prevSections, sectionId],
  });
}

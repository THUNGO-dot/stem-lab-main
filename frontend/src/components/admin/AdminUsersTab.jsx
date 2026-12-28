"use client";

import { useMemo, useState } from "react";
import { toggleAdminUserStatus, updateAdminUserRole } from "@/lib/adminStore";

const ROLE_STYLES = {
  admin: "bg-rose-50 text-rose-700 border-rose-200",
  teacher: "bg-sky-50 text-sky-700 border-sky-200",
  student: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function AdminUsersTab({ users, totalLessons }) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (q) {
        const hay = `${u.name} ${u.email} ${u.grade}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, email, khối lớp..."
            className="w-full max-w-xs rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-text-primary outline-none focus:border-primary sm:text-sm"
          />

          <select
            aria-label="Lọc theo vai trò"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
          >
            <option value="all">Tất cả vai trò</option>
            <option value="student">Học sinh</option>
            <option value="teacher">Giáo viên</option>
            <option value="admin">Quản trị viên</option>
          </select>
        </div>

        <span className="rounded-full border border-dashed border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
          Dữ liệu người dùng mẫu (sẵn sàng nối API Backend)
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead className="border-b border-border bg-background text-[11px] font-bold uppercase tracking-wide text-text-muted">
              <tr>
                <th className="px-4 py-3">Tài khoản</th>
                <th className="px-3 py-3">Vai trò</th>
                <th className="px-3 py-3">Phạm vi</th>
                <th className="px-3 py-3">Tiến độ hoàn thành</th>
                <th className="px-3 py-3">Điểm Quiz TB</th>
                <th className="px-3 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredUsers.map((user) => {
                const pct = Math.min(
                  100,
                  Math.round(
                    (user.completedLessons / Math.max(1, totalLessons)) * 100
                  )
                );

                return (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-secondary-light/30"
                  >
                    <td className="px-4 py-3">
                      <p className="font-bold text-text-primary">{user.name}</p>
                      <p className="text-[11px] text-text-muted">
                        {user.email}
                      </p>
                    </td>

                    <td className="px-3 py-3">
                      <select
                        aria-label={`Vai trò của ${user.name}`}
                        value={user.role}
                        onChange={(e) =>
                          updateAdminUserRole(user.id, e.target.value)
                        }
                        className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold outline-none ${
                          ROLE_STYLES[user.role] || ROLE_STYLES.student
                        }`}
                      >
                        <option value="student">Học sinh</option>
                        <option value="teacher">Giáo viên</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="px-3 py-3 text-text-secondary">
                      {user.grade}
                    </td>

                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-text-secondary">
                          {user.completedLessons}/{totalLessons}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-3 font-mono font-bold text-primary-dark">
                      {user.avgQuizScore}%
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          user.status === "active"
                            ? "bg-primary-light text-primary-dark"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {user.status === "active" ? "● Hoạt động" : "○ Đã khóa"}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleAdminUserStatus(user.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          user.status === "active"
                            ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-primary hover:text-white"
                        }`}
                      >
                        {user.status === "active" ? "Khóa" : "Mở khóa"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

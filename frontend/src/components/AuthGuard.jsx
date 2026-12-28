"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function AuthGuard({
  children,
  requiredRole,
  fallbackHref = "/",
  fallbackLabel = "Quay lại",
}) {
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-14">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border/80 bg-surface px-8 py-8 shadow-xs">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-slate-200 border-t-primary" />
          <p className="text-sm font-medium text-text-muted">
            Đang kiểm tra phiên đăng nhập...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    const loginHref = pathname
      ? `/dang-nhap?redirect=${encodeURIComponent(pathname)}`
      : "/dang-nhap";

    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-border/80 bg-surface p-7 text-center shadow-sm sm:p-9">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-2xl">
            🔒
          </div>

          <h1 className="mt-4 text-xl font-extrabold text-text-primary sm:text-2xl">
            Đăng nhập để tiếp tục học
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            Bạn cần có tài khoản STEM Lab để xem danh sách bài học chi tiết,
            thực hành thí nghiệm mô phỏng và làm câu hỏi củng cố.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link
              href={loginHref}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
            >
              Đăng nhập ngay
            </Link>
            <Link
              href="/dang-ky"
              className="inline-flex items-center justify-center rounded-xl border border-primary bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary-light"
            >
              Đăng ký tài khoản
            </Link>
          </div>

          <div className="mt-5 border-t border-border/70 pt-4">
            <Link
              href={fallbackHref}
              className="text-xs font-semibold text-text-muted transition-colors hover:text-primary"
            >
              ← {fallbackLabel}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (
    requiredRole &&
    String(user?.role || "").toLowerCase() !== requiredRole.toLowerCase()
  ) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-rose-200 bg-surface p-7 text-center shadow-sm sm:p-9">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl">
            ⛔
          </div>

          <h1 className="mt-4 text-xl font-extrabold text-text-primary sm:text-2xl">
            Không có quyền truy cập
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            Khu vực này chỉ dành cho tài khoản{" "}
            <strong className="text-text-primary">Quản trị viên (Admin)</strong>.
            Tài khoản hiện tại của bạn không có quyền truy cập.
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
            >
              ← Quay về trang chủ
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return children;
}

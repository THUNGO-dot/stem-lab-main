import AuthGuard from "@/components/AuthGuard";
import AdminWorkspace from "@/components/admin/AdminWorkspace";

export const metadata = {
  title: "Quản trị hệ thống | STEM Lab",
  description:
    "Trang quản trị nội dung bài học, phòng thí nghiệm mô phỏng, câu hỏi củng cố và người dùng của STEM Lab.",
};

export default function AdminPage() {
  return (
    <AuthGuard
      requiredRole="admin"
      fallbackHref="/"
      fallbackLabel="Quay về trang chủ"
    >
      <AdminWorkspace />
    </AuthGuard>
  );
}

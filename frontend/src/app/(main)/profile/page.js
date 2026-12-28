import AuthGuard from "@/components/AuthGuard";
import ProfileView from "@/components/profile/ProfileView";

export const metadata = {
  title: "Hồ sơ cá nhân | STEM Lab",
  description:
    "Chỉnh sửa thông tin cá nhân, khối lớp đang học và theo dõi tiến độ bài học trên STEM Lab.",
};

export default function ProfilePage() {
  return (
    <AuthGuard fallbackHref="/" fallbackLabel="Quay về trang chủ">
      <ProfileView />
    </AuthGuard>
  );
}

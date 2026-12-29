import { Languages } from "../language";
import "./style.css";
export const metadata = {
  title: "اللون الخاص | Special Color — Khobar",
  description:
    "سمكرة ودهان سيارات، مطابقة الألوان وتجديد الطلاء في صناعية ركاز بالخبر. Special Color auto body and paint.",
  icons: { icon: "/logo.jpg" },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Languages>{children}</Languages>
      </body>
    </html>
  );
}

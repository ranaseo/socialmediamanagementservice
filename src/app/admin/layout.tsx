import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Website admin" }, robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#f6f7f2] text-night">{children}</div>;
}

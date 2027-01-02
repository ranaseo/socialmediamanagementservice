import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/cms/auth";

async function SignedIn({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="lg:grid lg:grid-cols-[264px_1fr]">
      <AdminNav />
      <main className="min-w-0 px-4 py-6 sm:px-8 lg:px-12 lg:py-10">{children}</main>
    </div>
  );
}

export default function EditorLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-10 text-muted">Loading…</p>}>
      <SignedIn>{children}</SignedIn>
    </Suspense>
  );
}

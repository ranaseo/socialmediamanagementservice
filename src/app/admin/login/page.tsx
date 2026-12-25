import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { LogoMark } from "@/components/ui/Logo";
import { isPasswordReady, isSignedIn } from "@/lib/cms/auth";

async function Login() {
  if (await isSignedIn()) redirect("/admin");
  if (!isPasswordReady()) {
    return (
      <p className="mt-6 rounded-xl bg-cloud p-4 leading-relaxed">
        Almost ready. In Vercel, add an environment variable called <strong>ADMIN_PASSWORD</strong> with at least 12 characters, then redeploy the website.
      </p>
    );
  }
  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-12">
      <div className="rounded-3xl bg-white p-7 ring-1 ring-night/10 sm:p-9">
        <LogoMark className="size-12" />
        <h1 className="mt-6 text-3xl font-medium">Website admin</h1>
        <Suspense fallback={<div className="h-44" />}>
          <Login />
        </Suspense>
      </div>
    </main>
  );
}

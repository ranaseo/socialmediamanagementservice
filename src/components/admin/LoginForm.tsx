"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { buttonClass, inputClass } from "./styles";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="mt-6">
      <label htmlFor="password" className="font-medium">
        Password
      </label>
      <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus aria-describedby="login-error" className={`${inputClass} mt-2`} />
      <p id="login-error" role="alert" className="mt-2 min-h-6 text-sm text-red-700">
        {state?.error}
      </p>
      <button type="submit" disabled={pending} className={`${buttonClass.primary} mt-2 w-full`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

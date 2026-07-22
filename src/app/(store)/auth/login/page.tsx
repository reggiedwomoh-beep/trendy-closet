import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
        Welcome Back
      </p>
      <h1 className="mt-3 font-display text-4xl">Sign In</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Auth is UI-ready. Supabase authentication connects in Phase 3.
      </p>
      <form className="mt-8 space-y-4">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Button className="w-full" type="button">
          Continue
        </Button>
      </form>
      <p className="mt-6 text-sm text-[var(--muted)]">
        New here?{" "}
        <Link href="/auth/signup" className="text-[var(--primary)] underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

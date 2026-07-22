import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Sign Up",
};

export default function SignupPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
        Join Trendy Closet
      </p>
      <h1 className="mt-3 font-display text-4xl">Create Account</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Unlock wishlist sync, loyalty rewards, and AI styling in later phases.
      </p>
      <form className="mt-8 space-y-4">
        <Input placeholder="Full name" />
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Input placeholder="Referral code (optional)" />
        <Button className="w-full" type="button">
          Create Account
        </Button>
      </form>
      <p className="mt-6 text-sm text-[var(--muted)]">
        Already a member?{" "}
        <Link href="/auth/login" className="text-[var(--primary)] underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata = {
  title: "Create account — NextGen AI Builder"
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Join NextGen"
      subtitle="Build websites and apps with AI in seconds."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-gradient hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}

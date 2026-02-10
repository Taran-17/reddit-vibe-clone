import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Log in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Use your email or username.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}

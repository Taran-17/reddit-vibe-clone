import RegisterForm from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          Create account
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Start participating in communities.
        </p>
        <RegisterForm />
      </div>
    </main>
  );
}

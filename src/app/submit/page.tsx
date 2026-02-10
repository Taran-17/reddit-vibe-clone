import PostForm from "@/components/forms/PostForm";

export default function SubmitPage() {
  return (
    <main className="mx-auto w-full max-w-lg px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Create a post</h1>
        <p className="mt-2 text-sm text-slate-600">
          Share something with a community.
        </p>
        <PostForm />
      </div>
    </main>
  );
}

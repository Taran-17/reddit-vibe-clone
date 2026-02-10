import SubredditForm from "@/components/forms/SubredditForm";

export default function NewSubredditPage() {
  return (
    <main className="mx-auto w-full max-w-lg px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          Create a subreddit
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Pick a name and a short description.
        </p>
        <SubredditForm />
      </div>
    </main>
  );
}

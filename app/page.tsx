import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border">
        <div className="flex items-center gap-3">
          <img src="/microgrant-logo.svg" alt="MicroGrant" className="h-10 w-10" />
          <div>
            <h1 className="text-2xl font-semibold">MicroGrant Portal</h1>
            <p className="text-slate-600">
              Submit proposals, review applications, and track decisions.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded-xl bg-slate-900 px-4 py-2 text-white" href="/login">
            Login
          </Link>
          <Link className="rounded-xl border bg-white px-4 py-2" href="/submit">
            Submit Proposal
          </Link>
          <Link className="rounded-xl border bg-white px-4 py-2" href="/dashboard">
            Dashboard
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Students" desc="Submit a proposal and get email updates." />
        <Card title="Reviewers" desc="Score proposals and leave comments." />
        <Card title="Admins" desc="Track scoring + finalize decisions." />
      </div>
    </div>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

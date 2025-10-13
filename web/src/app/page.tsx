import SignupForm from "@/components/SignupForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="mx-auto max-w-5xl px-6 py-16">
        <section className="text-center">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Fulfill DSARs 5× faster across your SaaS tools
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Search, approve, execute, and export audit‑proof evidence for GDPR/CCPA—without the scramble.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#early-access" className="inline-flex items-center justify-center rounded-md bg-black text-white px-5 py-3 text-base font-medium hover:bg-gray-800">
              Get early access
            </a>
            <a href="#how-it-works" className="inline-flex items-center justify-center rounded-md border border-gray-300 text-gray-900 px-5 py-3 text-base font-medium hover:bg-gray-50">
              See how it works
            </a>
          </div>
        </section>

        <section id="how-it-works" className="mt-16 grid sm:grid-cols-3 gap-6">
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Connect</h3>
            <p className="mt-2 text-sm text-gray-600">OAuth into Slack, Google Drive, Notion, Zendesk, HubSpot and more with least‑privilege scopes.</p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Approve</h3>
            <p className="mt-2 text-sm text-gray-600">Human‑in‑the‑loop approvals before any delete/export, with a live SLA timer.</p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Prove</h3>
            <p className="mt-2 text-sm text-gray-600">One‑click, time‑stamped evidence bundles for audits and requestors.</p>
          </div>
        </section>

        <section id="early-access" className="mt-16">
          <div className="max-w-xl mx-auto">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold">Join the early access list</h2>
              <p className="mt-2 text-gray-600">Be first to pilot. We’ll reach out to 2–3 design partners.</p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>
      <footer className="border-t py-8">
        <div className="mx-auto max-w-5xl px-6 text-sm text-gray-500">
          © {new Date().getFullYear()} DSAR Autopilot
        </div>
      </footer>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Show, SignInButton } from "@clerk/react";

const steps = [
  { title: "Upload", text: "Add your resume as a PDF or DOCX file." },
  { title: "Add a job (optional)", text: "Paste a job description to check how well you match it." },
  { title: "Get feedback", text: "Receive a score, strengths, weaknesses and specific fixes." },
];

const features = [
  { title: "Honest scoring", text: "A 0 to 100 score based on clarity, structure, skills and impact." },
  { title: "Job-aware review", text: "See what your resume is missing for a specific role." },
  { title: "Track your progress", text: "Every analysis is saved, so you can see your resume improve." },
];

function CallToAction({ large = false }: { large?: boolean }) {
  const size = large ? "px-6 py-3 text-base" : "px-5 py-2.5 text-sm";
  const base = `rounded-lg bg-indigo-600 font-medium text-white hover:bg-indigo-700 ${size}`;

  return (
    <>
      <Show when="signed-in">
        <Link to="/analyze" className={`inline-block ${base}`}>
          Analyze my resume
        </Link>
      </Show>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <button className={base}>Get started free</button>
        </SignInButton>
      </Show>
    </>
  );
}

export default function Landing() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Get your resume reviewed in seconds
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600">
          Upload your resume and get a score with specific, actionable feedback,
          optionally tailored to a job description.
        </p>
        <div className="mt-8">
          <CallToAction large />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-center text-2xl font-semibold">How it works</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-xl border border-gray-200 bg-white p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center">
          <h2 className="font-semibold">Your privacy</h2>
          <p className="mt-2 text-sm text-gray-600">
            Your resume file is processed in memory and is not stored. Only the
            analysis results are saved to your account.
          </p>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-gray-500">
        Built as a personal project.
      </footer>
    </main>
  );
}
import { Link } from "react-router-dom";
import Logo from "./components/Logo";

export default function App() {
  return (
    <main className="min-h-dvh bg-gray-50">
      {/* hero */}
      <section className="container mx-auto px-6 py-16 grid place-items-center">
        <div className="w-full max-w-3xl text-center">
          <div className="mx-auto mb-6 w-16 h-16 text-indigo-600">
            <Logo className="w-16 h-16" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Employee Portal
          </h1>

          <p className="mt-3 text-gray-600 leading-relaxed">
            Our mission is to provide every store and employee with a fast,
            secure, and mobile-friendly portal for policies, schedules, and
            communications—so managers save hours each week and staff always
            find what they need.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/policies"
              className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            >
              View Policies
            </Link>
            <a
              href="#features"
              className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium text-indigo-700 bg-white border border-indigo-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
            >
              See Features
            </a>
          </div>
        </div>
      </section>

      {/* three quick features (demo only) */}
      <section id="features" className="container mx-auto px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Feature
            title="Modern & Mobile"
            body="Clean, responsive UI using Tailwind. Works great on phones, tablets, and desktops."
          />
          <Feature
            title="Secure by Default"
            body="HTTPS hosting and secure auth with Firebase. No more plain-text passwords."
          />
          <Feature
            title="Smart Search"
            body="Employees can quickly find OHS policies and docs by title or tags."
          />
        </div>
      </section>
    </main>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-gray-600 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
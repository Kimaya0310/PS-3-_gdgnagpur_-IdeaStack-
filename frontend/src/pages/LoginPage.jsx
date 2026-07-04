import { Chrome, Leaf, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo.jsx";

const benefits = [
  { title: "Professional farmer identity", text: "Show crops, experience, languages, and achievements.", icon: Leaf },
  { title: "Smart agriculture network", text: "Discover farmers by crop, region, and interests.", icon: UsersRound },
  { title: "AI-powered growth", text: "Draft posts, ask farming questions, and explore schemes.", icon: Sparkles }
];

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-surface lg:grid-cols-[1.05fr_0.95fr]">
      <section className="flex items-center px-5 py-10 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-xl">
          <BrandLogo />
          <h1 className="mt-10 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">A professional network for India&apos;s farmers.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Build your farming profile, share field updates, connect with growers, and use AI tools designed for practical agriculture.</p>
          <div className="mt-8 grid gap-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-primary">
                  <benefit.icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">{benefit.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="flex items-center bg-white px-5 py-10 shadow-card sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-md">
          <div className="card p-6 sm:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-primary">
              <ShieldCheck size={25} aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-slate-950">Welcome back</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Firebase login will be connected in a later module. For now, enter the mock product experience.</p>
            <Link className="focus-ring mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-green-800" to="/">
              <Chrome size={20} aria-hidden="true" /> Continue with Google
            </Link>
            <p className="mt-6 text-xs leading-5 text-slate-500">Mock UI only. No authentication request is sent from this module.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

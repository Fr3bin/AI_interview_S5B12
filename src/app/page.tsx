import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import {
  Sparkles,
  Terminal,
  LineChart,
  Layers,
  Radio,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Adaptive AI Sessions",
    description:
      "Conversations that probe depth, not scripts — tailored follow-ups and scoring as you progress.",
    accent: "from-sur-copper/20 to-transparent",
  },
  {
    icon: Terminal,
    title: "Studio Code Editor",
    description:
      "Monaco-powered workspace with multi-language execution built for interview realism.",
    accent: "from-sur-mint/15 to-transparent",
  },
  {
    icon: LineChart,
    title: "Performance Intelligence",
    description:
      "Score trends, language mix, and difficulty maps — see where you actually improve.",
    accent: "from-sur-copper/15 to-transparent",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen sur-mesh-dark relative overflow-hidden">
      <div className="absolute inset-0 sur-grid-overlay pointer-events-none" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <Logo variant="light" size="md" showTagline />
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-white/70 hover:text-white transition-colors px-4 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold bg-sur-copper hover:bg-sur-copper-light text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-sur-copper/25"
          >
            Enter studio
          </Link>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8">
              <Radio className="h-3.5 w-3.5 text-sur-mint animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
                AI Sur · Interview Studio
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-[1.1]">
              Technical interviews,
              <span className="block text-sur-copper-light">elevated.</span>
            </h1>

            <p className="text-lg text-white/55 mt-6 max-w-lg leading-relaxed">
              A distinct workspace for candidates who want more than generic prep.
              Practice with AI, code in real time, and track mastery with clarity.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-sur-copper hover:bg-sur-copper-light text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-xl shadow-sur-copper/30"
              >
                Start free session
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 border border-white/15 text-white/80 hover:text-white hover:border-white/30 font-medium px-7 py-3.5 rounded-xl transition-all"
              >
                I have an account
              </Link>
            </div>
          </div>

          {/* Floating preview card */}
          <div className="relative hidden lg:block">
            <div className="sur-card-glass rounded-3xl p-6 rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-sur-mint">
                  Live session
                </span>
                <span className="h-2 w-2 rounded-full bg-sur-mint animate-pulse" />
              </div>
              <div className="space-y-3">
                <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                  <p className="text-sm text-white/80">
                    Explain how you&apos;d optimize a hash map for concurrent reads…
                  </p>
                </div>
                <div className="rounded-xl bg-sur-copper/20 p-4 border border-sur-copper/30 ml-6">
                  <p className="text-sm text-white/90">
                    I&apos;d use segmented locking with…
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-sur-slate/80 p-3 font-mono text-xs text-sur-mint">
                <span className="text-white/40">→ </span>
                console.log(twoSum([2,7,11,15], 9))
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 sur-card-glass rounded-2xl px-4 py-3 flex items-center gap-3">
              <Layers className="h-5 w-5 text-sur-copper-light" />
              <div>
                <p className="text-xs text-white/50">Latest score</p>
                <p className="font-display font-bold text-white text-lg">87%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-24">
          {features.map((f) => (
            <div
              key={f.title}
              className={`sur-card-glass rounded-2xl p-6 bg-gradient-to-br ${f.accent} hover:border-white/15 transition-colors`}
            >
              <div className="h-11 w-11 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-sur-copper-light" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg">{f.title}</h3>
              <p className="text-white/50 text-sm mt-2 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo variant="light" size="sm" />
          <p className="text-sm text-white/40">
            AI Sur · Incubation Center B12 S5
          </p>
        </div>
      </footer>
    </div>
  );
}

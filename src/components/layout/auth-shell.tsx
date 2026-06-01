import Link from "next/link";
import { Logo } from "@/components/brand/logo";

interface AuthShellProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <div className="min-h-screen flex">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-[45%] sur-mesh-dark sur-grid-overlay relative flex-col justify-between p-12">
        <Logo variant="light" size="lg" showTagline />

        <div className="space-y-6 max-w-md">
          <p className="font-display text-4xl font-bold text-white leading-tight">
            Rise above the
            <span className="block text-sur-copper-light">ordinary interview.</span>
          </p>
          <p className="text-white/60 text-lg leading-relaxed">
            AI Sur is your private studio for technical mastery — adaptive sessions,
            live code, and intelligence that grows with you.
          </p>
        </div>

        <div className="flex gap-8 text-white/40 text-xs font-medium uppercase tracking-widest">
          <span>Live Coding</span>
          <span>AI Scoring</span>
          <span>Analytics</span>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-sur-cream">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo variant="color" size="md" showTagline />
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-sur-ink">{title}</h1>
            <p className="text-sur-muted mt-2">{subtitle}</p>
          </div>

          <div className="sur-card-elevated rounded-2xl p-8 bg-sur-paper">{children}</div>

          <p className="text-center text-sm text-sur-muted mt-6">
            <Link href="/" className="hover:text-sur-copper transition-colors">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

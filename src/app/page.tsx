import Link from "next/link";
import { Code2, MessageSquare, BarChart3, Zap, Shield, Globe } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Code2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">InterviewAI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-300">AI-Powered Technical Interviews</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Practice Interviews
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              With AI
            </span>
          </h1>

          <p className="text-xl text-gray-400 mt-6 max-w-2xl mx-auto">
            Get ready for your next technical interview. Practice with our AI
            interviewer, solve coding challenges in real-time, and receive
            instant feedback.
          </p>

          <div className="flex items-center justify-center gap-4 mt-10">
            <Link
              href="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium transition-all hover:shadow-lg hover:shadow-blue-600/25"
            >
              Start Practicing
            </Link>
            <Link
              href="/login"
              className="border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white px-8 py-3 rounded-xl text-lg font-medium transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32">
          {[
            {
              icon: MessageSquare,
              title: "AI Interview Chat",
              description:
                "Engage in realistic technical conversations with our AI interviewer that adapts to your skill level.",
            },
            {
              icon: Code2,
              title: "Live Coding Editor",
              description:
                "Write, run, and test your code in a professional browser-based editor with multi-language support.",
            },
            {
              icon: BarChart3,
              title: "Performance Analytics",
              description:
                "Track your progress with detailed analytics, score history, and personalized improvement tips.",
            },
            {
              icon: Zap,
              title: "Real-Time Feedback",
              description:
                "Get instant AI-powered code reviews and feedback on your solutions as you code.",
            },
            {
              icon: Shield,
              title: "Multiple Languages",
              description:
                "Practice in JavaScript, Python, Java, C++, Go, Rust, and TypeScript.",
            },
            {
              icon: Globe,
              title: "Accessible Anywhere",
              description:
                "Practice from anywhere with our fully responsive web platform. No setup required.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="p-3 bg-blue-600/20 rounded-xl w-fit">
                <feature.icon className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mt-4">
                {feature.title}
              </h3>
              <p className="text-gray-400 mt-2 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-blue-400" />
            <span className="text-sm text-gray-400">InterviewAI</span>
          </div>
          <p className="text-sm text-gray-500">
            Built for Incubation Center Assignment B12 S5
          </p>
        </div>
      </footer>
    </div>
  );
}

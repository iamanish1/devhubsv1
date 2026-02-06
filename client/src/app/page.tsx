import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Laptop, Hammer, Users, Terminal, ArrowRight, Code2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DevHubs | The Cohort for Student Developers",
  description: "Don't just watch tutorials. Build real, deployed projects in a live 4-week cohort. Applications open for Batch 1.",
};

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-hidden">

      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-[#0B0B0B]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />{/* Optional grid texture if available, otherwise invisible */}
      </div>

      {/* Hero Section */}
      <section className="w-full relative pt-24 pb-20 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40 flex flex-col items-center text-center px-4 max-w-7xl mx-auto">

        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-sm text-muted backdrop-blur transition-colors hover:border-neutral-700 hover:text-foreground">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="font-medium">Applications Open for Batch 1</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter max-w-5xl mb-8 bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-transparent pb-2">
          Learn by building <br className="hidden md:block" />
          <span className="text-accent inline-block decoration-neutral-800 underline-offset-8">real projects</span>
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-10">
          A live, guided cohort for student developers who want <span className="text-white font-medium">real experience</span>—not just certificates.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <Link href="/apply">
            <Button size="lg" className="bg-accent text-neutral-950 hover:bg-green-400 text-lg h-14 px-10 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              Apply for the cohort <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/curriculum">
            <Button variant="ghost" size="lg" className="text-lg h-14 px-10 rounded-full text-muted hover:text-white hover:bg-neutral-900 border border-transparent hover:border-neutral-800">
              View Curriculum
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-sm text-neutral-500 font-medium flex items-center gap-2">
          <Users className="w-4 h-4" /> Limited seats • Application based
        </p>

        {/* Mock Terminal/Code Visual */}
        <div className="mt-20 w-full max-w-4xl perspective-1000">
          <div className="relative rounded-xl border border-neutral-800 bg-neutral-900/70 backdrop-blur-xl shadow-2xl overflow-hidden transform rotate-x-12 transition-transform hover:rotate-x-0 duration-700 ease-out group">
            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-900 border-b border-neutral-800">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="ml-4 text-xs text-neutral-500 font-mono">devhubs-cohort — bash</div>
            </div>
            <div className="p-6 font-mono text-sm md:text-base text-left overflow-x-auto">
              <div className="flex flex-col gap-2">
                <div className="text-muted">
                  <span className="text-accent">➜</span> <span className="text-blue-400">~/devhubs</span> <span className="text-white">git commit -m "feat: ship real project"</span>
                </div>
                <div className="text-neutral-400 pl-4">
                  [main 8a2b9f] feat: ship real project<br />
                  1 file changed, 120 insertions(+)<br />
                  create mode 100644 src/app/project.ts
                </div>
                <div className="text-muted mt-2">
                  <span className="text-accent">➜</span> <span className="text-blue-400">~/devhubs</span> <span className="text-white animate-pulse">|</span>
                </div>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </div>

      </section>

      {/* Value Cards Section */}
      <section className="w-full bg-neutral-900/30 border-y border-neutral-800/50">
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why join the cohort?</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Most courses teach you syntax. We teach you how to be a developer.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative bg-neutral-950 border border-neutral-800 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.05)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-neutral-900 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300 border border-neutral-800 group-hover:border-accent/20">
                  <Laptop className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">4-week sprint</h3>
                <p className="text-neutral-400 leading-relaxed font-medium">
                  Work on real projects from day one. By the end of week 4, you'll have a deployed application to show off.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-neutral-950 border border-neutral-800 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.05)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-neutral-900 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300 border border-neutral-800 group-hover:border-accent/20">
                  <Hammer className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Hands-on learning</h3>
                <p className="text-neutral-400 leading-relaxed font-medium">
                  No recorded courses. No "hello world" tutorials. You learn by actually building, breaking, and fixing bugs.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-neutral-950 border border-neutral-800 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.05)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-neutral-900 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300 border border-neutral-800 group-hover:border-accent/20">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Live mentorship</h3>
                <p className="text-neutral-400 leading-relaxed font-medium">
                  Get real-time guidance when you’re stuck. Weekly code reviews and office hours with experienced devs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

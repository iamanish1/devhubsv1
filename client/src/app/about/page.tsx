import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Check, X, AlertTriangle, Rocket, Terminal, Cpu, Zap, Heart } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description: "DevHubs is designed for students who are stuck in tutorial hell and want to gain real experience by building deployed projects.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col items-center overflow-hidden">

            {/* Background Glows */}
            <div className="fixed inset-0 -z-10 h-full w-full bg-[#0B0B0B]">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
            </div>

            <div className="max-w-7xl w-full px-4 py-20 md:py-32 space-y-32">

                {/* Hero Section */}
                <section className="text-center space-y-8 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-accent mb-4">
                        <Terminal className="w-3 h-3" />
                        <span>mission: escape_tutorial_hell</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
                        Built for <span className="text-accent underline decoration-neutral-800 underline-offset-8">builders</span>, <br />
                        not just watchers.
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                        We started DevHubs because we saw too many talented students stuck watching 10-hour tutorials without ever shipping a real product.
                    </p>
                </section>

                {/* The "Review" / Reality Check Section */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">The "Tutorial Trap"</h2>
                        <p className="text-neutral-400 leading-relaxed text-lg">
                            You buy a course. You watch the videos. You code along. It feels like you're learning.
                        </p>
                        <p className="text-neutral-400 leading-relaxed text-lg">
                            But the moment you open a blank editor, your mind goes blank. You don't know how to structure a project, how to debug a weird error, or how to deploy.
                        </p>
                        <div className="flex items-center gap-4 pt-4">
                            <div className="h-px bg-neutral-800 flex-1" />
                            <span className="text-neutral-600 font-mono text-sm">SYSTEM_ERROR</span>
                            <div className="h-px bg-neutral-800 flex-1" />
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent blur-2xl" />
                        <div className="relative bg-neutral-950 border border-neutral-800 rounded-2xl p-8 space-y-4 shadow-2xl">
                            <div className="flex items-center gap-2 text-red-400 mb-2">
                                <AlertTriangle className="w-5 h-5" />
                                <span className="font-mono font-bold">WARNING: PASSIVE LEARNING DETECTED</span>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <X className="w-5 h-5 text-neutral-600" />
                                    <span>No real-world stakes</span>
                                </li>
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <X className="w-5 h-5 text-neutral-600" />
                                    <span>Copy-pasting logic you don't understand</span>
                                </li>
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <X className="w-5 h-5 text-neutral-600" />
                                    <span>Zero collaboration experience</span>
                                </li>
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <X className="w-5 h-5 text-neutral-600" />
                                    <span>Empty GitHub contribution graph</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Philosophy Bento Grid */}
                <section className="space-y-12">
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our Philosophy</h2>
                        <p className="text-neutral-400">We believe the only way to learn software engineering is by engineering software.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="md:col-span-2 group bg-neutral-900/20 border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-900/40 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Cpu className="w-32 h-32" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Engineer, don't just clear errors.</h3>
                            <p className="text-neutral-400 max-w-md">
                                We teach you how to think through architectural decisions, trade-offs, and scalability. It's not just about making the red squiggly line go away.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="md:col-span-1 group bg-neutral-900/20 border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-900/40 transition-colors">
                            <Zap className="w-10 h-10 text-yellow-500 mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">Speed + Quality</h3>
                            <p className="text-neutral-400 text-sm">
                                Ship fast, but write code that your future self won't hate.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="md:col-span-1 group bg-neutral-900/20 border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-900/40 transition-colors">
                            <Heart className="w-10 h-10 text-red-500 mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">Community Driven</h3>
                            <p className="text-neutral-400 text-sm">
                                Struggle together, ship together. No one codes alone in DevHubs.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="md:col-span-2 group bg-neutral-900/20 border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-900/40 transition-colors relative overflow-hidden flex flex-col justify-center">
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
                            <h3 className="text-2xl font-bold text-white mb-4">Ownership from Day 1.</h3>
                            <p className="text-neutral-400 max-w-lg">
                                You own your code. You own your deployment. You own your failure. And ultimately, you own your success.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="text-center py-20 border-t border-neutral-800/50">
                    <h2 className="text-4xl font-bold mb-8">Ready to break the cycle?</h2>
                    <Link href="/apply">
                        <Button size="lg" className="bg-white text-neutral-950 hover:bg-neutral-200 text-lg h-14 px-12 rounded-full font-bold shadow-xl shadow-white/10">
                            Start building now <Rocket className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </section>

            </div>
        </div>
    );
}

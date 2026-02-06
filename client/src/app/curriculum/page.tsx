import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Terminal, Code, GitMerge, Rocket } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curriculum",
    description: "A 4-week intensive program covering Foundations, Core Development, Git Collaboration, and Deployment.",
};

export default function CurriculumPage() {
    return (
        <div className="flex flex-col items-center py-16 px-4">
            <div className="max-w-4xl w-full space-y-12">

                <section className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold">Cohort Curriculum</h1>
                    <p className="text-xl text-muted">
                        What you’ll learn by building real projects.
                    </p>
                </section>

                <div className="space-y-6">

                    {/* Week 1 */}
                    <div className="flex flex-col md:flex-row gap-6 p-6 border border-neutral-800 bg-neutral-900/30 rounded-xl hover:border-neutral-700 transition-colors">
                        <div className="md:w-1/4 flex flex-col items-start">
                            <span className="px-3 py-1 bg-neutral-800 rounded text-sm text-accent font-mono mb-2">Week 1</span>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <Terminal className="w-5 h-5 text-neutral-400" /> Foundations & Setup
                            </h3>
                        </div>
                        <div className="md:w-3/4 space-y-4">
                            <p className="text-muted">
                                Set up your development environment, understand the project scope, and start building with the right mindset.
                            </p>
                            <div className="bg-neutral-950 p-4 rounded-lg">
                                <p className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">You'll do:</p>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1 ml-2">
                                    <li>Project planning</li>
                                    <li>Environment setup</li>
                                    <li>Breaking features into tasks</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Week 2 */}
                    <div className="flex flex-col md:flex-row gap-6 p-6 border border-neutral-800 bg-neutral-900/30 rounded-xl hover:border-neutral-700 transition-colors">
                        <div className="md:w-1/4 flex flex-col items-start">
                            <span className="px-3 py-1 bg-neutral-800 rounded text-sm text-accent font-mono mb-2">Week 2</span>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <Code className="w-5 h-5 text-neutral-400" /> Build the Core
                            </h3>
                        </div>
                        <div className="md:w-3/4 space-y-4">
                            <p className="text-muted">
                                Build the core functionality of your project and start thinking like a real developer.
                            </p>
                            <div className="bg-neutral-950 p-4 rounded-lg">
                                <p className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">You'll do:</p>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1 ml-2">
                                    <li>Implement core features</li>
                                    <li>Work with APIs & data</li>
                                    <li>Handle errors and edge cases</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Week 3 */}
                    <div className="flex flex-col md:flex-row gap-6 p-6 border border-neutral-800 bg-neutral-900/30 rounded-xl hover:border-neutral-700 transition-colors">
                        <div className="md:w-1/4 flex flex-col items-start">
                            <span className="px-3 py-1 bg-neutral-800 rounded text-sm text-accent font-mono mb-2">Week 3</span>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <GitMerge className="w-5 h-5 text-neutral-400" /> Collaboration & Git
                            </h3>
                        </div>
                        <div className="md:w-3/4 space-y-4">
                            <p className="text-muted">
                                Learn how developers collaborate in the real world.
                            </p>
                            <div className="bg-neutral-950 p-4 rounded-lg">
                                <p className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">You'll do:</p>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1 ml-2">
                                    <li>Git & GitHub workflows</li>
                                    <li>Pull requests</li>
                                    <li>Code reviews</li>
                                    <li>Team collaboration</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Week 4 */}
                    <div className="flex flex-col md:flex-row gap-6 p-6 border border-neutral-800 bg-neutral-900/30 rounded-xl hover:border-neutral-700 transition-colors">
                        <div className="md:w-1/4 flex flex-col items-start">
                            <span className="px-3 py-1 bg-neutral-800 rounded text-sm text-accent font-mono mb-2">Week 4</span>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <Rocket className="w-5 h-5 text-neutral-400" /> Deploy & Demo
                            </h3>
                        </div>
                        <div className="md:w-3/4 space-y-4">
                            <p className="text-muted">
                                Ship your project and present your work with confidence.
                            </p>
                            <div className="bg-neutral-950 p-4 rounded-lg">
                                <p className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">You'll do:</p>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1 ml-2">
                                    <li>Deploy your project live</li>
                                    <li>Write basic documentation</li>
                                    <li>Demo your project</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="flex justify-center pt-8">
                    <Link href="/apply">
                        <Button size="lg" className="bg-accent text-white hover:bg-green-600 px-10">
                            Apply for the cohort
                        </Button>
                    </Link>
                </div>

            </div>
        </div>
    );
}

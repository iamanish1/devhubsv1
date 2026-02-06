import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { Linkedin, Github } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mentorship",
    description: "Learn directly from experienced founders and developers who have shipped real products.",
};

export default function MentorPage() {
    return (
        <div className="flex flex-col items-center py-16 px-4">
            <div className="max-w-4xl w-full space-y-12">

                <section className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold">Meet Your Mentor</h1>
                    <p className="text-xl text-muted">
                        Learn from someone who started exactly where you are.
                    </p>
                </section>

                <section className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-start">

                    {/* Image Placeholder or Simple Avatar */}
                    <div className="w-full md:w-1/3 flex flex-col items-center space-y-4">
                        <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-neutral-800 shadow-2xl">
                            <Image
                                src="/mentor.png"
                                alt="Anish Gupta"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex gap-4">
                            <Link href="https://www.linkedin.com/in/anish-gupta-5471a129a" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 hover:text-accent transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="https://github.com/iamanish1" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 hover:text-accent transition-colors">
                                <Github className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold text-white">Anish gupta</h2>
                            <p className="text-accent font-medium mt-1">Founder, DevHubs</p>
                        </div>

                        <ul className="space-y-2 text-neutral-300">
                            <li className="flex gap-2 items-center">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                                Built real-world projects
                            </li>
                            <li className="flex gap-2 items-center">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                                Experienced in full-stack / DevOps / development
                            </li>
                            <li className="flex gap-2 items-center">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                                Mentored students and early developers
                            </li>
                        </ul>

                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white">My Journey</h3>
                            <p className="text-muted leading-relaxed">
                                I started by following tutorials, just like you. I struggled to build real projects and felt stuck for a long time. DevHubs exists so you don’t have to go through that alone.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-xl font-semibold text-white">Mission</h3>
                            <p className="text-muted italic border-l-4 border-accent pl-4 py-1">
                                "My goal is simple: help you go from learner to confident builder."
                            </p>
                        </div>

                        <div className="pt-4">
                            <Link href="/apply">
                                <Button size="lg" className="bg-accent text-white hover:bg-green-600 px-8">
                                    Apply for the cohort
                                </Button>
                            </Link>
                        </div>

                    </div>
                </section>

            </div>
        </div>
    );
}

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t border-neutral-900 bg-neutral-950/50 backdrop-blur-xl">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">

                    {/* Brand Column around 40% width on large screens */}
                    <div className="md:col-span-2 space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white hover:opacity-90 transition-opacity">
                            <span className="text-accent">&gt;</span> devhubs_
                        </Link>
                        <p className="text-neutral-400 max-w-sm leading-relaxed text-sm">
                            A live, guided remote cohort for student developers. <br />
                            Stop watching tutorials. Start shipping real software.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-white tracking-wide">Platform</h4>
                        <ul className="space-y-3 text-sm text-neutral-400">
                            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="/curriculum" className="hover:text-accent transition-colors">Curriculum</Link></li>
                            <li><Link href="/mentor" className="hover:text-accent transition-colors">Mentorship</Link></li>
                            <li><Link href="/apply" className="hover:text-accent transition-colors">Apply Now</Link></li>
                        </ul>
                    </div>

                    {/* Socials / Contact */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-white tracking-wide">Connect</h4>
                        <ul className="space-y-3 text-sm text-neutral-400">
                            <li>
                                <a href="https://twitter.com/devhubs_cohort" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    <Twitter className="w-4 h-4" /> Twitter
                                </a>
                            </li>
                            <li>
                                <a href="https://linkedin.com/company/devhubs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/devhubs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-neutral-600">
                        © {new Date().getFullYear()} DevHubs Cohort. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-neutral-600">
                        <Link href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

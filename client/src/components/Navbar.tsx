```
import Link from 'next/link';
import { Button } from "./ui/Button";
import Image from "next/image";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="relative w-32 h-8">
                        <Image 
                            src="/brandLogo.png" 
                            alt="DevHubs Logo" 
                            fill 
                            className="object-contain object-left"
                            priority
                        />
                    </div>
                </Link>
                
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted hover:text-foreground transition-colors">
                    <Link href="/about" className="hover:text-accent transition-colors">About</Link>
                    <Link href="/curriculum" className="hover:text-accent transition-colors">Curriculum</Link>
                    <Link href="/mentor" className="hover:text-accent transition-colors">Mentor</Link>
                </div>
                <div>
                    <Link href="/apply">
                        <Button variant="primary" size="sm">
                            Apply
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-900 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    <span className="text-accent">&gt;</span> devhubs_
                </Link>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted hover:text-foreground transition-colors">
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

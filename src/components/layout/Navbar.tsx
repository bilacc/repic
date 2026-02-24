import Link from "next/link";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-primary tracking-tight">Repić Apartmani</span>
                </Link>
                <nav className="hidden md:flex flex-1 items-center justify-center space-x-8 text-sm font-medium">
                    <Link href="/apartmani" className="transition-colors hover:text-primary">Smještaj</Link>
                    <Link href="/izleti" className="transition-colors hover:text-primary">Izleti</Link>
                    <Link href="/lokacija" className="transition-colors hover:text-primary">Lokacija</Link>
                    <Link href="/kontakt" className="transition-colors hover:text-primary">Kontakt</Link>
                </nav>
                <div className="flex items-center space-x-4">
                    <Link href="/admin" className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                        Prijava
                    </Link>
                    <Link href="/kontakt" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
                        Rezerviraj
                    </Link>
                </div>
            </div>
        </header>
    )
}

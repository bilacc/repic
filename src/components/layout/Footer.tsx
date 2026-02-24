export function Footer() {
    return (
        <footer className="w-full border-t bg-background py-6 text-sm text-muted-foreground mt-auto">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
                <p>Apartmani Repić &copy; {new Date().getFullYear()}. Sva prava pridržana.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="tel:+385911956071" className="hover:text-primary transition-colors">+385 91 195 6071</a>
                </div>
            </div>
        </footer>
    )
}

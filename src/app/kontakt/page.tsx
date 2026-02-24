import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Send } from "lucide-react"

export default function KontaktPage() {
    return (
        <div className="flex flex-col flex-1 pb-24">
            {/* Header */}
            <div className="bg-primary/5 py-16 mb-16 border-b border-border/40">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-foreground">Kontaktirajte Nas</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Imate pitanje ili želite rezervirati smještaj? Slobodno nam pošaljite poruku ili nas nazovite. Rado ćemo vam pomoći.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

                    {/* Contact Info Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="shadow-lg border-border/50 bg-primary/5">
                            <CardContent className="p-8">
                                <h2 className="text-2xl font-bold mb-6">Informacije</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-background p-3 rounded-full shadow-sm border border-border/50">
                                            <MapPin className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Adresa</h3>
                                            <p className="text-muted-foreground">Repić bb, Klek<br />20356, Hrvatska</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-background p-3 rounded-full shadow-sm border border-border/50">
                                            <Phone className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Telefon</h3>
                                            <a href="tel:+385911956071" className="text-muted-foreground hover:text-primary transition-colors">+385 91 195 6071</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-background p-3 rounded-full shadow-sm border border-border/50">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">E-mail</h3>
                                            <a href="mailto:info@repic-apartmani.com" className="text-muted-foreground hover:text-primary transition-colors">info@repic-apartmani.com</a>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form Mockup */}
                    <div className="lg:col-span-2">
                        <Card className="shadow-xl border-border/50 rounded-2xl overflow-hidden p-2">
                            <CardContent className="p-8 sm:p-10">
                                <h2 className="text-3xl font-bold mb-8 text-foreground">Pošaljite nam poruku</h2>

                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                Ime i prezime
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow"
                                                placeholder="Vaše ime"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                E-mail
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow"
                                                placeholder="vas@email.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            Kontakt broj
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow"
                                            placeholder="+385 91 123 4567"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            Poruka
                                        </label>
                                        <textarea
                                            id="message"
                                            className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow resize-y"
                                            placeholder="Upit za rezervaciju, željeni datumi ili dodatna pitanja..."
                                            required
                                        ></textarea>
                                    </div>

                                    <Button type="submit" className="w-full sm:w-auto h-12 px-8 text-base">
                                        <Send className="w-4 h-4 mr-2" /> Pošalji poruku
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    )
}

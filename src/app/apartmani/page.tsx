import Image from "next/image"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BedDouble, Bath, Wifi, Wind, Ruler } from "lucide-react"

export default async function ApartmaniPage() {
    const apartments = await prisma.apartment.findMany({
        where: { type: "apartment" },
        orderBy: { size: "desc" }
    })

    const studios = await prisma.apartment.findMany({
        where: { type: "studio" },
        orderBy: { size: "desc" }
    })

    return (
        <div className="flex flex-col flex-1 pb-24">
            {/* Header */}
            <div className="bg-primary/5 py-16 mb-16 border-b border-border/40">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-foreground">Naš Smještaj</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Pregledajte našu ponudu komfornih apartmana i studia, svi smješteni uz samo more sa pristupom prekrasnoj privatnoj plaži.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                {/* Apartmani */}
                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">Apartmani</h2>
                        <div className="h-px bg-border flex-1" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {apartments.map((apt) => (
                            <Card key={apt.id} className="overflow-hidden border-border/50 shadow-md hover:shadow-xl transition-all duration-300">
                                <div className="relative h-64 w-full">
                                    <Image src={apt.mainImage} alt={apt.name} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-md text-foreground px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm border border-border/50">
                                        od {apt.priceMin}€ / noć
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl flex justify-between items-center">
                                        <span>{apt.name}</span>
                                        <span className="text-sm font-normal text-muted-foreground flex items-center gap-1"><Ruler className="w-4 h-4" /> {apt.size} m²</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6">{apt.description}</p>
                                    <div className="flex flex-wrap gap-3 text-sm text-foreground">
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><BedDouble className="w-4 h-4 text-primary" /> {apt.maxGuests} osoba</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Bath className="w-4 h-4 text-primary" /> {apt.bathrooms} kupat.</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Wind className="w-4 h-4 text-primary" /> Klima</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Wifi className="w-4 h-4 text-primary" /> WiFi</div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/apartmani/${apt.slug}`} className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-10 px-4 bg-primary text-primary-foreground shadow hover:bg-primary/90">
                                        Prikaži detalje
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Studios */}
                <div>
                    <div className="flex items-center gap-4 mb-8">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">Studio apartmani</h2>
                        <div className="h-px bg-border flex-1" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {studios.map((apt) => (
                            <Card key={apt.id} className="overflow-hidden border-border/50 shadow-md hover:shadow-xl transition-all duration-300">
                                <div className="relative h-64 w-full">
                                    <Image src={apt.mainImage} alt={apt.name} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-md text-foreground px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm border border-border/50">
                                        od {apt.priceMin}€ / noć
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl flex justify-between items-center">
                                        <span>{apt.name}</span>
                                        <span className="text-sm font-normal text-muted-foreground flex items-center gap-1"><Ruler className="w-4 h-4" /> {apt.size} m²</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6">{apt.description}</p>
                                    <div className="flex flex-wrap gap-3 text-sm text-foreground">
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><BedDouble className="w-4 h-4 text-primary" /> {apt.maxGuests} osoba</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Bath className="w-4 h-4 text-primary" /> {apt.bathrooms} kupat.</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Wind className="w-4 h-4 text-primary" /> Klima</div>
                                        <div className="flex items-center gap-1.5 bg-secondary/70 px-2 py-1 rounded-md"><Wifi className="w-4 h-4 text-primary" /> WiFi</div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/apartmani/${apt.slug}`} className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-10 px-4 bg-primary text-primary-foreground shadow hover:bg-primary/90">
                                        Prikaži detalje
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

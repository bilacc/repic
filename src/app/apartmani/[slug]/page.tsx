import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BedDouble, Bath, Wifi, Wind, Ruler, CheckCircle2, MapPin } from "lucide-react"

export default async function ApartmentPage({ params }: { params: { slug: string } }) {
    const apartment = await prisma.apartment.findUnique({
        where: { slug: params.slug }
    })

    if (!apartment) {
        notFound()
    }

    const gallery = JSON.parse(apartment.gallery) as string[]
    const amenities = JSON.parse(apartment.amenities) as string[]

    return (
        <div className="flex flex-col flex-1 pb-24">
            {/* Hero Image */}
            <div className="relative w-full h-[60vh] min-h-[400px]">
                <Image src={apartment.mainImage} alt={apartment.name} fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute bottom-0 w-full">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-10">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 drop-shadow-md">{apartment.name}</h1>
                        <div className="flex items-center gap-2 text-white/90 font-medium">
                            <MapPin className="w-5 h-5" /> Repić, Klek, Dalmacija
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Quick Stats */}
                        <div className="flex flex-wrap gap-4 md:gap-8 pb-8 border-b border-border/40">
                            <div className="flex flex-col gap-1">
                                <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Kapacitet</span>
                                <span className="flex items-center gap-2 text-lg font-semibold"><BedDouble className="w-5 h-5 text-primary" /> {apartment.maxGuests} osoba</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Površina</span>
                                <span className="flex items-center gap-2 text-lg font-semibold"><Ruler className="w-5 h-5 text-primary" /> {apartment.size} m²</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Kupaonica</span>
                                <span className="flex items-center gap-2 text-lg font-semibold"><Bath className="w-5 h-5 text-primary" /> {apartment.bathrooms}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Spavaćih soba</span>
                                <span className="flex items-center gap-2 text-lg font-semibold"><BedDouble className="w-5 h-5 text-primary" /> {apartment.bedrooms}</span>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Opis smještaja</h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">{apartment.description}</p>
                        </div>

                        {/* Amenities */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Sadržaji i pogodnosti</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {amenities.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-primary" />
                                        <span className="text-foreground font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Gallery */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Galerija</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {gallery.map((img, idx) => (
                                    <div key={idx} className="relative h-[250px] rounded-xl overflow-hidden shadow-sm group">
                                        <Image src={img} alt={`${apartment.name} slika ${idx + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Sidebar / Booking Form */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <Card className="shadow-2xl border-border/50">
                                <CardContent className="p-8">
                                    <div className="mb-6 flex items-baseline gap-2">
                                        <span className="text-3xl font-bold">{apartment.priceMin}€ - {apartment.priceMax}€</span>
                                        <span className="text-muted-foreground font-medium">/ noć</span>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between items-center py-3 border-b border-border/50">
                                            <span className="text-muted-foreground">Minimalan boravak</span>
                                            <span className="font-semibold">7 dana</span>
                                        </div>
                                        <div className="flex justify-between items-center py-3 border-b border-border/50">
                                            <span className="text-muted-foreground">Plaža</span>
                                            <span className="font-semibold text-primary">Privatna plaža (5m)</span>
                                        </div>
                                    </div>

                                    <Link href="/kontakt" className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-12 px-4 bg-primary text-primary-foreground shadow hover:bg-primary/90 text-lg">
                                        Pošalji upit
                                    </Link>
                                    <p className="text-center text-xs text-muted-foreground mt-4">
                                        Plaćanje nije potrebno odmah. Kontaktirat ćemo vas za detalje rezervacije.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

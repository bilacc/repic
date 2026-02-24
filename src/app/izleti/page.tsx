import Image from "next/image"
import { prisma } from "@/lib/prisma"
import { MapPin } from "lucide-react"

export default async function IzletiPage() {
    const excursions = await prisma.excursion.findMany({
        orderBy: { title: "asc" }
    })

    return (
        <div className="flex flex-col flex-1 pb-24">
            {/* Header */}
            <div className="bg-primary/5 py-16 mb-16 border-b border-border/40">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-foreground">Izleti i Atrakcije</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Otkrijte prekrasne lokacije u blizini Apartmana Repić. Idealno za jednodnevne izlete i istraživanje Dalmacije i Hercegovine.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {excursions.map((excursion, index) => (
                        <div key={excursion.id} className="group cursor-pointer">
                            <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg mb-6">
                                <Image
                                    src={excursion.image}
                                    alt={excursion.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{excursion.title}</h3>
                                {excursion.distance && (
                                    <span className="inline-flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full text-sm font-medium text-muted-foreground">
                                        <MapPin className="w-4 h-4" /> Udaljenost: {excursion.distance}
                                    </span>
                                )}
                            </div>
                            <p className="text-muted-foreground leading-relaxed line-clamp-3 md:line-clamp-none">
                                {excursion.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

import Image from "next/image"
import { MapPin, Navigation, Car, Compass } from "lucide-react"

export default function LokacijaPage() {
    return (
        <div className="flex flex-col flex-1 pb-24">
            {/* Header */}
            <div className="bg-primary/5 py-16 mb-16 border-b border-border/40">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-foreground">Lokacija</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Apartmani Repić nalaze se na malom, mirnom poluotoku između Splita i Dubrovnika, idealno za one koji traže privatnost uz samu obalu mora.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight mb-6">Kako do nas?</h2>
                            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                                Repić pripada Dubrovačko-Neretvanskoj županiji, a nalazi se neposredno prije stare granice s Bosnom i Hercegovinom. Svi važniji poslovi, trgovine i restorani nalaze se u mjestu Klek, koje je udaljeno svega 1 km od naših apartmana (2 minute vožnje automobilom ili 15 minuta lagane šetnje uz more).
                            </p>

                            <div className="bg-muted/30 p-6 rounded-2xl border border-border/50">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Navigation className="w-5 h-5 text-primary" /> Udaljenosti
                                </h3>
                                <ul className="space-y-4">
                                    <li className="flex items-center justify-between border-b border-border/40 pb-2">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> Dubrovnik</span>
                                        <span className="font-medium">70 km</span>
                                    </li>
                                    <li className="flex items-center justify-between border-b border-border/40 pb-2">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> Split</span>
                                        <span className="font-medium">130 km</span>
                                    </li>
                                    <li className="flex items-center justify-between border-b border-border/40 pb-2">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> Međugorje</span>
                                        <span className="font-medium">40 km</span>
                                    </li>
                                    <li className="flex items-center justify-between border-b border-border/40 pb-2">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> Mostar</span>
                                        <span className="font-medium">60 km</span>
                                    </li>
                                    <li className="flex items-center justify-between pt-1">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> Centar (Klek)</span>
                                        <span className="font-medium">1 km</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm text-center">
                                <Compass className="w-8 h-8 mx-auto text-primary mb-3" />
                                <h4 className="font-semibold mb-1">GPS Koordinate</h4>
                                <p className="text-sm text-muted-foreground">42.9463° N, 17.5574° E</p>
                            </div>
                            <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm text-center">
                                <Car className="w-8 h-8 mx-auto text-primary mb-3" />
                                <h4 className="font-semibold mb-1">Parking</h4>
                                <p className="text-sm text-muted-foreground">Besplatan parking za goste</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                        {/* Using the static map image from the old repo */}
                        <Image
                            src="/images/map.png"
                            alt="Karta lokacije Apartmana Repić"
                            fill
                            className="object-cover object-center"
                            unoptimized
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}

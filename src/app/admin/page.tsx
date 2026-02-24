import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default async function AdminPage() {
    const apartments = await prisma.apartment.findMany({
        orderBy: { type: "asc" }
    })

    const excursions = await prisma.excursion.findMany({
        orderBy: { title: "asc" }
    })

    return (
        <div className="container mx-auto py-12 px-4 max-w-5xl">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">Lokalni način rada (SQLite)</div>
            </div>

            <Card className="mb-8 border-border/50 shadow-md">
                <CardHeader>
                    <CardTitle>Upravljanje Apartmanima</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="divide-y divide-border/40">
                        {apartments.map((apt) => (
                            <div key={apt.id} className="py-4 flex justify-between items-center hover:bg-muted/10 px-2 -mx-2 rounded-md transition-colors">
                                <div>
                                    <h3 className="font-semibold text-lg text-foreground">{apt.name}</h3>
                                    <p className="text-sm text-muted-foreground">{apt.type === 'apartment' ? 'Apartman' : 'Studio'} • Cijena: {apt.priceMin}€ - {apt.priceMax}€</p>
                                </div>
                                <Link href={`/admin/apartmani/${apt.id}`} className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                                    Uredi
                                </Link>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

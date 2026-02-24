import { prisma } from "@/lib/prisma"
import { notFound, redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import Link from "next/link"

export default async function EditApartmentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const apartment = await prisma.apartment.findUnique({
        where: { id }
    })

    if (!apartment) notFound()

    async function updateApartment(formData: FormData) {
        "use server"
        const priceMin = parseInt(formData.get("priceMin") as string) || apartment!.priceMin
        const priceMax = parseInt(formData.get("priceMax") as string) || apartment!.priceMax
        const description = formData.get("description") as string

        await prisma.apartment.update({
            where: { id },
            data: { priceMin, priceMax, description }
        })

        revalidatePath("/admin")
        revalidatePath("/apartmani")
        revalidatePath(`/apartmani/${apartment!.slug}`)
        redirect("/admin")
    }

    return (
        <div className="container mx-auto py-10 px-4 max-w-2xl">
            <div className="mb-6 flex items-center gap-4">
                <Link href="/admin" className="text-sm text-muted-foreground hover:underline hover:text-foreground transition-colors">&larr; Povratak na dashboard</Link>
            </div>

            <div className="bg-card border border-border/50 rounded-xl shadow-lg p-6 sm:p-8">
                <h1 className="text-2xl font-bold mb-6 text-foreground">Uredi: {apartment.name}</h1>

                <form action={updateApartment} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="priceMin" className="text-sm font-medium text-foreground">Cijena od (€)</label>
                            <input type="number" id="priceMin" name="priceMin" defaultValue={apartment.priceMin} className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="priceMax" className="text-sm font-medium text-foreground">Cijena do (€)</label>
                            <input type="number" id="priceMax" name="priceMax" defaultValue={apartment.priceMax} className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="description" className="text-sm font-medium text-foreground">Opis smještaja</label>
                        <textarea id="description" name="description" defaultValue={apartment.description} rows={6} className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-y" required />
                    </div>

                    <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border/40">
                        <Link href="/admin" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-12 px-6">
                            Odustani
                        </Link>
                        <button type="submit" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow-md hover:bg-primary/90 h-12 px-8 hover:shadow-lg hover:-translate-y-0.5 transform">
                            Spremi promjene
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

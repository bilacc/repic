import Image from "next/image"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BedDouble, Bath, Wifi, Wind } from "lucide-react"

export default async function Home() {
  const featuredApartments = await prisma.apartment.findMany({
    where: { featured: true },
    take: 3,
  })

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/slideshow-01.jpg"
            alt="Repić Apartmani"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-lg">
            Vaš savršen odmor na obali Jadrana
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 drop-shadow-md">
            Dobrodošli u Apartmane Repić, Klek. Uživajte u privatnoj plaži, kristalno čistom moru i prekrasnom pogledu na poluotok Pelješac.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/apartmani" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-10 px-8 bg-primary text-primary-foreground shadow hover:bg-primary/90">
              Pregledajte smještaj
            </Link>
            <Link href="/kontakt" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-10 px-8 bg-white/20 backdrop-blur-sm text-white border border-white/50 hover:bg-white/30 transition-all hover:bg-white/40">
              Kontaktirajte nas
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6 text-foreground">Idealan odmor u južnoj Dalmaciji</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Repić je mali poluotok u južnoj Dalmaciji. Ime je dobio po svom reljefnom obliku, obliku malog repa. Repić broji svega dvadesetak kuća, a posebnost ovog mjesta je što svaka kuća ima svoju privatnu plažu.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Sa plaža se pruža prekrasan pogled na poluotok Pelješac, što daje dodatni šarm ovom mjestašcu idealnom za ugodan i miran odmor. Svi apartmani sadrže opremljenu kuhinju, balkon ili terasu i besplatan parking.
              </p>
              <Link href="/lokacija" className="text-primary font-medium hover:underline inline-flex items-center group">
                Saznajte više o lokaciji
                <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
            <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image src="/images/slide_3.jpg" alt="Pogled sa balkona" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Apartments */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Izdvojeni apartmani</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Odaberite idealan smještaj za vaš odmor. Nudimo apartmane različitih veličina s naglaskom na udobnost i blizinu mora.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredApartments.map((apt) => (
              <Card key={apt.id} className="overflow-hidden border-0 shadow-xl transition-all hover:shadow-2xl hover:-translate-y-2 duration-300 bg-background/50 backdrop-blur-sm">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image src={apt.mainImage} alt={apt.name} fill className="object-cover transition-transform duration-700 hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md text-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm border border-white/20">
                    od {apt.priceMin}€ / noć
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{apt.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-6">{apt.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded-md"><BedDouble className="w-4 h-4 text-primary" /> {apt.maxGuests} osoba</div>
                    <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded-md"><Bath className="w-4 h-4 text-primary" /> {apt.bathrooms} kupat.</div>
                    <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded-md"><Wind className="w-4 h-4 text-primary" /> Klima</div>
                    <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded-md"><Wifi className="w-4 h-4 text-primary" /> WiFi</div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/apartmani/${apt.slug}`} className="w-full inline-flex items-center justify-center rounded-md text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-11 px-8 border border-primary/20 bg-primary/5 text-primary shadow-sm hover:bg-primary hover:text-primary-foreground">
                    Detalji i rezervacija
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/apartmani" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-12 px-10 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80">
              Prikaži sve smještajne jedinice
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background border-t border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col items-center justify-center mb-16">
            <div className="inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6 shadow-sm border border-primary/20">
              9.2 Booking.com - Izvanredan!
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center text-foreground">Što kažu naši gosti</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card shadow-lg border-border/50 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-8 relative">
                <svg className="absolute w-8 h-8 text-primary/20 -top-3 left-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                <p className="mb-6 text-muted-foreground italic leading-relaxed relative z-10">&quot;The balcony views of the sea were absolutely breathtaking. Every morning, I would wake up to the calming sight of the waves crashing against the shore.&quot;</p>
                <div className="font-bold text-foreground">- Goran, BiH</div>
              </CardContent>
            </Card>
            <Card className="bg-card shadow-lg border-border/50 hover:shadow-xl transition-shadow duration-300 hidden md:block">
              <CardContent className="pt-8 relative">
                <svg className="absolute w-8 h-8 text-primary/20 -top-3 left-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                <p className="mb-6 text-muted-foreground italic leading-relaxed relative z-10">&quot;We can hear the sounds of the sea from our bed, and we can reach it with few steps.:) the owner of the property is really kind.&quot;</p>
                <div className="font-bold text-foreground">- Janos, Mađarska</div>
              </CardContent>
            </Card>
            <Card className="bg-card shadow-lg border-border/50 hover:shadow-xl transition-shadow duration-300 hidden lg:block">
              <CardContent className="pt-8 relative">
                <svg className="absolute w-8 h-8 text-primary/20 -top-3 left-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                <p className="mb-6 text-muted-foreground italic leading-relaxed relative z-10">&quot;Nevjerovatan mir, tisina, blizina i cistoca mora...fizicki odmor i psihicka relaksacija...susretljivost domacina i spremnost za pomoc.&quot;</p>
                <div className="font-bold text-foreground">- Edin, BiH</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

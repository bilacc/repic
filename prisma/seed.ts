import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const amenities = [
  "Klima uređaj",
  "Opremljena kuhinja",
  "Pristup internetu",
  "TV sa satelitskim programima",
  "Privatna plaža",
  "Osiguran privatni parking",
  "Roštilj u dvorištu",
  "Privatni vanjski tuš",
  "Vez za brod"
];

async function main() {
  await prisma.apartment.deleteMany()
  await prisma.excursion.deleteMany()

  // Apartments
  await prisma.apartment.create({
    data: {
      slug: 'apartment-1',
      name: 'Apartman 1',
      description: 'Prekrasan i moderan apartman sa privatnom plažom i pogledom na more. Idealan za miran i opušten odmor.',
      type: 'apartment',
      size: 55,
      maxGuests: 4,
      priceMin: 55,
      priceMax: 95,
      mainImage: '/images/slideshow-01.jpg',
      gallery: JSON.stringify(['/images/slide_5.jpg', '/images/slideshow-03.jpg']),
      amenities: JSON.stringify(amenities),
      featured: true,
      bedrooms: 1,
      bathrooms: 1,
    }
  });

  await prisma.apartment.create({
    data: {
      slug: 'apartment-2',
      name: 'Apartman 2',
      description: 'Prekrasan i moderan apartman sa privatnom plažom i pogledom na more. Idealan za miran i opušten odmor.',
      type: 'apartment',
      size: 45,
      maxGuests: 4,
      priceMin: 55,
      priceMax: 95,
      mainImage: '/images/slide_7.jpg',
      gallery: JSON.stringify(['/images/slide_0.jpg', '/images/slide_3.jpg']),
      amenities: JSON.stringify(amenities),
      featured: true,
      bedrooms: 1,
      bathrooms: 1,
    }
  });

  await prisma.apartment.create({
    data: {
      slug: 'apartment-3',
      name: 'Apartman 3',
      description: 'Naš najveći apartman, savršen za obitelji, s predivnim pogledom na poluotok Pelješac i privatnu plažu.',
      type: 'apartment',
      size: 65,
      maxGuests: 6,
      priceMin: 65,
      priceMax: 120,
      mainImage: '/images/slideshow-05.jpg',
      gallery: JSON.stringify(['/images/slide_11.jpg', '/images/slide_9_ide.jpg']),
      amenities: JSON.stringify(amenities),
      featured: true,
      bedrooms: 2,
      bathrooms: 1,
    }
  });

  // Studios
  await prisma.apartment.create({
    data: {
      slug: 'studio-1',
      name: 'Studio 1',
      description: 'Ugodan studio apartman idealan za parove. Svi potrebni sadržaji u blizini mora.',
      type: 'studio',
      size: 25,
      maxGuests: 2,
      priceMin: 35,
      priceMax: 55,
      mainImage: '/images/slideshow-02.jpg',
      gallery: JSON.stringify(['/images/slide_3.jpg']),
      amenities: JSON.stringify(amenities),
      featured: false,
      bedrooms: 0,
      bathrooms: 1,
    }
  });

  await prisma.apartment.create({
    data: {
      slug: 'studio-2',
      name: 'Studio 2',
      description: 'Lijep studio sa svime što vam je potrebno za savršen ljetni odmor u Dalmaciji.',
      type: 'studio',
      size: 22,
      maxGuests: 2,
      priceMin: 35,
      priceMax: 55,
      mainImage: '/images/slideshow-04.jpg',
      gallery: JSON.stringify(['/images/slide_5.jpg']),
      amenities: JSON.stringify(amenities),
      featured: false,
      bedrooms: 0,
      bathrooms: 1,
    }
  });

  // Excursions
  await prisma.excursion.create({
    data: {
      title: 'Baćinska jezera',
      description: 'Šest spojenih i jedno odvojeno jezero protežu se na 138 hektara u mjestu Baćina blizu Ploča. Jezera su ispod razine mora i duboka od 5 do 35 metara. Ova pretežno slatka jezera zapanjuju svakoga tko se nađe u blizini.',
      distance: '20 km',
      image: '/images/slideshow-03.jpg',
      featured: true,
    }
  });

  await prisma.excursion.create({
    data: {
      title: 'Dubrovnik',
      description: 'Srednjovjekovni grad na jugu Hrvatske i riznica kulturno-povijesnih spomenika. Taj grad muzeja i galerija, opasan bedemima sa svih strana, zasigurno je jedan od najljepših gradova u ovom dijelu Europe.',
      distance: '70 km',
      image: '/images/slide_0.jpg',
      featured: true,
    }
  });

  await prisma.excursion.create({
    data: {
      title: 'Vodopad Kravice',
      description: 'Nadomak Ljubuškog smjestio se dragulj tog krajolika. Sa širinom od 120 m i visinom od 25 m Kravice su zasigurno jedan od najvećih, ali zasigurno najljepših vodopada u Hercegovini.',
      distance: '40 km',
      image: '/images/slide_11.jpg',
      featured: false,
    }
  });

  console.log('Seed executed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

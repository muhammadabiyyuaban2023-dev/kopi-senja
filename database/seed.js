const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial data for KOPI SENJA...');

  await prisma.layanan.deleteMany({});
  await prisma.pesan.deleteMany({});

  const menuItems = [
    {
      nama: 'Kopi Susu Senja (Signature)',
      deskripsi: 'Espresso house blend KOPI SENJA berpadu susu segar pilihan dan manisnya sirup gula aren organik Garut.',
      harga: 28000,
      kategori: 'Signature Coffee',
      gambar: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Senja Cold Brew Reserve',
      deskripsi: 'Seduhan dingin perlahan selama 18 jam dari single origin beans Gayo, berkarakter fruity dengan hint cokelat gelap.',
      harga: 32000,
      kategori: 'Cold Brew & Filter',
      gambar: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Caramel Macchiato Artisanal',
      deskripsi: 'Espresso bold dengan steamed milk lembut, disempurnakan sirup vanilla Madagascar dan saus salted caramel.',
      harga: 36000,
      kategori: 'Espresso Based',
      gambar: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Spanish Cinnamon Latte',
      deskripsi: 'Harmoni espresso pekat dengan sentuhan condensed milk creamy dan aroma kayu manis hangat yang memikat.',
      harga: 34000,
      kategori: 'Espresso Based',
      gambar: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Single Origin V60 Pour Over',
      deskripsi: 'Metode manual brew presisi menggunakan biji kopi arabika pilihan dari pegunungan Toraja / Kerinci.',
      harga: 35000,
      kategori: 'Cold Brew & Filter',
      gambar: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Kyoto Ceremonial Matcha Latte',
      deskripsi: 'Bubuk matcha murni grade seremonial dari Uji, Jepang dikocok lembut bersama steamed fresh milk.',
      harga: 38000,
      kategori: 'Non-Coffee',
      gambar: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Artisanal Bali Dark Chocolate',
      deskripsi: 'Cokelat hitam 70% asal Tabanan Bali yang pekat berpadu dengan susu hangat dan sentuhan sea salt foam.',
      harga: 35000,
      kategori: 'Non-Coffee',
      gambar: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'French Butter Croissant',
      deskripsi: 'Croissant klasik bertekstur crispy di luar dan airy di dalam, menggunakan 100% Elle & Vire French butter.',
      harga: 28000,
      kategori: 'Pastry & Bakery',
      gambar: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    },
    {
      nama: 'Basque Burnt Cheesecake',
      deskripsi: 'Cheesecake panggang khas Basque dengan caramelized crust gurih dan tekstur tengah yang lembut meleleh.',
      harga: 38000,
      kategori: 'Pastry & Bakery',
      gambar: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
      aktif: true,
    }
  ];

  for (const item of menuItems) {
    await prisma.layanan.create({ data: item });
  }

  const initialMessages = [
    {
      nama: 'Budi Santoso',
      email: 'budi.santoso@example.com',
      telepon: '081234567890',
      subjek: 'Reservasi Acara Workshop Komunitas',
      pesan: 'Halo tim KOPI SENJA, saya ingin menanyakan ketersediaan lantai 2 untuk private gathering 20 orang pada hari Sabtu mendatang. Mohon info pricelist dan paket F&B nya. Terima kasih.'
    },
    {
      nama: 'Siti Rahmawati',
      email: 'siti.rahma@example.com',
      telepon: '085712349876',
      subjek: 'Apresiasi Rasa Kopi Susu Senja',
      pesan: 'Kemarin saya mampir pertama kali ke outlet KOPI SENJA. Kopi Susu Senja-nya benar-benar juara dan suasananya sangat nyaman untuk kerja remote!'
    }
  ];

  for (const msg of initialMessages) {
    await prisma.pesan.create({ data: msg });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

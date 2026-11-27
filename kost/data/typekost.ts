export interface Kost {
  id: number;
  image: string;
  nama: string;
  lokasi: string;
  harga: string;
  tipe: string;
  fasilitas: string[];
  status: string;
}

export const dataKost: Kost[] = [
  {
    id: 1,
    image: "https://i.pinimg.com/736x/ac/51/42/ac514249f362b6ef4e277704d90b97a7.jpg",
    nama: "Kost Modern Premium",
    lokasi: "Lowokwaru, Malang",
    harga: "Rp1.200.000",
    tipe: "Kost Putra",
    fasilitas: ["WiFi", "AC", "KM Dalam"],
    status: "Tersedia",
  },
  {
    id: 2,
    image: "https://i.pinimg.com/1200x/7d/8a/00/7d8a00aebf8d0f04ad23ae617def17d9.jpg",
    nama: "Kost Minimalis",
    lokasi: "Sukun, Malang",
    harga: "Rp850.000",
    tipe: "Kost Putri",
    fasilitas: ["WiFi", "Kasur", "Lemari"],
    status: "Tersedia",
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/92/f6/3d/92f63d4fe4746b85827850a0dbe1e2ca.jpg",
    nama: "Kost Executive",
    lokasi: "Blimbing, Malang",
    harga: "Rp1.500.000",
    tipe: "Campur",
    fasilitas: ["AC", "WiFi", "KM Dalam"],
    status: "Penuh",
  },
  {
    id: 4,
    image: "https://i.pinimg.com/736x/59/ab/8f/59ab8ff332e56e92d84062b7550383cb.jpg",
    nama: "Kost Alas",
    lokasi: "pakis, Malang",
    harga: "free",
    tipe: "gae bedes dkk",
    fasilitas: ["WiFi", "AC", "KM Dalam", "Dapur"],
    status: "Tersedia",
  },
  {
    id: 5,
    image: "https://i.pinimg.com/736x/59/ab/8f/59ab8ff332e56e92d84062b7550383cb.jpg",
    nama: "Kost Baru",
    lokasi: "Kedungkandang, Malang",
    harga: "Rp1.000.000",
    tipe: "Kost Putra",
    fasilitas: ["WiFi", "AC", "KM Dalam"],
    status: "Penuh"
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/59/ab/8f/59ab8ff332e56e92d84062b7550383cb.jpg",
    nama: "Kostk",
    lokasi: "Kedungkandang, Malang",
    harga: "Rp1.200.000",
    tipe: "Kost Putri",
    fasilitas: ["WiFi", "AC", "KM Dalam"],
    status: "Tersedia"
  }
];
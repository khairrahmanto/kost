import Link from "next/link";
import { Kost } from "@/data/typekost";

interface CardKostProps {
  kost: Kost;
}

export default function CardKost({ kost }: CardKostProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Gambar Kost */}
      <div className="relative">
        <img
          src={kost.image}
          alt={kost.nama}
          className="h-52 w-full object-cover"
        />

        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${
          kost.status === "Tersedia"
            ? "bg-green-500"
            : "bg-red-500"
        }`}>
          {kost.status}
        </span>
      </div>

      {/* Informasi Kost */}
      <div className="p-5">

        <p className="mb-2 text-sm font-medium text-gray-500">
          {kost.tipe}
        </p>

        <h2 className="text-xl font-bold text-black">
          {kost.nama}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          📍 {kost.lokasi}
        </p>

        {/* Fasilitas */}
        <div className="mt-4 flex flex-wrap gap-2">
          {kost.fasilitas.map((item, index) => (
            <span
              key={index}
              className="rounded-lg bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="my-4 border-t border-gray-200" />

        {/* Harga */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-black">
              {kost.harga}
            </h3>
            <p className="text-xs text-gray-500">
              / bulan
            </p>
          </div>

          <Link
            href={`/store/${kost.id}`}
            className="rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Lihat Detail
          </Link>
        </div>

      </div>
    </div>
  );
}

import { dataKost } from "@/data/typekost";
import CardKost from "../komponen/card";

export default function Store() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">

      <h1 className="mb-2 text-3xl font-bold text-black">
        Temukan Kamar Impianmu
      </h1>

      <p className="mb-8 text-gray-500">
        Pilih kost dan kamar terbaik sesuai kebutuhanmu.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dataKost.map((kost) => (
          <CardKost key={kost.id} kost={kost} />
        ))}
      </div>

    </main>
  );
}
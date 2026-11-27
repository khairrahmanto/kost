import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
        <main className = "mx-auto max-w-7xl px-5 py-10 bg-home">
          <section className="grid items-center gap-10 rounded-3xl 
          border border-white/50 bg-yellow-900/70 p-8 
          shadow-2xl backdrop-blur-md md:p-12 grid-cols-2">
        <div className="max-w-xl flex justify-center flex-col gap-4 p-10">
        <p className="text-black font-semibold text-5xl mb-4">
            Welcome To NGEKOST O
        </p>
        <h1 className="text-xl text-gray-900">
         kamu diusir dari rumah? kamu dikeluarin dari KK?, yahahahaha sini ngekost aja, disini banyak pilihan kost yang bisa kamu pilih
        </h1>
        <Link href="/kost" className="bg-black text-white flex justify-center px-4 py-2 rounded-md hover:bg-gray-800">
          Lihat Kost
        </Link>
        </div>
        <div className="flex justify-center items-center p-10">
        <Image src="/omah.png"
          alt="Patrick"
          height={700}
          width={700}
          className="object-cover rounded-2xl" 
          priority/>
        </div>

      </section>
    </main>
  );
}
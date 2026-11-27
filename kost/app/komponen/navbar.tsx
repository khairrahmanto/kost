import Link from 'next/link'
const Navbar = () => {
  return (
    <nav className="flex w-full h-20 items-center justify-between px-10 py-6 bg-white border-b border-gray-200">
      <Link href="/">
        <img
          src="/ngekost.png"
          alt="Logo Ngekost"
          className="w-44 h-16 object-left shrink-0"
        />
      </Link>
      <input type="text" placeholder="Cari lurd..." className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <div className="flex flex-row items-center gap-8">
        <Link href="/kost" className='text-black font-semibold hover:text-gray-600'>Kost</Link>
        <Link href="/login" className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-600">Login</Link>
      </div>
    </nav>
  );
}
export default Navbar;
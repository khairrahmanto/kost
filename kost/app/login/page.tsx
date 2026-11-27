'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Useritems } from '../../data/user';

const LoginPage = () => {
  const router = useRouter();
  const [name, setName] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const handleSubmit = () => {
    const user = Useritems.find((user) => user.username === name && user.password === password);
    if(user) {
      router.replace('/');
     } else {
      alert('Invalid name or password');
      // alert('Invalid name or password') --- IGNORE ---
    }
      // alert('Invalid name or password')
    }
  
  return (
  <div className="min-h-screen w-full flex flex-col justify-center ">
     <div className=" md:w-100 w-full mx-auto bg-white border border-gray-500  rounded-lg shadow-lg text-black flex flex-col gap-2 items-center p-4 mt-5 relative pt-30"> 
    <div className="overflow-hidden w-50 h-50 absolute -top-10 ">
      <Image src="/ngekost.png"
      loading="eager"
      alt="Logo"
       width={100} height={100} className="w-full"/>
    </div>
     <h1 className="text-xl font-bold text-center">Welcome back to NGEKOST O</h1>
    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2 border border-gray-300 rounded mb-2 w-full"/>
    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-2 border border-gray-300 rounded mb-2 w-full"/>
        <button onClick={handleSubmit}
        className="p-2 bg-black hover:bg-gray-800 rounded-full border flex flex-col text-center w-full text-white">Login</button>
        </div>
  </div>
  );
}
export default LoginPage;
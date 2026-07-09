"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#0D1117] text-white shadow-md">
      <div className="flex h-16 items-center justify-between px-6 md:px-20">
        <h1 className="text-xl font-bold">Jebarshan</h1>

      
        <ul className="hidden md:flex gap-8">
          <li className="hover:text-blue-400">
            <Link href="#home">Home</Link>
          </li>
          <li className="hover:text-blue-400">
            <Link href="#about">About</Link>
          </li>
          <li className="hover:text-blue-400">
            <Link href="#skills">Skills</Link>
          </li>
          <li className="hover:text-blue-400">
            <Link href="#project">Projects</Link>
          </li>
          <li className="hover:text-blue-400">
            <Link href="#contact">Contact</Link>
          </li>
        </ul>

       
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

     
      {menuOpen && (
        <ul className="flex flex-col items-center gap-6 bg-[#161B22] py-6 md:hidden">
          <li>
            <Link href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link href="#about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link href="#skills" onClick={() => setMenuOpen(false)}>
              Skills
            </Link>
          </li>
          <li>
            <Link href="#project" onClick={() => setMenuOpen(false)}>
              Projects
            </Link>
          </li>
          <li>
            <Link href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}














// import Link from "next/link";
// export default function Navbar() {

//     return <>

//         <nav className="fixed top-0 left-0 z-50 flex h-16 p-8 w-full items-center justify-between bg-[#0D1117] px-4 md:px-20 text-white">
//             <h1 className="text-xl font-bold">Jebarshan</h1>
//             <ul className="flex flex-wrap gap-6" >
//                 <li className="cursor-pointer hover:text-blue-400">
//                     <Link href="#home">Home</Link>
//                 </li>
//                 <li className="cursor-pointer hover:text-blue-400">
//                     <Link href="#about">About</Link>
//                 </li>
//                 <li className="cursor-pointer hover:text-blue-400">
//                     <Link href="#skills">Skills</Link>
//                 </li>
//                 <li className="cursor-pointer hover:text-blue-400">
//                     <Link href="#project">Projects</Link>
//                 </li>
//                 <li className="cursor-pointer hover:text-blue-400">
//                     <Link href="#contact">Contact</Link>
//                 </li>
//             </ul>
//         </nav>


//     </>
// }
import Link from "next/link";
export default function Navbar() {

    return <>

        <nav className="fixed top-0 left-0 z-50 flex h-16 p-8 w-full items-center justify-between bg-[#0D1117] px-4 md:px-20 text-white">
            <h1 className="text-xl font-bold">Jebarshan</h1>
            <ul className="flex flex-wrap gap-6" >
                <li className="cursor-pointer hover:text-blue-400">
                    <Link href="#home">Home</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-400">
                    <Link href="#about">About</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-400">
                    <Link href="#skills">Skills</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-400">
                    <Link href="#project">Projects</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-400">
                    <Link href="#contact">Contact</Link>
                </li>
            </ul>
        </nav>


    </>
}
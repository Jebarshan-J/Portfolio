import Image from "next/image";
export default function Hero() {
    return (
        <section id="home" className="flex flex-col md:flex-row items-center justify-center min-h-screen gap-10">
            <div className="w-full md:w-1/2">
                <h1 className="text-5xl font-bold">Hi, I'm Jebarshan</h1>

                <p className="mt-4 text-xl text-gray-600">
                    Junior Software Developer
                </p>

                <div className="mt-8 flex gap-4">

                    <a href="#project" className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 transition">
                        View Projects
                    </a>

                    <a href="/resume.pdf"
                        download
                        className="rounded-lg border border-black px-6 py-3 hover:bg-black hover:text-white transition">
                        Download Resume
                    </a>
                </div>
                <p className="mt-4 text-gray-500">
                    I build responsive and scalable web applications using React, Next.js, and MySQL.
                </p>
            </div>
            <div>
                <Image
                    src="/images/Jebarshan.png"
                    alt="Jebarshan"
                    width={320}
                    height={320}
                    className="rounded-full md:h-80 md:w-80 h-64 w-64 object-cover "
                />

            </div>

        </section>
    );
}
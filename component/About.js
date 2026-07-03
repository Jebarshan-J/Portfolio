import { FaMapMarkerAlt, FaGraduationCap, FaLaptopCode, FaCode } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="flex flex-col gap-10 rounded-2xl bg-black p-10 text-white shadow-xl md:flex-row">

        <div className="flex-1">
          <h2 className="mb-6 text-4xl font-bold">About Me</h2>

          <p className="mb-5 text-lg leading-8 text-gray-300">
            Hi! I'm <span className="font-semibold text-white">Jebarshan</span>,
            a Full Stack Developer passionate about building modern,
            responsive, and user-friendly web applications.
          </p>

          <p className="mb-5 text-lg leading-8 text-gray-300">
            I enjoy working with <span className="font-semibold text-white">React</span>,
            <span className="font-semibold text-white"> Next.js</span>,
            <span className="font-semibold text-white"> Node.js</span>, and
            <span className="font-semibold text-white"> MySQL</span> to build
            scalable applications.
          </p>

          <p className="text-lg leading-8 text-gray-300">
            I'm currently looking for internship and full-time opportunities
            where I can contribute, learn from experienced developers, and
            grow as a software engineer.
          </p>

         
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">
              React
            </span>

            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">
              Next.js
            </span>

            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">
              Python
            </span>

            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">
              MySQL
            </span>
          </div>
        </div>

        
        <div className="w-full rounded-xl bg-[#161B22] p-6 md:w-80">
          <h3 className="mb-6 text-2xl font-bold">Quick Info</h3>

          <div className="space-y-5">

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-400" />
              <span>Tamil Nadu, India</span>
            </div>

            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-blue-400" />
              <span>B.E Graduate</span>
            </div>

            <div className="flex items-center gap-3">
              <FaLaptopCode className="text-blue-400" />
              <span>Full Stack Developer</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCode className="text-blue-400" />
              <span>Open to Work</span>
            </div>

          </div>

          <a
            href="/resume.pdf"
            download
            className="mt-8 inline-block rounded-lg bg-blue-600 px-5 py-3 transition hover:bg-blue-700"
          >
            Download Resume
          </a>
        </div>

      </div>
    </section>
  );
}
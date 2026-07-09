import Image from "next/image";
export default function Project() {
    const projects = [
        {
            title: "Blog Project",
            image: "/projects/blog.png",
            description: "A full-stack blog application built with Next.js and MySQL.",
            tech: ["Next.js", "MySQL", "Tailwind CSS"],
            github: "https://github.com/Jebarshan-J/Blog_Project",
            demo: "https://blog-platform-olive-five.vercel.app/",
        },
        {
            title: "Student Management System",
            image: "/projects/studentregister.png",
            description: "A CRUD-based student management system built with React and Supabase. It allows users to add, view, update, and delete student records with real-time database integration.",
            tech: ["React", "Supabase", "JavaScript", "CSS"],
            github: "https://github.com/Jebarshan-J/StudentRegister",
            demo: "https://studentregister-supabase.vercel.app/",
        },
    ]
    return <>
        <section id="project" className="mt-20 py-20 flex flex-col gap-4">
            <h1 className="mb-6 text-3xl font-bold">Projects</h1>
            {projects.map((project) => {
                return (

                    <div key={project.title} className="rounded-xl space-y-6 border border-gray-700 bg-[#161B22] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500" >
                        <Image
                            src={project.image}
                            alt={project.title}
                            width={500}
                            height={250}
                            className="rounded-lg w-full object-cover"
                        />
                        <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                        <p className="text-gray-300">{project.description}</p>
                        <div className="flex gap-2" >
                            {project.tech.map((tech) => {
                                return <span key={tech} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">{tech}</span>
                            })}
                        </div>
                        <div className="flex gap-4 mt-4 ">
                            <a href={project.github} target="_blank" className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
                                GitHub
                            </a>
                            {project.demo && (
                                <a href={project.demo} target="_blank"
                                    className="rounded-lg border border-blue-600 px-4 py-2 text-blue-400 transition hover:bg-blue-600 hover:text-white">
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                )
            })}

        </section>
    </>
}

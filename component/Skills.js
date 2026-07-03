import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaPython } from "react-icons/fa";
import { SiJavascript, SiNextdotjs, SiMysql, SiTailwindcss } from "react-icons/si";

export default function Skills() {

    const skills = [
        { icon: <FaHtml5 size={28} />, name: "HTML" },
        { icon: <FaCss3Alt size={28} />, name: "CSS" },
        { icon: <SiJavascript size={28} />, name: "JavaScript" },
        { icon: <FaPython size={28} />, name: "Python" },
        { icon: <FaReact size={28} />, name: "React" },
        { icon: <SiNextdotjs size={28} />, name: "Next.js" },
        { icon: <SiTailwindcss size={28} />, name: "Tailwind CSS" },
        { icon: <FaNodeJs size={28} />, name: "Node.js" },
        { icon: <SiMysql size={28} />, name: "MySQL" },
        { icon: <FaGithub size={28} />, name: "GitHub" },
    ];
    return <>
        <section id="skills" className=" py-20">
            <h2 className="mb-6 text-3xl font-bold">Skills</h2>

            <div className="flex flex-wrap justify-center gap-6">
                {skills.map((skill) => (
                    <div key={skill.name}
                        className=" flex items-center text-white text-2xl gap-3 rounded-lg border border-gray-700 bg-[#161B22] px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg">
                        {skill.icon}
                        <p className="text-lg font-semibold">{skill.name}</p>
                    </div>
                ))}
            </div>
        </section>
    </>
}


import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const contact = [
    {
      icon: <FaEnvelope size={28} className="text-red-500" />,
      title: "Email",
      value: "jebarshanj@gmail.com",
      link: "mailto:jebarshanj@gmail.com",
    },
    {
      icon: <FaGithub size={28} />,
      title: "GitHub",
      value: "github.com/Jebarshan-J",
      link: "https://github.com/Jebarshan-J",
    },
    {
      icon: <FaLinkedin size={28} className="text-blue-600" />,
      title: "LinkedIn",
      value: "linkedin.com/in/jebarshanj",
      link: "https://www.linkedin.com/in/jebarshanj",
    },
  ];

  return (
    <section id="contact" className="py-20">
      <h2 className="mb-10 text-center text-4xl font-bold">
        Contact Me
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {contact.map((item) => (
          <a
            key={item.title}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-80 rounded-xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
          >
            <div className="mb-4">{item.icon}</div>

            <h3 className="text-xl font-semibold">{item.title}</h3>

            <p className="mt-2 break-all text-gray-600">
              {item.value}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
import Image from "next/image";
import Hero from  "@/component/Hero";
import About from "@/component/About";
import Skills from "@/component/Skills";
import Projects from "@/component/Project";
import Contact from "@/component/Contact";
import Footer from "@/component/Footer";


export default function Home() {
  return <>
    <main className="mx-auto max-w-6xl px-6 pt-20">
       <Hero />
       <About />
       <Skills />
       <Projects />
        <Contact />
        <Footer />
     </main>
     
  
  </>
}

  
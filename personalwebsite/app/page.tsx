"use client"
import Hero from "./component/Hero";
import About from "./component/About";
import Projects from "./component/Projects";
import { Contact } from "./component/contact";
import { Navbar } from "./component/NavBar";



export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
}

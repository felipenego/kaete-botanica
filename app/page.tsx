import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Benefits from "../sections/Benefits";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Benefits />
    </>
  );
}
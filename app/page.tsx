import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Benefits from "../sections/Benefits";
import Products from "../sections/Products";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Benefits />
      <Products />
      <Footer />
    </>
  );
}
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen scroll-mt-[72px] bg-paper outline-none lg:scroll-mt-[88px]"
      >
        <Hero />
        <Services />
        <Gallery />
        <Testimonials />
        <Footer />
      </main>
    </>
  );
}

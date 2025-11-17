import Footer from "./layouts/Footer";
import Header from "./layouts/Header";
import HeroSection from "./sections/HeroSection";

function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection/>
      </main>
      <Footer />
    </>
  );
}

export default Home;

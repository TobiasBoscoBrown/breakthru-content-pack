import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import Reel from "./components/Reel";
import Statics from "./components/Statics";
import Engine from "./components/Engine";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Nav />
      <main>
        <Hero />
        <Carousel />
        <Reel />
        <Statics />
        <Engine />
      </main>
      <Footer />
    </div>
  );
}

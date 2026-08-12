import Nav from "@/components/Nav";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/Hero";
import VideoGrid from "@/components/VideoGrid";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <StatusBar />
      <Nav />
      <Hero />
      <VideoGrid />
      <About />
      <Footer />
    </main>
  );
}

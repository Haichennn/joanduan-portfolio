import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import InterviewMe from "./components/InterviewMe";
import SideNav from "./components/SideNav";
import { AudioProvider } from "./components/AmbientAudio";

export default function Home() {
  return (
    <AudioProvider>
      <main className="bg-[var(--base)] relative">
        <SideNav />
        <Hero />
        <About />
        <Research />
        <Experience />
        <Projects />
        <InterviewMe />
      </main>
    </AudioProvider>
  );
}

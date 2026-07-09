import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const Divider = () => (
  <div style={{ maxWidth: 760, margin: "2.5rem auto 0", padding: "0 2rem" }}>
    <div style={{ height: "0.5px", background: "#21262d" }} />
  </div>
);

export default function Home() {
  return (
    <main>
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Stack />
      <Divider />
      <Projects />
      <Divider />
      <Contact />
    </main>
  );
}

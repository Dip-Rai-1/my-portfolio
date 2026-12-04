import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <hr className="border-border-default my-4" />
        <About />
        <hr className="border-border-default my-4" />
        <Projects />
        <hr className="border-border-default my-4" />
        <Skills />
        <hr className="border-border-default my-4" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

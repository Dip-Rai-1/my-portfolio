import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";

function App() {
  const hrStyle = {
    // border: "none",
    border: "0.5px solid #1e1e2e",
    margin: "15px 0",
  };
  return (
    <>
      <NavBar />
      <Hero />
      <hr style={hrStyle} />
      <Projects />
      <hr style={hrStyle} />
    </>
  );
}

export default App;

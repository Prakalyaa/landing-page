import Header from "./components/blocks/Header";
import Hero from "./components/blocks/Hero";
import Footer from "./components/blocks/Footer";
import Projects from "./components/blocks/Projects";
import About from "./components/blocks/About";
import Contact from "./components/blocks/Contact";
import Map from "./components/blocks/Map";
import { projectArray } from "./data/project-data";
import { AboutArray } from "./data/about-data";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Projects projectArray={projectArray}/>
      <About AboutArray={AboutArray}/>
      <Contact/>
      <Map />
      <Footer />

    </>
  );
}

export default App;

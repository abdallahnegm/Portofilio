import Navbar from "./components/Navbar"
import About from "./sections/About"
import Home from "./sections/Home"
import Projects from "./sections/Projects"
import Skills from "./sections/Skills"
import Testimonials from "./sections/Testimonials"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"
import Experience from "./sections/Experience"
import ParticlesBackground from "./components/ParticlesBackground"
import CustomCursor from "./components/CustomCursor"
import { useState } from "react"
import IntroAnimation from "./components/IntroAnimation"

function App() {
  const [introFinished , setIntroFinished] = useState(false);
  return (
    <>
    {!introFinished && <IntroAnimation onFinish={() => setIntroFinished(true)} />}
    {introFinished && (
    <div className="relative gradient text-white">
      <CustomCursor />
      {/* <ParticlesBackground /> */}
    <Navbar />
    <Home />
    <About />
    <Skills />
    <Projects />
    <Experience />
    <Testimonials />
    <Contact />
    <Footer />
    </div>
    )}

    </>
  )
}

export default App

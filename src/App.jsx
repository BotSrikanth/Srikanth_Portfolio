import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

import Particles from "react-tsparticles";

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Background Layer */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        {/* Animated gradient */}
        <div className="w-full h-full bg-gradient-to-r from-blue-800 via-red-600 to-black-800 animate-gradient-xy"></div>

        {/* Particle layer */}
        <Particles
          id="tsparticles"
          options={{
            fullScreen: { enable: false },
            particles: {
              number: { value: 50 },
              color: { value: "#ffffff" },
              shape: { type: "circle" },
              opacity: { value: 0.3 },
              size: { value: 2 },
              move: { enable: true, speed: 1, direction: "none", random: true, straight: false },
            },
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" }
              },
            },
          }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10">
        <Navbar />
        <main className="pt-20">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

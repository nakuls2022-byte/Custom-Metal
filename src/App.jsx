import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedSystem from './components/FeaturedSystem'
import HighlightedSolutions from './components/HighlightedSolutions'
import HighlightedProjects from './components/HighlightedProjects'
import ReadyToStart from './components/ReadyToStart'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-white w-full overflow-x-hidden font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
      <Navbar />
      <Hero />
      <About />
      <FeaturedSystem />
      <HighlightedSolutions />
      <HighlightedProjects />
      <ReadyToStart />
      <Footer />
    </div>
  )
}

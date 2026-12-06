import { MotionConfig } from 'motion/react'
import { Hero, LoadingIntro, Navigation } from './components/Hero'
import { Cases, Dashboard } from './components/Performance'
import { About, Advantages, Ecosystem, Experience, Expertise } from './components/Profile'
import { AiProjects, BusinessGrowth } from './components/Projects'
import { Contact, Footer } from './components/Contact'
import { Reels } from './components/Reels'
import { usePortfolioMotion } from './motion'

export default function App() {
  usePortfolioMotion()
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <LoadingIntro />
    <Navigation />
    <main id="main">
      <Hero />
      <Dashboard />
      <About />
      <Expertise />
      <Cases />
      <BusinessGrowth />
      <AiProjects />
      <Experience />
      <Ecosystem />
      <Advantages />
      <Contact />
      <Reels />
    </main>
    <Footer />
  </MotionConfig>
}

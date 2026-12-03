import AboutUs from './components/AboutUs.jsx'
import OurStory from './components/OurStory.jsx'
import Stats from './components/Stats.jsx'
import MissionVision from './components/MissionVision.jsx'
import Team from './components/Team.jsx'
import CallToAction from './components/CallToAction.jsx'

export default function App() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <AboutUs />
      <OurStory />
      <Stats />
      <MissionVision />
      <Team />
      <CallToAction />
    </main>
  )
}

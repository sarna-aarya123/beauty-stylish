import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Instagram from '@/components/Instagram'
import Scheduler from '@/components/Scheduler'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Instagram />
        <Scheduler />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Properties from './components/Properties'
import Brand from './components/Brand'
import Architecture from './components/Architecture'
import WhyUs from './components/WhyUs'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Modal from './components/Modal'

export default function App() {
  // null = closed, {} = contact form, property object = property detail
  const [modal, setModal] = useState(null)
  const close = () => setModal(null)
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Properties onOpen={setModal} />
        <Brand />
        <Architecture />
        <WhyUs />
        <CTA onContact={() => setModal({ contact: true })} />
      </main>
      <Footer />
      {modal && <Modal property={modal.contact ? null : modal} onClose={close} />}
    </>
  )
}

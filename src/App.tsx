import { About } from './components/About'
import { Conversion } from './components/Conversion'
import { Differentials } from './components/Differentials'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Instagram } from './components/Instagram'
import { Products } from './components/Products'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <About />
        <Differentials />
        <Instagram />
        <Conversion />
      </main>
      <Footer />
    </>
  )
}

export default App

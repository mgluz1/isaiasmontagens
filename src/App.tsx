import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PrecisionStage } from './components/PrecisionStage'
import { ServicesEditorial } from './components/ServicesEditorial'
import { IndustrialSection } from './components/IndustrialSection'
import { ProjectsGallery } from './components/ProjectsGallery'
import { ProcessAndAbout } from './components/ProcessAndAbout'
import { FooterAndPrivacy } from './components/FooterAndPrivacy'

gsap.registerPlugin(ScrollTrigger)

// No celular, a barra de endereço some e aparece ao rolar e isso dispara "resize". Sem isto, o
// ScrollTrigger recalcula todos os gatilhos a cada vez, no meio da rolagem.
ScrollTrigger.config({ ignoreMobileResize: true })

export function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh)
    }
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F2EA] text-[#161513]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFC800] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#161513]"
        >
          Pular para o conteúdo principal
        </a>

        <Header />

        <main id="conteudo-principal">
          <Hero />
          <PrecisionStage />
          <ServicesEditorial />
          <IndustrialSection />
          <ProjectsGallery />
          <ProcessAndAbout />
        </main>

        <FooterAndPrivacy />
      </div>
    </MotionConfig>
  )
}

export default App

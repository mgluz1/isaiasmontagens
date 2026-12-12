import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Crosshair, Check } from 'lucide-react'
import { Photo } from './Photo'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const ALIGNED_WORKS = [
  {
    src: '/fotos-39/foto-37.jpg',
    title: 'TV e rack flutuante em tijolinho',
    tag: 'Fixação em parede',
    initial: { x: -34, y: -22, rotate: -3.2 },
  },
  {
    src: '/fotos-39/foto-04.jpg',
    title: 'Painel ripado bege com prateleira',
    tag: 'Sala de estar',
    initial: { x: 34, y: -18, rotate: 2.8 },
  },
  {
    src: '/fotos-39/foto-28.jpg',
    title: 'Cozinha modulada completa',
    tag: 'Nivelamento contínuo',
    initial: { x: -28, y: 26, rotate: 2.4 },
  },
  {
    src: '/fotos-39/foto-16.jpg',
    title: 'Guarda-roupa grafite com espelho',
    tag: 'Regulagem de portas',
    initial: { x: 30, y: 24, rotate: -2.6 },
  },
]

const CRAFT_PILLARS = [
  'Marcação com nível a laser antes de furar a parede',
  'Portas, gavetas e corrediças reguladas com frestas uniformes',
  'Buchas e fixadores escolhidos conforme alvenaria, pedra ou drywall',
]

export function PrecisionStage() {
  const sectionRef = useRef<HTMLElement>(null)
  const readoutRef = useRef<HTMLSpanElement>(null)
  const readoutTextRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // O marcador de ângulo muda ao rolar. Escrevemos direto no DOM em vez de usar useState:
      // com estado, cada mudança de 0,1° re-renderizava a seção inteira (5 fotos) no meio da
      // rolagem, o que no celular vira engasgo.
      const paintReadout = (progress: number) => {
        const readout = readoutRef.current
        const text = readoutTextRef.current
        if (!readout || !text) return
        const locked = progress >= 0.92
        const angle = Math.max(0, 2.8 * (1 - progress)).toFixed(1)
        const label = locked ? '0.0° · NO ESQUADRO' : `${angle}° · AJUSTANDO`
        if (text.textContent !== label) text.textContent = label
        const state = String(locked)
        if (readout.dataset.locked !== state) readout.dataset.locked = state
      }

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        paintReadout(0)

        // Em telas de toque a rolagem já tem inércia nativa: o suavizado do scrub só somaria
        // atraso e trabalho contínuo depois que o dedo para. Lá, o scrub acompanha 1:1.
        const scrub = window.matchMedia('(pointer: coarse)').matches ? true : 0.9

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 42%',
            scrub,
            onUpdate: (self) => paintReadout(self.progress),
          },
        })

        ALIGNED_WORKS.forEach((work, index) => {
          tl.fromTo(
            `.precision-tile-${index}`,
            {
              x: work.initial.x,
              y: work.initial.y,
              rotate: work.initial.rotate,
            },
            {
              x: 0,
              y: 0,
              rotate: 0,
              ease: 'none',
            },
            0,
          )
        })

        tl.fromTo(
          '.precision-rule-x',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none' },
          0.08,
        )

        // Se o usuário passar a preferir menos movimento, volta ao estado final ("no esquadro")
        return () => paintReadout(1)
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="precisao"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-[#161513]/12 bg-[#EAE2D3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading + Live Calibration Readout */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#161513] sm:text-5xl">
              O detalhe que separa uma montagem comum de um{' '}
              <span className="font-editorial italic font-bold text-[#9A5B04]">
                acabamento de marcenaria
              </span>
              .
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-4 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4E4942]">
                <Crosshair className="h-4 w-4 text-[#9A5B04]" />
                Alinhamento ao rolar
              </span>
              <span
                ref={readoutRef}
                data-locked="true"
                className="group/readout font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#161513]/20 bg-[#FCFBF8] px-3 py-1 text-xs font-semibold text-[#161513] transition-colors data-[locked=true]:border-[#15803D]/30 data-[locked=true]:bg-[#15803D]/12 data-[locked=true]:text-[#14532D]"
              >
                <span className="h-2 w-2 rounded-full bg-[#9A5B04] group-data-[locked=true]/readout:bg-[#22C55E]" />
                <span ref={readoutTextRef}>0.0° · NO ESQUADRO</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#161513]/15">
              <div className="precision-rule-x h-full w-full origin-left bg-[#9A5B04]" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4E4942] sm:text-[15px]">
              Cada móvel, painel ou armário aéreo passa por conferência de nível, prumo e regulagem
              final das dobradiças para fechar firme e sem desalinhamento.
            </p>
          </div>
        </div>

        {/* Main Choreographed Stage */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Featured Real Completed Work Photo */}
          <div className="relative overflow-hidden rounded-[22px] border-2 border-[#161513] bg-[#161513] lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px]">
              <Photo
                src="/fotos-39/foto-29.jpg"
                sizes="(min-width: 1024px) 40vw, calc(100vw - 40px)"
                alt="Painel ripado amadeirado com LED embutido, TV centralizada e rack iluminado"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12110F] via-[#12110F]/80 to-transparent p-6 pt-16 text-[#F6F2EA]">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FFC800]">
                  Entrega real · Sala de estar
                </p>
                <p className="mt-1 text-lg font-bold leading-snug">
                  Painel ripado com iluminação LED, suporte de TV e rack alinhados no esquadro.
                </p>
              </div>
            </div>
          </div>

          {/* Four Real Works Locking into Square */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ALIGNED_WORKS.map((work, idx) => (
              <figure
                key={work.src}
                className={`precision-tile-${idx} group overflow-hidden rounded-[20px] border-2 border-[#161513]/15 bg-[#FCFBF8] p-2.5 shadow-[0_12px_28px_rgba(22,21,19,0.08)]`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[13px] bg-[#EAE2D3]">
                  <Photo
                    src={work.src}
                    sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, calc(100vw - 60px)"
                    alt={work.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                  <span className="text-sm font-bold text-[#161513]">{work.title}</span>
                  <span className="shrink-0 text-[11px] font-semibold text-[#9A5B04]">
                    {work.tag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Three Grounded Craft Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#161513]/12 pt-8 md:grid-cols-3">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#161513] text-[#FFC800]">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <p className="text-sm font-medium leading-relaxed text-[#161513]/85">{pillar}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

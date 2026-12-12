import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Globe2, MapPin, MessageCircle } from 'lucide-react'
import { RETRATO_ISAEL } from './Photo'
import {
  BRAND,
  FAQ_ITEMS,
  PROCESS_STEPS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/siteData'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ProcessAndAbout() {
  const processRef = useRef<HTMLElement>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.process-progress-bar',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 72%',
              end: 'bottom 65%',
              scrub: 0.7,
            },
          },
        )
      })
    },
    { scope: processRef },
  )

  return (
    <>
      {/* COMO FUNCIONA */}
      <section
        id="como-funciona"
        ref={processRef}
        className="border-t border-[#161513]/12 bg-[#F6F2EA] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#161513] sm:text-5xl">
              Do primeiro contato ao ambiente pronto, sem{' '}
              <span className="font-editorial italic font-bold text-[#9A5B04]">burocracia</span>.
            </h2>
          </div>

          {/* Horizontal progress rail on desktop */}
          <div className="mt-12 hidden h-[2px] w-full bg-[#161513]/12 lg:block">
            <div className="process-progress-bar h-full w-full origin-left bg-[#9A5B04]" />
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="relative">
                <span className="font-mono-tech inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#161513] bg-[#FFC800] text-xs font-bold text-[#161513]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#161513]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E4942]">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SOBRE ISAEL + REGIÕES */}
      <section
        id="sobre"
        className="border-t border-[#161513]/12 bg-[#EAE2D3] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Portrait */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[26px] border-2 border-[#161513] bg-[#F6F2EA] px-6 pt-8">
                <img
                  {...RETRATO_ISAEL}
                  sizes="287px"
                  alt="Isael — responsável pela Isael Montagens"
                  className="mx-auto max-h-[430px] w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <div className="border-t-2 border-[#161513]/12 py-4 text-center">
                  <p className="text-sm font-bold text-[#161513]">{BRAND.name}</p>
                  <p className="text-xs font-medium text-[#4E4942]">{BRAND.slogan}</p>
                </div>
              </div>
            </div>

            {/* Bio & Regions */}
            <div className="lg:col-span-7">
              <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#161513] sm:text-5xl">
                Atendimento direto com quem{' '}
                <span className="font-editorial italic font-bold text-[#9A5B04]">
                  executa o seu projeto
                </span>
                .
              </h2>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#4E4942] sm:text-lg">
                A <strong className="font-semibold text-[#161513]">Isael Montagens</strong> nasceu
                com o foco de oferecer atendimento direto, pontual e cuidadoso — sem intermediários
                de aplicativos. Do móvel novo no seu apartamento à estrutura de armazenagem da sua
                empresa, cada etapa é combinada com transparência.
              </p>

              {/* Regiões Atendidas */}
              <div id="regioes" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-[#161513]/15 bg-[#FCFBF8] p-5">
                  <p className="flex items-center gap-2 text-sm font-bold text-[#161513]">
                    <MapPin className="h-4 w-4 text-[#9A5B04]" />
                    Atendimento local (Móveis e instalações)
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {BRAND.localCities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full bg-[#EAE2D3] px-2.5 py-1 text-xs font-semibold text-[#161513]"
                      >
                        {city}
                      </span>
                    ))}
                    <span className="rounded-full bg-[#EAE2D3] px-2.5 py-1 text-xs font-semibold text-[#4E4942]">
                      e região
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#161513] bg-[#161513] p-5 text-[#F6F2EA]">
                  <p className="flex items-center gap-2 text-sm font-bold text-[#FFC800]">
                    <Globe2 className="h-4 w-4" />
                    Cobertura nacional (Porta-paletes)
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F6F2EA]/78">
                    Projetos de montagem e desmontagem de porta-paletes em todo o Brasil, sempre
                    mediante análise prévia de viabilidade, logística e orçamento aprovado.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid bg-[#FFC800] px-6 py-4 text-[16px] text-[#161513]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.3} />
                  <span>Falar diretamente com o Isael</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#FCFBF8] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-[#161513] sm:text-5xl">
            Dúvidas frequentes antes de{' '}
            <span className="font-editorial italic font-bold text-[#9A5B04]">agendar</span>.
          </h2>

          <div className="mt-10 divide-y-2 divide-[#161513]/12 border-y-2 border-[#161513]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-base font-bold text-[#161513] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9A5B04] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#4E4942]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

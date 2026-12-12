import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react'
import { SERVICE_CATEGORIES, buildWhatsAppUrl } from '../data/siteData'
import { useMediaQuery } from '../useMediaQuery'
import { Photo } from './Photo'

export function ServicesEditorial() {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id)
  // Animar `height` obriga o navegador a refazer o layout da página inteira abaixo, a cada quadro.
  // O desktop aguenta; no celular o item abre direto e só aparece com fade (opacity é barato).
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const activeService =
    SERVICE_CATEGORIES.find((s) => s.id === activeId) ?? SERVICE_CATEGORIES[0]

  return (
    <section id="servicos" className="bg-[#F6F2EA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#161513] sm:text-5xl">
            Serviços residenciais e comerciais em{' '}
            <span className="font-editorial italic font-bold text-[#9A5B04]">
              Goiânia e região
            </span>
            .
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#4E4942] sm:text-lg">
            Da montagem de um guarda-roupa novo à instalação de painéis ripados, coifas e
            fechaduras digitais — com atendimento direto e orçamento transparente.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Editorial Index */}
          <div className="divide-y-2 divide-[#161513]/12 border-y-2 border-[#161513]/12 lg:col-span-6">
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = category.id === activeId
              return (
                <div key={category.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setActiveId(category.id)}
                    aria-expanded={isActive}
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span
                      className={`text-xl font-bold tracking-[-0.02em] transition sm:text-2xl ${
                        isActive
                          ? 'text-[#161513]'
                          : 'text-[#161513]/55 group-hover:text-[#161513]'
                      }`}
                    >
                      {category.title}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        isActive
                          ? 'border-[#161513] bg-[#FFC800] text-[#161513]'
                          : 'border-[#161513]/20 bg-transparent text-[#161513]/60 group-hover:border-[#161513]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="content"
                        initial={isDesktop ? { height: 0, opacity: 0 } : { opacity: 0 }}
                        animate={isDesktop ? { height: 'auto', opacity: 1 } : { opacity: 1 }}
                        exit={
                          isDesktop
                            ? { height: 0, opacity: 0 }
                            : { opacity: 0, transition: { duration: 0 } }
                        }
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-2 pt-4">
                          <p className="text-[15px] leading-relaxed text-[#4E4942]">
                            {category.summary}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {category.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm font-medium text-[#161513]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5B04]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Mobile inline preview photo */}
                          <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[#161513]/15 bg-[#FCFBF8] p-2 lg:hidden">
                            <Photo
                              src={category.featuredPhoto}
                              sizes="calc(100vw - 70px)"
                              alt={category.featuredCaption}
                              className="aspect-[4/3] w-full rounded-xl object-cover"
                            />
                            <p className="mt-2 px-1 text-xs font-medium text-[#4E4942]">
                              {category.featuredCaption}
                            </p>
                          </div>

                          <div className="mt-6">
                            <a
                              href={buildWhatsAppUrl(category.whatsappText)}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-solid bg-[#FFC800] px-5 py-3 text-[15px] text-[#161513]"
                            >
                              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.3} />
                              <span>{category.ctaLabel}</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Synchronized Dual-Photo Architectural Showcase (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Primary real photo */}
                <div className="overflow-hidden rounded-[24px] border-2 border-[#161513] bg-[#FCFBF8] p-3 shadow-[0_20px_42px_rgba(22,21,19,0.12)]">
                  <div className="aspect-[4/3] overflow-hidden rounded-[16px] bg-[#EAE2D3]">
                    <Photo
                      src={activeService.featuredPhoto}
                      sizes="560px"
                      alt={activeService.featuredCaption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 max-w-[54%] px-1 pb-1 text-sm font-medium leading-snug text-[#161513]">
                    {activeService.featuredCaption}
                  </p>
                </div>

                {/* Overlapping secondary detail photo — clear of caption text */}
                <div className="relative -mt-14 ml-auto mr-4 w-60 overflow-hidden rounded-[20px] border-2 border-[#161513] bg-[#FCFBF8] p-2 shadow-[0_18px_36px_rgba(22,21,19,0.18)]">
                  <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EAE2D3]">
                    <Photo
                      src={activeService.secondaryPhoto}
                      sizes="240px"
                      alt={activeService.secondaryCaption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-xs leading-snug text-[#4E4942]">
                    {activeService.secondaryCaption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

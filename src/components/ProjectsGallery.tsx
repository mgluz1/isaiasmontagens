import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, MessageCircle, Plus, X } from 'lucide-react'
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
  buildWhatsAppUrl,
} from '../data/siteData'
import { useMediaQuery } from '../useMediaQuery'
import { Photo } from './Photo'

export function ProjectsGallery() {
  // `layout` (o card deslizar até a nova posição) mede o DOM e anima na thread principal, para
  // todos os cards e para o container, a cada filtro. É bom no desktop e pesado no celular, onde
  // ficam só o fade e o deslocamento leve de entrada/saída.
  const animateLayout = useMediaQuery('(min-width: 1024px)')
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Todos')
  const [showAll, setShowAll] = useState(false)
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null)

  const filteredItems =
    selectedCategory === 'Todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory)

  const visibleItems =
    selectedCategory === 'Todos' && !showAll ? filteredItems.slice(0, 9) : filteredItems

  const lightboxIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1

  useEffect(() => {
    if (!lightboxItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null)
      if (e.key === 'ArrowRight' && lightboxIndex >= 0) {
        const next = filteredItems[(lightboxIndex + 1) % filteredItems.length]
        setLightboxItem(next)
      }
      if (e.key === 'ArrowLeft' && lightboxIndex >= 0) {
        const prev =
          filteredItems[(lightboxIndex - 1 + filteredItems.length) % filteredItems.length]
        setLightboxItem(prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxItem, lightboxIndex, filteredItems])

  return (
    <section id="projetos" className="bg-[#FCFBF8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Filters */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#161513] sm:text-5xl">
              Trabalhos reais entregues — sem fotos de{' '}
              <span className="font-editorial italic font-bold text-[#9A5B04]">
                banco de imagens
              </span>
              .
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4E4942]">
              Registros originais de montagens, painéis ripados, cozinhas, guarda-roupas e
              instalações realizadas. Clique em qualquer foto para ampliar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category)
                    setShowAll(false)
                  }}
                  className={`rounded-full border-2 px-4 py-2 text-xs font-bold tracking-tight transition sm:text-sm ${
                    active
                      ? 'border-[#161513] bg-[#161513] text-[#FFC800]'
                      : 'border-[#161513]/15 bg-[#F6F2EA] text-[#161513]/80 hover:border-[#161513]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <motion.div
          layout={animateLayout}
          className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          {/* initial={false}: os cards já presentes na carga não animam de entrada (eram 9
              animações simultâneas, fora da tela, só para a página abrir) */}
          <AnimatePresence initial={false} mode={animateLayout ? 'popLayout' : 'sync'}>
            {visibleItems.map((item) => (
              <motion.figure
                layout={animateLayout}
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group break-inside-avoid overflow-hidden rounded-[20px] border-2 border-[#161513]/12 bg-[#F6F2EA] p-2.5 transition-colors hover:border-[#161513]/45"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Ampliar foto: ${item.title}`}
                  className="relative block w-full overflow-hidden rounded-[13px] bg-[#EAE2D3] text-left"
                >
                  <Photo
                    src={item.src}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, calc(100vw - 60px)"
                    alt={item.title}
                    className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                      item.aspect === 'tall'
                        ? 'aspect-[4/5]'
                        : item.aspect === 'wide'
                          ? 'aspect-[4/3]'
                          : 'aspect-[5/4]'
                    }`}
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#161513]/20 bg-[#FCFBF8]/90 text-[#161513] opacity-0 transition duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="px-2 pb-1.5 pt-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-bold leading-snug text-[#161513]">
                      {item.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-[#EAE2D3] px-2 py-0.5 text-[11px] font-semibold text-[#4E4942]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E4942]">{item.detail}</p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expand to view all 18 photos */}
        {selectedCategory === 'Todos' && !showAll && filteredItems.length > 9 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="btn-secondary px-6 py-3.5 text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Ver todas as {filteredItems.length} fotos selecionadas</span>
            </button>
          </div>
        )}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110F]/92 p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[24px] border-2 border-[#F6F2EA]/20 bg-[#1B1A17] text-[#F6F2EA] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar ampliação"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#12110F]/90 text-[#F6F2EA] transition hover:bg-[#FFC800] hover:text-[#161513]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex items-center justify-center bg-[#12110F] p-4 lg:col-span-8">
                <Photo
                  src={lightboxItem.src}
                  sizes="(min-width: 1024px) 800px, 100vw"
                  loading="eager"
                  alt={lightboxItem.title}
                  className="max-h-[65vh] w-auto rounded-xl object-contain lg:max-h-[82vh]"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem(
                          filteredItems[
                            (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                          ],
                        )
                      }
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#12110F]/85 text-[#F6F2EA] transition hover:bg-[#FFC800] hover:text-[#161513]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem(
                          filteredItems[(lightboxIndex + 1) % filteredItems.length],
                        )
                      }
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#12110F]/85 text-[#F6F2EA] transition hover:bg-[#FFC800] hover:text-[#161513]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-4 lg:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#FFC800]/15 px-3 py-1 text-xs font-semibold text-[#FFC800]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold leading-snug text-[#F6F2EA]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6F2EA]/75">
                    {lightboxItem.detail}
                  </p>
                </div>

                <div>
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Vi o projeto "${lightboxItem.title}" no site da Isael Montagens e gostaria de um orçamento parecido.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-solid btn-solid--on-dark w-full bg-[#FFC800] px-5 py-3.5 text-sm text-[#161513]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.3} />
                    <span>Orçar serviço parecido</span>
                  </a>
                  <p className="font-mono-tech mt-3 text-center text-[11px] text-[#F6F2EA]/50">
                    {lightboxIndex + 1} / {filteredItems.length} · Use ← → ou Esc
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

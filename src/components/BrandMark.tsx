interface BrandMarkProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border-2 p-1.5 ${
          isLight
            ? 'border-[#F6F2EA]/80 bg-[#FFC800]'
            : 'border-[#161513] bg-[#FCFBF8]'
        }`}
      >
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-bold tracking-[-0.03em] ${
            isLight ? 'text-[#F6F2EA]' : 'text-[#161513]'
          }`}
        >
          Isael <span className={isLight ? 'text-[#FFC800]' : 'text-[#9A5B04]'}>Montagens</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
            isLight ? 'text-[#F6F2EA]/65' : 'text-[#4E4942]'
          }`}
        >
          Móveis &amp; Porta-Paletes
        </span>
      </span>
    </span>
  )
}

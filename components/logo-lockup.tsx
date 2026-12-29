import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LogoLockup({ size = 'sm', className }: { size?: 'sm' | 'lg'; className?: string }) {
  const h = size === 'sm' ? 'h-9 md:h-11' : 'h-14 md:h-16'
  return (
    <div className={cn('flex items-center gap-3 md:gap-4', className)}>
      <Image
        src="/logos/gramado-futuro-lab.jpg"
        alt="Gramado Futuro Lab"
        width={1740}
        height={592}
        priority={size === 'sm'}
        className={cn(h, 'w-auto mix-blend-multiply')}
      />
      <span aria-hidden="true" className="h-8 w-px bg-border md:h-10" />
      <Image
        src="/logos/secretaria-inovacao.jpg"
        alt="Prefeitura de Gramado — Secretaria de Inovação e Desenvolvimento Econômico"
        width={582}
        height={262}
        priority={size === 'sm'}
        className={cn(h, 'w-auto mix-blend-multiply')}
      />
    </div>
  )
}

import Link from 'next/link'
import { ArrowUpRight, AtSign } from 'lucide-react'
import { LogoLockup } from '@/components/logo-lockup'
import { LINKS, NAV_ITEMS } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div className="flex flex-col gap-4">
          <LogoLockup size="lg" className="flex-wrap" />
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Ecossistema Região das Hortênsias – Serra Gaúcha – RS. Uma nova matriz econômica de tecnologia,
            conhecimento e economia criativa, complementando o turismo.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-sm font-semibold">Navegação</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold">Canais oficiais</h2>
          <ul className="mt-3 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={LINKS.secretariaPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1 font-medium text-primary hover:underline"
              >
                Portal Oficial da Secretaria de Inovação e Desenvolvimento Econômico
                <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                <AtSign className="size-4" aria-hidden="true" />
                inovacaogramado
                <span className="sr-only">(Instagram, abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.sandboxProposal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline"
              >
                Propor teste no Sandbox
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          Prefeitura de Gramado · Secretaria de Inovação e Desenvolvimento Econômico · Gramado Futuro Lab
        </p>
      </div>
    </footer>
  )
}

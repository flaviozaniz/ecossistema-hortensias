'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  CATEGORIES,
  GROUP_LABELS,
  PROJECTS,
  STATUSES,
  type Category,
  type Group,
  type ProjectItem,
  type Status,
} from '@/lib/projects-data'
import { cn } from '@/lib/utils'

const STATUS_STYLE: Record<Status, string> = {
  'Ativo/Publicado': 'bg-primary text-primary-foreground',
  'Em Análise Jurídica/Fazenda': 'bg-ruby text-ruby-foreground',
  'Em Elaboração': 'bg-lavender text-foreground',
  'Em Estudo': 'bg-muted text-muted-foreground ring-1 ring-border',
}

const GROUP_ORDER: Group[] = ['operacao', 'tramitacao', 'estudo']

function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T | null
  onChange: (v: T | null) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {[null, ...options].map((opt) => {
          const active = value === opt
          return (
            <button
              key={opt ?? 'todos'}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:border-primary/40 hover:bg-secondary',
              )}
            >
              {opt ?? 'Todos'}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function ProjectsBoard() {
  const [category, setCategory] = useState<Category | null>(null)
  const [status, setStatus] = useState<Status | null>(null)
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const filtered = useMemo(
    () => PROJECTS.filter((p) => (!category || p.category === category) && (!status || p.status === status)),
    [category, status],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 md:px-6">
      <div className="flex flex-col gap-6 rounded-2xl border bg-card p-5 md:p-6">
        <FilterChips label="Categoria" options={CATEGORIES} value={category} onChange={setCategory} />
        <FilterChips label="Status" options={STATUSES} value={status} onChange={setStatus} />
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'item encontrado' : 'itens encontrados'}
        </p>
      </div>

      {GROUP_ORDER.map((group) => {
        const items = filtered.filter((p) => p.group === group)
        if (items.length === 0) return null
        return (
          <section key={group} className="pt-14" aria-labelledby={`grupo-${group}`}>
            <div className="mb-6 flex flex-col gap-1">
              <h2 id={`grupo-${group}`} className="text-2xl font-bold tracking-tight md:text-3xl">
                {GROUP_LABELS[group].title}
              </h2>
              <p className="text-muted-foreground">{GROUP_LABELS[group].description}</p>
            </div>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="group flex h-full w-full flex-col gap-3 rounded-2xl border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', STATUS_STYLE[item.status])}>
                        {item.status}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">{item.category}</span>
                    </div>
                    <h3 className="text-lg leading-snug font-bold text-balance">{item.title}</h3>
                    <p className="text-sm font-semibold text-primary">{item.reference}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                    {item.location && (
                      <p className="mt-auto flex items-start gap-2 rounded-lg bg-muted p-3 text-sm">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-ruby" aria-hidden="true" />
                        <span>
                          <span className="sr-only">Onde está: </span>
                          {item.location}
                        </span>
                      </p>
                    )}
                    <span className="mt-auto pt-1 text-sm font-semibold text-primary group-hover:underline">
                      Ver detalhes
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {filtered.length === 0 && (
        <p className="pt-14 text-center text-muted-foreground">Nenhum item corresponde aos filtros selecionados.</p>
      )}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto p-6 sm:max-w-xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', STATUS_STYLE[selected.status])}>
                    {selected.status}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">{selected.category}</span>
                </div>
                <DialogTitle className="pr-6 font-heading text-2xl leading-tight font-bold">{selected.title}</DialogTitle>
                <DialogDescription className="text-base leading-relaxed">{selected.details}</DialogDescription>
              </DialogHeader>
              <dl className="grid gap-4 text-sm">
                {selected.location && (
                  <div className="rounded-lg bg-muted p-3">
                    <dt className="font-semibold">Onde está agora</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">{selected.location}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-semibold">Base legal</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{selected.legalBasis}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Setor responsável</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{selected.responsible}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Próximo passo</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{selected.nextStep}</dd>
                </div>
              </dl>
              {selected.links && (
                <div className="flex flex-wrap gap-2">
                  {selected.links.map((l) =>
                    l.href.startsWith('http') ? (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                      >
                        {l.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">(abre em nova aba)</span>
                      </a>
                    ) : (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                      >
                        {l.label}
                      </Link>
                    ),
                  )}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

import { Link, useSearchParams } from 'react-router-dom'
import Tabs from '../../features/modulos/Tabs'
import SlideNavigator from '../../components/SlideNavigator'
import PratiqueDados from '../../features/modulos/protecao-dados/PratiqueDados'
import { tr } from '../../i18n'

const T = tr({
  pt: {
    aba: 'Apresentação',
    abaPratique: 'Pratique',
    deckTitle: 'Módulo 11 · Proteção de dados',
    voltar: '← Voltar aos módulos',
    modulo: 'Módulo 11',
    titulo: 'Proteção de dados',
    sub: 'O que pode ir para a IA, o que não pode e o que fazer se um dado escapar.',
  },
  es: {
    aba: 'Presentación',
    abaPratique: 'Practica',
    deckTitle: 'Módulo 11 · Protección de datos',
    voltar: '← Volver a los módulos',
    modulo: 'Módulo 11',
    titulo: 'Protección de datos',
    sub: 'Qué puede ir a la IA, qué no y qué hacer si un dato se escapa.',
  },
})

const TABS = [
  {
    id: 'apresentacao',
    label: T.aba,
    render: () => (
      <SlideNavigator
        src="apresentacoes/protecao-de-dados.html"
        title={T.deckTitle}
        slideCount={16}
      />
    ),
  },
  { id: 'pratique', label: T.abaPratique, render: () => <PratiqueDados /> },
]

// ?aba=pratique abre direto no exercicio (QR da tela "Agora e a sua vez").
export default function ProtecaoDados() {
  const [params] = useSearchParams()
  return (
    <main className="px-5 py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#modulos"
          className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink transition"
        >
          {T.voltar}
        </Link>

        <div className="mt-8 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-accent-fg font-semibold">
            {T.modulo}
          </p>
          <h1 className="mt-4 font-display font-semibold text-3xl md:text-5xl text-ink leading-[1.05]">
            {T.titulo}
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-ink-soft text-sm md:text-base leading-relaxed">
            {T.sub}
          </p>
        </div>

        <div className="mt-10">
          <Tabs tabs={TABS} defaultId={params.get('aba') ?? undefined} />
        </div>
      </div>
    </main>
  )
}

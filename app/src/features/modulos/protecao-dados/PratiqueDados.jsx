import { useState } from 'react'
import { tr } from '../../../i18n'
import { NIVEIS } from './niveis'
import CopyButton from '../construindo-tecnologia/CopyButton'

// Aba "Pratique" do modulo 11. Todos os casos sao ficticios. Nada sai do
// navegador: respostas e texto nao sao salvos nem enviados.
const T = tr({
  pt: {
    titulo: 'Teste o seu nível',
    intro: 'Três níveis, seis questões em cada um. Comece por onde quiser. Vale a primeira resposta, e os casos são fictícios.',
    certo: 'Isso mesmo.',
    errado: 'A resposta é:',
    placar: (n, total) => `${n} de ${total} respondidas`,
    acertos: (n, total) => `Você acertou ${n} de ${total}`,
    domina: 'Você domina este nível.',
    quase: 'Quase lá.',
    comece: 'Este nível ainda pede estudo.',
    proximo: 'Ir para o nível',
    ultimo: 'Agora leve um destes casos para a sua equipe discutir.',
    recomecar: 'Refazer este nível',
    reTitulo: 'Reescreva um pedido seu',
    reIntro: 'Escreva como se fosse enviar para a IA e troque o que identifica alguém por campos, como [NOME] ou [CIDADE].',
    reLabel: 'Seu pedido',
    reEx: 'Escreva um modelo de resposta, em linguagem simples, para um pedido negado por documento vencido. Use os campos [NOME], [DOCUMENTO] e [PRAZO].',
    achou: 'Parece haver no texto:',
    tipos: { cpf: 'CPF', email: 'e-mail', fone: 'telefone', processo: 'número de processo', data: 'data' },
    limpo: 'Não encontrei CPF, e-mail, telefone, processo nem data. Esta página não reconhece nomes, cargos, lugares ou histórias. Essa parte é sua:',
    perguntas: ['Quem conhece o caso saberia de quem se trata?', 'Há algo sobre saúde, criança ou denúncia?', 'A tarefa funciona com menos informação?'],
    copiar: 'Copiar o pedido',
    copiado: '✓ Copiado',
    nota: 'O que você escreve fica só nesta página: não é salvo nem enviado. A regra do seu órgão vale mais do que este exercício.',
  },
  es: {
    titulo: 'Pon a prueba tu nivel',
    intro: 'Tres niveles, seis preguntas en cada uno. Empieza por donde quieras. Vale la primera respuesta, y los casos son ficticios.',
    certo: 'Así es.',
    errado: 'La respuesta es:',
    placar: (n, total) => `${n} de ${total} respondidas`,
    acertos: (n, total) => `Acertaste ${n} de ${total}`,
    domina: 'Dominas este nivel.',
    quase: 'Ya casi.',
    comece: 'Este nivel todavía pide estudio.',
    proximo: 'Ir al nivel',
    ultimo: 'Ahora lleva uno de estos casos a tu equipo para conversarlo.',
    recomecar: 'Rehacer este nivel',
    reTitulo: 'Reescribe un pedido tuyo',
    reIntro: 'Escríbelo como si fueras a enviarlo a la IA y cambia lo que identifica a alguien por campos, como [NOMBRE] o [CIUDAD].',
    reLabel: 'Tu pedido',
    reEx: 'Escribe un modelo de respuesta, en lenguaje claro, para un pedido negado por un documento vencido. Usa los campos [NOMBRE], [DOCUMENTO] y [PLAZO].',
    achou: 'Parece haber en el texto:',
    tipos: { cpf: 'documento de identidad', email: 'correo', fone: 'teléfono', processo: 'número de expediente', data: 'fecha' },
    limpo: 'No encontré documento, correo, teléfono, expediente ni fecha. Esta página no reconoce nombres, cargos, lugares ni historias. Esa parte es tuya:',
    perguntas: ['¿Quien conoce el caso sabría de quién se trata?', '¿Hay algo sobre salud, niñez o denuncias?', '¿La tarea funciona con menos información?'],
    copiar: 'Copiar el pedido',
    copiado: '✓ Copiado',
    nota: 'Lo que escribes queda solo en esta página: no se guarda ni se envía. La regla de tu organismo vale más que este ejercicio.',
  },
})

const PADROES = {
  // CPF (com ou sem pontuacao) e cedula uruguaia.
  cpf: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b|\b\d\.\d{3}\.\d{3}-\d\b/,
  email: /[\w.+-]+@[\w-]+\.\w+/,
  fone: /\(\d{2,3}\)\s?\d{4,5}[-\s]?\d{4}|\b\d{4,5}-\d{4}\b|\b09\d[\s-]?\d{3}[\s-]?\d{3}\b/,
  // SEI/NUP ou CNJ.
  processo: /\b\d{5}\.\d{6}\/\d{4}-\d{2}\b|\b\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}\b/,
  data: /\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b/,
}

export default function PratiqueDados() {
  const [ativo, setAtivo] = useState(0)
  const [respostas, setRespostas] = useState({}) // { [nivel.id]: { [questao]: opcao } }
  const [texto, setTexto] = useState('')

  const nivel = NIVEIS[ativo]
  const seguinte = NIVEIS[ativo + 1]
  const dadas = respostas[nivel.id] ?? {}
  const total = nivel.questoes.length
  const feitas = Object.keys(dadas).length
  const acertos = nivel.questoes.filter((c, i) => dadas[i] === c.r).length

  function responder(i, opcao) {
    setRespostas((r) => ({ ...r, [nivel.id]: { ...r[nivel.id], [i]: opcao } }))
  }

  function trocar(i) {
    setAtivo(i)
    document.getElementById('niveis')?.scrollIntoView({ block: 'start' })
  }

  const achados = Object.keys(PADROES).filter((k) => PADROES[k].test(texto))

  return (
    <section>
      <div className="text-center">
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink leading-tight">
          {T.titulo}
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-ink-soft text-sm md:text-base">{T.intro}</p>
      </div>

      <div id="niveis" role="group" aria-label={T.titulo} className="mt-8 grid gap-3 sm:grid-cols-3 scroll-mt-28">
        {NIVEIS.map((n, i) => {
          const d = respostas[n.id] ?? {}
          const qtd = Object.keys(d).length
          const on = i === ativo
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={on}
              onClick={() => setAtivo(i)}
              className={
                'rounded-2xl border px-5 py-4 text-left transition ' +
                (on ? 'bg-ink text-page border-ink' : 'bg-card border-line text-ink hover:bg-surface')
              }
            >
              <span className="block font-display font-semibold text-xl">{n.nome}</span>
              <span className={'mt-1 block text-sm ' + (on ? 'opacity-80' : 'text-ink-soft')}>
                {n.foco}
                {qtd > 0 && ` · ${T.placar(qtd, n.questoes.length)}`}
              </span>
            </button>
          )
        })}
      </div>

      <p className="mt-8 font-display text-xl text-ink">{nivel.intro}</p>

      <ol key={nivel.id} className="mt-5 grid gap-4 md:grid-cols-2">
        {nivel.questoes.map((c, i) => {
          const resp = dadas[i]
          const feita = resp !== undefined
          const opcoes = c.opcoes ?? nivel.opcoes
          return (
            <li key={c.q} className="bg-card border border-line rounded-3xl p-5 md:p-6">
              <p id={`caso-${i}`} className="text-ink leading-relaxed">{c.q}</p>
              <div
                role="group"
                aria-labelledby={`caso-${i}`}
                className={'mt-4 flex gap-2 ' + (c.opcoes ? 'flex-col' : 'flex-wrap')}
              >
                {opcoes.map((nome, o) => (
                  <button
                    key={nome}
                    type="button"
                    aria-pressed={resp === o}
                    aria-disabled={feita}
                    onClick={() => !feita && responder(i, o)}
                    className={
                      'min-h-11 border px-4 py-2 text-sm font-medium text-left transition ' +
                      (c.opcoes ? 'rounded-xl ' : 'rounded-full ') +
                      (resp === o
                        ? 'bg-ink text-page border-ink'
                        : feita && o === c.r
                          ? 'border-ink text-ink'
                          : feita
                            ? 'border-line text-muted cursor-default'
                            : 'border-line text-ink hover:bg-surface')
                    }
                  >
                    {nome}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {feita && (
                  <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft leading-relaxed">
                    <strong className="text-ink">
                      {resp === c.r ? T.certo : `${T.errado} ${opcoes[c.r].replace(/\.$/, '')}.`}
                    </strong>{' '}
                    {c.why}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <div aria-live="polite" className="mt-6 text-center">
        {feitas < total ? (
          <p className="text-sm text-ink-soft">{T.placar(feitas, total)}</p>
        ) : (
          <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
            <p className="font-display font-semibold text-2xl text-ink">{T.acertos(acertos, total)}</p>
            <p className="mt-2 max-w-xl mx-auto text-ink-soft leading-relaxed">
              {acertos >= 5 ? T.domina : acertos >= 3 ? T.quase : T.comece}{' '}
              {acertos < 5 ? nivel.rever : seguinte ? '' : T.ultimo}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {seguinte && (
                <button
                  type="button"
                  onClick={() => trocar(ativo + 1)}
                  className="min-h-11 rounded-full bg-ink text-page px-6 text-sm font-semibold hover:opacity-90 transition"
                >
                  {T.proximo} {seguinte.nome.toLowerCase()}
                </button>
              )}
              <button
                type="button"
                onClick={() => setRespostas((r) => ({ ...r, [nivel.id]: {} }))}
                className="min-h-11 rounded-full border border-line px-6 text-sm font-medium text-ink hover:bg-card transition"
              >
                {T.recomecar}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 max-w-3xl mx-auto bg-card border border-line rounded-3xl p-5 md:p-7">
        <h2 className="font-display font-semibold text-xl md:text-2xl text-ink">{T.reTitulo}</h2>
        <p className="mt-2 text-sm text-ink-soft leading-relaxed">{T.reIntro}</p>
        <label htmlFor="dados-pedido" className="mt-5 block text-sm font-semibold text-ink">
          {T.reLabel}
        </label>
        <textarea
          id="dados-pedido"
          rows={5}
          value={texto}
          placeholder={T.reEx}
          onChange={(e) => setTexto(e.target.value)}
          className="mt-2 w-full resize-y rounded-xl border border-line bg-page px-3 py-2 text-base md:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <div aria-live="polite">
          {texto.trim() && achados.length > 0 && (
            <p className="mt-4 rounded-xl border border-amber-500/60 bg-amber-100 px-4 py-3 text-sm text-amber-950">
              {T.achou} <strong>{achados.map((k) => T.tipos[k]).join(', ')}</strong>.
            </p>
          )}
          {texto.trim() && achados.length === 0 && (
            <div className="mt-4 text-sm text-ink-soft leading-relaxed">
              <p>{T.limpo}</p>
              <ul className="mt-2 list-disc pl-5 text-ink">
                {T.perguntas.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          )}
        </div>
        {texto.trim() && achados.length === 0 && (
          <CopyButton
            text={texto}
            copiedChildren={T.copiado}
            className="mt-5 rounded-full bg-ink text-page px-6 py-3 text-sm font-semibold hover:opacity-90 transition"
          >
            {T.copiar}
          </CopyButton>
        )}
      </div>

      <p className="mt-6 text-center text-sm text-ink-soft max-w-2xl mx-auto">{T.nota}</p>
    </section>
  )
}

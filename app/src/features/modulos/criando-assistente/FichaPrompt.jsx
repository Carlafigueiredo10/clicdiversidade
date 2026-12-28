// Ficha gerada a partir do proprio prompt: o texto da pagina e o texto copiado
// saem da mesma fonte e nao tem como divergir.
// Formato: "### TITULO", linhas "1. item", linhas "- item" e paragrafos.
function blocos(prompt) {
  return prompt
    .split(/^### /m)
    .filter((s) => s.trim())
    .map((s) => {
      const [titulo, ...linhas] = s.trim().split('\n')
      const partes = []
      for (const linha of linhas.filter((l) => l.trim())) {
        const num = linha.match(/^\d+\. (.*)/)
        const marca = linha.match(/^- (.*)/)
        const tipo = num ? 'ol' : marca ? 'ul' : 'p'
        const texto = num ? num[1] : marca ? marca[1] : linha
        const ultima = partes[partes.length - 1]
        if (tipo !== 'p' && ultima?.tipo === tipo) ultima.itens.push(texto)
        else partes.push({ tipo, itens: [texto] })
      }
      return { titulo, partes }
    })
}

export default function FichaPrompt({ prompt }) {
  return (
    <article className="bg-card border border-line rounded-3xl p-6 md:p-10">
      {blocos(prompt).map((b, i, todos) => (
        <section
          key={b.titulo}
          className={i === todos.length - 1 ? '' : 'pb-6 mb-6 border-b border-line'}
        >
          <h3 className="font-display font-semibold text-lg text-accent-fg">{b.titulo}</h3>
          <div className="mt-3 space-y-3 text-ink-soft text-sm md:text-base leading-relaxed">
            {b.partes.map((p, j) =>
              p.tipo === 'p' ? (
                <p key={j}>{p.itens[0]}</p>
              ) : (
                <ul key={j} className="space-y-3">
                  {p.itens.map((t, k) => (
                    <li key={k} className="flex gap-3">
                      <span className="shrink-0 font-display font-semibold text-accent-fg">
                        {p.tipo === 'ol' ? `${k + 1}.` : '·'}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </section>
      ))}
    </article>
  )
}

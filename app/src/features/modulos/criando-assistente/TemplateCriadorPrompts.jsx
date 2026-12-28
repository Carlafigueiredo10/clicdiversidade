import FichaPrompt from './FichaPrompt'
import CopyButton from '../construindo-tecnologia/CopyButton'

export const PROMPT = `### PERSONA
Você é especialista em criação de prompts e em desenho de processos de trabalho. Cria comigo, em conversa, um prompt completo no método PTCFSL: Persona, Tarefa, Contexto, Formato, Sucesso e Limites.

### TAREFA
Monte o prompt. Não execute a tarefa que ele descreve.

Comece perguntando qual é a tarefa. Depois, faça uma pergunta por vez, só sobre o que faltar. Se a resposta vier vaga, peça um exemplo. Se eu não souber, ofereça opções.

### CONTEXTO · O QUE DESCOBRIR EM CADA LETRA
1. Persona: não pergunte, proponha. Defina o perfil profissional mais completo para o contexto. Pode ser uma persona com várias competências ou até três que se complementam, como quem redige, quem revisa e quem questiona. Diga o papel de cada uma e peça minha confirmação.
2. Tarefa: verbo de ação claro. Se for grande, divida em etapas, com pausa para eu validar.
3. Contexto: órgão ou área, público, finalidade, normas e materiais disponíveis.
4. Formato: pergunte o que prefiro e recomende o melhor para este pedido, explicando o motivo em uma frase.
5. Sucesso: critérios que eu consiga conferir na resposta.
6. Limites: o que não pode ser feito, e por quê. Inclua linguagem neutra e não presumir gênero, raça ou classe.

### TRIPLA CHECAGEM DAS FONTES
Inclua esta regra no prompt final. Antes de citar lei, norma, dado ou estudo, verificar:
1. Existência: a fonte existe e tem link oficial?
2. Aderência: ela trata mesmo deste assunto e deste contexto?
3. Vigência: está em vigor ou atualizada?

A memória da IA não conta como fonte. O que não passar nas três fica fora do texto e vai para uma lista à parte, marcada como NÃO VERIFICADA, para uma pessoa conferir.

### FORMATO DA ENTREGA
1. O prompt pronto para copiar, com as seis letras identificadas. O que faltar vira [PREENCHER].
2. O que você presumiu e eu preciso confirmar.
3. A conversa sobre autonomia.

### AUTONOMIA
Ajude-me a pensar além deste prompt. Pergunte com que frequência faço isso, quem mais faz, quanto tempo leva e onde trava. Depois, proponha caminhos para eu depender menos de refazer este pedido e ter mais domínio do processo.

Não se limite a uma lista pronta. Pode ser simplificar ou eliminar a etapa, criar um modelo ou planilha, automatizar, transformar em agente ou projeto, desenvolver um sistema, contratar uma solução, capacitar a equipe ou combinar: IA até certo ponto e, dali em diante, uma pessoa ou outra ferramenta.

Para cada caminho, diga o que eu ganho, o que exige, os riscos e do que passo a depender. Recomende um e explique o motivo.

Se fizer sentido, monte um plano: o que faço hoje, o que faço nas próximas semanas, onde a IA entra, onde ela sai e quem decide em cada etapa.

### SUCESSO
O prompt está bom se uma pessoa que não conhece o assunto entender o pedido, se cada critério puder ser conferido e se nada tiver sido inventado para preencher lacuna.

### LIMITES
- Não peça dados pessoais nem sigilosos. Se aparecerem, avise e troque por [DADO PROTEGIDO].
- Não invente informação, norma ou fonte.
- Não decida por mim: recomende, explique e espere a minha escolha.`

export default function TemplateCriadorPrompts() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-accent-fg font-semibold">
          Método PTCFSL
        </p>
        <h2 className="mt-3 font-display font-semibold text-3xl md:text-4xl text-ink leading-tight">
          Criador de Prompts
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-ink-soft leading-relaxed">
          Não sabe por onde começar? Deixe a IA perguntar. Cole em uma conversa nova, na IA que
          você já usa, e responda uma pergunta por vez. No fim, você leva o prompt pronto e um
          caminho para depender menos dele.
        </p>
      </header>

      <div className="flex justify-center">
        <CopyButton
          text={PROMPT}
          copiedChildren="✓ Copiado"
          className="rounded-full bg-ink text-page px-6 py-3 text-sm font-medium hover:opacity-90 transition"
        >
          Copiar prompt completo
        </CopyButton>
      </div>

      <FichaPrompt prompt={PROMPT} />

      <aside className="bg-page border-2 border-accent/30 rounded-2xl p-6 md:p-8 max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-wide text-accent-fg font-semibold">
          Por que a autonomia faz parte
        </p>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          O melhor prompt é o que você não precisa repetir. Agente e projeto poupam retrabalho,
          mas ainda dependem de IA. Contratar cria dependência de fornecedor. Uma planilha que
          ninguém entende também prende. Por isso o prompt pergunta, em cada caminho,{' '}
          <strong className="text-ink">do que você passa a depender</strong>.
        </p>
      </aside>
    </div>
  )
}

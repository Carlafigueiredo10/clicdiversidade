import { tr } from '../../../i18n'

// Exercicios do modulo 11 em tres niveis. Casos ficticios.
// r = indice da opcao correta. "opcoes" no nivel vale para todas as questoes;
// no avancado, cada questao traz as suas.
export const NIVEIS = tr({
  pt: [
    {
      id: 'iniciante',
      nome: 'Iniciante',
      foco: 'Reconhecer',
      intro: 'Que tipo de informação é esta?',
      rever: 'Reveja as telas 3 a 5: o que é dado pessoal e por que colar no chat já é tratar dados.',
      opcoes: ['Dado pessoal', 'Dado pessoal sensível', 'Não é dado pessoal'],
      questoes: [
        { q: 'O CPF de uma servidora.', r: 0, why: 'Identifica a pessoa, mas não está na lista de dados sensíveis da LGPD. Exige cuidado do mesmo jeito.' },
        { q: 'O diagnóstico escrito em um atestado.', r: 1, why: 'Informação de saúde ligada a uma pessoa é dado sensível.' },
        { q: 'O total de atendimentos do mês em uma capital.', r: 2, why: 'É um número agregado, que não aponta ninguém. Em grupos muito pequenos, a resposta poderia mudar.' },
        { q: 'A filiação de alguém a um sindicato.', r: 1, why: 'Filiação sindical está na lista da lei, junto com opinião política e religião.' },
        { q: 'A matrícula funcional, sem o nome.', r: 0, why: 'O órgão consegue ligar o número à pessoa. Sem nome não quer dizer sem identificação.' },
        { q: 'O endereço e a renda de uma família cadastrada.', r: 0, why: 'São dados pessoais, fora da lista de sensíveis. Expostos, podem causar dano grave.' },
      ],
    },
    {
      id: 'intermediario',
      nome: 'Intermediário',
      foco: 'Decidir',
      intro: 'Você está em uma ferramenta aberta, com a sua conta pessoal. Pode enviar?',
      rever: 'Reveja as telas 6 a 10: as três perguntas, a ferramenta, o nome que não basta e quem corre mais risco.',
      opcoes: ['Pode', 'Pode com ajuste', 'Não envie'],
      questoes: [
        { q: 'Resumir um edital que já foi publicado no site do órgão.', r: 0, why: 'É informação pública e a tarefa não gira em torno de uma pessoa. Confira o resumo com o original.' },
        { q: 'Colar o e-mail de uma cidadã que reclama do atendimento, para a IA escrever a resposta.', r: 1, why: 'Descreva o tipo de reclamação e peça um modelo. Nome, contato e detalhes da história dela ficam fora.' },
        { q: 'Enviar uma planilha de licenças médicas sem nomes, com cargo, unidade e data.', r: 2, why: 'É dado de saúde, e cargo, unidade e data podem apontar a pessoa. Tirar o nome não bastou.' },
        { q: 'Transformar em ata as anotações de uma reunião de rotina, sem assunto sigiloso, com o nome de quem falou.', r: 1, why: 'Troque nomes por funções e tire o que identifica alguém. Se surgir assunto sigiloso, não envie.' },
        { q: 'Pedir a análise de um relato de assédio em que os nomes foram apagados.', r: 2, why: 'Os detalhes podem revelar quem denunciou, e a retaliação é um risco real. Use o canal responsável.' },
        { q: 'Usar uma lista de beneficiários com nome e CPF, já publicada, para montar um gráfico por município.', r: 1, why: 'Estar público não libera qualquer uso. O gráfico só precisa do total por município: tire nomes e números antes.' },
      ],
    },
    {
      id: 'avancado',
      nome: 'Avançado',
      foco: 'Responder pela decisão',
      intro: 'Agora a decisão é de gestão. O que você faz?',
      rever: 'Reveja as telas 8 e 10 a 13: pseudonimização, proxy, ECA Digital, revisão de decisão e incidente.',
      questoes: [
        { q: 'A equipe trocou os nomes de uma base por códigos. A tabela que liga código e pessoa ficou com o órgão. Como tratar essa base?', opcoes: ['Como anônima: a LGPD deixa de valer.', 'Como pseudonimizada: segue sendo dado pessoal.', 'Como pública: não há mais nomes nela.'], r: 1, why: 'Se o órgão consegue voltar à pessoa, a proteção da LGPD continua. O código reduz o risco, não elimina.' },
        { q: 'Um sistema define a ordem de atendimento. Para evitar racismo, a equipe apagou a coluna “raça”. E agora?', opcoes: ['Publicar que o sistema não discrimina.', 'Somar variáveis, para diluir o efeito.', 'Comparar resultados por grupo e procurar proxies.'], r: 2, why: 'CEP, escola e renda podem falar pela raça. Só a comparação por grupo mostra isso, com base legal e proteção para usar o dado racial na auditoria.' },
        { q: 'A secretaria vai lançar um chatbot sobre matrícula escolar, e adolescentes devem usar. Qual é o caminho?', opcoes: ['Seguir: o ECA Digital só trata de redes e jogos.', 'Avaliar o acesso provável e ouvir o jurídico antes.', 'Escrever nos termos que é só para maiores de 18.'], r: 1, why: 'A lei alcança serviço digital de acesso provável por adolescentes, e aviso nos termos não resolve. Como a aplicação a órgão público pede análise, o jurídico entra antes do lançamento.' },
        { q: 'Um sistema negou um pedido sozinho, e a pessoa contestou. O que o art. 20 da LGPD garante a ela?', opcoes: ['Revisão da decisão e informação sobre os critérios.', 'Revisão feita obrigatoriamente por uma pessoa.', 'Acesso ao código-fonte completo do sistema.'], r: 0, why: 'A exigência de revisão por pessoa foi vetada em 2019. Por isso o órgão precisa escolher, na própria regra, que uma pessoa decida.' },
        { q: 'Um colega conta que ontem colou dados de saúde de 40 pessoas em uma conta pessoal de IA. O que vem primeiro?', opcoes: ['Registrar o ocorrido e avisar a área de dados e a segurança.', 'Apagar a conversa e observar se alguém reclama.', 'Escrever por conta própria às 40 pessoas afetadas.'], r: 0, why: 'O órgão avalia e, se houver risco ou dano relevante, comunica a ANPD e as pessoas, em regra em três dias úteis. Esperar consome esse prazo.' },
        { q: 'O fornecedor oferece desconto se puder treinar a IA dele com os dados do atendimento. O que responder?', opcoes: ['Aceitar, se os nomes forem retirados antes.', 'Aceitar, se houver cláusula de sigilo.', 'Não aceitar sem base legal e análise de risco.'], r: 2, why: 'Treinar o produto de outra empresa é uma nova finalidade. Tirar o nome pode não bastar, e sigilo não cria base legal.' },
      ],
    },
  ],
  es: [
    {
      id: 'iniciante',
      nome: 'Inicial',
      foco: 'Reconocer',
      intro: '¿Qué tipo de información es esta? Responde según la ley brasileña.',
      rever: 'Repasa las pantallas 3 a 5: qué es un dato personal y por qué pegar en el chat ya es tratar datos.',
      opcoes: ['Dato personal', 'Dato personal sensible', 'No es dato personal'],
      questoes: [
        { q: 'El número de documento de una funcionaria.', r: 0, why: 'Identifica a la persona, pero no está en la lista de datos sensibles de la LGPD. Exige cuidado de todos modos.' },
        { q: 'El diagnóstico escrito en un certificado médico.', r: 1, why: 'La información de salud vinculada a una persona es dato sensible.' },
        { q: 'El total de atenciones del mes en una capital.', r: 2, why: 'Es un número agregado, que no señala a nadie. En grupos muy pequeños, la respuesta podría cambiar.' },
        { q: 'La afiliación de alguien a un sindicato.', r: 1, why: 'La afiliación sindical está en la lista de la ley, junto con la opinión política y la religión.' },
        { q: 'El número de legajo, sin el nombre.', r: 0, why: 'El organismo puede vincular el número con la persona. Sin nombre no quiere decir sin identificación.' },
        { q: 'El domicilio y los ingresos de una familia registrada.', r: 0, why: 'Son datos personales, fuera de la lista de sensibles. Si se exponen, pueden causar un daño grave.' },
      ],
    },
    {
      id: 'intermediario',
      nome: 'Intermedio',
      foco: 'Decidir',
      intro: 'Estás en una herramienta abierta, con tu cuenta personal. ¿Se puede enviar?',
      rever: 'Repasa las pantallas 6 a 10: las tres preguntas, la herramienta, el nombre que no alcanza y quiénes corren más riesgo.',
      opcoes: ['Se puede', 'Con ajustes', 'No lo envíes'],
      questoes: [
        { q: 'Resumir un llamado que ya fue publicado en el sitio del organismo.', r: 0, why: 'Es información pública y la tarea no gira en torno a una persona. Compara el resumen con el original.' },
        { q: 'Pegar el correo de una ciudadana que reclama por la atención, para que la IA escriba la respuesta.', r: 1, why: 'Describe el tipo de reclamo y pide un modelo. Su nombre, su contacto y los detalles de su historia quedan fuera.' },
        { q: 'Enviar una planilla de licencias médicas sin nombres, con cargo, unidad y fecha.', r: 2, why: 'Son datos de salud, y el cargo, la unidad y la fecha pueden señalar a la persona. Quitar el nombre no alcanzó.' },
        { q: 'Convertir en acta las notas de una reunión de rutina, sin temas reservados, con el nombre de quienes hablaron.', r: 1, why: 'Cambia los nombres por funciones y quita lo que identifique a alguien. Si surge un tema reservado, no lo envíes.' },
        { q: 'Pedir el análisis de un relato de acoso en el que se borraron los nombres.', r: 2, why: 'Los detalles pueden revelar quién denunció, y la represalia es un riesgo real. Usa el canal responsable.' },
        { q: 'Usar una lista de personas beneficiarias con nombre y documento, ya publicada, para armar un gráfico por municipio.', r: 1, why: 'Que sea pública no habilita cualquier uso. El gráfico solo necesita el total por municipio: quita antes nombres y números.' },
      ],
    },
    {
      id: 'avancado',
      nome: 'Avanzado',
      foco: 'Responder por la decisión',
      intro: 'Ahora la decisión es de gestión. ¿Qué haces? Responde según la ley brasileña.',
      rever: 'Repasa las pantallas 8 y 10 a 13: seudonimización, proxies, ECA Digital, revisión de decisiones e incidentes.',
      questoes: [
        { q: 'El equipo cambió los nombres de una base por códigos. La tabla que vincula código y persona quedó en el organismo. ¿Cómo tratar esa base?', opcoes: ['Como anónima: la LGPD deja de aplicarse.', 'Como seudonimizada: sigue siendo dato personal.', 'Como pública: ya no contiene nombres.'], r: 1, why: 'Si el organismo puede volver a la persona, la protección de la LGPD continúa. El código reduce el riesgo, no lo elimina.' },
        { q: 'Un sistema define el orden de atención. Para evitar el racismo, el equipo borró la columna “raza”. ¿Y ahora?', opcoes: ['Publicar que el sistema no discrimina.', 'Sumar variables, para diluir el efecto.', 'Comparar resultados por grupo y buscar proxies.'], r: 2, why: 'El barrio, la escuela y los ingresos pueden hablar por la raza. Solo la comparación por grupo lo muestra, con base legal y protección para usar el dato racial en la auditoría.' },
        { q: 'La secretaría va a lanzar un chatbot sobre inscripción escolar, y es probable que lo usen adolescentes. ¿Cuál es el camino?', opcoes: ['Seguir: el ECA Digital solo trata de redes y juegos.', 'Evaluar el acceso probable y consultar antes al área jurídica.', 'Escribir en los términos que es solo para mayores de 18.'], r: 1, why: 'La ley alcanza servicios digitales a los que probablemente accedan adolescentes, y un aviso en los términos no lo resuelve. Como su aplicación a un organismo público exige análisis, el área jurídica entra antes del lanzamiento.' },
        { q: 'Un sistema negó un pedido por sí solo, y la persona reclamó. ¿Qué le garantiza el art. 20 de la LGPD?', opcoes: ['Revisión de la decisión e información sobre los criterios.', 'Revisión hecha obligatoriamente por una persona.', 'Acceso al código fuente completo del sistema.'], r: 0, why: 'La exigencia de revisión por una persona fue vetada en 2019. Por eso el organismo tiene que elegir, en su propia regla, que decida una persona.' },
        { q: 'Un colega cuenta que ayer pegó datos de salud de 40 personas en una cuenta personal de IA. ¿Qué va primero?', opcoes: ['Registrar lo ocurrido y avisar al área de datos y a seguridad.', 'Borrar la conversación y observar si alguien reclama.', 'Escribirles por tu cuenta a las 40 personas afectadas.'], r: 0, why: 'El organismo evalúa y, si hay riesgo o daño relevante, avisa a la autoridad y a las personas, en Brasil por regla general en tres días hábiles. Esperar consume ese plazo.' },
        { q: 'El proveedor ofrece un descuento si puede entrenar su IA con los datos de la atención. ¿Qué responder?', opcoes: ['Aceptar, si antes se quitan los nombres.', 'Aceptar, si hay una cláusula de confidencialidad.', 'No aceptar sin base legal y análisis de riesgo.'], r: 2, why: 'Entrenar el producto de otra empresa es una nueva finalidad. Quitar el nombre puede no alcanzar, y la confidencialidad no crea base legal.' },
      ],
    },
  ],
})

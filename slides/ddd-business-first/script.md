# DDD: o negócio como fundamento da arquitetura

Fernando Costa · Ligeiro Mindware

Palestra de 45–60 minutos. Caso fictício de cartões, sem referência a instituições. Inspirada na masterclass de Elemar Jr. fornecida pelo autor, com interpretação própria e ressalvas conceituais.

## Slide 1 — DDD: o negócio como fundamento da arquitetura

**Mensagem:** Antes de projetar software, compreenda o negócio.

**Fala:** Abra perguntando: se amanhã a regra de parcelamento mudar, quantos times e sistemas precisam mudar? Essa pergunta nos leva ao objetivo da palestra: reduzir o custo e o risco da evolução.

## Slide 2 — O que custa mudar?

**Mensagem:** Custo • risco • tempo

**Fala:** Uma mudança pequena no negócio pode exigir semanas de coordenação. Não confunda velocidade de digitação com velocidade de entrega. Meça lead time, retrabalho e risco de regressão.

## Slide 3 — Design é uma escolha de fronteiras.

**Mensagem:** Componentes → responsabilidades → relacionamentos

**Fala:** Use uma compra no cartão: autorização, lançamento e faturamento têm responsabilidades distintas. Design organiza essas relações; decisões com impacto nos atributos de qualidade e objetivos de negócio são arquiteturalmente relevantes.

## Slide 4 — Três fontes de complexidade

**Mensagem:** Domínio | Solução técnica | Legado

**Fala:** Uma regra de fechamento é complexidade do domínio; escolher Kafka é complexidade técnica; integrar uma plataforma antiga é complexidade do legado. Todas importam, mas não devem ser confundidas.

## Slide 5 — DDD não começa com uma entidade.

**Mensagem:** Conhecimento → Modelo → Código

**Fala:** O modelo é uma interpretação útil do negócio, não uma cópia de toda a realidade. Entity, Value Object e Aggregate são ferramentas, não o ponto de partida.

## Slide 6 — Do mundo real ao modelo

**Mensagem:** Espaço do problema → Espaço da solução

**Fala:** Subdomínios descrevem áreas de negócio; bounded contexts delimitam onde um modelo e sua linguagem são válidos. Não imponha uma correspondência um para um.

## Slide 7 — Um cartão. Muitos problemas.

**Mensagem:** Autorização • Fatura • Pagamentos • Contestação

**Fala:** Use um caso fictício de emissor. Autorizar uma compra, fechar uma fatura e contestar uma transação exigem conhecimentos e regras diferentes. Estes são candidatos a subdomínios, não uma decomposição definitiva.

## Slide 8 — Onde o negócio ganha?

**Mensagem:** Core · Supporting · Generic

**Fala:** O core diferencia a estratégia competitiva; supporting viabiliza capacidades específicas; generic resolve necessidades comuns. O mesmo subdomínio pode ter classificações diferentes em organizações distintas.

## Slide 9 — Investir não é construir tudo.

**Mensagem:** Diferenciação × custo × risco

**Fala:** Classificação orienta investimento, mas segurança, regulação, capacidade interna e dependência de fornecedores também influenciam decisões de compra ou desenvolvimento.

## Slide 10 — A mesma palavra pode esconder modelos distintos.

**Mensagem:** Transação: autorização ≠ lançamento ≠ contestação

**Fala:** Uma autorização aprovada ainda não é necessariamente um lançamento contabilizado. Discuta identidade, estado, regras e ciclo de vida com especialistas.

## Slide 11 — Linguagem ubíqua tem fronteiras.

**Mensagem:** Conversas ↔ Modelo ↔ Código

**Fala:** A linguagem é construída coletivamente dentro de um contexto. Não basta copiar palavras para classes: é preciso alinhar significados e testar regras com exemplos.

## Slide 12 — Como descobrir fronteiras?

**Mensagem:** Linguagem • invariantes • mudanças • dependências

**Fala:** Entreviste especialistas e investigue quem decide, quais regras mudam juntas e quais operações exigem consistência imediata. Departamentos são pistas, não respostas.

## Slide 13 — Domain Storytelling

**Mensagem:** Cliente → solicita contestação → analista → avalia evidências

**Fala:** Conte uma história concreta com atores, atividades e objetos de trabalho. Valide variantes e exceções com quem executa o processo. O diagrama aqui é ilustrativo, não uma notação completa.

## Slide 14 — EventStorming

**Mensagem:** Compra autorizada → Compra capturada → Lançamento registrado

**Fala:** Explore fatos relevantes do negócio no passado. Identifique comandos, políticas, dúvidas e pontos de conflito. Não comece discutindo tópicos Kafka.

## Slide 15 — Fronteiras são hipóteses.

**Mensagem:** Modelar → validar → aprender → revisar

**Fala:** Busque entendimento compartilhado, mas consenso não prova correção. Teste o modelo com cenários, invariantes, dependências e mudanças reais.

## Slide 16 — A arquitetura também é social.

**Mensagem:** Estrutura de comunicação ↔ Arquitetura

**Fala:** Apresente a lei de Conway como tendência, não destino. Organizar equipes por camadas pode aumentar a coordenação de mudanças que atravessam essas camadas.

## Slide 17 — Times orientados a fluxo

**Mensagem:** Stream-aligned · Platform · Enabling · Complicated-subsystem

**Fala:** Explique as quatro topologias de Team Topologies. Um time alinhado a fluxo entrega e opera valor; plataforma reduz carga cognitiva; enabling facilita aprendizado; complicated-subsystem trata especialização complexa.

## Slide 18 — Autonomia exige responsabilidade.

**Mensagem:** Descobrir → Construir → Operar → Aprender

**Fala:** Um time pode possuir vários contextos coerentes. Busque responsabilidade clara por contexto e contratos explícitos. Autonomia não significa ausência de colaboração ou controles.

## Slide 19 — Contexto não é microsserviço.

**Mensagem:** Modelo lógico ≠ unidade de implantação

**Fala:** Um monólito modular pode preservar contextos. Microsserviços são uma decisão de implantação com custos operacionais. Separe quando escala, autonomia ou isolamento justificarem.

## Slide 20 — Quem pode mudar este dado?

**Mensagem:** Autoridade de escrita → Contrato → Consumidores

**Fala:** Estabeleça uma fonte autorizada por conceito ou atributo, em vez de presumir uma única autoridade universal. Outros contextos podem possuir projeções e regras locais.

## Slide 21 — O dado parece igual. O significado não.

**Mensagem:** Limite aprovado ≠ Limite disponível ≠ Limite histórico

**Fala:** O limite aprovado segue política de crédito; o disponível depende de compromissos; o histórico precisa preservar o estado relevante naquele momento. Evite uma tabela universal que apague diferenças semânticas.

## Slide 22 — Integração nasce da necessidade.

**Mensagem:** API | Projeção de leitura | Eventos

**Fala:** API quando há necessidade de resposta atual; projeção para leituras desacopladas tolerantes a atraso; eventos para propagação de fatos. Considere segurança, disponibilidade, consistência e contratos.

## Slide 23 — Context Map: explicite o relacionamento.

**Mensagem:** Autorização → Lançamentos → Fatura

**Fala:** O mapa registra relações entre modelos, não apenas chamadas. Discuta upstream/downstream, published language e anticorruption layer quando aplicáveis. O fluxo é ilustrativo.

## Slide 24 — O tático protege o estratégico.

**Mensagem:** Aggregate • Value Object • Domain Event

**Fala:** Uma fatura pode ter invariantes de fechamento. Escolha fronteiras transacionais conforme regras, volume e concorrência. Não transforme cada substantivo em aggregate.

## Slide 25 — Que agente vale a pena construir?

**Mensagem:** Problema → Papel → Capacidade → Limite

**Fala:** Um agente de apoio a contestação poderia reunir evidências e sugerir próximos passos. O especialista valida regras e responsabilidades. O agente não é automaticamente um bounded context.

## Slide 26 — Autonomia sem autoridade ilimitada.

**Mensagem:** Ferramentas autorizadas • Evidências • Aprovação

**Fala:** Separe recomendação de execução financeira. Defina escopo de dados, permissões, rastreabilidade, avaliação e revisão humana para decisões sensíveis.

## Slide 27 — Comece por uma mudança real.

**Mensagem:** Mapeie → Modele → Decida → Meça

**Fala:** Escolha uma jornada, converse com especialistas, registre hipóteses de fronteira e valide com uma mudança real. Meça tempo, dependências e qualidade antes de expandir.

## Slide 28 — DDD é organizar conhecimento.

**Mensagem:** O código é consequência de um modelo que faz sentido.

**Fala:** Encerre retomando a pergunta inicial. Referências: Eric Evans, Domain-Driven Design; Vaughn Vernon, Implementing Domain-Driven Design; Vlad Khononov, Learning Domain-Driven Design; Team Topologies, Skelton e Pais; Domain Storytelling, Hofer e Schwentner; masterclass de Elemar Jr. e Gabriel, transcrição fornecida como inspiração.

## Referências

- Eric Evans, *Domain-Driven Design* (2003/2004).
- Vaughn Vernon, *Implementing Domain-Driven Design* (2013).
- Vlad Khononov, *Learning Domain-Driven Design* (2021).
- Matthew Skelton e Manuel Pais, *Team Topologies* (2019).
- Stefan Hofer e Henning Schwentner, *Domain Storytelling* (2021).
- Alberto Brandolini, EventStorming.
- Masterclass de Elemar Jr. e Gabriel sobre DDD, transcrição fornecida.

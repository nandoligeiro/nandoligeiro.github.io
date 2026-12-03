# Filas: o segredo dos sistemas que escalam?

Roteiro de fala · 30–40 minutos · adaptação da [transcrição fornecida](https://youtu.be/7r-MsjzaBr8?is=NHUj5LSn_EGrgNJQ).

## Slide 1 — Filas: o segredo dos sistemas que escalam?

**Bloco:** Fundamentos

**Fala:** Abra com a provocação: quando uma fila melhora a arquitetura e quando apenas adiciona complexidade?

**Transição:** A seguir: A cozinha não precisa acompanhar o garçom.

## Slide 2 — A cozinha não precisa acompanhar o garçom.

**Bloco:** Fundamentos

**Fala:** O garçom registra pedidos; a cozinha trabalha no próprio ritmo. Uma mensagem representa trabalho pendente ou um fato ocorrido.

**Transição:** A seguir: Comando não é evento.

## Slide 3 — Comando não é evento.

**Bloco:** Fundamentos

**Fala:** Uma fila pode transportar comandos ou eventos; a semântica importa. Um comando costuma ter destinatário lógico; eventos podem interessar a vários assinantes.

**Transição:** A seguir: O resultado é necessário agora?

## Slide 4 — O resultado é necessário agora?

**Bloco:** Fundamentos

**Fala:** Síncrono é correto quando o resultado é necessário imediatamente. Assíncrono reduz acoplamento temporal, mas mantém dependência da infraestrutura e do contrato.

**Transição:** A seguir: Três atributos. Três perguntas.

## Slide 5 — Três atributos. Três perguntas.

**Bloco:** Qualidade

**Fala:** A fila facilita paralelismo, absorve demanda enquanto novos consumidores sobem e preserva trabalho durante falhas, dentro dos limites de capacidade e durabilidade.

**Transição:** A seguir: Escalar consumidores não elimina gargalos.

## Slide 6 — Escalar consumidores não elimina gargalos.

**Bloco:** Qualidade

**Fala:** O ganho depende do trabalho ser paralelizável e das dependências suportarem a carga. Meça capacidade de ponta a ponta.

**Transição:** A seguir: Aceitar um pedido não é aprovar um pagamento.

## Slide 7 — Aceitar um pedido não é aprovar um pagamento.

**Bloco:** Negócio

**Fala:** Exemplo hipotético de comércio eletrônico, não uma afirmação sobre a implementação interna da Amazon. Estados intermediários precisam ser visíveis. Se pagamento falhar, liberar estoque é uma compensação, não rollback ACID.

**Transição:** A seguir: Consistência eventual exige projeto.

## Slide 8 — Consistência eventual exige projeto.

**Bloco:** Negócio

**Fala:** Estados divergentes temporariamente são aceitáveis apenas quando o negócio define limites. Falhas permanentes exigem tratamento e reconciliação.

**Transição:** A seguir: A fila é o termômetro do fluxo.

## Slide 9 — A fila é o termômetro do fluxo.

**Bloco:** Observabilidade

**Fala:** Diferencie recebimento de conclusão bem-sucedida. Backlog crescente indica desequilíbrio, não identifica sozinho sua causa.

**Transição:** A seguir: Onde o tempo está sendo gasto?

## Slide 10 — Onde o tempo está sendo gasto?

**Bloco:** Capacidade

**Fala:** Se a espera domina, otimizar um segundo de execução pode ser menos efetivo do que controlar demanda ou ampliar capacidade. Observe percentis e objetivos de latência.

**Transição:** A seguir: Lei de Little: L = λ × W

## Slide 11 — Lei de Little: L = λ × W

**Bloco:** Capacidade

**Fala:** Em regime estável, L é a média no sistema, λ é a taxa efetiva e W é o tempo médio de permanência. Para apenas a fila, use Lq e Wq. Não use a igualdade de regime estável para prever backlog divergente.

**Transição:** A seguir: Uma fila absorve picos. Não cria capacidade.

## Slide 12 — Uma fila absorve picos. Não cria capacidade.

**Bloco:** Capacidade

**Fala:** Com fila inicialmente vazia, taxas constantes e sem perdas, acumulam-se 20/s por 60 s. A drenagem exige capacidade excedente. Se entradas continuam em 100/s, o backlog segue crescendo.

**Transição:** A seguir: Experimente o desequilíbrio.

## Slide 13 — Experimente o desequilíbrio.

**Bloco:** Capacidade

**Fala:** Simulação determinística simplificada: fila vazia, taxas constantes, sem retries e sem perdas. Mude os controles e peça ao público para explicar o resultado.

**Transição:** A seguir: Backpressure: proteger antes de colapsar.

## Slide 14 — Backpressure: proteger antes de colapsar.

**Bloco:** Capacidade

**Fala:** Backpressure comunica ou propaga restrições do consumidor ao produtor. Rate limiting é uma técnica complementar e não necessariamente adaptativa. Proteja SLOs e evite retries em tempestade.

**Transição:** A seguir: A fila também pode falhar.

## Slide 15 — A fila também pode falhar.

**Bloco:** Confiabilidade

**Fala:** Pergunte o que a confirmação do broker realmente garante em cada configuração e cenário de falha. Planeje indisponibilidade e capacidade de recuperação.

**Transição:** A seguir: Transactional Outbox evita o dual write.

## Slide 16 — Transactional Outbox evita o dual write.

**Bloco:** Confiabilidade

**Fala:** A transação local grava estado de negócio e intenção de publicação. Relay ou CDC publica posteriormente; duplicatas ainda são possíveis e exigem consumidores idempotentes.

**Transição:** A seguir: Qual garantia de entrega você comprou?

## Slide 17 — Qual garantia de entrega você comprou?

**Bloco:** Confiabilidade

**Fala:** Exactly-once no broker não implica exatamente um efeito externo no banco ou no pagamento. Verifique escopo, transações e configuração.

**Transição:** A seguir: Cobrar duas vezes não é uma opção.

## Slide 18 — Cobrar duas vezes não é uma opção.

**Bloco:** Confiabilidade

**Fala:** Para efeitos locais, grave a chave de idempotência e a alteração na mesma transação com restrição única. Para efeito remoto, use chave aceita pelo provedor e reconciliação; não confie apenas em consulta prévia.

**Transição:** A seguir: Retries precisam terminar.

## Slide 19 — Retries precisam terminar.

**Bloco:** Confiabilidade

**Fala:** Diferencie erro transitório de permanente. Limite tentativas, alerte sobre DLQ, defina responsável e procedimento de reprocessamento com idempotência.

**Transição:** A seguir: Ordenação tem um preço.

## Slide 20 — Ordenação tem um preço.

**Bloco:** Confiabilidade

**Fala:** Ordenação depende da tecnologia, partições e concorrência. Mesmo entrega ordenada não assegura conclusão ordenada. Use chave de negócio, versão e regras para mensagens atrasadas.

**Transição:** A seguir: Desacoplamento temporal não é independência.

## Slide 21 — Desacoplamento temporal não é independência.

**Bloco:** Decisão

**Fala:** Contratos precisam evoluir de forma compatível. Defina ownership, retenção, segurança e observabilidade. Uma fila desloca dependências, não as elimina.

**Transição:** A seguir: Três perguntas antes de adicionar uma fila.

## Slide 22 — Três perguntas antes de adicionar uma fila.

**Bloco:** Decisão

**Fala:** Use as três perguntas como gate de decisão. Se a resposta é incerta, colete evidências e faça um experimento antes de assumir a complexidade.

**Transição:** A seguir: Nem todo problema precisa de mensageria.

## Slide 23 — Nem todo problema precisa de mensageria.

**Bloco:** Decisão

**Fala:** Compare alternativas com evidência, custo operacional e requisitos de negócio. Não use uma fila para mascarar indefinidamente falta de capacidade.

**Transição:** A seguir: A IA pode propor uma fila. Quem assume as consequências?

## Slide 24 — A IA pode propor uma fila. Quem assume as consequências?

**Bloco:** Arquitetura e IA

**Fala:** IA apoia análise e implementação, mas contexto organizacional e aceitação de riscos exigem responsáveis humanos. Documente decisão, hipóteses, métricas e gatilhos de revisão.

**Transição:** A seguir: Filas não fazem trabalho desaparecer.

## Slide 25 — Filas não fazem trabalho desaparecer.

**Bloco:** Fechamento

**Fala:** Encerre com um exercício: escolha uma interação síncrona, explicite benefício, prazo de convergência e responsabilidade operacional. Fonte: vídeo fornecido pelo usuário.

**Transição:** A seguir: Continue investigando.

## Slide 26 — Continue investigando.

**Bloco:** Referências

**Fala:** Referências complementares para aprofundar a discussão. A apresentação é uma adaptação didática, não uma reprodução literal do vídeo.

**Transição:** Convide o público a aplicar os critérios no próprio sistema.

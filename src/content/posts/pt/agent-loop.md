---
title: "Como monto meu loop de agentes"
description: "Como uso um Coordenador, um Worker e dois arquivos Markdown para executar tarefas longas sem carregar toda a conversa a cada etapa."
date: 2026-12-12
image: /images/posts/agent-loop.gif
tags: [ai, agents, automation]
lang: pt
slug: agent-loop
category: AI & Tools
translations:
  en: agent-loop
  es: agent-loop
---

Quando preciso que um agente de IA conclua uma tarefa longa, seja no Windows, no Linux ou no Mac, uso um loop simples com dois agentes. Tem funcionado bem para mim. O **Coordenador** acompanha a tarefa inteira, e o **Worker** executa uma parte de cada vez.

## Dois arquivos Markdown

Primeiro, o Coordenador e eu dividimos o trabalho em tarefas menores. Prefiro tarefas pequenas e simples porque, na minha experiência, o Worker erra menos assim.

- `tasks.md` é a fila, na ordem em que quero executar as tarefas. Para cada uma, anotamos o que o Worker precisa fazer e como verificar se deu certo. O script usa esse mesmo arquivo para registrar o estado de cada tarefa e o que aconteceu em cada tentativa.
- `rules.md` contém as regras que valem para todas as tarefas: o que o Worker pode ou não fazer, como testar o que fez e como relatar o resultado. O conteúdo desse arquivo é acrescentado ao prompt de sistema do Worker.

## Como o loop funciona

Neste exemplo uso Python no Linux, mas dá para montar o mesmo loop com outras linguagens e sistemas operacionais. No Windows, por exemplo, o Agendador de Tarefas faz o papel do cron.

1. A cada cinco minutos, o cron inicia um script Python que verifica se já existe um Worker ocupado. Se houver, o script termina e o Worker continua trabalhando. É o Python que faz essa verificação, sem chamar a IA nem gastar tokens.
2. Se o Worker estiver livre e nenhuma tarefa estiver marcada como `running`, o script pega a próxima em `tasks.md`, marca como `running` e inicia o Worker.
3. O Worker começa com um contexto novo. Ele recebe as regras de `rules.md`, a tarefa selecionada em `tasks.md` e o histórico das tentativas anteriores daquela tarefa. Se precisar consultar algo mais antigo, pode ler o restante de `tasks.md`.
4. Quando termina, o Worker relata o que fez e o que testou. O script registra o resultado em `tasks.md`. Se o Worker informar que concluiu a tarefa, o script a marca como concluída.
5. Se o Worker relatar uma falha, o script tenta de novo na próxima execução do cron. São até três tentativas no total. Se as três falharem, o script marca a tarefa como `failed3` e passa para a próxima da fila.
6. Se o Worker cair sem responder, a tarefa continua marcada como `running` e a fila para. Um segundo script verifica o loop a cada dez minutos. Se encontrar uma tarefa em `running` sem um Worker ativo, chama o Coordenador para conferir o que foi feito e decidir como prosseguir. O Worker pode ter concluído a tarefa e caído antes de informar o resultado. Dependendo da tarefa, executá-la de novo pode ser um problema.

## Como deixo o Coordenador rodando

No Linux, abro o `tmux` no terminal e inicio o Coordenador dentro da sessão. Assim posso desconectar do SSH sem interromper o Coordenador. Para voltar, reconecto por SSH e executo `tmux attach -t coordenador`.

No Windows, faço algo parecido com a Área de Trabalho Remota (RDP). Abro um terminal na sessão remota, inicio o Coordenador e fecho a janela do RDP sem sair da conta. Os programas continuam rodando, a menos que o computador desligue, reinicie ou alguma política encerre as sessões desconectadas.

O que mais gosto nesse arranjo é que o Worker começa cada tarefa com um contexto novo. Se eu tiver 500 tarefas, quando chegar à de número 500 ele não estará carregando toda a conversa e tudo o que fez nas 499 anteriores. Se precisar consultar algo, lê `tasks.md`. Acho que isso ajuda o agente a manter o foco em trabalhos longos.

---
title: "MC1595428 — Agent Triggers no Copilot Studio"
description: "O Message Center anunciou o GA dos agent triggers no Copilot Studio: agentes que rodam sozinhos a partir de eventos ou agendamento, com cobrança por consumo."
date: 2026-12-17
tags: [copilot-studio, ai-agents, microsoft-copilot]
lang: pt
slug: mc1595428-agent-triggers-copilot-studio
category: AI & Tools
translations:
  en: mc1595428-agent-triggers-copilot-studio
  es: mc1595428-agent-triggers-copilot-studio
---

O Message Center publicou o item **MC1595428**, que achei interessante compartilhar:

**Agent Triggers in Copilot Studio**

> We are announcing the ability to use agent triggers in Copilot Studio. This feature reached general availability on December 15, 2026.

Basicamente, agora dá para criar agentes que rodam sozinhos, sem ninguém precisar abrir um chat e pedir alguma coisa. O agente é disparado por um evento — um item criado no SharePoint, um e-mail que chegou — ou por um agendamento. O trigger envia os detalhes do evento para o agente, e as instruções e ferramentas dele decidem o que fazer com aquilo.

Um detalhe que passa batido: o link da mensagem aponta para a documentação da experiência nova de agentes, baseada no harness do Microsoft Copilot. Não é o event trigger clássico do Copilot Studio, que já existia. É o GA de triggers nessa nova experiência.

## O que me chamou a atenção

Cada trigger tem uma opção chamada **Runs in**. Você escolhe se cada execução começa uma conversa nova, sem contexto das anteriores — bom para tratar cada e-mail isoladamente, por exemplo — ou se continua na mesma sessão, acumulando contexto entre execuções. Essa segunda opção é o padrão.

A outra novidade importante é na hora de publicar. No modelo clássico, o trigger só autentica com a credencial de quem criou o agente, e a própria Microsoft alerta que isso pode acabar dando acesso a dados para quem não deveria ter. Na experiência nova, você escolhe: ativar só para você, com suas credenciais, ou compartilhar com outras pessoas, e cada uma usa as próprias credenciais, completando as conexões dela. Para cenário corporativo, isso muda o jogo.

## E o custo?

É cobrança por consumo (UBB). Usar, construir, testar e avaliar agentes pode consumir Copilot Credits. Um agente disparado a cada e-mail que chega numa caixa compartilhada movimentada pode gerar um volume considerável sem ninguém perceber. A própria mensagem do Message Center avisa: com agentes agindo de forma mais proativa, permissões claras, monitoramento e controle de custos viram necessidade, não luxo.

Minha opinião parcial: trigger é o que transforma agente de "chat inteligente" em automação de verdade. Mas é também onde a governança precisa estar pronta antes, não depois. Comece com um caso pequeno, com limite de créditos configurado, e veja o agente trabalhando por uma semana antes de dar mais liberdade para ele.

A mensagem é só para conhecimento, nenhuma ação de administrador é necessária.

**Referências:**

- [MC1595428 — Agent Triggers in Copilot Studio](https://mc.merill.net/message/MC1595428)
- [Add triggers to an agent — Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger)

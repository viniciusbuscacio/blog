---
title: "MC1584670 — Teams vai detectar voice phishing com IA em chamadas externas"
description: "O Message Center MC1584670 anuncia detecção de voice phishing baseada em IA para chamadas VoIP 1:1 recebidas de fora da organização no Teams. Preview em janeiro de 2027, GA em fevereiro, desligado por padrão."
date: 2026-12-28
tags: [teams, ai, security, microsoft-365]
lang: pt
slug: mc1584670-voice-phishing-teams
category: Microsoft Teams
translations:
  en: mc1584670-voice-phishing-teams
  es: mc1584670-voice-phishing-teams
---

O Message Center anunciou o MC1584670, atualizado em 16 de dezembro, sobre detecção de voice phishing com IA em chamadas externas no Teams.

Isso quer dizer que, quando um usuário recebe uma chamada VoIP 1:1 de fora da organização, a IA avalia a transcrição da chamada desde o início, procurando sinais de engenharia social, por exemplo alguém se passando por suporte de TI para pedir uma informação sensível. Se detectar uma suspeita, o destinatário recebe um aviso: banner visual, alerta sonoro ou os dois, conforme o admin configurou.

O aviso é só informativo. Ele não encerra nem restringe a chamada. Quem decide continuar ou desligar é o usuário.

## Cronograma

- **Public Preview:** meados de janeiro de 2027, conclusão até o fim de janeiro
- **GA mundial:** início de fevereiro de 2027, conclusão até meados de fevereiro

O preview estava previsto para meados de dezembro de 2026 e foi adiado na atualização de 16 de dezembro.

## O que o admin precisa fazer

O recurso vem desligado por padrão. Para ativar, é preciso configurar o `VoicePhishingDetection` no Teams Admin Center e escolher o tipo de aviso: banner, áudio ou ambos. O parâmetro já existe na calling policy via PowerShell, com padrão `None`.

Vale avisar os usuários antes de ativar. Quem nunca viu o alerta pode ignorar o aviso.

O alerta não bloqueia a chamada, e isso evita que um falso positivo interrompa uma ligação legítima de cliente ou parceiro. Como a análise usa a transcrição da chamada, cada organização decide se quer ativar o recurso.

O escopo é chamada VoIP 1:1 externa. Reunião com vários participantes e chamada PSTN ficam fora dessa primeira versão.

**Referências:**

- [MC1584670 — Microsoft 365 Message Center](https://admin.cloud.microsoft/#/MessageCenter/:/messages/MC1584670)
- [Microsoft Learn — parâmetro VoicePhishingDetection em New-CsTeamsCallingPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy)

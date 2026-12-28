---
title: "MC1584670 — Teams detectará voice phishing con IA en llamadas externas"
description: "El Message Center MC1584670 anuncia detección de voice phishing basada en IA para llamadas VoIP 1:1 recibidas desde fuera de la organización en Teams. Preview en enero de 2027, GA en febrero, desactivado por defecto."
date: 2026-12-28
tags: [teams, ai, security, microsoft-365]
lang: es
slug: mc1584670-voice-phishing-teams
category: Microsoft Teams
translations:
  pt: mc1584670-voice-phishing-teams
  en: mc1584670-voice-phishing-teams
---

El Message Center anunció el MC1584670, actualizado el 16 de diciembre, sobre detección de voice phishing con IA en llamadas externas en Teams.

Esto quiere decir que, cuando un usuario recibe una llamada VoIP 1:1 desde fuera de la organización, la IA evalúa la transcripción de la llamada desde el inicio, buscando señales de ingeniería social, por ejemplo alguien que se hace pasar por soporte de TI para pedir información sensible. Si detecta una sospecha, el destinatario recibe un aviso: banner visual, alerta sonora o ambos, según lo haya configurado el administrador.

El aviso es solo informativo. No finaliza ni restringe la llamada. Quien decide continuar o colgar es el usuario.

## Cronograma

- **Public Preview:** mediados de enero de 2027, con finalización a fines de enero
- **GA mundial:** principios de febrero de 2027, con finalización a mediados de febrero

El preview estaba previsto para mediados de diciembre de 2026 y se postergó en la actualización del 16 de diciembre.

## Qué debe hacer el administrador

La función viene desactivada por defecto. Para activarla hay que configurar `VoicePhishingDetection` en el Teams Admin Center y elegir el tipo de aviso: banner, audio o ambos. El parámetro ya existe en la calling policy vía PowerShell, con valor predeterminado `None`.

Vale avisar a los usuarios antes de activarla. Quien nunca vio la alerta puede ignorar el aviso.

La alerta no bloquea la llamada, y eso evita que un falso positivo interrumpa una llamada legítima de un cliente o socio. Como el análisis usa la transcripción de la llamada, cada organización decide si quiere activar la función.

El alcance es llamada VoIP 1:1 externa. Las reuniones con varios participantes y las llamadas PSTN quedan fuera de esta primera versión.

**Referencias:**

- [MC1584670 — Microsoft 365 Message Center](https://admin.cloud.microsoft/#/MessageCenter/:/messages/MC1584670)
- [Microsoft Learn — parámetro VoicePhishingDetection en New-CsTeamsCallingPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy)

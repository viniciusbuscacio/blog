---
title: "MC1595428 — Agent Triggers en Copilot Studio"
description: "El Message Center anunció la disponibilidad general de los agent triggers en Copilot Studio: agentes que se ejecutan solos a partir de eventos o de una programación, con facturación por consumo."
date: 2026-12-17
tags: [copilot-studio, ai-agents, microsoft-copilot]
lang: es
slug: mc1595428-agent-triggers-copilot-studio
category: AI & Tools
translations:
  pt: mc1595428-agent-triggers-copilot-studio
  en: mc1595428-agent-triggers-copilot-studio
---

El Message Center publicó el elemento **MC1595428**, que me pareció interesante compartir:

**Agent Triggers in Copilot Studio**

> We are announcing the ability to use agent triggers in Copilot Studio. This feature reached general availability on December 15, 2026.

Básicamente, ahora se pueden crear agentes que se ejecutan solos, sin que nadie tenga que abrir un chat y pedir algo. El agente se dispara por un evento — un elemento creado en SharePoint, un correo que acaba de llegar — o por una programación. El trigger envía los detalles del evento al agente, y sus instrucciones y herramientas deciden qué hacer con ellos.

Un detalle que pasa desapercibido: el enlace del mensaje apunta a la documentación de la nueva experiencia de agentes, basada en el harness de Microsoft Copilot. No es el event trigger clásico de Copilot Studio, que ya existía. Es la disponibilidad general de los triggers en esta nueva experiencia.

## Lo que me llamó la atención

Cada trigger tiene una opción llamada **Runs in**. Puedes elegir si cada ejecución empieza una conversación nueva, sin contexto de las anteriores — útil para tratar cada correo por separado, por ejemplo — o si continúa en la misma sesión, acumulando contexto entre ejecuciones. Esta segunda opción es la predeterminada.

La otra novedad importante está al publicar. En el modelo clásico, el trigger solo se autentica con las credenciales de quien creó el agente, y la propia Microsoft advierte que eso puede acabar dando acceso a datos a quien no debería tenerlo. En la nueva experiencia, tú eliges: activarlo solo para ti, con tus credenciales, o compartirlo con otras personas, y cada una usa sus propias credenciales, completando sus conexiones. Para escenarios corporativos, eso cambia el juego.

## ¿Y el costo?

Es facturación por consumo (UBB). Usar, crear, probar y evaluar agentes puede consumir Copilot Credits. Un agente disparado por cada correo que llega a un buzón compartido con mucho movimiento puede generar un volumen considerable sin que nadie lo note. El propio mensaje del Message Center advierte: con agentes actuando de forma más proactiva, los permisos claros, la supervisión y el control de costos se vuelven una necesidad, no un lujo.

Mi opinión parcial: el trigger es lo que convierte a un agente de "chat inteligente" en automatización de verdad. Pero también es donde la gobernanza tiene que estar lista antes, no después. Empieza con un caso pequeño, con un límite de créditos configurado, y observa al agente trabajar durante una semana antes de darle más libertad.

El mensaje es solo informativo, no se requiere ninguna acción del administrador.

**Referencias:**

- [MC1595428 — Agent Triggers in Copilot Studio](https://mc.merill.net/message/MC1595428)
- [Add triggers to an agent — Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger)

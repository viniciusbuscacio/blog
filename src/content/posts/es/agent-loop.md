---
title: "Cómo organizo mi bucle de agentes"
description: "Cómo uso un Coordinador, un Worker y dos archivos Markdown para completar tareas largas sin arrastrar toda la conversación de una etapa a otra."
date: 2026-12-12
image: /images/posts/agent-loop.gif
tags: [ai, agents, automation]
lang: es
slug: agent-loop
category: AI & Tools
translations:
  en: agent-loop
  pt: agent-loop
---

Cuando necesito que un agente de IA complete una tarea larga, ya sea en Windows, Linux o Mac, uso un bucle sencillo con dos agentes. Me funciona muy bien: el **Coordinador** se ocupa del conjunto y el **Worker** ejecuta una parte cada vez.

## Dos archivos Markdown

Primero, el Coordinador y yo dividimos el trabajo en tareas más pequeñas. Prefiero que sean sencillas y acotadas porque, por lo que he visto, así el Worker comete menos errores.

- `tasks.md` es la cola de tareas, en el orden en que quiero que se ejecuten. Para cada una anotamos qué debe hacer el Worker y cómo comprobar que ha funcionado. El script utiliza ese mismo archivo para registrar el estado de cada tarea y lo que ocurrió en cada intento.
- `rules.md` contiene las reglas comunes a todas las tareas: qué puede y qué no puede hacer el Worker, cómo probar su trabajo y cómo comunicar el resultado. El contenido del archivo se añade al prompt de sistema del Worker.

## Cómo funciona el bucle

En este ejemplo uso Python en Linux, pero se puede montar el mismo bucle con otros lenguajes y sistemas operativos. En Windows, por ejemplo, el Programador de tareas hace el papel de cron.

1. Cada cinco minutos, cron inicia un script de Python que comprueba si ya hay un Worker ocupado. Si lo hay, el script termina y el Worker sigue trabajando. Python hace la comprobación sin llamar a la IA, así que no consume tokens.
2. Si el Worker está libre y ninguna tarea figura como `running`, el script toma la siguiente de `tasks.md`, la marca como `running` e inicia el Worker.
3. El Worker empieza con un contexto nuevo. Recibe las reglas de `rules.md`, la tarea seleccionada de `tasks.md` y el historial de intentos anteriores de esa tarea. Si necesita consultar algo más, puede leer el resto de `tasks.md`.
4. Al terminar, el Worker informa de lo que hizo y de las pruebas que realizó. El script registra el resultado en `tasks.md`. Si el Worker indica que ha terminado la tarea, el script la marca como completada.
5. Si el Worker comunica un fallo, el script vuelve a intentar la tarea en la siguiente ejecución de cron. Hay un máximo de tres intentos en total. Si fallan los tres, el script marca la tarea como `failed3` y pasa a la siguiente.
6. Si el Worker se interrumpe sin comunicar el resultado, la tarea sigue marcada como `running` y la cola se detiene. Un segundo script comprueba el bucle cada diez minutos. Si encuentra una tarea en `running` sin un Worker activo, llama al Coordinador para que revise lo que se hizo y decida cómo continuar. Es posible que el Worker haya terminado la tarea y se haya interrumpido antes de informar. Según la tarea, repetirla podría ser un problema.

## Cómo mantengo el Coordinador en ejecución

En Linux, abro `tmux` en el terminal e inicio el Coordinador dentro de esa sesión. Así puedo desconectarme de SSH sin detenerlo. Para volver, me conecto de nuevo por SSH y ejecuto `tmux attach -t coordenador`.

En Windows hago algo parecido con Escritorio remoto (RDP). Abro un terminal en la sesión remota, inicio el Coordinador y cierro la ventana de RDP sin cerrar sesión. Los programas siguen ejecutándose a menos que el equipo se apague o se reinicie, o que una directiva cierre las sesiones desconectadas.

Lo que más me gusta de este sistema es que el Worker empieza cada tarea con un contexto nuevo. Si tengo 500 tareas, cuando llegue a la número 500 no arrastrará toda la conversación ni todo lo que hizo en las 499 anteriores. Si necesita consultar algo, lee `tasks.md`. En mi experiencia, eso ayuda al agente a mantener el rumbo en trabajos largos.

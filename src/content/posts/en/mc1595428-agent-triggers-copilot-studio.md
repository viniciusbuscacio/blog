---
title: "MC1595428 — Agent Triggers in Copilot Studio"
description: "The Message Center announced the GA of agent triggers in Copilot Studio: agents that run on their own from events or on a schedule, with usage-based billing."
date: 2026-12-17
tags: [copilot-studio, ai-agents, microsoft-copilot]
lang: en
slug: mc1595428-agent-triggers-copilot-studio
category: AI & Tools
translations:
  pt: mc1595428-agent-triggers-copilot-studio
  es: mc1595428-agent-triggers-copilot-studio
---

The Message Center published item **MC1595428**, which I thought was worth sharing:

**Agent Triggers in Copilot Studio**

> We are announcing the ability to use agent triggers in Copilot Studio. This feature reached general availability on December 15, 2026.

Basically, you can now build agents that run on their own, without anyone opening a chat and asking for something. The agent is fired by an event — an item created in SharePoint, an email that just arrived — or by a schedule. The trigger sends the event details to the agent, and its instructions and tools decide what to do with them.

One detail that is easy to miss: the link in the message points to the documentation for the new agent experience, based on the Microsoft Copilot harness. This is not the classic Copilot Studio event trigger, which already existed. It is the GA of triggers in this new experience.

## What caught my attention

Each trigger has an option called **Runs in**. You choose whether each run starts a new conversation, with no context from previous runs — good for handling each email on its own, for example — or continues in the same session, building up context across runs. The second option is the default.

The other important change is at publish time. In the classic model, the trigger only authenticates with the credentials of whoever created the agent, and Microsoft itself warns that this can end up giving people access to data they should not have. In the new experience, you choose: activate it only for yourself, with your credentials, or share it with other people, and each of them uses their own credentials, completing their own connections. For enterprise scenarios, that changes the game.

## And the cost?

It is usage-based billing (UBB). Using, building, testing and evaluating agents can consume Copilot Credits. An agent fired by every email arriving in a busy shared mailbox can generate considerable volume without anyone noticing. The Message Center post itself warns: with agents acting more proactively, clear permissions, monitoring and cost control become a necessity, not a luxury.

My biased opinion: a trigger is what turns an agent from a "smart chat" into real automation. But it is also where governance needs to be ready beforehand, not afterwards. Start with a small case, with a credit limit configured, and watch the agent work for a week before giving it more freedom.

The message is for awareness only, no admin action is required.

**References:**

- [MC1595428 — Agent Triggers in Copilot Studio](https://mc.merill.net/message/MC1595428)
- [Add triggers to an agent — Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger)

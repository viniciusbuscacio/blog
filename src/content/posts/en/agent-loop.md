---
title: "My Basic Agent Loop Setup"
description: "How I use a Coordinator, a Worker and two Markdown files to run long tasks without carrying the whole conversation forward."
date: 2026-12-12
image: /images/posts/agent-loop.gif
tags: [ai, agents, automation]
lang: en
slug: agent-loop
category: AI & Tools
translations:
  pt: agent-loop
  es: agent-loop
---

When I need an AI agent to complete a long task, whether on Windows, Linux, or Mac, I use a simple loop with two agents. It works really well for me. The **Coordinator** looks after the whole task, and the **Worker** handles one piece at a time.

## Two Markdown files

First, the Coordinator and I break the task into smaller pieces. I usually prefer small, simple tasks because I find the Worker is less likely to make mistakes.

- `tasks.md` is the queue, in the order I want the tasks done. For each one, we write down what the Worker needs to do and how to check that it worked. The script uses this same file to record the status of each task and what happened on each attempt.
- `rules.md` holds the rules that apply to every task: what the Worker can and can’t do, how to test its work, and how to report the result. The contents of this file are appended to the Worker’s system prompt.

## How the loop works

In this example, I use Python on Linux, but you can build the same loop with other languages and operating systems. On Windows, for example, Task Scheduler does the job of cron.

1. Every five minutes, cron starts a Python script that checks whether a Worker is already busy. If it is, the script exits and the active Worker keeps going. Python handles this check without calling the AI, so it doesn’t use any tokens.
2. If the Worker is free and no task is marked as `running`, the script picks the next task from `tasks.md`, marks it as `running`, and starts the Worker.
3. The Worker starts with a fresh context. It gets the rules from `rules.md`, the selected task from `tasks.md`, and the history of any previous attempts at that task. If it needs to look something up, it can read the rest of `tasks.md`.
4. When the Worker finishes, it reports what it did and what it tested. The script records the result in `tasks.md`. If the Worker reports that it finished the task, the script marks it as completed.
5. If the Worker reports a failure, the script retries the task on the next cron run. Each task gets up to three attempts in total. If all three fail, the script marks the task as `failed3` and moves on to the next one.
6. If the Worker crashes without reporting back, the task stays marked as `running` and the queue stops. A second script checks the loop every ten minutes. If it finds a task marked as `running` but no active Worker, it calls the Coordinator to check what was done and decide how to proceed. The Worker might have finished the task and crashed before reporting the result. Depending on the task, running it again could be a problem.

## Keeping the Coordinator running

On Linux, I start `tmux` in the terminal and run the Coordinator inside that session. That way, I can disconnect from SSH and leave the Coordinator running. To get back to it, I reconnect over SSH and run `tmux attach -t coordenador`.

On Windows, I can do something similar with Remote Desktop (RDP). I open a terminal in the remote session, start the Coordinator, and close the RDP window without signing out. I stay signed in and the programs keep running unless the computer shuts down or restarts, or a policy ends disconnected sessions.

One thing I really like about this setup is that the Worker starts every task with a fresh context. If I have 500 tasks, by the time it gets to task 500, it isn’t carrying around the whole conversation and everything it did on the previous 499. If it needs to look something up, it checks `tasks.md`. I find that helps the agent stay on track during really long jobs.

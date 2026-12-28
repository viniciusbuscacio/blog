---
title: "MC1584670 — Teams will detect AI voice phishing on external calls"
description: "Message Center MC1584670 announces AI-based voice phishing detection for inbound one-to-one VoIP calls from outside the organization in Teams. Preview in January 2027, GA in February, off by default."
date: 2026-12-28
tags: [teams, ai, security, microsoft-365]
lang: en
slug: mc1584670-voice-phishing-teams
category: Microsoft Teams
translations:
  pt: mc1584670-voice-phishing-teams
  es: mc1584670-voice-phishing-teams
---

The Message Center announced MC1584670, updated on December 16, about AI-based voice phishing detection on external calls in Teams.

This means that when a user receives a one-to-one VoIP call from outside the organization, AI evaluates the call transcript from the beginning, looking for signs of social engineering, for example someone posing as IT support to ask for sensitive information. If it detects a suspected attempt, the recipient gets a warning: a visual banner, an audio alert, or both, depending on how the admin configured it.

The warning is informational only. It does not end or restrict the call. The user decides whether to continue or hang up.

## Timeline

- **Public Preview:** mid-January 2027, completing by late January
- **General Availability (worldwide):** early February 2027, completing by mid-February

The preview was originally planned for mid-December 2026 and was pushed back in the December 16 update.

## What admins need to do

The feature is off by default. To enable it, configure `VoicePhishingDetection` in the Teams admin center and choose the warning type: banner, audio, or both. The parameter already exists in the calling policy via PowerShell, defaulting to `None`.

It is worth telling users before enabling it. Someone who has never seen the alert may ignore the warning.

The alert does not block the call, and that avoids a false positive interrupting a legitimate customer or partner call. Since the analysis uses the call transcript, each organization decides whether to enable the feature.

The scope is external one-to-one VoIP calls. Multi-participant meetings and PSTN calls are outside this first version.

**References:**

- [MC1584670 — Microsoft 365 Message Center](https://admin.cloud.microsoft/#/MessageCenter/:/messages/MC1584670)
- [Microsoft Learn — VoicePhishingDetection parameter in New-CsTeamsCallingPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy)

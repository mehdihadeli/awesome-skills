---
name: "React Native Best Practices"
repo: "callstackincubator/agent-skills"
category: mobile
summary: "React Native performance guidance from Callstack covering FPS, time to interactive, bundle size, memory leaks, re-renders, animations, Hermes tuning, JS thread blocking, bridge overhead and FlashList."
tags: ["react-native", "expo", "performance", "optimization", "profiling", "mobile"]
added: 2026-04-28
tier: cornerstone
trust: official
skillBundle: skills
setup:
  docs: "https://github.com/callstackincubator/agent-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install building-react-native-apps@callstack-agent-skills"
---

## What it does

React Native performance optimization from Callstack: FPS, TTI, bundle size, memory leaks, re-renders, animations, Hermes tuning, JS thread blocking, bridge overhead, FlashList.

## Source

Maintained in [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills).

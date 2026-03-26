# Stitch to Vue3 Components Skill

## Install

```bash
npx skills add google-labs-code/stitch-skills --skill vue3:components --global
```

## Example Prompt

```text
Convert my Dashboard screen in my BS3 Stitch Project to a Vue3 component system.
```

## Skill Structure

This repository follows the **Agent Skills** open standard. Each skill is self-contained with its own logic, validation scripts, and design tokens.

```text
skills/vue3-components/
├── SKILL.md           — Core instructions & workflow
├── package.json       — Validator dependencies
├── scripts/           — Networking & SFC validation
├── resources/         — Style guides & API references
└── examples/          — Gold-standard code samples
```

## How it Works

When activated, the agent follows a high-fidelity engineering pipeline:

1. **Retrieval**: Uses a system-level `curl` script to bypass TLS/SNI issues on Google Cloud Storage.
2. **Mapping**: Cross-references Stitch metadata with the local `style-guide.json` to ensure token consistency.
3. **Generation**: Scaffolds Vue3 Single File Components using a strict Atomic Design pattern with `<script setup lang="ts">`.
4. **Validation**: Runs an automated SFC check using `@vue/compiler-sfc` to prevent hardcoded hex values or missing `defineProps`.
5. **Audit**: Performs a final self-correction check against a 20-point architecture checklist.

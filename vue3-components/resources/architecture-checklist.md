# Architecture Quality Gate

### Structural integrity
- [ ] Logic extracted to composables in `src/composables/`.
- [ ] No monolithic files; strictly Atomic/Composite modularity.
- [ ] All static text/URLs moved to `src/data/mockData.ts`.

### Type safety and syntax
- [ ] Props use `defineProps<{ readonly ... }>()` with a named TypeScript interface.
- [ ] All components use `<script setup lang="ts">`. No Options API.
- [ ] File is syntactically valid Vue SFC (no parse errors).
- [ ] Placeholders from templates (e.g., `StitchComponent`) have been replaced with actual names.

### Styling and theming
- [ ] Dark mode (`dark:`) applied to all color classes.
- [ ] No hardcoded hex values; use theme-mapped Tailwind classes.

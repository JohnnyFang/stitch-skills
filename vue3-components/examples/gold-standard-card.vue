<template>
  <!-- stitch-id: activity-card-root -->
  <div class="flex items-center justify-between gap-4 rounded-lg bg-surface-dark p-4 min-h-14 shadow-sm ring-1 ring-white/10">
    <div class="flex items-center gap-4 overflow-hidden">
      <!-- stitch-id: activity-card-avatar -->
      <div
        class="aspect-square h-10 w-10 flex-shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
        :style="{ backgroundImage: `url(${avatarUrl})` }"
        :aria-label="`Avatar for ${username}`"
      />

      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base">
        <a href="#" class="font-semibold text-primary hover:underline truncate">
          {{ username }}
        </a>

        <span
          class="inline-block px-2 py-0.5 text-xs font-semibold rounded-full"
          :class="isMerged ? 'bg-purple-500/30 text-purple-300' : 'bg-primary/30 text-primary'"
        >
          {{ action }}
        </span>

        <span class="text-white/60">in</span>

        <a href="#" class="text-primary hover:underline truncate">
          {{ repoName }}
        </a>
      </div>
    </div>

    <div class="shrink-0">
      <p class="text-sm font-normal leading-normal text-white/50">
        {{ timestamp }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Gold Standard: ActivityCard
 * This file serves as the definitive reference for the agent.
 *
 * Note for Agent: The '@' alias refers to the target project's src directory.
 * Ensure src/data/mockData.ts is created before generating this component.
 */
import { computed } from 'vue';

interface ActivityCardProps {
  readonly id: string;
  readonly username: string;
  readonly action: 'MERGED' | 'COMMIT';
  readonly timestamp: string;
  readonly avatarUrl: string;
  readonly repoName: string;
}

const props = defineProps<ActivityCardProps>();

const isMerged = computed(() => props.action === 'MERGED');
</script>

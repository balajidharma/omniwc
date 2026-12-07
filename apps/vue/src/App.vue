<script setup lang="ts">
import '@omniwc/avatar';
import '@omniwc/badge';
import '@omniwc/button';
import '@omniwc/divider';
import '@omniwc/progress';
import '@omniwc/skeleton';
import { progress } from '@omniwc/progress';
import { ref } from 'vue';

const value = ref(45);
const tagRemoved = ref(false);
</script>

<template>
  <main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
    <h1>@omniwc — Vue</h1>
    <omni-progress-route color="primary" position="top" height="3px" />

    <section style="display: flex; gap: 8px; margin: 16px 0;">
      <button data-testid="route-start" @click="progress.start()">Start</button>
      <button data-testid="route-done" @click="progress.done(true)">Done</button>
      <button data-testid="set-value" @click="value = 80">Set 80%</button>
    </section>

    <section style="margin: 20px 0;">
      <omni-progress-linear :value="value" color="secondary" height="8px">
        <span>{{ value }}%</span>
      </omni-progress-linear>
    </section>

    <section style="margin: 20px 0;">
      <omni-progress-circular :value="value" size="64" thickness="5" color="success">
        <span>{{ value }}%</span>
      </omni-progress-circular>
    </section>

    <omni-divider>Primitives</omni-divider>

    <section style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
      <omni-button color="primary">Save</omni-button>
      <omni-badge variant="soft" color="success" dot pill>Ready</omni-badge>
      <omni-tag v-if="!tagRemoved" removable pill @omni-remove="tagRemoved = true">
        Removable
      </omni-tag>
      <omni-avatar alt="Balaji Dharma" status="online" />
      <omni-skeleton width="100px" height="16px" />
    </section>
  </main>
</template>

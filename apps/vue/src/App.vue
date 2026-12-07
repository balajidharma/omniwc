<script setup lang="ts">
import '@omniwc/progress';
import { progress } from '@omniwc/progress';
import { ref } from 'vue';

const value = ref(45);
</script>

<template>
  <main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
    <h1>@omniwc/progress — Vue</h1>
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
  </main>
</template>

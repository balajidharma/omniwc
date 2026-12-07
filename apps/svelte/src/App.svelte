<script lang="ts">
  import '@omniwc/progress';
  import { progress } from '@omniwc/progress';

  let value = $state(45);
</script>

<main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
  <h1>@omniwc/progress — Svelte</h1>
  <omni-progress-route color="primary" position="top" height="3px"></omni-progress-route>

  <section style="display: flex; gap: 8px; margin: 16px 0;">
    <button data-testid="route-start" onclick={() => progress.start()}>Start</button>
    <button data-testid="route-done" onclick={() => progress.done(true)}>Done</button>
    <button data-testid="set-value" onclick={() => (value = 80)}>Set 80%</button>
  </section>

  <section style="margin: 20px 0;">
    <omni-progress-linear {value} color="secondary" height="8px">
      <span>{value}%</span>
    </omni-progress-linear>
  </section>

  <section style="margin: 20px 0;">
    <omni-progress-circular {value} size="64" thickness="5" color="success">
      <span>{value}%</span>
    </omni-progress-circular>
  </section>
</main>

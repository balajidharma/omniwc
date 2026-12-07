<script lang="ts">
  import '@omniwc/avatar';
  import '@omniwc/badge';
  import '@omniwc/button';
  import '@omniwc/divider';
  import '@omniwc/progress';
  import '@omniwc/skeleton';
  import { progress } from '@omniwc/progress';

  let value = $state(45);
  let tagRemoved = $state(false);
</script>

<main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
  <h1>@omniwc — Svelte</h1>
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

  <omni-divider>Primitives</omni-divider>

  <section style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
    <omni-button color="primary">Save</omni-button>
    <omni-badge variant="soft" color="success" dot pill>Ready</omni-badge>
    {#if !tagRemoved}
      <omni-tag removable pill onomni-remove={() => (tagRemoved = true)}>Removable</omni-tag>
    {/if}
    <omni-avatar alt="Balaji Dharma" status="online"></omni-avatar>
    <omni-skeleton width="100px" height="16px"></omni-skeleton>
  </section>
</main>

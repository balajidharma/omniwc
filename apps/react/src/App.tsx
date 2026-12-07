import '@omniwc/progress';
import { progress } from '@omniwc/progress';
import { useState } from 'react';

export function App() {
  const [value, setValue] = useState(45);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '40px auto', padding: '0 16px' }}>
      <h1>@omniwc/progress — React</h1>
      <omni-progress-route color="primary" position="top" height="3px" />

      <section style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
        <button data-testid="route-start" onClick={() => progress.start()}>
          Start
        </button>
        <button data-testid="route-done" onClick={() => progress.done(true)}>
          Done
        </button>
        <button data-testid="set-value" onClick={() => setValue(80)}>
          Set 80%
        </button>
      </section>

      <section style={{ margin: '20px 0' }}>
        <omni-progress-linear value={value} color="secondary" height="8px">
          <span>{value}%</span>
        </omni-progress-linear>
      </section>

      <section style={{ margin: '20px 0' }}>
        <omni-progress-circular value={value} size={64} thickness={5} color="success">
          <span>{value}%</span>
        </omni-progress-circular>
      </section>
    </main>
  );
}

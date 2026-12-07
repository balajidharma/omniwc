import '@omniwc/avatar';
import '@omniwc/badge';
import '@omniwc/button';
import '@omniwc/divider';
import '@omniwc/progress';
import '@omniwc/skeleton';
import { progress } from '@omniwc/progress';
import { useState } from 'react';

export function App() {
  const [value, setValue] = useState(45);
  const [tagRemoved, setTagRemoved] = useState(false);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '40px auto', padding: '0 16px' }}>
      <h1>@omniwc — React</h1>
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

      <omni-divider>Primitives</omni-divider>

      <section style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', margin: '16px 0' }}>
        <omni-button color="primary">Save</omni-button>
        <omni-badge variant="soft" color="success" dot pill>Ready</omni-badge>
        {!tagRemoved && (
          <omni-tag removable pill onomni-remove={() => setTagRemoved(true)}>
            Removable
          </omni-tag>
        )}
        <omni-avatar alt="Balaji Dharma" status="online" />
        <omni-skeleton width="100px" height="16px" />
      </section>
    </main>
  );
}

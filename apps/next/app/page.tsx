'use client';

import '@omniwc/progress';
import { useProgress } from '@omniwc/progress/next';
import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const { start, done } = useProgress();
  const [value, setValue] = useState(45);

  return (
    <main>
      <h1>@omniwc/progress — Next.js</h1>

      <section style={{ display: 'flex', gap: 8, margin: '16px 0', alignItems: 'center' }}>
        <button data-testid="route-start" onClick={() => start()}>
          Start
        </button>
        <button data-testid="route-done" onClick={() => done(true)}>
          Done
        </button>
        <button data-testid="set-value" onClick={() => setValue(80)}>
          Set 80%
        </button>
        <Link data-testid="nav-about" href="/about">
          About Page
        </Link>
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

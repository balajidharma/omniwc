<script setup lang="ts">
import { ref } from 'vue';
import { progress } from '../../packages/progress/src/index';

const topColor = ref('primary');
const topPosition = ref<'top' | 'bottom'>('top');
const topHeight = ref('3px');
const topSpinner = ref(false);

const linearVal = ref(45);
const linearHeight = ref('8px');
const linearColor = ref('success');

const bufVal = ref(35);
const bufBuffer = ref(68);

const circVal = ref(65);
const circColor = ref('secondary');
</script>

# `@omniwc/progress`

Interactive playground and API reference for `<omni-progress-route>`, `<omni-progress-linear>`, and `<omni-progress-circular>`.

<omni-progress-route
  :color="topColor"
  :position="topPosition"
  :height="topHeight"
  :spinner="topSpinner ? '' : null"
/>

## 1. `<omni-progress-route>` (Top / Bottom Route Loader)

<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0;">
  <button class="vp-btn" @click="progress.start()">Start</button>
  <button class="vp-btn" @click="progress.inc()">Inc</button>
  <button class="vp-btn" @click="progress.set(0.5)">Set 50%</button>
  <button class="vp-btn" @click="progress.start(true)">Indeterminate</button>
  <button class="vp-btn" @click="progress.done(true)">Done</button>
  <label>Color:
    <select v-model="topColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
      <option value="#ec4899">#ec4899</option>
    </select>
  </label>
  <label>Position:
    <select v-model="topPosition">
      <option value="top">top</option>
      <option value="bottom">bottom</option>
    </select>
  </label>
  <label>Height:
    <select v-model="topHeight">
      <option value="2px">2px</option>
      <option value="3px">3px</option>
      <option value="5px">5px</option>
      <option value="8px">8px</option>
    </select>
  </label>
  <label><input type="checkbox" v-model="topSpinner" /> Spinner</label>
</div>

```html
<omni-progress-route color="primary" position="top" height="3px" delay="120" auto-links></omni-progress-route>
```

## 2. `<omni-progress-linear>`

<div style="margin:16px 0;">
  <omni-progress-linear :value="linearVal" :color="linearColor" :height="linearHeight">
    <span>{{ linearVal }}%</span>
  </omni-progress-linear>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="linearVal" /></label>
  <label>Color:
    <select v-model="linearColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
    </select>
  </label>
  <label>Height:
    <select v-model="linearHeight">
      <option value="4px">4px</option>
      <option value="8px">8px</option>
      <option value="12px">12px</option>
    </select>
  </label>
</div>

<div style="margin:16px 0;">
  <omni-progress-linear variant="buffer" :value="bufVal" :buffer="bufBuffer" color="secondary" height="8px">
    <span>Buffer</span>
  </omni-progress-linear>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="bufVal" /></label>
  <label>Buffer: <input type="range" min="0" max="100" v-model.number="bufBuffer" /></label>
</div>

<div style="margin:16px 0;">
  <omni-progress-linear variant="indeterminate" color="warning" height="6px"></omni-progress-linear>
</div>

## 3. `<omni-progress-circular>`

<div style="display:flex;align-items:center;gap:24px;margin:16px 0;">
  <omni-progress-circular :value="circVal" size="64" thickness="5" :color="circColor">
    <span>{{ circVal }}%</span>
  </omni-progress-circular>
  <omni-progress-circular variant="indeterminate" size="48" thickness="4" color="primary"></omni-progress-circular>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="circVal" /></label>
  <label>Color:
    <select v-model="circColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
    </select>
  </label>
</div>

## Comparison

| Feature | `@omniwc/progress` | `bprogress` | `nprogress` |
| --- | :---: | :---: | :---: |
| Top Route Progress Bar (`<omni-progress-route>`) | Yes | Yes | Yes |
| Inline Linear & Buffer Bar (`<omni-progress-linear>`) | Yes | No | No |
| Inline Circular SVG Ring (`<omni-progress-circular>`) | Yes | No | No |
| Zero CSS Import (Shadow DOM) | Yes | No | No |
| Framework-Agnostic Web Components | Yes | No | No |
| Next.js App Router Adapter (`./next`) | Yes | Yes | No |
| UI Kit Theme Tokens (`--omni-color-*`) | Yes | No | No |

<style>
.vp-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  cursor: pointer;
}
.vp-btn:hover {
  border-color: var(--vp-c-brand-1);
}
</style>

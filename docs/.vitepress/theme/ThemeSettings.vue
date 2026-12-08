<script setup lang="ts">
import { useData } from 'vitepress';
import { onMounted, reactive, ref } from 'vue';

type TokenKey = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

const DEFAULT_COLORS: Record<TokenKey, string> = {
  primary: '#3b82f6',
  secondary: '#6366f1',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
};

const PRESETS: Record<TokenKey, { name: string; value: string }[]> = {
  primary: [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Violet', value: '#8b5cf6' },
  ],
  secondary: [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Slate', value: '#64748b' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
  ],
  success: [
    { name: 'Emerald', value: '#10b981' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Lime', value: '#84cc16' },
  ],
  warning: [
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#eab308' },
  ],
  danger: [
    { name: 'Red', value: '#ef4444' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Crimson', value: '#dc2626' },
  ],
};

const { isDark } = useData();
const open = ref(false);
const dir = ref<'ltr' | 'rtl'>('ltr');
const activeToken = ref<TokenKey>('primary');
const colors = reactive<Record<TokenKey, string>>({ ...DEFAULT_COLORS });

function setDirection(next: 'ltr' | 'rtl') {
  dir.value = next;
  if (typeof document !== 'undefined') {
    document.documentElement.dir = next;
  }
}

function setTokenColor(token: TokenKey, hex: string) {
  colors[token] = hex;
  if (typeof document !== 'undefined') {
    document.documentElement.style.setProperty(`--omni-color-${token}`, hex);
  }
}

function resetAll() {
  isDark.value = false;
  setDirection('ltr');
  (Object.keys(DEFAULT_COLORS) as TokenKey[]).forEach((token) => {
    colors[token] = DEFAULT_COLORS[token];
    if (typeof document !== 'undefined') {
      document.documentElement.style.removeProperty(`--omni-color-${token}`);
    }
  });
}

onMounted(() => {
  dir.value = (document.documentElement.dir as 'ltr' | 'rtl') || 'ltr';
});
</script>

<template>
  <div class="omni-settings">
    <div v-if="open" class="omni-settings-panel" role="dialog" aria-label="Docs Theme Settings">
      <div class="omni-settings-header">
        <strong>Settings</strong>
        <button type="button" class="omni-reset-btn" @click="resetAll">Reset</button>
      </div>

      <div class="omni-settings-group">
        <span class="omni-settings-label">Mode</span>
        <div class="omni-segmented">
          <button type="button" :class="{ active: !isDark }" @click="isDark = false">Light</button>
          <button type="button" :class="{ active: isDark }" @click="isDark = true">Dark</button>
        </div>
      </div>

      <div class="omni-settings-group">
        <span class="omni-settings-label">Direction</span>
        <div class="omni-segmented">
          <button type="button" :class="{ active: dir === 'ltr' }" @click="setDirection('ltr')">
            LTR
          </button>
          <button type="button" :class="{ active: dir === 'rtl' }" @click="setDirection('rtl')">
            RTL
          </button>
        </div>
      </div>

      <div class="omni-settings-group">
        <span class="omni-settings-label">Theme Colors</span>
        <div class="omni-token-tabs">
          <button
            v-for="token in (['primary', 'secondary', 'success', 'warning', 'danger'] as const)"
            :key="token"
            type="button"
            class="omni-token-tab"
            :class="{ active: activeToken === token }"
            @click="activeToken = token"
          >
            <span class="omni-token-dot" :style="{ background: colors[token] }" />
            {{ token }}
          </button>
        </div>

        <div class="omni-swatches">
          <button
            v-for="preset in PRESETS[activeToken]"
            :key="preset.value"
            type="button"
            class="omni-swatch"
            :class="{ active: colors[activeToken] === preset.value }"
            :style="{ background: preset.value }"
            :title="preset.name"
            :aria-label="`${activeToken} ${preset.name}`"
            @click="setTokenColor(activeToken, preset.value)"
          />
          <label class="omni-color-picker" :title="`Custom ${activeToken} color`">
            <input
              type="color"
              :value="colors[activeToken]"
              @input="setTokenColor(activeToken, ($event.target as HTMLInputElement).value)"
            />
          </label>
        </div>
      </div>
    </div>

    <button
      type="button"
      class="omni-settings-fab"
      :aria-expanded="open"
      aria-label="Toggle theme settings"
      @click="open = !open"
    >
      ⚙ Theme
    </button>
  </div>
</template>

<style scoped>
.omni-settings {
  position: fixed;
  bottom: 20px;
  inset-inline-end: 20px;
  z-index: 60;
  font-family: var(--vp-font-family-base);
}

.omni-settings-fab {
  padding: 8px 14px;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: 0 4px 14px rgb(0 0 0 / 0.12);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.omni-settings-fab:hover {
  border-color: var(--vp-c-brand-1);
}

.omni-settings-panel {
  width: 268px;
  margin-bottom: 10px;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 10px 28px rgb(0 0 0 / 0.16);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.omni-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
}

.omni-reset-btn {
  border: none;
  background: transparent;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  cursor: pointer;
}

.omni-settings-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.omni-settings-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-2);
}

.omni-segmented {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.omni-segmented button {
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  cursor: pointer;
}

.omni-segmented button.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.omni-token-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.omni-token-tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 11px;
  text-transform: capitalize;
  cursor: pointer;
}

.omni-token-tab.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.omni-token-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.omni-swatches {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  padding-top: 2px;
}

.omni-swatch {
  width: 22px;
  height: 22px;
  border-radius: 9999px;
  border: 2px solid transparent;
  cursor: pointer;
}

.omni-swatch.active {
  border-color: var(--vp-c-text-1);
  transform: scale(1.1);
}

.omni-color-picker {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.omni-color-picker input {
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}
</style>

export type OmniThemeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type OmniSize = 'sm' | 'md' | 'lg';

export const THEME_COLOR_FALLBACKS: Record<OmniThemeColor, string> = {
  primary: 'var(--primary, #3b82f6)',
  secondary: 'var(--secondary, #6366f1)',
  success: 'var(--success, #10b981)',
  warning: 'var(--warning, #f59e0b)',
  danger: 'var(--destructive, #ef4444)',
};

/**
 * Resolves either a semantic UI kit token (`primary`, `secondary`, `success`,
 * `warning`, `danger`) to `var(--omni-color-<token>, var(--<shadcn-token>, <hex>))`,
 * or returns a literal CSS color string unchanged.
 */
export function resolveColor(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value in THEME_COLOR_FALLBACKS) {
    const token = value as OmniThemeColor;
    return `var(--omni-color-${token}, ${THEME_COLOR_FALLBACKS[token]})`;
  }
  return value;
}

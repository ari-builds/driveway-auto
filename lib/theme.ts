import { DesignTokens } from "./types";
import tokens from "../data/design-tokens.json";

export function getThemeCSS(): string {
  const t = tokens as DesignTokens;
  return `
    --color-primary: ${t.colors.primary};
    --color-primary-light: ${t.colors.primaryLight};
    --color-secondary: ${t.colors.secondary};
    --color-accent: ${t.colors.accent};
    --color-background: ${t.colors.background};
    --color-surface: ${t.colors.surface};
    --color-surface-alt: ${t.colors.surfaceAlt};
    --color-text: ${t.colors.text};
    --color-text-light: ${t.colors.textLight};
    --color-text-inverse: ${t.colors.textInverse};
    --color-border: ${t.colors.border};
    --color-success: ${t.colors.success};
    --color-error: ${t.colors.error};
    --radius: ${t.radius};
    --shadow: ${t.shadow};
    --font-display: var(--font-${t.fonts.display.toLowerCase().replace(/\s+/g, "-")});
    --font-body: var(--font-${t.fonts.body.toLowerCase().replace(/\s+/g, "-")});
  `;
}

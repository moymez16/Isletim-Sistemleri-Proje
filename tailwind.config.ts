import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          bg: 'var(--color-paper-bg)',
          stage: 'var(--color-stage-bg)',
          ink: 'var(--color-ink)',
          muted: 'var(--color-ink-muted)',
          border: 'var(--color-paper-border)',
        },
        editor: {
          bg: 'var(--color-editor-bg)',
          hint: 'var(--color-hint-bg)',
        },
        accent: {
          amber: 'var(--color-accent-amber)',
          danger: 'var(--color-danger)',
          success: 'var(--color-success)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        ledger: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-fixed-dim": "#bac7de",
        "tertiary": "#7b2600",
        "on-surface-variant": "#434654",
        "primary-fixed": "#dae2ff",
        "outline": "#737685",
        "surface-container-low": "#f3f4f5",
        "error-container": "#ffdad6",
        "primary-container": "#0052cc",
        "on-primary": "#ffffff",
        "surface-tint": "#0c56d0",
        "surface-bright": "#f8f9fa",
        "surface": "#f8f9fa",
        "inverse-on-surface": "#f0f1f2",
        "surface-container": "#edeeef",
        "on-tertiary": "#ffffff",
        "error": "#ba1a1a",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed-variant": "#812800",
        "inverse-primary": "#b2c5ff",
        "on-secondary-fixed": "#0f1c2d",
        "background": "#f8f9fa",
        "on-secondary-fixed-variant": "#3b485a",
        "surface-container-lowest": "#ffffff",
        "on-error": "#ffffff",
        "secondary-fixed": "#d6e3fb",
        "on-primary-fixed": "#001848",
        "surface-dim": "#d9dadb",
        "on-primary-container": "#c4d2ff",
        "on-error-container": "#93000a",
        "on-tertiary-container": "#ffc6b2",
        "outline-variant": "#c3c6d6",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",
        "primary": "#003d9b",
        "inverse-surface": "#2e3132",
        "tertiary-fixed-dim": "#ffb59b",
        "on-tertiary-fixed": "#380d00",
        "primary-fixed-dim": "#b2c5ff",
        "on-background": "#191c1d",
        "secondary-container": "#d6e3fb",
        "surface-variant": "#e1e3e4",
        "secondary": "#525f73",
        "tertiary-container": "#a33500",
        "on-surface": "#191c1d",
        "on-secondary-container": "#586579",
        "tertiary-fixed": "#ffdbcf",
        "on-primary-fixed-variant": "#0040a2"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}

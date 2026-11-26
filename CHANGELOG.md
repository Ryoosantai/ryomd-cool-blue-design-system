# RYOMD Cool Blue Design System — Changelog

## [v1.0] — 2026-11-26

**Status:** Frozen baseline for frontend implementation.

### Included
- Light and dark themes with a cool-blue primary palette; no purple brand accents.
- Semantic tokens for backgrounds, surfaces, text, primary actions, secondary/accent colors, semantic statuses, borders, focus, and component states.
- Mode-specific semantic aliases for light and dark themes.
- Accessible button, input, navigation, badge, card, and theme-toggle states, including focus-visible and reduced-motion support.
- Three chart series (--chart-1 through --chart-3).
- Separate frontend quick-reference and full accessibility audit documentation.
- Reproducible contrast calculations using a local Python script implementing the WCAG relative-luminance formula. This is not represented as a WebAIM audit.

### Decisions retained
- Dark --card-border remains decorative; it is not the sole boundary for an interactive control.
- Light --text-disabled remains a disabled-state token, not a normal text color.
- --primary-border-strong is for state indicators; --primary-border-subtle is less prominent against the active theme surface.
- Chart grid lines are decorative, not required component boundaries.
- The chart palette intentionally contains three series in v1.0.

### Verification notes
- Existing v1.0 audit values are retained as the release baseline.
- --chart-label contrast: light 6.08:1; dark 9.61:1.
- Chart-series contrast: light 6.20:1 / 5.47:1 / 5.02:1; dark 7.76:1 / 9.88:1 / 10.46:1.
- Focus-ring contrast on input-error backgrounds: light 5.88:1; dark 7.26:1.
- Supplemental calculations do not change frozen token values.

### Deferred to v1.1
- Formal audit rows for chart-series contrast and focus-ring contrast on error inputs.
- Selection, skeleton, tooltip, elevation, scrollbar, and additional chart-series tokens as needed.

### Change ownership
- Owner: RYOMD Frontend / Design System Maintainer.
- Changes should be submitted as repository issues or pull requests with use case, theme values, and contrast evidence.
- The project maintainer should identify the responsible individual or team in repository ownership documentation.

The v1.0 baseline is frozen. Future changes should be released as v1.1 or later.

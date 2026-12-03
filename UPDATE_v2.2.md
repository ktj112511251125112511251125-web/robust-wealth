# ROBUST WEALTH v2.2

## Changes
- IRP fixed deposits: optional duration in whole calendar months (1-600). Start date plus duration automatically sets maturity; the end-of-month rule clamps to the last valid day of the target month. Manual maturity date entry remains available and clears the automatic duration. Existing records and prior manually entered valuations remain intact.
- Sidebar navigation: switching between deposit, saving, DC, portfolio, favorites and comparison now explicitly scrolls to the relevant visible screen. Section jumps and view changes share one navigation handler; rapid successive clicks cancel pending navigation from the previous click. Internal portfolio section jumps are preserved.
- No changes to personal storage keys, V20 engine, RATEPICK repository, duplicate-position behavior, price API or v2.1 amount color scheme.

## Verification
- All 88 existing and updated Node tests passed.
- Local Chromium, mocked rate/signal data: desktop and mobile IRP duration, leap-year and shorter-month cases, manual override, invalid input, persistence, folding, and existing color band checks passed.
- Local Chromium, mocked delayed data response and 24 source-status records: repeated navigation from the bottom of pages, rapid switching, portfolio section jumps and refresh passed on desktop; category switching also passed on mobile.
- Production GitHub Pages deployment and actual remote data loading have not been tested in this release.

## Installation
Back up personal asset data first. Extract this ZIP and overwrite the existing repository files in robust-wealth, preserving the docs directory. Commit to main. No changes to Pages settings or other repositories are needed. After deployment, refresh with Ctrl+F5. Do not upload personal asset backup files to GitHub.

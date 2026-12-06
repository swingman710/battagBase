# Responsive use requirement — October 28, 2026

David confirmed that this website must be friendly on iPhone and iPad. Project managers and the QA/QC manager are the primary users of the desktop web version. Continue building one responsive web application on the existing Site.

Implemented: labeled expandable navigation below 1100 px; 44–48 px touch controls; 16 px form inputs; safe-area spacing and dynamic-height dialogs; phone equipment cards; stacked inspection controls and report fields; phone/tablet measurement cards with units; desktop tables and print layouts retained.

Validation: TypeScript check, browser inspection at 390 px (375 px content excluding scrollbar) and 820 px (805 px content), mobile report input and tablet report input, no document horizontal overflow on the checked measurement-report screens. Test entries remained unsaved in local preview. Production build passed before final touch-target refinement; packaging rebuilds the final source.

Review on actual iPhone/iPad Safari: portrait and landscape, onscreen keyboard, select/date pickers, opening a project QR code, completing inspection evidence, saving a draft, resuming, and report printing. Physical device and Safari behavior have not been tested in the available browser.

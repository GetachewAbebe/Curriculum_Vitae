#!/usr/bin/env bash
# Regenerates the social card and touch icon from assets/source/*.html.
# Run after changing the portrait, name or headline: npm run images
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
shot() { # <source html> <width> <height> <output png>
  "$CHROME" --headless --no-sandbox --disable-gpu --hide-scrollbars \
    --virtual-time-budget=10000 --window-size="$2,$3" \
    --screenshot="$PWD/$4" "file://$PWD/$1" 2>/dev/null
  test -s "$4"
}
shot assets/source/og-card.html 1200 630 public/og-image.png
shot assets/source/touch-icon.html 180 180 public/apple-touch-icon.png
echo "Rendered public/og-image.png and public/apple-touch-icon.png"

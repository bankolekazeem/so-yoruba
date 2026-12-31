#!/bin/sh
# needs: pip install playwright && playwright install chromium
cd "$(dirname "$0")" && for t in test_*.py; do echo "== $t"; python3 "$t" || exit 1; done

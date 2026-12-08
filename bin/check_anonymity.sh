#!/usr/bin/env bash
# Fails if site sources or the built site contain identifying strings.
# Rules here are generic (safe to commit). Private strings (operator, field, ...)
# go in $FOULING_DENYLIST (a file outside the repo, one extended regex per line).
set -u
cd "$(dirname "$0")/.."

targets=(_notes assets/apps assets/img/fouling)
[ -d _site ] && targets+=(_site/notes _site/assets/apps _site/assets/img/fouling)

patterns=(
  'HA-?9[12]0[12]'                       # unit codes (both spellings seen)
  '[0-9]{2}[A-Z]{2,3}-?[0-9]{3,4}[A-Z]?' # instrument tag shapes, e.g. 70XV155J
  '20[12][0-9]-[01][0-9]-[0-3][0-9]'     # ISO dates
  '[0-3]?[0-9][/.][01]?[0-9][/.]20[12][0-9]' # d/m/yyyy dates
)
if [ -n "${FOULING_DENYLIST:-}" ] && [ -f "$FOULING_DENYLIST" ]; then
  while IFS= read -r l; do [ -n "$l" ] && patterns+=("$l"); done < "$FOULING_DENYLIST"
else
  echo "note: FOULING_DENYLIST not set; private strings were NOT checked" >&2
fi

existing=(); for t in "${targets[@]}"; do [ -e "$t" ] && existing+=("$t"); done
[ ${#existing[@]} -eq 0 ] && { echo "nothing to check"; exit 0; }

fail=0
for p in "${patterns[@]}"; do
  # ignore the theme's ?v=<md5> asset cache-busting hashes, which can match tag shapes by chance
  if grep -rIniE -e "$p" "${existing[@]}" | grep -vE '\?v=[0-9a-f]{32}' ; then fail=1; fi
done
# binary/metadata: strings inside images and pdfs
for p in "${patterns[@]}"; do
  if find "${existing[@]}" -type f \( -name '*.png' -o -name '*.pdf' -o -name '*.jpg' \) -print0 \
     | xargs -0 -r strings -a 2>/dev/null | grep -qiE -e "$p"; then
    echo "binary match for /$p/"; fail=1
  fi
done
[ $fail -eq 0 ] && echo "anonymity check passed" || { echo "ANONYMITY CHECK FAILED"; exit 1; }

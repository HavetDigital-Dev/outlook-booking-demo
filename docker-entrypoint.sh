#!/bin/sh
set -eu

CALENDLY_URL="${CALENDLY_URL:-}"

# Escape characters that break JS string literals.
escaped=$(printf '%s' "$CALENDLY_URL" | sed 's/\\/\\\\/g; s/"/\\"/g')

sed "s|__CALENDLY_URL__|${escaped}|g" /usr/share/nginx/html/config.js.template \
  > /usr/share/nginx/html/config.js

exec nginx -g 'daemon off;'

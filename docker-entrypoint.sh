#!/bin/sh
set -eu

CALENDLY_URL="${CALENDLY_URL:-}"
SITE_NAME="${SITE_NAME:-Plateforme RDV}"

escape_js() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

escaped_url=$(escape_js "$CALENDLY_URL")
escaped_name=$(escape_js "$SITE_NAME")

sed \
  -e "s|__CALENDLY_URL__|${escaped_url}|g" \
  -e "s|__SITE_NAME__|${escaped_name}|g" \
  /usr/share/nginx/html/config.js.template \
  > /usr/share/nginx/html/config.js

exec nginx -g 'daemon off;'
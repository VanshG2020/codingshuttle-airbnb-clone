#!/usr/bin/env bash
set -euo pipefail
: "${JWT_SECRET:?Set JWT_SECRET to a random value of at least 32 bytes}"
if [ ${#JWT_SECRET} -lt 32 ]; then echo 'JWT_SECRET must be at least 32 characters' >&2; exit 1; fi
# Render supplies an internal PostgreSQL connection URL. Read its host/port only;
# username and password arrive through separate secret references.
if [ -z "${PGHOST:-}" ] && [ -n "${DATABASE_URL:-}" ]; then
    db_authority="${DATABASE_URL##*@}"
    db_authority="${db_authority%%/*}"
    export PGHOST="${db_authority%%:*}"
    if [[ "$db_authority" == *:* ]]; then
        export PGPORT="${db_authority##*:}"
    else
        export PGPORT=5432
    fi
fi
: "${PGHOST:?Set PGHOST to the PostgreSQL service hostname}"
: "${PGPASSWORD:?Set PGPASSWORD to the PostgreSQL service password reference}"
export FRONTEND_URL="${FRONTEND_URL:-${RENDER_EXTERNAL_URL:-https://${RAILWAY_PUBLIC_DOMAIN:-localhost}}}"
export PORT BACKEND_PORT
# Substitute only our variables; leave nginx's own $variables intact.
envsubst '${PORT} ${BACKEND_PORT}' < /app/nginx.conf.template > /etc/nginx/conf.d/app.conf
java -jar /app/backend.jar &
backend_pid=$!
nginx -g 'daemon off;' &
nginx_pid=$!
trap 'kill "$backend_pid" "$nginx_pid" 2>/dev/null || true' EXIT
trap 'exit 143' TERM INT
wait -n "$backend_pid" "$nginx_pid"

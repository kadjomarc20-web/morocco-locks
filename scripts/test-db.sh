#!/usr/bin/env bash
# Teste la migration et les règles d'accès (RLS) sur un PostgreSQL local jetable.
# Prérequis : PostgreSQL 15+ installé (initdb, pg_ctl, psql dans le PATH ou /usr/lib/postgresql/*/bin).
# Usage : npm run test:db
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PG_BIN="$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1 || true)"
export PATH="${PG_BIN:+$PG_BIN:}$PATH"

TMP="$(mktemp -d)"
PORT=55432
cleanup() { pg_ctl -D "$TMP/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$TMP"; }
trap cleanup EXIT

# initdb refuse de tourner en root : on utilise l'utilisateur postgres si besoin
RUN=()
if [ "$(id -u)" = "0" ]; then chown -R postgres "$TMP"; RUN=(runuser -u postgres --); fi

"${RUN[@]}" initdb -D "$TMP/data" -U postgres --auth=trust >/dev/null
"${RUN[@]}" pg_ctl -D "$TMP/data" -o "-p $PORT -k $TMP -c listen_addresses=''" -w start >/dev/null

PSQL=("${RUN[@]}" psql -h "$TMP" -p "$PORT" -U postgres -d postgres -v ON_ERROR_STOP=1 -q)
"${PSQL[@]}" -f "$ROOT/supabase/tests/stub-supabase.sql"
for migration in "$ROOT"/supabase/migrations/*.sql; do "${PSQL[@]}" -f "$migration"; done
"${PSQL[@]}" -f "$ROOT/supabase/seed.sql"
"${PSQL[@]}" -t -f "$ROOT/supabase/tests/rls.test.sql"

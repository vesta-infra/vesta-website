#!/bin/sh
# Refresh the hosted installer from the platform repo.
#
# public/install.sh is served at https://getvesta.sh/install.sh, which is the command the
# marketing pages tell people to run. A stale copy there installs a stale Vesta, and the
# only symptom is someone else's install behaving oddly -- so re-run this whenever
# install-vesta.sh changes.
set -eu
SRC="${1:-../vesta-kubernetes/install-vesta.sh}"
[ -f "$SRC" ] || { echo "not found: $SRC" >&2; exit 1; }

# Written to a temporary file first: a failure half way must not leave an empty installer.
TMP="$(mktemp)"
trap 'rm -f "$TMP"' EXIT
sed -e 's#https://raw.githubusercontent.com/vesta-infra/vesta-kubernetes/develop/install-vesta.sh#https://getvesta.sh/install.sh#' \
    -e 's#^\# This is the platform installer. For the Vesta CLI, see install.sh alongside it.$#\# This is the platform installer. For the Vesta CLI, see\
\# https://raw.githubusercontent.com/vesta-infra/vesta-kubernetes/develop/install.sh#' "$SRC" > "$TMP"
[ -s "$TMP" ]
sh -n "$TMP"
cat "$TMP" > public/install.sh
chmod +x public/install.sh
echo "public/install.sh updated from $SRC"

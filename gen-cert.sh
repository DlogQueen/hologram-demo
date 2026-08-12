#!/usr/bin/env bash
# generate self-signed cert for local HTTPS development
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
CERT="$DIR/cert.pem"
KEY="$DIR/key.pem"
if [ -f "$CERT" ] && [ -f "$KEY" ]; then
  echo "Cert already exists. Delete them to regenerate."
  exit 0
fi
openssl req -x509 -newkey rsa:2048 -nodes \
  -keyout "$KEY" -out "$CERT" \
  -days 365 \
  -subj "/CN=$(hostname)/O=SolveEtCoagula"
echo "Created $CERT and $KEY"
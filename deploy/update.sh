#!/usr/bin/env bash
# Atualiza o portfólio na VPS com o que está no GitHub.
#   bash deploy/update.sh
# Site estático: não precisa recarregar o Nginx.
set -euo pipefail
cd "$(dirname "$0")/.."
git pull --ff-only
chmod -R o+rX .
echo "✓ Atualizado: $(git log -1 --format='%h %s')"

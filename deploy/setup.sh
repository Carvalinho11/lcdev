#!/usr/bin/env bash
# Instalação única do portfólio na VPS (rodar como root ou com sudo).
#
#   sudo bash deploy/setup.sh lc.vertexpds.com.br voce@email.com
#
# Não mexe na configuração do vertexpds: cria um site Nginx separado.
set -euo pipefail

DOMAIN="${1:?Informe o domínio. Ex.: lc.vertexpds.com.br}"
EMAIL="${2:?Informe um e-mail para o Let's Encrypt}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SITE="/etc/nginx/sites-available/lcdev"

echo "→ Site:  $DOMAIN"
echo "→ Pasta: $ROOT"

# 1. O domínio já aponta para esta VPS?
SERVER_IP="$(curl -4 -s https://ifconfig.me || true)"
DNS_IP="$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)"
if [ -n "$SERVER_IP" ] && [ "$DNS_IP" != "$SERVER_IP" ]; then
  echo "⚠ $DOMAIN resolve para '${DNS_IP:-nada}', mas esta VPS é $SERVER_IP."
  echo "  Crie um registro A '$DOMAIN → $SERVER_IP' no DNS e rode de novo."
  exit 1
fi

# 2. Permissão de leitura para o Nginx
chmod -R o+rX "$ROOT"

# 3. Bloco Nginx
sed -e "s|__DOMAIN__|$DOMAIN|g" -e "s|__ROOT__|$ROOT|g" "$ROOT/deploy/nginx.conf" > "$SITE"
ln -sf "$SITE" /etc/nginx/sites-enabled/lcdev
nginx -t
systemctl reload nginx
echo "✓ Nginx configurado"

# 4. HTTPS (certificado só deste subdomínio; não toca nos certificados do vertexpds)
certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos -m "$EMAIL" --redirect
echo "✓ Pronto: https://$DOMAIN"

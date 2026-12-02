#!/usr/bin/env bash
# Instalacao unica do portfolio na VPS (rodar como root ou com sudo).
#
#   sudo bash deploy/setup.sh lc.vertexpds.com.br voce@email.com
#
# Nao mexe na configuracao do vertexpds: cria um site Nginx separado.
set -eo pipefail

DOMAIN="${1:-}"
EMAIL="${2:-}"
if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
  echo "Uso: sudo bash deploy/setup.sh <dominio> <email>"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SITE="/etc/nginx/sites-available/lcdev"

echo "-> Site:  ${DOMAIN}"
echo "-> Pasta: ${ROOT}"

# 1. O dominio ja aponta para esta VPS?
SERVER_IP="$(curl -4 -s --max-time 10 https://ifconfig.me 2>/dev/null || true)"
DNS_IP="$(getent ahostsv4 "${DOMAIN}" 2>/dev/null | awk 'NR==1{print $1}' || true)"
echo "-> IP desta VPS:      ${SERVER_IP:-desconhecido}"
echo "-> ${DOMAIN} aponta: ${DNS_IP:-nada}"

if [ -z "${DNS_IP}" ]; then
  echo "ERRO: ${DOMAIN} ainda nao resolve. Crie um registro A '${DOMAIN} -> ${SERVER_IP:-IP da VPS}' e rode de novo."
  exit 1
fi
if [ -n "${SERVER_IP}" ] && [ "${DNS_IP}" != "${SERVER_IP}" ]; then
  echo "AVISO: ${DOMAIN} aponta para ${DNS_IP}, diferente de ${SERVER_IP}."
  echo "       Se usa proxy (ex.: Cloudflare laranja) pode ser normal. Senao, corrija o registro A."
  read -r -p "Continuar mesmo assim? [s/N] " RESP
  case "${RESP}" in s|S) ;; *) exit 1 ;; esac
fi

# 2. Permissao de leitura para o Nginx
chmod -R o+rX "${ROOT}"

# 3. Bloco Nginx
sed -e "s|__DOMAIN__|${DOMAIN}|g" -e "s|__ROOT__|${ROOT}|g" "${ROOT}/deploy/nginx.conf" > "${SITE}"
ln -sf "${SITE}" /etc/nginx/sites-enabled/lcdev
nginx -t
systemctl reload nginx
echo "OK: Nginx configurado"

# 4. HTTPS (certificado so deste subdominio; nao toca nos certificados do vertexpds)
if ! command -v certbot >/dev/null 2>&1; then
  echo "certbot nao encontrado. Instale com: apt install -y certbot python3-certbot-nginx"
  exit 1
fi
certbot --nginx -d "${DOMAIN}" --non-interactive --agree-tos -m "${EMAIL}" --redirect
echo "OK: https://${DOMAIN}"

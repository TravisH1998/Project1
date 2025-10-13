#!/usr/bin/env bash
set -euo pipefail

if ! command -v stripe >/dev/null 2>&1; then
  echo "Stripe CLI not found. Install from https://stripe.com/docs/stripe-cli" >&2
  exit 1
fi

: "${STRIPE_WEBHOOK_SECRET:=}"
BACKEND_URL="${BACKEND_URL:-http://localhost:5000}"
ENDPOINT="${ENDPOINT:-/api/subscription/webhook}"
LISTEN_ADDR="${LISTEN_ADDR:-127.0.0.1}"

if [[ -z "${STRIPE_WEBHOOK_SECRET}" ]]; then
  echo "Warning: STRIPE_WEBHOOK_SECRET is not set. Signature verification will fail unless backend skips it."
fi

echo "Forwarding Stripe events to ${BACKEND_URL}${ENDPOINT}"
echo "Press Ctrl+C to stop."

# Listen to relevant events and forward
stripe listen --forward-to "${BACKEND_URL}${ENDPOINT}" --events \
  payment_intent.succeeded,invoice.paid,customer.subscription.created,customer.subscription.updated,customer.subscription.deleted

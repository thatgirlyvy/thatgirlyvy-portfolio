#!/usr/bin/env bash
# Builds the site and publishes it to AWS Amplify Hosting.
# Usage: npm run deploy
# Needs the AWS CLI signed in to the account that owns the Amplify app.
set -euo pipefail

APP_ID="d2pp5w493qc46i"
BRANCH="main"
REGION="us-east-1"
SITE_URL="https://${BRANCH}.${APP_ID}.amplifyapp.com"

cd "$(dirname "$0")/.."

echo "› Building…"
rm -rf dist
npm run build --silent

echo "› Zipping dist/…"
ZIP="$(mktemp -t portfolio-deploy).zip"
(cd dist && zip -qr "$ZIP" .)

echo "› Creating deployment…"
read -r JOB_ID UPLOAD_URL < <(aws amplify create-deployment \
  --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" \
  --query '[jobId, zipUploadUrl]' --output text)

echo "› Uploading…"
curl -sf -X PUT -H "Content-Type: application/zip" --upload-file "$ZIP" "$UPLOAD_URL"
rm -f "$ZIP"

aws amplify start-deployment --region "$REGION" --app-id "$APP_ID" \
  --branch-name "$BRANCH" --job-id "$JOB_ID" > /dev/null

echo "› Deploying (job $JOB_ID)…"
while true; do
  STATUS=$(aws amplify get-job --region "$REGION" --app-id "$APP_ID" \
    --branch-name "$BRANCH" --job-id "$JOB_ID" --query 'job.summary.status' --output text)
  case "$STATUS" in
    SUCCEED) echo "✓ Live at $SITE_URL"; break ;;
    FAILED|CANCELLED) echo "✗ Deployment $STATUS. See the Amplify console for details." >&2; exit 1 ;;
    *) sleep 3 ;;
  esac
done

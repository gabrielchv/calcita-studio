#!/usr/bin/env bash
# Build and deploy one of the apps to Cloud Run.
#
#   PROJECT=thais-calcita ./scripts/deploy.sh v1
#   PROJECT=thais-calcita ./scripts/deploy.sh v2
#
# Requires: gcloud authenticated, billing enabled on the project, and the
# run / cloudbuild / artifactregistry APIs enabled.
set -euo pipefail

APP="${1:-v1}"
PROJECT="${PROJECT:?set PROJECT, e.g. PROJECT=thais-calcita ./scripts/deploy.sh $APP}"
REGION="${REGION:-southamerica-east1}"
SERVICE="${SERVICE:-calcita-$APP}"
TAG="${TAG:-latest}"
IMAGE="$REGION-docker.pkg.dev/$PROJECT/calcita/$APP:$TAG"

echo "→ ensuring Artifact Registry repository"
if ! gcloud artifacts repositories describe calcita \
    --project "$PROJECT" --location "$REGION" >/dev/null 2>&1; then
  gcloud artifacts repositories create calcita \
    --project "$PROJECT" --location "$REGION" \
    --repository-format=docker --description="Calcita Studio images"
fi

echo "→ building $APP with Cloud Build"
gcloud builds submit \
  --project "$PROJECT" --region "$REGION" \
  --config cloudbuild.yaml \
  --substitutions="_APP=$APP,_IMAGE=$IMAGE" .

echo "→ deploying $SERVICE"
gcloud run deploy "$SERVICE" \
  --project "$PROJECT" --region "$REGION" \
  --image "$IMAGE" \
  --port 8080 --allow-unauthenticated \
  --memory 512Mi --cpu 1 --max-instances 4 \
  --set-env-vars NEXT_TELEMETRY_DISABLED=1

gcloud run services describe "$SERVICE" \
  --project "$PROJECT" --region "$REGION" \
  --format 'value(status.url)'

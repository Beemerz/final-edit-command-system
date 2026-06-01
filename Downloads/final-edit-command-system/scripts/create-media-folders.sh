#!/usr/bin/env bash
set -euo pipefail
ROOT="${1:-./SoftHands_Media}"
mkdir -p "$ROOT/01_Inbox" "$ROOT/02_Shoots" "$ROOT/03_Approved_Media" "$ROOT/04_Edited_Exports" "$ROOT/05_Deployment_Packages" "$ROOT/06_Archive" "$ROOT/07_Templates/evidence-cards" "$ROOT/07_Templates/fake-reviews" "$ROOT/07_Templates/business-cards" "$ROOT/08_Logs/deploy" "$ROOT/08_Logs/approvals" "$ROOT/08_Logs/agent-decisions"
echo "Created Soft Hands media folders at $ROOT"

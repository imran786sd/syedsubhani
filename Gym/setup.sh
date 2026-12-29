#!/usr/bin/env bash
# Gym — one-command Firebase rules setup (macOS/Linux)
# Deploys firestore.rules to YOUR Firebase project.
set -e
cd "$(dirname "$0")"

echo "=== Gym setup ==="
echo "This deploys the security rules (firestore.rules) to your"
echo "Firebase project so each gym owner can access only their own data."
echo

if ! command -v firebase >/dev/null 2>&1; then
  echo "Firebase CLI not found. Installing (needs Node.js)..."
  npm install -g firebase-tools
fi

echo "Logging in to Firebase (browser will open)..."
firebase login

read -r -p "Enter your Firebase project ID: " PROJECT_ID
if [ -z "$PROJECT_ID" ]; then
  echo "No project ID entered. Aborting."
  exit 1
fi

echo "Deploying Firestore rules to $PROJECT_ID ..."
firebase deploy --only firestore:rules --project "$PROJECT_ID"

echo
echo "Done! Rules are live: gym owners can access only their own gym data."
echo "Next: put your web config in config.js AND firebase-init.js"
echo "(see config.example.js), then host this folder anywhere static."
echo "See SETUP.md."

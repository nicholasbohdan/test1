#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
echo "Pushing Pixel Wedding Invite to GitHub..."
git push -u origin main
echo "Push completed: https://github.com/nicholasbohdan/test1"

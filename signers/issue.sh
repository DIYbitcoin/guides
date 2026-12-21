#!/usr/bin/env bash
# Opens the "Board list needs a look" issue from the output of
# check.mjs --plain, unless the newest such issue already holds the same
# differences. Run by .github/workflows/boards-check.yml.
#   bash signers/issue.sh found.txt        needs GH_TOKEN and REPO
#   DRY=1 bash signers/issue.sh found.txt  prints the issue, opens nothing
set -eu
title='Board list needs a look'
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# Names come from other projects' files, so they go in a code block, where
# nothing in them can tag a person or link an issue.
tr -d '`' < "$1" | cut -c1-200 | head -200 > "$tmp/diff.txt"
sum=$(command -v sha256sum || echo "shasum -a 256")
mark="boards-check $($sum < "$tmp/diff.txt" | cut -c1-16)"
last=$(gh api "repos/$REPO/issues?state=all&per_page=100" --jq \
  "[.[] | select(.pull_request | not) | select(.user.login == \"github-actions[bot]\") | select(.title == \"$title\")][0].body // \"\"")
case "$last" in
  *"$mark"*) echo 'Same differences as the last issue, nothing opened.'; exit 0;;
esac
{
  echo 'The monthly check found that `signers/boards.json` no longer matches what these projects publish.'
  echo
  echo '```'
  cat "$tmp/diff.txt"
  echo '```'
  echo
  echo 'To update the list, edit `signers/boards.json`, set its date, and run `node signers/check.mjs` until it prints nothing.'
  echo
  echo "<!-- $mark -->"
} > "$tmp/body.md"
if [ "${DRY:-}" = 1 ]; then cat "$tmp/body.md"; exit 0; fi
gh issue create --repo "$REPO" --title "$title" --body-file "$tmp/body.md"

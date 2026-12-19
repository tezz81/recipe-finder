#!/usr/bin/env bash
# Adds the GitHub safety settings that a copy of the starter doesn't include.
# It only adds what is missing. It never changes a branch rule or approval that already exists.
# Usage: scripts/protect.sh owner/repository
set -euo pipefail
repo="${1:?Say which repository, such as: scripts/protect.sh owner/repository}"
owner_id=$(gh api "repos/$repo" --jq .owner.id)

gh api -X PATCH "repos/$repo" --silent -F allow_squash_merge=true -F allow_merge_commit=false \
  -F allow_rebase_merge=false -F delete_branch_on_merge=true \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
echo "Set: one tidy commit per merge"

if gh api "repos/$repo/rulesets" --jq '.[].name' | grep -qx "Protect main"; then
  echo "Kept: the existing rule for main"
else
  # 15368 is GitHub Actions, so nothing else can report a passing "check".
  gh api -X POST "repos/$repo/rulesets" --silent --input - <<'JSON'
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "bypass_actors": [],
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [{ "context": "check", "integration_id": 15368 }]
      }
    }
  ]
}
JSON
  echo "Added: changes to main need a pull request with a green check"
fi

environments=$(gh api "repos/$repo/environments" --jq '.environments[].name')
if grep -qx production <<<"$environments"; then
  echo "Kept: the existing production approval"
else
  gh api -X PUT "repos/$repo/environments/production" --silent --input - <<JSON
{
  "can_admins_bypass": false,
  "reviewers": [{ "type": "User", "id": $owner_id }],
  "deployment_branch_policy": { "protected_branches": false, "custom_branch_policies": true }
}
JSON
  gh api -X POST "repos/$repo/environments/production/deployment-branch-policies" --silent -f name=main
  echo "Added: releases wait for the owner's approval"
fi

gh api -X PUT "repos/$repo/vulnerability-alerts" --silent
gh api -X PUT "repos/$repo/automated-security-fixes" --silent
gh api -X PATCH "repos/$repo/code-scanning/default-setup" --silent -f state=configured
echo "Set: security alerts, fixes and code scanning"

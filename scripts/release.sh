#!/usr/bin/env bash
#
#  Tag a release of jaklabs.io — at most weekly, and never one that is not live.
#
#  WHY THIS IS NOT A LINE IN A DEPLOY SCRIPT
#
#  There is no deploy script. Amplify builds `main` on push, so a commit here
#  PUBLISHES and the publish happens minutes after, somewhere else. Tagging at
#  commit time would therefore tag an intention: the build can still fail, and a
#  red build leaves the tag claiming a release that nobody can load.
#
#  So this asks Amplify what it last built successfully and refuses to tag
#  anything else. The tag means "this is what jaklabs.io is serving", which is
#  the only claim a release tag on an auto-deployed site can honestly make.
#
#  FIVE REFUSALS, each because the tag would otherwise be false or inflated:
#
#    build not live      Amplify's newest SUCCEED job on main is not HEAD. Either
#                        the build has not finished, or it failed, or this
#                        checkout is not what was pushed.
#    dirty tree          HEAD is not what is in the repo, let alone on the site.
#    HEAD already tagged A second release tag on one commit invents a release.
#                        aura-rank counts tags, so there is a standing incentive
#                        to stack them; this is the line that says no.
#    less than a week    "At most weekly." A tag per push is not release history,
#                        it is a commit log with extra steps. ⚠️ THIS IS THE ONLY
#                        ONE --now OVERRIDES, because it is the only one that is
#                        a preference about rhythm rather than a claim about the
#                        world. The other four decide whether the tag would be
#                        TRUE, and no flag skips those.
#    nothing shipped     Every file changed since the last release is a document,
#                        a draft or a test. None of those change the site.
#
#  EXIT CODES
#    0  tagged and pushed
#    2  nothing to release yet — a normal, frequent, uninteresting outcome
#    3  REFUSED: it cannot tell the truth with a tag right now, and says why
#
#  Usage:  bash scripts/release.sh              # tag if a release is due
#          bash scripts/release.sh --dry-run    # say what it would do, touch nothing
#          bash scripts/release.sh --now        # release early, cadence rule only
#          bash scripts/release.sh --dry-run --now
#          bash scripts/release.sh --self-test
#
#  --now exists because JD asked for v0.4.0 the same day v0.3.0 went out
#  (2026-12-18) and the honest answer was that only the cadence rule objected.
#  It was tagged by hand that time; doing it by hand is what this flag removes,
#  because a hand-rolled `git tag` skips the liveness check as well, and that one
#  matters.
#
set -euo pipefail

APP_ID="d2g3om101yl18r"       # jaklabs-website
BRANCH="main"
MIN_DAYS=7

# Paths whose change does NOT alter what a visitor sees. Everything else counts.
# Stated as an exclusion rather than an allowlist on purpose: an allowlist that
# drifts out of date makes this script quietly stop releasing, and a release
# script that never releases looks exactly like a quiet month (fleet rule 5).
# It prints the files it judged on either way, so the judgment is reviewable.
#
# ⚠️ scripts/ WAS MISSING AND THIS SCRIPT CAUGHT ITSELF ON IT. Its own commit
# (3f14e1a, which only touched scripts/release.sh) was then offered as a release
# — "1 file(s) that actually ship changed" — and a release whose whole content
# is the release tool is a release that says nothing.
#
# ⚠️ AND THE OBVIOUS OBJECTION IS WRONG, which is why it is written down: the
# Amplify build DOES run scripts from here. amplify.yml calls check:og,
# check:images, check:pricing and check:cities after `npm run build`. But every
# one of those is a GUARD — it can change whether a deploy SUCCEEDS, never what
# the site serves when it does. A release tag claims "jaklabs.io is serving this
# commit", and a guard edit does not change that sentence. The content
# generators here (fetch-fonts.py, md-to-html.py) alter the site only through
# their OUTPUT, which lands in public/, src/ or the CMS — paths this list
# already counts.
#
# So this excludes the tooling and keeps counting everything the tooling writes.
NOT_SHIPPED='(^|/)[^/]*\.md$|^drafts/|^graphify-out/|^\.github/|^scripts/|(^|/)tests?/|\.test\.|\.spec\.'

MODE="run"
NOW=0
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run)   MODE="dry" ;;
    --self-test) MODE="selftest" ;;
    --now)       NOW=1 ;;
    *) echo "usage: release.sh [--dry-run] [--now] [--self-test]" >&2; exit 64 ;;
  esac
  shift
done

# Resolved LAZILY. Eagerly, `--self-test` died with "not a git repository"
# whenever a copy of this script was run from outside a checkout -- which is
# exactly where a copy of it gets tested.
REPO="${RELEASE_REPO:-}"

say()      { echo "    $*"; }
nothing()  { echo; echo "  nothing to release: $*"; exit 2; }
refused()  { echo; echo "  ⚠️  REFUSED — not tagging"; echo "      $*"; exit 3; }

# What Amplify last built successfully on main. A missing or unreadable answer is
# NOT "nothing is live" -- an unknown and a negative must not produce the same
# value (fleet rule 2), so it refuses rather than carrying on.
live_commit() {
  if [ -n "${RELEASE_LIVE_COMMIT_FOR_TESTS:-}" ]; then
    echo "  (using RELEASE_LIVE_COMMIT_FOR_TESTS — this is a test hook, not a deploy)" >&2
    echo "$RELEASE_LIVE_COMMIT_FOR_TESTS"
    return
  fi
  local out
  # stderr is deliberately NOT discarded: `2>/dev/null` here would turn a
  # rejected request into a clean "nothing is live", which is the exact shape
  # that made the T9 mirror watcher report success for 3.5 hours.
  out=$(aws amplify list-jobs --app-id "$APP_ID" --branch-name "$BRANCH" \
        --max-results 20 \
        --query 'jobSummaries[?status==`SUCCEED`].commitId' --output text) \
    || refused "could not ask Amplify what is live. Unknown is not the same as
      'nothing is deployed', so this stops here instead of guessing."
  # Job 191 carries the literal string "HEAD" as its commitId (a manually started
  # build). A 40-hex id is the only thing that identifies a commit.
  echo "$out" | tr '\t' '\n' | grep -E '^[0-9a-f]{40}$' | head -1
}

release() {
  local head live dirty existing last last_at age version changed shipped

  [ -n "$REPO" ] || REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && git rev-parse --show-toplevel)"
  cd "$REPO"
  head=$(git rev-parse HEAD)

  dirty=$(git status --porcelain --untracked-files=no)
  [ -z "$dirty" ] || refused "the working tree has uncommitted changes, so HEAD is not
      even what this repo holds:
$(echo "$dirty" | sed 's/^/        /')"

  live=$(live_commit)
  [ -n "$live" ] || refused "Amplify reports no successful build on $BRANCH at all.
      That is a fact about the site, not about this script — go and look."
  if [ "$live" != "$head" ]; then
    refused "jaklabs.io is serving ${live:0:12}, but HEAD here is ${head:0:12}.
      Either the build for HEAD has not finished (or failed), or this checkout is
      not what was pushed. A release tag on an unpublished commit is a lie about
      a live site."
  fi
  say "live on jaklabs.io: ${head:0:12} (Amplify's newest SUCCEED on $BRANCH)"

  existing=$(git tag --points-at HEAD | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | head -1 || true)
  [ -z "$existing" ] || nothing "$existing already points at this commit. Nothing new has
      shipped since, and a second tag on one commit is a release that never happened."

  last=$(git tag -l 'v*' | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | sort -V | tail -1)
  if [ -n "$last" ]; then
    last_at=$(git for-each-ref --format='%(creatordate:unix)' "refs/tags/$last")
    age=$(( ( $(date +%s) - last_at ) / 86400 ))
    say "last release: $last, $age day(s) ago"
    if [ "$age" -lt "$MIN_DAYS" ]; then
      # ⚠️ Announced, never silent. An override that leaves no trace in the
      # output is indistinguishable from the rule having passed, and then
      # nobody reading a release log can tell a weekly cadence from a daily one.
      [ "$NOW" = 1 ] || nothing "$last is only $age day(s) old and releases here are
      at most weekly. Next one is due in $(( MIN_DAYS - age )) day(s).
      Pass --now to release early anyway; it overrides the cadence and nothing else."
      say "⚠️  --now: releasing $age day(s) after $last, overriding the weekly rule"
      say "    Every other check still had to pass, and did."
    fi
    changed=$(git diff --name-only "$last..HEAD")
  else
    say "no release tag yet — this would be the first"
    changed=$(git diff --tree --name-only --root HEAD | tail -n +2)
  fi

  [ -n "$changed" ] || nothing "no files have changed since $last."
  shipped=$(echo "$changed" | grep -Ev "$NOT_SHIPPED" || true)
  if [ -z "$shipped" ]; then
    echo "    changed since $last, none of it shipped:"
    echo "$changed" | sed 's/^/        /'
    nothing "every change since $last is a document, a draft or a test. None of
      those alter what jaklabs.io serves, so there is no release to name."
  fi
  say "$(echo "$shipped" | wc -l | tr -d ' ') file(s) that actually ship changed since $last:"
  echo "$shipped" | head -12 | sed 's/^/        /'

  version="${RELEASE_TAG:-$(echo "${last:-v0.0.0}" | awk -F. '{printf "%s.%d.0", $1, $2+1}')}"
  git rev-parse -q --verify "refs/tags/$version" >/dev/null \
    && refused "$version already exists elsewhere. Set RELEASE_TAG=vX.Y.Z explicitly."

  if [ "$MODE" = "dry" ]; then
    echo; echo "  would tag $version at ${head:0:12} and push it (--dry-run: nothing done)"
    return 0
  fi

  git tag -a "$version" -m "Release $version

jaklabs.io is serving this commit — confirmed against Amplify app $APP_ID,
branch $BRANCH, before the tag was written." || refused "could not create $version."

  if ! git push origin "$version"; then
    git tag -d "$version" >/dev/null
    refused "could not push $version, so the local tag was deleted again. A tag
      only this machine can see is not release history, and leaving it behind
      would make the next run skip for ever. Fix the remote and re-run."
  fi
  echo; echo "  released $version"
}

# ---------------------------------------------------------------------------
#  --self-test: every refusal, against throwaway repos. No network, no Amplify,
#  nothing in this repo touched. Each case asserts what TAGS EXIST afterwards,
#  not just the exit code — an exit code is the easiest thing to be accidentally
#  right about.
# ---------------------------------------------------------------------------
if [ "$MODE" = "selftest" ]; then
  fails=0
  tmp=$(mktemp -d)
  trap '[ -n "${tmp:-}" ] && rm -rf -- "$tmp"' EXIT
  me="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/$(basename "${BASH_SOURCE[0]}")"

  ok()  { echo "    ok    $*"; }
  bad() { echo "    FAIL  $*"; fails=$((fails + 1)); }
  # `out=$(cmd)` is itself a command under errexit, so the plain form kills this
  # run at the first case that correctly refuses — and the refusals are the point.
  run() { set +e; out=$(RELEASE_REPO="$1" RELEASE_LIVE_COMMIT_FOR_TESTS="$2" \
                        bash "$me" ${3:-} 2>&1); rc=$?; set -e; }

  # A repo whose HEAD ships a real file, with a bare remote. `age_days` backdates
  # the previous release tag so the weekly rule can be exercised both ways.
  fixture() {
    local d="$tmp/$1" prev="${2:-}" age="${3:-0}" extra="${4:-src/app/page.tsx}"
    git init -q --bare "$d.git"
    git init -q "$d"; git -C "$d" config user.email t@t; git -C "$d" config user.name t
    git -C "$d" remote add origin "$d.git"
    mkdir -p "$d/src/app"; echo one > "$d/README.md"
    git -C "$d" add -A; git -C "$d" commit -qm first
    if [ -n "$prev" ]; then
      GIT_COMMITTER_DATE="$(date -r $(( $(date +%s) - age*86400 )) +%Y-%m-%dT%H:%M:%S)" \
        git -C "$d" tag -a "$prev" -m rel
      mkdir -p "$d/$(dirname "$extra")"; echo two > "$d/$extra"
      git -C "$d" add -A; git -C "$d" commit -qm second
    fi
    echo "$d"
  }
  head_of()  { git -C "$1" rev-parse HEAD; }
  tags_at()  { git -C "$1" tag --points-at HEAD | tr '\n' ' '; }

  echo "==> self-test"

  d=$(fixture a v0.3.0 30)
  run "$d" "$(head_of "$d")"
  [ $rc -eq 0 ] && [ "$(tags_at "$d")" = "v0.4.0 " ] \
    && git -C "$d" ls-remote --tags origin | grep -q 'refs/tags/v0.4.0' \
    && ok "a live, week-old, shipping change is tagged v0.4.0 and pushed" \
    || bad "happy path: rc=$rc tags='$(tags_at "$d")' — $out"

  # ⚠️ THE TAG JUST WRITTEN IS BACKDATED FIRST, and that is the whole point of
  # this case. Re-running immediately is refused by the WEEKLY rule, so it
  # passes just as happily with the already-tagged guard deleted — which is what
  # the first version of this test did, and a planted removal of that guard
  # survived it. Backdating leaves the stacking guard as the only thing that can
  # refuse, so the assertion is about the guard it names.
  git -C "$d" tag -d v0.4.0 >/dev/null
  GIT_COMMITTER_DATE="$(date -r $(( $(date +%s) - 30*86400 )) +%Y-%m-%dT%H:%M:%S)" \
    git -C "$d" tag -a v0.4.0 -m rel
  run "$d" "$(head_of "$d")"
  [ $rc -eq 2 ] && [ "$(tags_at "$d")" = "v0.4.0 " ] \
    && echo "$out" | grep -q "already points at this commit" \
    && ok "a commit that already carries a release tag gets no second one, even
          when the weekly rule would allow a release" \
    || bad "no stacking: rc=$rc tags='$(git -C "$d" tag -l | tr '\n' ' ')' — $out"

  d=$(fixture b v0.3.0 2)
  run "$d" "$(head_of "$d")"
  [ $rc -eq 2 ] && [ -z "$(tags_at "$d")" ] && echo "$out" | grep -q "at most weekly" \
    && ok "a release 2 days after the last one is refused as too soon" \
    || bad "weekly rule: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture c v0.3.0 30 docs/NOTES.md)
  run "$d" "$(head_of "$d")"
  [ $rc -eq 2 ] && [ -z "$(tags_at "$d")" ] && echo "$out" | grep -q "document, a draft or a test" \
    && ok "a docs-only week is not a release" \
    || bad "nothing shipped: rc=$rc tags='$(tags_at "$d")' — $out"

  # The case this script failed on itself: a commit whose only change is the
  # release tooling. --now is passed so the CADENCE rule cannot be what refuses,
  # leaving the shipped-files judgment as the only thing that can.
  d=$(fixture c2 v0.3.0 2 scripts/release.sh)
  run "$d" "$(head_of "$d")" "--now"
  [ $rc -eq 2 ] && [ -z "$(tags_at "$d")" ] \
    && echo "$out" | grep -q "document, a draft or a test" \
    && ok "a change to scripts/ alone is not a release, even with --now" \
    || bad "scripts-only: rc=$rc tags='$(tags_at "$d")' — $out"

  # ...and the pair, because excluding a directory is one typo away from
  # excluding everything under it that DOES ship.
  d=$(fixture c3 v0.3.0 2 public/images/og-image.png)
  run "$d" "$(head_of "$d")" "--now"
  [ $rc -eq 0 ] && [ "$(tags_at "$d")" = "v0.4.0 " ] \
    && ok "a change under public/ still is a release" \
    || bad "public/ still ships: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture d v0.3.0 30)
  run "$d" "0000000000000000000000000000000000000000"
  [ $rc -eq 3 ] && [ -z "$(tags_at "$d")" ] && echo "$out" | grep -q "is serving" \
    && ok "a HEAD that Amplify has not built is refused, not tagged" \
    || bad "not live: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture e v0.3.0 30)
  echo scratch > "$d/src/app/page.tsx"
  run "$d" "$(head_of "$d")"
  [ $rc -eq 3 ] && [ -z "$(tags_at "$d")" ] && echo "$out" | grep -q "uncommitted changes" \
    && ok "a dirty tree is refused" \
    || bad "dirty: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture f v0.3.0 30)
  run "$d" "$(head_of "$d")" --dry-run
  [ $rc -eq 0 ] && [ -z "$(tags_at "$d")" ] && echo "$out" | grep -q "would tag v0.4.0" \
    && ok "--dry-run names the tag it would write and writes nothing" \
    || bad "dry run: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture g v0.3.0 30)
  git -C "$d" remote set-url origin "$tmp/missing.git"
  run "$d" "$(head_of "$d")"
  [ $rc -eq 3 ] && [ -z "$(tags_at "$d")" ] \
    && ok "a failed push exits 3 and deletes the local tag, so the next run retries" \
    || bad "push fail: rc=$rc tags='$(tags_at "$d")' — $out"

  # ── --now: overrides the cadence rule, and NOTHING else ──────────────────
  #
  # ⚠️ THE FOUR REFUSAL CASES BELOW ARE THE POINT OF THIS FLAG'S TESTS, not the
  # one where it works. A flag that skipped every check would pass the first case
  # perfectly and would turn this whole script into `git tag`. Each one re-runs a
  # scenario already covered above, WITH --now, and asserts the answer did not
  # change.

  d=$(fixture h v0.3.0 2)
  run "$d" "$(head_of "$d")" "--now"
  [ $rc -eq 0 ] && [ "$(tags_at "$d")" = "v0.4.0 " ] \
    && echo "$out" | grep -q "overriding the weekly rule" \
    && ok "--now releases 2 days after the last one, and says that it did" \
    || bad "--now happy path: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture i v0.3.0 2)
  run "$d" "0000000000000000000000000000000000000000" "--now"
  [ $rc -eq 3 ] && [ -z "$(tags_at "$d")" ] \
    && ok "--now does NOT tag a commit Amplify has not built" \
    || bad "--now vs not-live: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture j v0.3.0 2)
  echo scratch > "$d/src/app/page.tsx"
  run "$d" "$(head_of "$d")" "--now"
  [ $rc -eq 3 ] && [ -z "$(tags_at "$d")" ] \
    && ok "--now does NOT tag a dirty tree" \
    || bad "--now vs dirty: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture k v0.3.0 2 docs/NOTES.md)
  run "$d" "$(head_of "$d")" "--now"
  [ $rc -eq 2 ] && [ -z "$(tags_at "$d")" ] \
    && ok "--now does NOT invent a release out of a docs-only change" \
    || bad "--now vs nothing shipped: rc=$rc tags='$(tags_at "$d")' — $out"

  d=$(fixture l v0.3.0 2)
  run "$d" "$(head_of "$d")" "--now"          # tags v0.4.0
  run "$d" "$(head_of "$d")" "--now"          # same commit again
  # ⚠️ THE MESSAGE IS ASSERTED, NOT JUST THE TAG COUNT. Re-running on an
  # unchanged commit is ALSO refused by the "no files have changed" branch
  # further down, so counting tags passes just as happily with the stacking
  # guard bypassed — a planted `[ "$NOW" = 1 ] ||` on that guard survived the
  # first version of this case. Naming the refusal is what distinguishes which
  # of the two actually fired.
  [ $rc -eq 2 ] && [ "$(git -C "$d" tag -l | wc -l | tr -d ' ')" = 2 ] \
    && echo "$out" | grep -q "already points at this commit" \
    && ok "--now does NOT stack a second tag on the same commit" \
    || bad "--now vs stacking: rc=$rc tags='$(git -C "$d" tag -l | tr '\n' ' ')' — $out"

  echo
  if [ "$fails" = 0 ]; then
    echo "  self-test passed: it releases, it refuses to stack, and it refuses to"
    echo "  call a commit live that Amplify has not built."
    exit 0
  fi
  echo "  self-test FAILED ($fails)" >&2
  exit 1
fi

release

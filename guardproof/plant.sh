#!/usr/bin/env bash
# Plant one British spelling into the sandbox copy, by name.
set -euo pipefail
case "$1" in
  enquiry-in-a-title)     printf "\nexport const PLANTED = 'An enquiry becomes a lead'\n" >> src/lib/business.ts ;;
  programme-in-jsx-text)  printf '\n            the transitional housing programme.\n' >> src/app/work/page.tsx ;;
  licence-in-llms-txt)    printf '\nA commercial licence is available.\n' >> public/llms.txt ;;
  judgement-capitalised)  printf "\nexport const P2 = 'Judgement is offered'\n" >> src/lib/business.ts ;;
  *) echo "plant: unknown plant $1" >&2; exit 2 ;;
esac

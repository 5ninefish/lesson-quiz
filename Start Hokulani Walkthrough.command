#!/bin/bash
# Local Spring 2027 staff walkthrough. Starts the server only when port 8765 is free.
cd "$(dirname "$0")" || exit 1
if ! lsof -nP -iTCP:8765 -sTCP:LISTEN >/dev/null 2>&1; then
  nohup python3 scripts/staff_walkthrough.py >>/tmp/hokulani-walkthrough.log 2>&1 &
  ready=0
  for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
    if curl -sf -o /dev/null "http://127.0.0.1:8765/lesson-quiz/index.html"; then
      ready=1
      break
    fi
    sleep 0.3
  done
  if [ "$ready" -ne 1 ]; then
    echo "The walkthrough server did not start. See /tmp/hokulani-walkthrough.log"
    exit 1
  fi
fi
open "http://127.0.0.1:8765/lesson-quiz/admin-v2/index.html"
open "http://127.0.0.1:8765/lesson-quiz/index.html"

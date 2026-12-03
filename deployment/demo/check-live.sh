#!/usr/bin/env bash
set -euo pipefail

curl --fail --silent --show-error --retry 6 --retry-delay 10 https://forge-saas-evnts.web.app/ -o /dev/null
curl --fail --silent --show-error --retry 6 --retry-delay 10 https://forge-saas-evnts.web.app/template/participant/events/event-1 -o /dev/null

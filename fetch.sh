#!/bin/bash
# Gets the QuickJS-ng this is made for into quickjs/, and puts our hooks in it (quickjs.patch).
set -euo pipefail
cd "$(dirname "$0")"
[[ -e quickjs ]] && { echo "quickjs/ is there already"; exit 1; }
git init -q quickjs; cd quickjs
git fetch -q --depth 1 https://github.com/quickjs-ng/quickjs 664effea99bd2d0dcb22e7359e10c724dedf10f3
git checkout -q FETCH_HEAD
[[ ! -s ../quickjs.patch ]] || git apply ../quickjs.patch

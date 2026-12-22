#!/bin/bash
# tests/all.sh [FROM TO]: everything there is to test at once, for a machine with room: the suites in three modes, random
# programs of the seeds FROM to TO, and the libraries (tests/real). Says what failed; what each printed is in build/tests/.
cd "$(dirname "$0")/.."; mkdir -p build/tests build/fuzz; rm -f build/tests/*.out build/tests/fuzz.txt build/tests/real.txt; bad=0
[ -x quickjs/build/qjs ] || { echo "there is no quickjs/build/qjs"; exit 1; }
THREADS=4 python3 tests/fuzz.py ${1:-0} ${2:-2000} quickjs/build/qjs > build/tests/fuzz.txt 2>&1 & fuzz=$!
THREADS=2 LIMIT=600 python3 tests/real/run.py > build/tests/real.txt 2>&1 & real=$!
for m in "better QJS_JIT_USES=0 QJS_JIT_BETTER=1 QJS_JIT_WAIT=1" "first QJS_JIT_USES=0 QJS_JIT_BETTER=1000000000" "usual QJS_JIT_USES=100"; do
  THREADS=${T:-5} tests/run.sh ${m%% *} "${m#* }" > build/tests/${m%% *}.out 2>&1 || { bad=1; echo "${m%% *} FAILED"; }
  cat build/tests/${m%% *}.out
done
wait $fuzz || { bad=1; echo "random programs FAILED"; }; tail -3 build/tests/fuzz.txt
wait $real || { bad=1; echo "libraries FAILED"; }; grep -c " ok$" build/tests/real.txt; grep -v " ok$" build/tests/real.txt
exit $bad

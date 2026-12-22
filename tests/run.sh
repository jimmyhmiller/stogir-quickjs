#!/bin/bash
# tests/run.sh: QuickJS-ng's own tests and test262, with functions compiled from their first use and as
# usual; what fails has to be what fails without the compiler. (test262's known
# failures are in quickjs/test262_errors.txt; a run writes only what is not as that says.) The rest of each run is in build/tests/.
cd "$(dirname "$0")/../quickjs"
out=../build/tests; mkdir -p $out
T="${THREADS:-4}"
modes=("none QJS_NO_JIT=1" "first QJS_JIT_USES=0 QJS_JIT_BETTER=1000000000" "better QJS_JIT_USES=0 QJS_JIT_BETTER=1 QJS_JIT_WAIT=1" "usual QJS_JIT_USES=100")
[ -n "$1" ] && modes=("none QJS_NO_JIT=1" "$1 $2")
# These write a file of the same name each, so one after the other.
for m in "${modes[@]}"; do
  set -- $m; name=$1; shift
  env "$@" build/run-test262 -c tests.conf > $out/own.$name 2>&1; echo "exit $?" >> $out/own.$name
done
for m in "${modes[@]}"; do
  set -- $m; name=$1; shift
  ( env "$@" build/run-test262 -t $T -m -c test262.conf -c test262-fast.conf -a > $out/262.$name 2>&1; echo "exit $?" >> $out/262.$name
    grep -a '^test262/.*:' $out/262.$name | sort > $out/262.$name.failed ) &
done; wait
bad=0
for m in "${modes[@]}"; do
  set -- $m; name=$1
  echo "$name: own $(grep -a Result $out/own.$name) $(tail -n 1 $out/own.$name); test262 $(grep -a Result $out/262.$name) $(tail -n 1 $out/262.$name)"
  cmp -s $out/262.none.failed $out/262.$name.failed || { diff $out/262.none.failed $out/262.$name.failed | head -${SHOW:-10}; bad=1; }
  grep -aq "Result: 0/" $out/own.$name && grep -q "^exit 0" $out/own.$name && grep -q "^exit 0" $out/262.$name || bad=1
done
exit $bad

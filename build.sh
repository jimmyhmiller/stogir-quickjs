#!/bin/sh
# Builds the compiler and QuickJS-ng with it: quickjs/build/qjs and run-test262. `build.sh js` only the second.
set -e
cd "$(dirname "$0")"
mkdir -p build
if [ "$1" != js ]; then
    coil build src/jit.coil --shared --release -o build/libstogirjs.dylib
    # So that it is found from wherever qjs is run.
    install_name_tool -id "$PWD/build/libstogirjs.dylib" build/libstogirjs.dylib
fi
[ -d quickjs/build ] || cmake -S quickjs -B quickjs/build -DCMAKE_BUILD_TYPE=Release -DQJS_JIT="$PWD/build/libstogirjs.dylib" > build/cmake.log
cmake --build quickjs/build -j6 --target qjs_exe run-test262 api-test > build/make.log 2>&1 || { tail -30 build/make.log; exit 1; }

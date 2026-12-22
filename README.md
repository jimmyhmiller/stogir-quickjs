# stogir-quickjs

A compiler for [QuickJS-ng](https://github.com/quickjs-ng/quickjs), on native-backend's reusable JIT layer
(`jit/` there, see its README). QuickJS's interpreter runs a function until it has been used some; then it
is compiled as it stands, and once it has been used enough it is compiled again, better, from what was seen.

    ./fetch.sh                   # QuickJS-ng at the commit this is made for, with our hooks (quickjs.patch)
    ./build.sh                   # the compiler, and quickjs/build/qjs with it
    quickjs/build/qjs program.js

The compiler is Coil. In QuickJS there are only the hooks, and `quickjs-jit.h`: a C function for each thing
compiled code asks of QuickJS, and a table of where its structures keep what.

- `src/quickjs.coil`, `src/opcodes.coil`: QuickJS's structures and bytecode. `opcodes.coil` is made by
  `tools/opcodes.py`.
- `src/functions.coil`: what is known of a function, and what was seen at each of its instructions.
- `src/build.coil`: what both kinds of code are made with.
- `src/first.coil`: first code. It keeps everything where the interpreter does, so either can go on from the other.
- `src/better.coil`: better code. Values are out of the frame, numbers without their kinds, small functions
  in place of calls, properties read by place, and no counting of references where someone else holds the value.
  Where something new turns up it writes down what the interpreter would have, and goes on in first code.
- `src/jit.coil`: what QuickJS calls, and calls between compiled functions.

What the compiler does not do (generators' `yield`, `with`, `eval` and the like) is left to the interpreter,
an instruction at a time.

## Tests

    tests/run.sh                                    # QuickJS-ng's own and test262, with and without the compiler
    tests/run.sh better "QJS_JIT_USES=0 QJS_JIT_BETTER=1 QJS_JIT_WAIT=1"
    python3 tests/fuzz.py 0 1000                    # random programs, five modes against no compiler

test262 needs its submodule: `(cd quickjs && git submodule update --init --depth 1)`. 64 of its tests fail
without the compiler too (`quickjs/test262_errors.txt`); with it the same ones have to. The random programs
must agree in output, errors, stack traces and in what is left in memory at the end. `tests/programs/` has
programs for what went wrong once or might.

For looking into it: `QJS_NO_JIT=1` (no compiler), `QJS_JIT_USES=n` (uses before first code),
`QJS_JIT_BETTER=n` (before better code), `QJS_JIT_WAIT=1` (make it while the program waits),
`QJS_JIT_SHOW=1` (write the CIR).

macOS on Apple Silicon is what it has been built and tested on.

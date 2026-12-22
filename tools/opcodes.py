# opcodes.py: src/opcodes.coil from quickjs/quickjs-opcode.h, whose numbers are the places in its list.
import re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
names=[m[1] for m in re.finditer(r'^DEF\(\s*(\w+)\s*,',open(R+'/quickjs/quickjs-opcode.h').read(),re.M)]
open(R+'/src/opcodes.coil','w').write(';;; Made by tools/opcodes.py from quickjs-opcode.h.\n(module js.opcodes)\n'+''.join(f'(const {n.upper().replace("_","-")} {i})\n' for i,n in enumerate(names))+f'(const COUNT {len(names)})\n')

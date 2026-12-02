#!/bin/sh
# Fails when a source file not on .ratchet-exceptions uses the global React namespace for types.
status=0
for f in $(git ls-files 'src/*.ts' 'src/*.tsx'); do
  grep -qxF "$f" .ratchet-exceptions && continue
  if grep -n 'React\.' "$f"; then echo "$f: import the type from 'react' instead of using React." >&2; status=1; fi
done
exit $status

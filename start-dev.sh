#!/bin/bash
export PATH=/home/sekoja/.local/share/fnm:$PATH
eval "$(fnm env)"
npx vite --host

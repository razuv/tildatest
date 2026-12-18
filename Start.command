#!/bin/zsh
cd "${0:A:h}" || exit 1
exec python3 -m http.server 8096 --bind 127.0.0.1 --directory docs

#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PID_FILE="$ROOT/run/pp.pid"

if [ ! -f "$PID_FILE" ]; then
	echo "ProteinPaint is not running (no PID file)."
	exit 0
fi

PID=$(cat "$PID_FILE")
if kill -0 "$PID" 2>/dev/null; then
	kill "$PID"
	i=0
	while kill -0 "$PID" 2>/dev/null && [ "$i" -lt 30 ]; do
		i=$((i + 1))
		sleep 1
	done
	if kill -0 "$PID" 2>/dev/null; then
		echo "ProteinPaint process $PID did not stop within 30s." >&2
		exit 1
	fi
fi

rm -f "$PID_FILE"
echo "ProteinPaint stopped."

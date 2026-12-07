#!/bin/bash
# RankForge backend startup script

echo "=== RankForge Backend Starting ==="
echo "Starting FastAPI server..."
# PORT is provided by Render automatically
exec uvicorn app.main:app --host 0.0.0.0 --port "${PORT:-8000}" --log-level info

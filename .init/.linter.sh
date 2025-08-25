#!/bin/bash
cd /home/kavia/workspace/code-generation/marketing-insights-dashboard-163407-163416/marketing_dashboard_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi


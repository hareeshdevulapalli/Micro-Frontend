#!/bin/bash

# Start All Micro Frontend Applications
# This script starts both the micro frontend and container applications

echo "🚀 Starting Micro Frontend Applications..."
echo ""

# Check if node_modules exist
if [ ! -d "micro-frontend-01/node_modules" ]; then
    echo "📦 Installing dependencies for micro-frontend-01..."
    cd micro-frontend-01
    npm install
    cd ..
fi

if [ ! -d "container-ui/node_modules" ]; then
    echo "📦 Installing dependencies for container-ui..."
    cd container-ui
    npm install
    cd ..
fi

echo ""
echo "🎯 Starting Micro Frontend 01 on port 4201..."
cd micro-frontend-01
npm start &
MFE_PID=$!

echo "🎯 Starting Container UI on port 4200..."
cd ../container-ui
npm start &
CONTAINER_PID=$!

echo ""
echo "✅ Applications started!"
echo ""
echo "📍 Micro Frontend 01: http://localhost:4201"
echo "📍 Container UI: http://localhost:4200"
echo ""
echo "Press Ctrl+C to stop all applications"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping applications..."
    kill $MFE_PID 2>/dev/null
    kill $CONTAINER_PID 2>/dev/null
    echo "✅ All applications stopped"
    exit 0
}

# Set trap to cleanup on script termination
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait


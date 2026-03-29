#!/bin/bash
echo "========================================"
echo "  DevCommunity - Setup Script (Mac/Linux)"
echo "========================================"
echo ""

echo "[1/4] Installing server dependencies..."
cd server && npm install
if [ $? -ne 0 ]; then echo "ERROR: Server install failed"; exit 1; fi
echo "✅ Server dependencies installed."
echo ""

echo "[2/4] Installing client dependencies..."
cd ../client && npm install
if [ $? -ne 0 ]; then echo "ERROR: Client install failed"; exit 1; fi
echo "✅ Client dependencies installed."
echo ""

echo "[3/4] Checking .env file..."
cd ..
if [ ! -f server/.env ]; then
  cp server/.env.example server/.env
  echo "✅ .env created from template."
else
  echo "✅ .env already exists."
fi
echo ""

echo "[4/4] Setup complete!"
echo ""
echo "========================================"
echo "  TO RUN THE APP:"
echo "  Terminal 1: cd server && npm run dev"
echo "  Terminal 2: cd client && npm start"
echo "  Then open:  http://localhost:3000"
echo "========================================"

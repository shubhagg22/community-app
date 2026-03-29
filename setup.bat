@echo off
echo ========================================
echo   DevCommunity - Setup Script (Windows)
echo ========================================
echo.

echo [1/4] Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (echo ERROR: Server install failed & pause & exit /b 1)
echo Server dependencies installed.
echo.

echo [2/4] Installing client dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (echo ERROR: Client install failed & pause & exit /b 1)
echo Client dependencies installed.
echo.

echo [3/4] Checking .env file...
cd ..
if not exist server\.env (
    copy server\.env.example server\.env
    echo .env created from template. Please fill in your credentials.
) else (
    echo .env already exists.
)
echo.

echo [4/4] Setup complete!
echo.
echo ========================================
echo   TO RUN THE APP:
echo   Terminal 1: cd server ^& npm run dev
echo   Terminal 2: cd client ^& npm start
echo   Then open: http://localhost:3000
echo ========================================
pause

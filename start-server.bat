@echo off
REM Simple Web Server Launcher for Windows

echo.
echo ============================================
echo  Jain Temple Website - Local Server
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    echo.
    pause
    exit /b 1
)

REM Get current directory
set "DIR=%~dp0"

REM Start the server
echo Starting web server at http://localhost:8000/
echo Press Ctrl+C to stop the server
echo.
echo Opening browser...

REM Change to website directory
cd /d "%DIR%"

REM Open browser
timeout /t 2 /nobreak >nul
start http://localhost:8000/

REM Start Python server
python -m http.server 8000

pause

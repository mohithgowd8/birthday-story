@echo off
setlocal
echo ========================================================
echo   Configuring Windows Firewall for Mobile Access
echo ========================================================
echo.

:: Test admin privileges
net session >nul 2>&1
if %errorLevel% NEQ 0 (
    echo Elevating Administrator privileges...
    powershell -Command "Start-Process cmd -ArgumentList '/k \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

echo Adding Windows Firewall rule for Port 5000...
netsh advfirewall firewall delete rule name="Vite Dev Server (Port 5000)" >nul 2>&1
netsh advfirewall firewall add rule name="Vite Dev Server (Port 5000)" dir=in action=allow protocol=TCP localport=5000 profile=any

echo.
echo ========================================================
echo [SUCCESS!] Port 5000 is now completely open on Wi-Fi!
echo.
echo You can now open this on any phone on your Wi-Fi:
echo    http://192.168.31.104:5000/
echo ========================================================
echo.
pause

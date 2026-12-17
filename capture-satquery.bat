@echo off
cd /d "%~dp0"
echo Capturing screenshots of the live SatQuery AI app with Microsoft Edge...
if not exist "public\projects\satquery" mkdir "public\projects\satquery"
set EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe
if not exist "%EDGE%" set EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe
set URL=https://chitravits-satquery-prototype.vercel.app/
"%EDGE%" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=12000 --window-size=1440,900 --screenshot="%~dp0public\projects\satquery\app-desktop.png" %URL%
"%EDGE%" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=12000 --window-size=1440,2400 --screenshot="%~dp0public\projects\satquery\app-desktop-tall.png" %URL%
"%EDGE%" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=12000 --force-device-scale-factor=2 --window-size=390,844 --screenshot="%~dp0public\projects\satquery\app-mobile.png" %URL%
echo DONE > "public\projects\satquery\capture-done.txt"
echo Done. This window will close.
timeout /t 3 >nul

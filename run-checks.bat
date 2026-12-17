@echo off
cd /d "%~dp0"
echo Installing packages and running checks. This window closes when done.
echo === npm install === > check-log.txt
call npm install >> check-log.txt 2>&1
echo INSTALL_EXIT=%ERRORLEVEL% >> check-log.txt
echo === lint === >> check-log.txt
call npm run lint >> check-log.txt 2>&1
echo LINT_EXIT=%ERRORLEVEL% >> check-log.txt
echo === typecheck === >> check-log.txt
call npm run typecheck >> check-log.txt 2>&1
echo TYPECHECK_EXIT=%ERRORLEVEL% >> check-log.txt
echo === build === >> check-log.txt
call npm run build >> check-log.txt 2>&1
echo BUILD_EXIT=%ERRORLEVEL% >> check-log.txt
echo ALL_DONE >> check-log.txt

@echo off
set BACKEND_URL=%1
if "%BACKEND_URL%"=="" set BACKEND_URL=http://localhost:8080
set DOC_FILE=scripts\api-doc.json
set CONFIG_FILE=scripts\config.js
set OUTPUT_DIR=src\controllers
echo ===== swagger2-doc-parser - React Native =====
echo [1/2] Fetching from %BACKEND_URL%...
call swagger2-doc-parser fetch "%BACKEND_URL%/api-json" -d "%DOC_FILE%"
echo [2/2] Generating to %OUTPUT_DIR%...
call swagger2-doc-parser gen -c "%CONFIG_FILE%" -o "%OUTPUT_DIR%" -d "%DOC_FILE%"
echo DONE
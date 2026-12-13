@echo off
echo Checking JavaScript files for syntax errors...
for %%f in (*.js) do (
    echo Checking %%f...
    node --check "%%f" 2>&1
    if errorlevel 1 (
        echo ERROR in %%f
    ) else (
        echo OK: %%f
    )
)
echo.
echo Done. Press any key to exit.
pause > nul

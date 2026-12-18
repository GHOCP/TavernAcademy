@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  python collector.py
) else (
  py -3 collector.py
)
if errorlevel 1 (
  echo Check that Python 3.9 or newer with Tk is installed.
  pause
)

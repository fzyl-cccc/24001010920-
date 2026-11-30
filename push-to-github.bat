@echo off
chcp 65001 >nul
echo ============================================
echo  Push project to GitHub
echo  Repo: https://github.com/fzyl-cccc/24001010920-
echo ============================================
echo.
echo [1/3] Setting remote...
cd /d "%~dp0"
git remote set-url origin https://github.com/fzyl-cccc/24001010920-.git
git config url."https://140.82.114.4/".insteadOf "https://github.com/"
echo [2/3] Current commits:
git log --oneline
echo.
echo [3/3] Pushing to main...
git push -u origin main
echo.
if %ERRORLEVEL%==0 (
  echo SUCCESS! Repository updated.
) else (
  echo.
  echo Push failed - GitHub requires authentication.
  echo Please create a Personal Access Token ^(PAT^) with repo scope:
  echo   GitHub -^> Settings -^> Developer settings -^> Personal access tokens -^> Tokens ^(classic^)
  echo Then run:
  echo   git remote set-url origin https://YOUR_TOKEN@github.com/fzyl-cccc/24001010920-.git
  echo   git push -u origin main
)
pause

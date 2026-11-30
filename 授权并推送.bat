@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo  授权并推送到 GitHub
echo  仓库: https://github.com/fzyl-cccc/24001010920-
echo ============================================
echo.
echo 请先按下面的步骤生成 Token（勾选 repo 权限）：
echo   GitHub 头像 -^> Settings -^> Developer settings
echo   -^> Personal access tokens -^> Tokens (classic)
echo   -^> Generate new token (classic) -^> 勾选 repo -^> Generate
echo.
echo 生成后复制 token，粘贴到下面（输入时不显示）：
echo.
set "TOKEN="
for /f "delims=" %%T in ('powershell -NoProfile -Command "$s=Read-Host 'Token' -AsSecureString; [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))"') do set "TOKEN=%%T"
if "%TOKEN%"=="" (
  echo 未输入 Token，已取消。
  pause
  exit /b
)
echo.
echo 正在推送...
git remote set-url origin https://%TOKEN%@github.com/fzyl-cccc/24001010920-.git
git push -u origin main
set RESULT=%ERRORLEVEL%
git remote set-url origin https://github.com/fzyl-cccc/24001010920-.git
echo.
if %RESULT%==0 (
  echo 推送成功！打开 https://github.com/fzyl-cccc/24001010920- 查看。
) else (
  echo 推送失败，请把上面的报错发给我。
)
echo.
pause

$ErrorActionPreference = "Continue"

$projects = @(
    "d:\Evaluation\MERN-Stack-Curriculum\module-2-backend\2.3-note-api-mongodb",
    "d:\Evaluation\MERN-Stack-Curriculum\module-3-frontend\3.1-react-basics",
    "d:\Evaluation\MERN-Stack-Curriculum\module-3-frontend\3.2-react-router-redux",
    "d:\Evaluation\MERN-Stack-Curriculum\module-4-mern-integration\server",
    "d:\Evaluation\MERN-Stack-Curriculum\module-4-mern-integration\client",
    "d:\Evaluation\MERN-Stack-Curriculum\module-5-debugging",
    "d:\Evaluation\MERN-Stack-Curriculum\module-6-advanced\6.1-redis-caching",
    "d:\Evaluation\MERN-Stack-Curriculum\module-6-advanced\6.2-redis-sessions",
    "d:\Evaluation\MERN-Stack-Curriculum\module-6-advanced\6.3-rabbitmq",
    "d:\Evaluation\MERN-Stack-Curriculum\module-6-advanced\6.4-websockets",
    "d:\Evaluation\MERN-Stack-Curriculum\good-to-know\webhooks",
    "d:\Evaluation\MERN-Stack-Curriculum\good-to-know\elk-stack\app",
    "d:\Evaluation\MERN-Stack-Curriculum\module-7-capstone\server",
    "d:\Evaluation\MERN-Stack-Curriculum\module-7-capstone\client"
)

foreach ($dir in $projects) {
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "Installing: $dir" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan

    if (Test-Path "$dir\package.json") {
        Push-Location $dir
        npm install 2>&1 | Out-String | Write-Host
        if ($LASTEXITCODE -ne 0) {
            Write-Host "FAILED: $dir" -ForegroundColor Red
        } else {
            Write-Host "SUCCESS: $dir" -ForegroundColor Green
        }
        Pop-Location
    } else {
        Write-Host "SKIPPED (no package.json): $dir" -ForegroundColor Yellow
    }
}

Write-Host "`n===== ALL DONE =====" -ForegroundColor Green

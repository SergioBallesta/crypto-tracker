# CRYP.TO Deploy Script (Windows PowerShell)
# Usage: .\deploy.ps1

$ErrorActionPreference = "Stop"
$RepoName = "crypto-tracker"
$GitHubUser = "SergioBallesta"

function Write-Step($num, $total, $msg) {
    Write-Host "[$num/$total] $msg" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "CRYP.TO - Deploy Script" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
$missing = @()
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { $missing += "git" }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { $missing += "Node.js + npm" }

if ($missing.Count -gt 0) {
    Write-Host "Faltan herramientas:" -ForegroundColor Red
    $missing | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
    exit 1
}

# Check .env
Write-Step 1 5 "Verificando .env..."
if (-not (Test-Path ".env")) {
    Write-Host "  No se encontro .env. Creando desde .env.example..." -ForegroundColor Yellow
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env"
    } else {
        "VITE_COINGECKO_API_KEY=" | Out-File -FilePath ".env" -Encoding utf8NoBOM
    }
    Write-Host "  IMPORTANTE: Edita .env y pon tu API key antes de hacer build" -ForegroundColor Yellow
} else {
    Write-Host "  .env encontrado" -ForegroundColor Green
}

# Install
Write-Step 2 5 "Instalando dependencias..."
npm install
if ($LASTEXITCODE -ne 0) { Write-Host "Error en npm install" -ForegroundColor Red; exit 1 }
Write-Host "  OK" -ForegroundColor Green

# Build
Write-Step 3 5 "Compilando..."
npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Error en build" -ForegroundColor Red; exit 1 }
Write-Host "  OK" -ForegroundColor Green

# Git init
Write-Step 4 5 "Configurando git..."
if (-not (Test-Path ".git")) {
    git init
    git branch -M main
    Write-Host "  Git inicializado" -ForegroundColor Green
} else {
    Write-Host "  Ya inicializado" -ForegroundColor Green
}

# Set remote
$remoteUrl = git remote get-url origin 2>$null
if (-not $remoteUrl) {
    git remote add origin "https://github.com/$GitHubUser/$RepoName.git"
    Write-Host "  Remote configurado" -ForegroundColor Green
} else {
    Write-Host "  Remote ya existe: $remoteUrl" -ForegroundColor Green
}

# Commit and push
Write-Step 5 5 "Subiendo a GitHub..."
git add -A
git commit -m "Initial commit - CRYP.TO crypto tracker" 2>$null
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "  Intentando force push..." -ForegroundColor Yellow
    git push -u origin main --force
}
Write-Host "  Codigo subido" -ForegroundColor Green

# Done
Write-Host ""
Write-Host "Listo! Tu repo esta en:" -ForegroundColor Green
Write-Host "  https://github.com/$GitHubUser/$RepoName" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para deploy en Netlify o Vercel:"
Write-Host "  1. Ve a app.netlify.com o vercel.com/new"
Write-Host "  2. Importa el repo crypto-tracker"
Write-Host "  3. En Environment Variables pon: VITE_COINGECKO_API_KEY = tu_key"
Write-Host "  4. Click Deploy"
Write-Host ""

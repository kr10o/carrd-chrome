# Pre-flight MV3 Policy Scanner & Clean Chrome Web Store Release ZIP Packager
param(
    [string]$ExtRoot = (Resolve-Path "$PSScriptRoot\..").Path,
    [string]$OutZip = "$PSScriptRoot\carrd-studio-mv3-cws-release.zip"
)

$ErrorActionPreference = "Stop"

$manifestPath = Join-Path $ExtRoot "manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "manifest.json not found at $manifestPath"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json
if ($manifest.manifest_version -ne 3) {
    throw "Manifest V3 is required (manifest_version must equal 3)."
}

# Verify all locally bundled vendor dependencies exist before packaging
$requiredVendorFiles = @(
    "vendor\sql-wasm.js",
    "vendor\sql-wasm.wasm",
    "vendor\tweetnacl.min.js",
    "vendor\lunr.min.js",
    "vendor\dompurify.min.js",
    "vendor\marked.min.js",
    "vendor\three\three.module.js"
)

foreach ($rel in $requiredVendorFiles) {
    $full = Join-Path $ExtRoot $rel
    if (-not (Test-Path $full)) {
        Write-Warning "MISSING LOCAL VENDOR FILE: $rel — download and place locally before uploading to Chrome Web Store."
    }
}

# Scan extension-authored HTML/JS for CWS MV3 remote-code violations (excluding vendor/)
$forbiddenPatterns = @(
    '<script[^>]+src=["'']https?://',
    '\beval\s*\(',
    '\bnew\s+Function\s*\('
)

$scanFiles = Get-ChildItem -Path $ExtRoot -Recurse -File -Include *.js,*.html,*.mjs |
    Where-Object {
        $_.FullName -notlike "*\vendor\*" -and
        $_.FullName -notlike "*\cws-release\*"
    }

foreach ($file in $scanFiles) {
    $content = Get-Content $file.FullName -Raw
    foreach ($pattern in $forbiddenPatterns) {
        if ($content -match $pattern) {
            throw "MV3 POLICY VIOLATION: Forbidden pattern '$pattern' found in $($file.FullName)"
        }
    }
}

# Stage clean runtime files only (exclude cws-release, .git, .ps1, .md)
$stageDir = Join-Path $env:TEMP ("carrd-cws-stage-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $stageDir -Force | Out-Null

try {
    $runtimeFolders = @("builder-studio", "live-bridge", "sidepanel", "studio-app", "vendor", "icons")
    Copy-Item -Path $manifestPath -Destination $stageDir
    Copy-Item -Path (Join-Path $ExtRoot "background.js") -Destination $stageDir

    foreach ($folder in $runtimeFolders) {
        $src = Join-Path $ExtRoot $folder
        if (Test-Path $src) {
            Copy-Item -Path $src -Destination (Join-Path $stageDir $folder) -Recurse
        }
    }

    if (Test-Path $OutZip) { Remove-Item $OutZip -Force }
    Compress-Archive -Path "$stageDir\*" -DestinationPath $OutZip -CompressionLevel Optimal
    Write-Host "Clean MV3 CWS package created: $OutZip" -ForegroundColor Green
}
finally {
    if (Test-Path $stageDir) {
        Remove-Item -Path $stageDir -Recurse -Force
    }
}

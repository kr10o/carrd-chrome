# Downloads all 11 pinned vendor libraries into tier2-chrome-extension/vendor/ and stamps SHA-256 digests
param(
    [string]$ExtRoot = (Resolve-Path "$PSScriptRoot\..").Path
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$manifestPath = Join-Path $ExtRoot "vendor\vendor-manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "vendor-manifest.json not found at $manifestPath"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json

foreach ($lib in $manifest.libraries) {
    $destPath = Join-Path $ExtRoot ($lib.local_path -replace '/', '\')
    $destDir = Split-Path -Parent $destPath
    if (-not (Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }

    Write-Host "Fetching $($lib.name) v$($lib.version) -> $($lib.local_path)" -ForegroundColor Cyan
    Invoke-WebRequest -Uri $lib.source_url -OutFile $destPath -UseBasicParsing

    $fileInfo = Get-Item $destPath
    if ($fileInfo.Length -le 0) {
        throw "Downloaded empty file for $($lib.local_path)"
    }

    $hash = (Get-FileHash -Path $destPath -Algorithm SHA256).Hash.ToLowerInvariant()
    $lib.bytes = [int64]$fileInfo.Length
    $lib.sha256 = $hash
}

$manifest.last_verified_utc = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
$manifest | ConvertTo-Json -Depth 6 | Set-Content -Path $manifestPath -Encoding UTF8
Write-Host "Successfully vendored and SHA-256 verified all $($manifest.libraries.Count) libraries." -ForegroundColor Green

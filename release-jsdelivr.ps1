<#
.SYNOPSIS
    Commits dist/ checkout guard assets, pushes an immutable Git tag to kr10o/carrd-chrome,
    purges jsDelivr @main cache, warms the new tagged CDN endpoints, and copies updated
    Carrd.co embed tags to the Windows clipboard.

.EXAMPLE
    .\scripts\release-jsdelivr.ps1
    .\scripts\release-jsdelivr.ps1 -Version v1.0.0 -Message "Initial checkout guard release"
    .\scripts\release-jsdelivr.ps1 -SkipMainPurge
#>
[CmdletBinding()]
param(
    [string]$Version = "",
    [string]$Message = "",
    [string]$Branch = "main",
    [switch]$SkipMainPurge
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$RepoOwner = "kr10o"
$RepoName  = "carrd-chrome"
$Files     = @(
    "dist/carrd-checkout-guard.css",
    "dist/carrd-checkout-guard.js"
)

function Write-Step([string]$Text) {
    Write-Host "`n==> $Text" -ForegroundColor Cyan
}

function Assert-GitSuccess([string]$Action) {
    if ($LASTEXITCODE -ne 0) {
        throw "Git failed during: $Action (exit code $LASTEXITCODE)"
    }
}

# 1. Verify environment and repository root
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git is not installed or not in PATH."
}

$RepoRoot = (git rev-parse --show-toplevel 2>$null)
if (-not $RepoRoot) {
    throw "Run this script from inside the cloned $RepoOwner/$RepoName repository."
}
Set-Location $RepoRoot

$RemoteUrl = (git remote get-url origin 2>$null)
if ($RemoteUrl -notmatch "$RepoOwner/$RepoName") {
    Write-Warning "Origin remote ($RemoteUrl) does not match $RepoOwner/$RepoName."
}

# 2. Verify target files exist
foreach ($file in $Files) {
    if (-not (Test-Path $file)) {
        throw "Missing required file: $file"
    }
}

# 3. Determine next immutable semver tag if -Version was omitted
Write-Step "Resolving release tag"
git fetch --tags origin 2>$null | Out-Null

if ([string]::IsNullOrWhiteSpace($Version)) {
    $ExistingTags = @(git tag -l "v*.*.*" --sort=-v:refname)
    if ($ExistingTags.Count -eq 0) {
        $Version = "v1.0.0"
    } else {
        $Latest = $ExistingTags[0]
        if ($Latest -match '^v(\d+)\.(\d+)\.(\d+)$') {
            $Major = [int]$Matches[1]
            $Minor = [int]$Matches[2]
            $Patch = [int]$Matches[3] + 1
            $Version = "v$Major.$Minor.$Patch"
        } else {
            throw "Latest tag '$Latest' is not semver (vX.Y.Z). Specify -Version explicitly."
        }
    }
}

if ($Version -notmatch '^v\d+\.\d+\.\d+$') {
    throw "Version must follow vX.Y.Z format (example: v1.0.0). Received: $Version"
}

$TagExists = git tag -l $Version
if ($TagExists) {
    throw "Tag $Version already exists. Pick a higher version or omit -Version to auto-bump."
}

if ([string]::IsNullOrWhiteSpace($Message)) {
    $Message = "Release $Version (carrd-checkout-guard)"
}

Write-Host "Target Tag : $Version" -ForegroundColor Green
Write-Host "Commit Msg : $Message" -ForegroundColor Green

# 4. Stage, commit (if modified), push branch, create & push annotated tag
Write-Step "Staging and committing dist assets"
foreach ($file in $Files) {
    git add -- $file
    Assert-GitSuccess "git add $file"
}

$StagedDiff = git diff --cached --name-only
if ($StagedDiff) {
    git commit -m $Message
    Assert-GitSuccess "git commit"
} else {
    Write-Host "No staged changes in dist/ - tagging current HEAD." -ForegroundColor Yellow
}

Write-Step "Pushing $Branch and tag $Version to origin"
git push origin $Branch
Assert-GitSuccess "git push origin $Branch"

git tag -a $Version -m $Message
Assert-GitSuccess "git tag $Version"

git push origin $Version
Assert-GitSuccess "git push origin $Version"

# 5. Purge jsDelivr @main cache
if (-not $SkipMainPurge) {
    Write-Step "Purging jsDelivr @main cache"
    foreach ($file in $Files) {
        $PurgeUrl = "https://purge.jsdelivr.net/gh/$RepoOwner/$RepoName@$Branch/$file"
        try {
            $Res = Invoke-RestMethod -Uri $PurgeUrl -Method Get -TimeoutSec 15
            Write-Host "Purged @${Branch}: $file -> status: $($Res.status)" -ForegroundColor Green
        } catch {
            Write-Warning "Purge failed or rate-limited for ${PurgeUrl}: $($_.Exception.Message)"
        }
    }
}

# 6. Warm immutable @vX.Y.Z jsDelivr edge endpoints
Write-Step "Warming immutable jsDelivr @$Version URLs"
$CdnUrls = @()
foreach ($file in $Files) {
    $CdnUrl = "https://cdn.jsdelivr.net/gh/$RepoOwner/$RepoName@$Version/$file"
    $CdnUrls += $CdnUrl
    try {
        $Resp = Invoke-WebRequest -Uri $CdnUrl -Method Head -UseBasicParsing -TimeoutSec 15
        Write-Host "Ready ($($Resp.StatusCode)): $CdnUrl" -ForegroundColor Green
    } catch {
        Write-Warning "Edge warmup pending for ${CdnUrl}: $($_.Exception.Message)"
    }
}

# 7. Output and copy updated Carrd embed tags to clipboard
$CssUrl = $CdnUrls[0]
$JsUrl  = $CdnUrls[1]

$Snippet = @"
<link rel="stylesheet" href="$CssUrl" crossorigin="anonymous" />
<script src="$JsUrl" crossorigin="anonymous" defer></script>
"@

Write-Step "Updated Carrd.co jsDelivr tags ($Version)"
Write-Host $Snippet -ForegroundColor White

try {
    Set-Clipboard -Value $Snippet
    Write-Host "`nCopied tags to Windows clipboard." -ForegroundColor Green
} catch {
    Write-Warning "Could not copy to clipboard: $($_.Exception.Message)"
}
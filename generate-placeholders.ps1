# Generates placeholder PNG icons, WebP fallback posters, and valid glTF 2.0 .glb meshes
param(
    [string]$RepoRoot = $PSScriptRoot
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

function New-IsometricCubePng {
    param(
        [string]$OutPath,
        [int]$Size
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::FromArgb(255, 7, 10, 16))

    # Subtle outer border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 45, 212, 191), [Math]::Max(1, [int]($Size / 16)))
    $pad = [int]($Size * 0.08)
    $g.DrawRectangle($borderPen, $pad, $pad, $Size - 2 * $pad, $Size - 2 * $pad)

    # Isometric cube vertices around center
    $cx = $Size * 0.5
    $cy = $Size * 0.52
    $r = $Size * 0.30
    $dx = $r * 0.866
    $dy = $r * 0.50

    $pTop    = New-Object System.Drawing.PointF($cx, ($cy - $r))
    $pRight  = New-Object System.Drawing.PointF(($cx + $dx), ($cy - $dy))
    $pBotR   = New-Object System.Drawing.PointF(($cx + $dx), ($cy + $dy))
    $pBottom = New-Object System.Drawing.PointF($cx, ($cy + $r))
    $pBotL   = New-Object System.Drawing.PointF(($cx - $dx), ($cy + $dy))
    $pLeft   = New-Object System.Drawing.PointF(($cx - $dx), ($cy - $dy))
    $pCenter = New-Object System.Drawing.PointF($cx, $cy)

    $brushTop   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 94, 234, 212))
    $brushLeft  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 20, 184, 166))
    $brushRight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 118, 110))

    $g.FillPolygon($brushTop,   [System.Drawing.PointF[]]@($pTop, $pRight, $pCenter, $pLeft))
    $g.FillPolygon($brushLeft,  [System.Drawing.PointF[]]@($pLeft, $pCenter, $pBottom, $pBotL))
    $g.FillPolygon($brushRight, [System.Drawing.PointF[]]@($pCenter, $pRight, $pBotR, $pBottom))

    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function New-SolidWebpLossless {
    param(
        [string]$OutPath,
        [int]$Width,
        [int]$Height,
        [byte]$R,
        [byte]$G,
        [byte]$B
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    # Pack valid 1-symbol VP8L lossless WebP bitstream (zero external encoder needed)
    $bitBuf = [uint64]0
    $bitCount = 0
    $streamBytes = New-Object System.Collections.Generic.List[byte]

    $writeBits = {
        param([uint64]$val, [int]$bits)
        $script:bitBuf = $script:bitBuf -bor (($val -band (([uint64]1 -shl $bits) - 1)) -shl $script:bitCount)
        $script:bitCount += $bits
        while ($script:bitCount -ge 8) {
            $streamBytes.Add([byte]($script:bitBuf -band 0xFF))
            $script:bitBuf = $script:bitBuf -shr 8
            $script:bitCount -= 8
        }
    }

    $writeSimpleCode = {
        param([byte]$sym)
        & $writeBits 1 1      # simple_code = 1
        & $writeBits 0 1      # num_symbols - 1 = 0 (1 symbol)
        & $writeBits 1 1      # is_first_8bits = 1
        & $writeBits $sym 8   # symbol0
    }

    # VP8L signature 0x2F + 32-bit image dimensions header
    $streamBytes.Add(0x2F)
    [uint32]$hdr = ([uint32]($Width - 1) -band 0x3FFF) -bor (([uint32]($Height - 1) -band 0x3FFF) -shl 14)
    $streamBytes.AddRange([BitConverter]::GetBytes($hdr))

    & $writeBits 0 1          # transform_present = 0
    & $writeBits 0 1          # color_cache_present = 0
    & $writeSimpleCode $G     # Green + Length + Cache prefix group
    & $writeSimpleCode $R     # Red prefix group
    & $writeSimpleCode $B     # Blue prefix group
    & $writeSimpleCode 0xFF   # Alpha prefix group
    & $writeSimpleCode 0x00   # Distance prefix group

    if ($bitCount -gt 0) {
        $streamBytes.Add([byte]($bitBuf -band 0xFF))
    }

    $vp8lData = $streamBytes.ToArray()
    $vp8lSize = [uint32]$vp8lData.Length
    $paddedLen = $vp8lData.Length + ($vp8lData.Length % 2)
    $riffPayloadSize = [uint32](4 + 8 + $paddedLen)

    $ms = New-Object System.IO.MemoryStream
    $bw = New-Object System.IO.BinaryWriter($ms)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("RIFF"))
    $bw.Write($riffPayloadSize)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("WEBP"))
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("VP8L"))
    $bw.Write($vp8lSize)
    $bw.Write($vp8lData)
    if (($vp8lData.Length % 2) -eq 1) { $bw.Write([byte]0) }
    $bw.Flush()

    [System.IO.File]::WriteAllBytes($OutPath, $ms.ToArray())
    $bw.Dispose()
    $ms.Dispose()
}

function New-PlaceholderGlb {
    param(
        [string]$OutPath,
        [float]$HalfX,
        [float]$HalfY,
        [float]$HalfZ,
        [float[]]$BaseColorFactor
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    # 24 vertices (6 faces x 4 vertices) for crisp flat-shaded box normals
    $faces = @(
        @{ n = @(0.0, 0.0, 1.0);  v = @(@(-$HalfX,-$HalfY,$HalfZ), @($HalfX,-$HalfY,$HalfZ), @($HalfX,$HalfY,$HalfZ), @(-$HalfX,$HalfY,$HalfZ)) },
        @{ n = @(0.0, 0.0, -1.0); v = @(@($HalfX,-$HalfY,-$HalfZ), @(-$HalfX,-$HalfY,-$HalfZ), @(-$HalfX,$HalfY,-$HalfZ), @($HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(1.0, 0.0, 0.0);  v = @(@($HalfX,-$HalfY,$HalfZ), @($HalfX,-$HalfY,-$HalfZ), @($HalfX,$HalfY,-$HalfZ), @($HalfX,$HalfY,$HalfZ)) },
        @{ n = @(-1.0, 0.0, 0.0); v = @(@(-$HalfX,-$HalfY,-$HalfZ), @(-$HalfX,-$HalfY,$HalfZ), @(-$HalfX,$HalfY,$HalfZ), @(-$HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(0.0, 1.0, 0.0);  v = @(@(-$HalfX,$HalfY,$HalfZ), @($HalfX,$HalfY,$HalfZ), @($HalfX,$HalfY,-$HalfZ), @(-$HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(0.0, -1.0, 0.0); v = @(@(-$HalfX,-$HalfY,-$HalfZ), @($HalfX,-$HalfY,-$HalfZ), @($HalfX,-$HalfY,$HalfZ), @(-$HalfX,-$HalfY,$HalfZ)) }
    )

    $binMs = New-Object System.IO.MemoryStream
    $binBw = New-Object System.IO.BinaryWriter($binMs)

    # BufferView 0: 36 uint16 indices (72 bytes)
    for ($f = 0; $f -lt 6; $f++) {
        [uint16]$baseIdx = $f * 4
        $binBw.Write([uint16]($baseIdx + 0))
        $binBw.Write([uint16]($baseIdx + 1))
        $binBw.Write([uint16]($baseIdx + 2))
        $binBw.Write([uint16]($baseIdx + 0))
        $binBw.Write([uint16]($baseIdx + 2))
        $binBw.Write([uint16]($baseIdx + 3))
    }

    # BufferView 1: 24 vec3 float32 positions (288 bytes)
    foreach ($face in $faces) {
        foreach ($pt in $face.v) {
            $binBw.Write([float]$pt[0])
            $binBw.Write([float]$pt[1])
            $binBw.Write([float]$pt[2])
        }
    }

    # BufferView 2: 24 vec3 float32 normals (288 bytes)
    foreach ($face in $faces) {
        for ($i = 0; $i -lt 4; $i++) {
            $binBw.Write([float]$face.n[0])
            $binBw.Write([float]$face.n[1])
            $binBw.Write([float]$face.n[2])
        }
    }

    $binBw.Flush()
    $binBytes = $binMs.ToArray()
    $binBw.Dispose()
    $binMs.Dispose()

    $gltfObj = [ordered]@{
        asset = @{ version = "2.0"; generator = "CarrdStudio-PlaceholderGen" }
        scene = 0
        scenes = @(@{ nodes = @(0) })
        nodes = @(@{ mesh = 0 })
        materials = @(
            @{
                pbrMetallicRoughness = @{
                    baseColorFactor = $BaseColorFactor
                    metallicFactor = 0.35
                    roughnessFactor = 0.42
                }
            }
        )
        meshes = @(
            @{
                primitives = @(
                    @{
                        attributes = @{ POSITION = 1; NORMAL = 2 }
                        indices = 0
                        material = 0
                    }
                )
            }
        )
        buffers = @(@{ byteLength = $binBytes.Length })
        bufferViews = @(
            @{ buffer = 0; byteOffset = 0; byteLength = 72; target = 34963 },
            @{ buffer = 0; byteOffset = 72; byteLength = 288; target = 34962 },
            @{ buffer = 0; byteOffset = 360; byteLength = 288; target = 34962 }
        )
        accessors = @(
            @{ bufferView = 0; componentType = 5123; count = 36; type = "SCALAR"; max = @(23); min = @(0) },
            @{ bufferView = 1; componentType = 5126; count = 24; type = "VEC3"; max = @($HalfX, $HalfY, $HalfZ); min = @(-$HalfX, -$HalfY, -$HalfZ) },
            @{ bufferView = 2; componentType = 5126; count = 24; type = "VEC3"; max = @(1.0, 1.0, 1.0); min = @(-1.0, -1.0, -1.0) }
        )
    }

    $jsonStr = $gltfObj | ConvertTo-Json -Depth 10 -Compress
    $rawJsonBytes = [System.Text.Encoding]::UTF8.GetBytes($jsonStr)
    $padLen = (4 - ($rawJsonBytes.Length % 4)) % 4
    $jsonBytes = New-Object byte[] ($rawJsonBytes.Length + $padLen)
    [Array]::Copy($rawJsonBytes, $jsonBytes, $rawJsonBytes.Length)
    for ($p = 0; $p -lt $padLen; $p++) { $jsonBytes[$rawJsonBytes.Length + $p] = 0x20 }

    [uint32]$totalLength = 12 + 8 + $jsonBytes.Length + 8 + $binBytes.Length

    $outMs = New-Object System.IO.MemoryStream
    $outBw = New-Object System.IO.BinaryWriter($outMs)
    $outBw.Write([uint32]0x46546C67) # "glTF"
    $outBw.Write([uint32]2)          # version 2
    $outBw.Write($totalLength)
    $outBw.Write([uint32]$jsonBytes.Length)
    $outBw.Write([uint32]0x4E4F534A) # "JSON"
    $outBw.Write($jsonBytes)
    $outBw.Write([uint32]$binBytes.Length)
    $outBw.Write([uint32]0x004E4942) # "BIN\0"
    $outBw.Write($binBytes)
    $outBw.Flush()

    [System.IO.File]::WriteAllBytes($OutPath, $outMs.ToArray())
    $outBw.Dispose()
    $outMs.Dispose()
}

# 1. Generate Chrome Extension Isometric-Cube PNG Icons
$extIcons = Join-Path $RepoRoot "tier2-chrome-extension\icons"
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-16.png")  -Size 16
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-48.png")  -Size 48
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-128.png") -Size 128

# 2. Generate 4 Dark-Glass Teal WebP Fallback Posters referenced by catalog.json & scene-home.json
$postersDir = Join-Path $RepoRoot "tier1-carrd-frontend\jsdelivr-cdn-bundle\assets\posters"
New-SolidWebpLossless -OutPath (Join-Path $postersDir "section-kit-poster.webp") -Width 960  -Height 600 -R 13 -G 43 -B 51
New-SolidWebpLossless -OutPath (Join-Path $postersDir "seo-starter-poster.webp") -Width 960  -Height 600 -R 15 -G 52 -B 64
New-SolidWebpLossless -OutPath (Join-Path $postersDir "print-box-poster.webp")   -Width 960  -Height 600 -R 18 -G 40 -B 48
New-SolidWebpLossless -OutPath (Join-Path $postersDir "home-bg-poster.webp")     -Width 1280 -Height 720 -R 10 -G 32 -B 38

# 3. Generate 4 Valid glTF 2.0 .glb Placeholder Meshes referenced by catalog.json & scene-home.json
$modelsDir = Join-Path $RepoRoot "tier1-carrd-frontend\jsdelivr-cdn-bundle\assets\models"
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "section-kit.glb") -HalfX 0.85 -HalfY 0.55 -HalfZ 0.08 -BaseColorFactor @(0.176, 0.831, 0.749, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "edge-node.glb")   -HalfX 0.45 -HalfY 0.75 -HalfZ 0.45 -BaseColorFactor @(0.220, 0.741, 0.973, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "sample-box.glb")  -HalfX 0.65 -HalfY 0.22 -HalfZ 0.50 -BaseColorFactor @(0.063, 0.725, 0.506, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "home-hero.glb")   -HalfX 0.70 -HalfY 0.70 -HalfZ 0.70 -BaseColorFactor @(0.059, 0.463, 0.431, 1.0)

Write-Host "Generated 3 PNG icons, 4 WebP fallback posters, and 4 glTF 2.0 .glb placeholder meshes." -ForegroundColor Green

# Makes the two files of a release in the release folder: Sacrify.msi and Sacrify.zip.
# Raise the version in package.blood first, so Windows sees the new one as an update.
# It needs Blood, Visual Studio's C++ tools and the .NET SDK. Everything else it downloads.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
$dist = "$root\dist"
$out = "$root\release"
$app = "$out\Sacrify"
Set-Location $root
function Assert-Done($step) { if ($LASTEXITCODE) { throw "$step failed." } }
function Get-Checked($url, $file, $sum) {
    if (-not (Test-Path $file)) { & "$env:SystemRoot\System32\curl.exe" -sSfL -o $file $url; Assert-Done "Downloading $url" }
    if ((Get-FileHash $file).Hash -ne $sum) { throw "$file isn't what it should be. Delete it and try again." }
}

# The app looks for these next to itself.
[void](New-Item -ItemType Directory -Force "$dist\art\fonts", "$dist\scripts", "$dist\get")
Copy-Item "$root\assets\*.rgba" "$dist\art"
Copy-Item "$root\assets\fonts\*.ttf" "$dist\art\fonts"
Copy-Item "$root\scripts\*.js" "$dist\scripts"
Get-Checked 'https://nodejs.org/dist/v26.13.0/win-x64/node.exe' "$dist\node.exe" '14319838b3f355e0398c13569a90270bce4fc68f25189f58c59b03dadae0e6d5'
Get-Checked 'https://raw.githubusercontent.com/nodejs/node/v26.13.0/LICENSE' "$dist\get\node-LICENSE.txt" '8e603aa87c70d36e497004f0dec63111511cb61b7d65ace12e10ea791599286c'
$fish = "$dist\get\stockfish.zip"
Get-Checked 'https://github.com/official-stockfish/Stockfish/releases/download/sf_19/stockfish-windows-x86-64-universal.zip' $fish '3c8bf1f9ea66a09350a40df4f632288285ac206d99f33ab5842c408fc30b48a7'
& "$env:SystemRoot\System32\tar.exe" -xf $fish -C "$dist\get"
Assert-Done 'Unpacking Stockfish'
Copy-Item "$dist\get\stockfish\stockfish-windows-x86-64-universal.exe" "$dist\stockfish.exe"

# Also for processors from before 2013, which Blood leaves out by default.
$env:BLOOD_CPU = 'x86-64-v2'
blood build arena.app.main --release -o dist/Sacrify.exe
Assert-Done 'Building the app'
blood build arena.hunter.main --release -o dist/hunter.exe
Assert-Done 'Building the hunter'
blood test
Assert-Done 'Running the tests'

if (Test-Path $out) { Remove-Item $out -Recurse }
[void](New-Item -ItemType Directory "$app\licenses")
Copy-Item "$dist\Sacrify.exe", "$dist\hunter.exe", "$dist\stockfish.exe", "$dist\node.exe", "$root\THIRD-PARTY.md" $app
Copy-Item "$dist\art", "$dist\scripts" $app -Recurse
Copy-Item "$root\assets\fonts\*OFL.txt" "$app\licenses"
Copy-Item "$dist\get\node-LICENSE.txt" "$app\licenses"
Copy-Item "$dist\get\stockfish\Copying.txt" "$app\licenses\stockfish-GPL-3.0.txt"
Copy-Item "$dist\get\stockfish\AUTHORS" "$app\licenses\stockfish-AUTHORS.txt"

# Not every Windows has this file, and without it the app doesn't start.
$runtime = & "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe" -latest -products * -find 'VC\Redist\MSVC\*\x64\Microsoft.VC*.CRT\vcruntime140.dll'
Copy-Item @($runtime)[-1] $app

# The installer wants its pictures as bitmaps.
Add-Type -AssemblyName System.Drawing
[void](New-Item -ItemType Directory -Force "$PSScriptRoot\obj")
foreach ($name in 'dialog', 'banner') {
    $picture = [Drawing.Image]::FromFile("$PSScriptRoot\$name.png")
    $picture.Save("$PSScriptRoot\obj\$name.bmp", [Drawing.Imaging.ImageFormat]::Bmp)
    $picture.Dispose()
}
$version = [regex]::Match((Get-Content "$root\package.blood" -Raw), 'version: "(.+?)"').Groups[1].Value
dotnet build $PSScriptRoot -c Release "-p:AppFiles=$app" "-p:AppVersion=$version"
Assert-Done 'Building the installer'
Move-Item "$PSScriptRoot\bin\Release\en-us\Sacrify.msi" $out

& "$env:SystemRoot\System32\tar.exe" -a -c -f "$out\Sacrify.zip" -C $out Sacrify
Assert-Done 'Making the zip'
"Sacrify $version is ready in $out"

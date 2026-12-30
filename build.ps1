param([string]$OutputDirectory = (Join-Path $PSScriptRoot 'dist'))
$ErrorActionPreference = 'Stop'
$src = Join-Path $PSScriptRoot 'src'
$OutputDirectory = [IO.Path]::GetFullPath($OutputDirectory)
New-Item -ItemType Directory -Path $OutputDirectory -Force | Out-Null
$page = [IO.File]::ReadAllText((Join-Path $src 'player.html'))
$page = [regex]::Replace($page, '<link rel="stylesheet" href="(styles/\d+\.css)">', {
  param($m)
  '<style>' + [IO.File]::ReadAllText((Join-Path $src $m.Groups[1].Value)) + '</style>'
})
$page = $page.Replace('<script src="player.js"></script>', '<script>' + [IO.File]::ReadAllText((Join-Path $src 'player.js')) + '</script>')
foreach ($asset in @(@{Path='assets/favicon.png';Mime='image/png'},@{Path='assets/ribbon.jpg';Mime='image/jpeg'})) {
  $encoded = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $src $asset.Path)))
  $page = $page.Replace($asset.Path, ('data:' + $asset.Mime + ';base64,' + $encoded))
}
$html = Join-Path $OutputDirectory 'player.html'
[IO.File]::WriteAllText($html,$page,(New-Object System.Text.UTF8Encoding($false)))
$csc = Join-Path $env:windir 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (!(Test-Path -LiteralPath $csc)) {throw 'A Windows .NET Framework 4.x C# compiler is required.'}
$exe = Join-Path $OutputDirectory 'VexPlayer-2.6.exe'
& $csc /nologo /target:winexe /platform:x64 /optimize+ "/win32icon:$src\assets\app.ico" "/resource:$src\assets\brand.png,brand.png" "/resource:$html,player.html" "/out:$exe" "$src\Engine.cs" "$src\Window.cs" "$src\VexTransient.cs"
if ($LASTEXITCODE -ne 0) {throw 'Compilation failed.'}
Write-Host "Built $exe"

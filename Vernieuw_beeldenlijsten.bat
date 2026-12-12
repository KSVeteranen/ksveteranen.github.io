@echo off
setlocal
set "KS_SITE_ROOT=%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference = 'Stop'; Set-Location -LiteralPath $env:KS_SITE_ROOT; function Paths([string]$base, [string]$kind) { $dir=Join-Path $base $kind; Get-ChildItem -LiteralPath $dir -File | Where-Object { $_.Extension -in '.avif','.bmp','.gif','.ico','.jpeg','.jpg','.png','.svg','.webp' } | Sort-Object Name | ForEach-Object { $kind + '/' + [Uri]::EscapeDataString($_.Name) } }; function Save-List([string]$path, [hashtable]$data) { $json=ConvertTo-Json -InputObject $data -Compress; Set-Content -LiteralPath $path -Encoding UTF8 -Value ('window.happeningBeelden = ' + $json + ';') }; Save-List 'beelden.js' @{foto=@(Paths '.' 'foto')}; Save-List 'happening/beelden.js' @{foto=@(Paths 'happening' 'foto');logos=@(Paths 'happening' 'logos')}; Write-Host 'De lokale beeldenlijsten zijn bijgewerkt.'"
pause

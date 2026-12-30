<#
.SYNOPSIS
  Applies database/scripts/000_create_database.sql and pending database/migrations/V####__*.sql.
.DESCRIPTION
  Credentials come from DB_USER / DB_PASSWORD environment variables; if unset, integrated security is used.
  Requires sqlcmd on PATH. Re-running applies nothing when everything is up to date.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][string]$Server,
    [string]$Database = 'AdminPortal',
    [ValidateSet('Local', 'Dev', 'Test', 'Production')][string]$Environment = 'Local',
    [switch]$ConfirmProduction
)
$ErrorActionPreference = 'Stop'

if ($Environment -eq 'Production' -and -not $ConfirmProduction) {
    throw 'Refusing to deploy to Production without -ConfirmProduction.'
}
if ($Database -notmatch '^[A-Za-z0-9_]+$') { throw 'Invalid database name.' }

$root = Split-Path -Parent $PSScriptRoot
$auth = if ($env:DB_USER -and $env:DB_PASSWORD) { @('-U', $env:DB_USER, '-P', $env:DB_PASSWORD) } else { @('-E') }

function Invoke-Sql([string[]]$SqlArgs) {
    & sqlcmd -S $Server -b -C @auth @SqlArgs
    if ($LASTEXITCODE -ne 0) { throw "sqlcmd failed (exit $LASTEXITCODE)." }
}

$files = Get-ChildItem (Join-Path $root 'migrations') -Filter 'V*.sql' | Sort-Object Name
$expected = 1
foreach ($f in $files) {
    if ($f.Name -notmatch '^V(\d{4})__[A-Za-z0-9_]+\.sql$') { throw "Bad migration name: $($f.Name)" }
    if ([int]$Matches[1] -ne $expected) { throw "Migration numbering gap before $($f.Name)." }
    $expected++
}

if ($PSCmdlet.ShouldProcess("$Server/$Database", 'create database')) {
    Invoke-Sql @('-i', (Join-Path $root 'scripts/000_create_database.sql'), '-v', "DatabaseName=$Database")
}

$applied = @{}
$journal = & sqlcmd -S $Server -d $Database -b -C -h -1 -W @auth -Q "SET NOCOUNT ON; SELECT CASE WHEN OBJECT_ID(N'dbo.SchemaVersion') IS NULL THEN 0 ELSE 1 END"
if ($LASTEXITCODE -eq 0 -and ($journal | Select-Object -First 1) -eq '1') {
    $rows = & sqlcmd -S $Server -d $Database -b -C -h -1 -W -s '|' @auth -Q "SET NOCOUNT ON; SELECT Version, Checksum FROM dbo.SchemaVersion"
    foreach ($r in $rows) { if ($r -match '^(\d+)\|(\w+)$') { $applied[[int]$Matches[1]] = $Matches[2] } }
}

foreach ($f in $files) {
    $null = $f.Name -match '^V(\d{4})__(.+)\.sql$'
    $version = [int]$Matches[1]; $desc = $Matches[2]
    $hash = (Get-FileHash $f.FullName -Algorithm SHA256).Hash
    if ($applied.ContainsKey($version)) {
        if ($applied[$version] -ne $hash) { throw "Checksum mismatch for applied migration $($f.Name). Never edit applied migrations." }
        Write-Host "Skip   $($f.Name)"
        continue
    }
    if ($PSCmdlet.ShouldProcess($f.Name, 'apply migration')) {
        Write-Host "Apply  $($f.Name)"
        Invoke-Sql @('-d', $Database, '-i', $f.FullName)
        Invoke-Sql @('-d', $Database, '-Q', "INSERT INTO dbo.SchemaVersion (Version, Description, ScriptName, Checksum) VALUES ($version, N'$desc', N'$($f.Name)', '$hash')")
    }
}
Write-Host 'Done.'

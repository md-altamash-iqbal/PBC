$ErrorActionPreference = 'Stop'
$originalJava = $env:JAVA_HOME
$originalPassword = $env:PBC_ADMIN_PASSWORD
$originalProfile = $env:SPRING_PROFILES_ACTIVE
$originalAddress = $env:SERVER_ADDRESS
Push-Location -LiteralPath $PSScriptRoot
try {
    $jdk = Get-ChildItem -LiteralPath "$env:ProgramFiles\Eclipse Adoptium" -Directory -Filter 'jdk-17*' -ErrorAction SilentlyContinue |
        Sort-Object Name -Descending | Select-Object -First 1
    if ($jdk) { $env:JAVA_HOME = $jdk.FullName }
    if (!$env:JAVA_HOME -or !(Test-Path "$env:JAVA_HOME\bin\javac.exe")) {
        throw 'Set JAVA_HOME to JDK 17 first.'
    }
    if ($args -contains '-Test') {
        & .\mvnw.cmd test
        if ($LASTEXITCODE -ne 0) { throw 'Tests failed. See Maven output.' }
        return
    }
    $env:SPRING_PROFILES_ACTIVE = 'dev'
    $env:SERVER_ADDRESS = '127.0.0.1'
    $secret = Read-Host 'Choose an admin password for this run (14 or more characters, up to 72 UTF-8 bytes)' -AsSecureString
    $env:PBC_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $secret).Password
    if ($env:PBC_ADMIN_PASSWORD.Trim().Length -lt 14 -or [Text.Encoding]::UTF8.GetByteCount($env:PBC_ADMIN_PASSWORD) -gt 72) {
        throw 'Choose a password of at least 14 characters and at most 72 UTF-8 bytes.'
    }
    Write-Host 'Once Spring starts, open http://localhost:8080/admin.html and sign in as admin.'
    & .\mvnw.cmd spring-boot:run
    if ($LASTEXITCODE -ne 0) { throw 'Startup failed. See Maven output.' }
} finally {
    $env:JAVA_HOME = $originalJava
    $env:PBC_ADMIN_PASSWORD = $originalPassword
    $env:SPRING_PROFILES_ACTIVE = $originalProfile
    $env:SERVER_ADDRESS = $originalAddress
    Pop-Location
}

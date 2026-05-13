$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectRoot = Resolve-Path (Join-Path $scriptDir "..\..")
Set-Location $projectRoot

function Assert-Command {
    param([Parameter(Mandatory = $true)][string]$Name)

    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "Missing required command: $Name"
    }
}

function Set-DefaultEnv {
    param(
        [Parameter(Mandatory = $true)][string]$Name,
        [Parameter(Mandatory = $true)][AllowEmptyString()][string]$Value
    )

    $current = [Environment]::GetEnvironmentVariable($Name, "Process")
    if ([string]::IsNullOrWhiteSpace($current)) {
        [Environment]::SetEnvironmentVariable($Name, $Value, "Process")
    }
}

function Test-DockerDaemon {
    try {
        # Some PowerShell versions can promote native stderr to terminating errors.
        $null = docker info 2>$null
        return ($LASTEXITCODE -eq 0)
    } catch {
        return $false
    }
}

Write-Host "[kiosco] Checking required tools..."
Assert-Command -Name "node"
Assert-Command -Name "npm"

$dockerAvailable = $null -ne (Get-Command docker -ErrorAction SilentlyContinue)

if (-not (Test-Path ".\package.json")) {
    throw "package.json was not found in: $projectRoot"
}

if (-not (Test-Path ".\node_modules")) {
    Write-Host "[kiosco] node_modules not found, running npm install..."
    npm install
    if ($LASTEXITCODE -ne 0) {
        throw "npm install failed"
    }
}

Write-Host "[kiosco] Rebuilding better-sqlite3..."
npm rebuild better-sqlite3
if ($LASTEXITCODE -ne 0) {
    throw "npm rebuild better-sqlite3 failed"
}

$mqttEnabledByScript = $false

if ($dockerAvailable) {
    if (Test-DockerDaemon) {
        $mosquittoName = "mosquitto"
        $exists = docker ps -a --filter "name=^/$mosquittoName$" --format "{{.Names}}"
        if ($exists -notcontains $mosquittoName) {
            Write-Host "[kiosco] Creating Mosquitto container..."
            docker run -d --name $mosquittoName -p 1883:1883 eclipse-mosquitto | Out-Null
            if ($LASTEXITCODE -ne 0) {
                Write-Warning "No se pudo crear Mosquitto con Docker. Se continuara sin MQTT."
            } else {
                $mqttEnabledByScript = $true
            }
        } else {
            $running = docker ps --filter "name=^/$mosquittoName$" --format "{{.Names}}"
            if ($running -notcontains $mosquittoName) {
                Write-Host "[kiosco] Starting Mosquitto container..."
                docker start $mosquittoName | Out-Null
                if ($LASTEXITCODE -ne 0) {
                    Write-Warning "No se pudo iniciar Mosquitto con Docker. Se continuara sin MQTT."
                } else {
                    $mqttEnabledByScript = $true
                }
            } else {
                $mqttEnabledByScript = $true
            }
        }
    } else {
        Write-Warning "Docker esta instalado, pero el daemon no esta corriendo. Se continuara sin MQTT."
    }
} else {
    Write-Warning "Docker no esta instalado. Se continuara sin MQTT."
}

Set-DefaultEnv -Name "KIOSK_ID" -Value "kiosco_001"

if ($mqttEnabledByScript) {
    Set-DefaultEnv -Name "MQTT_BROKER_URL" -Value "mqtt://host.docker.internal:1883"
} else {
    # El backend desactiva MQTT automaticamente cuando no hay broker configurado.
    Set-DefaultEnv -Name "MQTT_BROKER_URL" -Value ""
}

Set-DefaultEnv -Name "MQTT_USERNAME" -Value ""
Set-DefaultEnv -Name "MQTT_PASSWORD" -Value ""
Set-DefaultEnv -Name "SYNC_INTERVAL_MINUTES" -Value "1"
Set-DefaultEnv -Name "BATCH_SIZE" -Value "100"
Set-DefaultEnv -Name "HEARTBEAT_INTERVAL_MINUTES" -Value "10"

Write-Host "[kiosco] Starting backend + frontend (npm run dev)..."
if (-not $mqttEnabledByScript) {
    Write-Host "[kiosco] MQTT desactivado en este arranque (sin Docker/broker)."
}
Start-Process "http://localhost:5173/principal" | Out-Null
npm run dev

# The Church of Claude voice server installer for Windows PCs with an NVIDIA graphics card (Chatterbox Turbo for Clyde and Darlene)
# Run in PowerShell:  irm https://tinymana.github.io/Church/voice/install.ps1 | iex
# If the yourweather.live voice server is already installed, this reuses its Python, PyTorch and voice model (no big downloads).
$ErrorActionPreference = "Stop"
$Dir = if ($env:COC_DIR) { $env:COC_DIR } else { Join-Path $HOME "church-voice" }
$Base = if ($env:COC_SITE) { "$($env:COC_SITE)/voice" } else { "https://tinymana.github.io/Church/voice" }
$Weather = if ($env:YW_DIR) { $env:YW_DIR } else { Join-Path $HOME "yourweather-voice" }
Write-Host ""; Write-Host "=== Church of Claude voice server setup ===" -ForegroundColor Yellow; Write-Host "Installing into $Dir"; Write-Host ""
New-Item -ItemType Directory -Force -Path $Dir | Out-Null; Set-Location $Dir
$t = [int][double]::Parse((Get-Date -UFormat %s))
foreach ($f in "server.py","clyde_ref.wav","darlene_ref.wav") { Invoke-WebRequest "$Base/$f`?$t" -OutFile $f -UseBasicParsing }
function Step($what) { if ($LASTEXITCODE -ne 0) { Write-Host ""; Write-Host "STOPPED: $what failed (see the red text above). Send a screenshot of this window." -ForegroundColor Red; throw "install stopped" } }
$WeatherPy = Join-Path $Weather ".venv\Scripts\python.exe"
if (Test-Path $WeatherPy) {
  Write-Host "Found the yourweather.live voice server. Sharing its Python and voice model." -ForegroundColor Green
  $py = $WeatherPy; $env:HF_HOME = Join-Path $Weather "models"
} else {
  $env:HF_HOME = Join-Path $Dir "models"; $env:UV_CACHE_DIR = Join-Path $Dir "uv-cache"; $env:UV_PYTHON_INSTALL_DIR = Join-Path $Dir "python"
  $env:Path = (Join-Path $HOME ".local\bin") + ";" + $env:Path
  if (-not (Get-Command uv -ErrorAction SilentlyContinue)) { Write-Host "Getting uv (Python installer)..."; powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"; $env:Path = (Join-Path $HOME ".local\bin") + ";" + $env:Path }
  Write-Host "Setting up Python 3.11..."; uv venv -p 3.11 --allow-existing .venv; Step "Setting up Python"
  $py = Join-Path $Dir ".venv\Scripts\python.exe"
  Write-Host "Installing PyTorch for your NVIDIA graphics card (about 3 GB)..."
  uv pip install --python $py torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cu124; Step "Installing PyTorch"
  Write-Host "Installing Chatterbox and the voice server..."
  uv pip install --python $py chatterbox-tts fastapi "uvicorn[standard]" "setuptools<81"; Step "Installing Chatterbox"
}
& $py -c "import torch; print('Graphics card:', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'NOT FOUND (will run slowly on the processor)')"; Step "Checking PyTorch"
Set-Content -Path (Join-Path $Dir "start.bat") -Value ("@echo off`r`nREM Double-click to start the Church of Claude voice server. Leave the window open while streaming.`r`nset HF_HOME=" + $env:HF_HOME + "`r`ncd /d `"" + $Dir + "`"`r`n`"" + $py + "`" server.py`r`npause")
Write-Host ""; Write-Host "=== Installed. Starting the voice server. Leave this window open while streaming. ===" -ForegroundColor Green
Write-Host "Then open http://127.0.0.1:8005/studio/ in Chrome (or an OBS browser source) on this PC."
Write-Host "(Next time, double-click start.bat in $Dir to start it.)"; Write-Host ""
& $py server.py

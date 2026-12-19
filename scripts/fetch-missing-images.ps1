$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$targets = @(
  @{ Out='pkg3.jpg';    Q=@('Bedugul Bali','Sanur Beach','Uluwatu temple','Bali Indonesia') },
  @{ Out='feature.jpg'; Q=@('Komodo National Park','Nusa Penida','Kelimutu lake') },
  @{ Out='video1.jpg';  Q=@('Surfing Kuta Beach','Kuta Beach Bali','Bali beach sunset') },
  @{ Out='video2.jpg';  Q=@('Jeep Mount Bromo','Mount Semeru hike','Bromo Tengger') }
)

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'

function Find-Image([string]$search) {
  $q = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&format=json"
  Start-Sleep -Seconds 8
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1000 -and $ii.height -ge 600) {
      return @{ page = $p.title; url = $ii.thumburl }
    }
  }
  return $null
}

foreach ($t in $targets) {
  $dest = Join-Path $dir $t.Out
  if (Test-Path $dest) { Write-Output "[$($t.Out)] SKIP sudah ada"; continue }
  $done = $false
  foreach ($q in $t.Q) {
    $hit = Find-Image $q
    if ($hit) {
      Invoke-WebRequest -Uri $hit.url -OutFile $dest -UserAgent $ua -TimeoutSec 120
      Write-Output "[$($t.Out)] OK via '$q' => $($hit.page)"
      $done = $true
      break
    }
  }
  if (-not $done) { Write-Output "[$($t.Out)] FAILED semua query" }
}

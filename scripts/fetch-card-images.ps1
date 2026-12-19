$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

# Out => daftar query fallback (dipakai berurutan sampai ada kandidat)
$targets = @(
  @{ Out='bromo.jpg';  Q=@('Bromo Tengger Semeru National Park','Mount Bromo') },
  @{ Out='bali.jpg';   Q=@('Tanah Lot','Pura Ulun Danu Beratan','Bali temple') },
  @{ Out='rinjani.jpg';Q=@('Segara Anak Lake Rinjani','Mount Rinjani') },
  @{ Out='pkg1.jpg';   Q=@('Tugu Yogyakarta','Kraton Yogyakarta','Yogyakarta city') },
  @{ Out='pkg2.jpg';   Q=@('Menara Kudus Mosque','Sunan Gunung Jati Mosque','Cirebon palace') },
  @{ Out='pkg3.jpg';   Q=@('Ulun Danu Beratan','Pura Tanah Lot','Bali rice terraces') },
  @{ Out='pkg4.jpg';   Q=@('Gili Islands Lombok','Senggigi Beach','Mount Rinjani') },
  @{ Out='pkg5.jpg';   Q=@('Jodipan Malang','Tumpak Sewu waterfall','Bromo savanna') },
  @{ Out='pkg6.jpg';   Q=@('Bus pariwisata Indonesia','Bus antarkota Indonesia','Intercity bus Indonesia') },
  @{ Out='feature.jpg';Q=@('Raja Ampat','Kelimutu national park','Bali landscape') },
  @{ Out='video1.jpg'; Q=@('Surfers Kuta Beach','Bali Kuta Beach','Tourists Bali') },
  @{ Out='video2.jpg'; Q=@('Hikers Mount Semeru','Jeep Mount Bromo','Mount Bromo sunrise') }
)

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'
New-Item -ItemType Directory -Force $dir | Out-Null

function Find-Image([string]$search) {
  $q = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&format=json"
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1000 -and $ii.height -ge 600) {
      return @{ page = $p.title; url = $ii.thumburl; w = $ii.width; h = $ii.height }
    }
  }
  return $null
}

foreach ($t in $targets) {
  $dest = Join-Path $dir $t.Out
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
  if (-not $done) { Write-Output "[$($t.Out)] FAILED semua query: $($t.Q -join ' | ')" }
}

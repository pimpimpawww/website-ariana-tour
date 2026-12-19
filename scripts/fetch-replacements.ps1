$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

# Ganti 4 foto yang kurang cocok
$targets = @(
  # pkg3 = Paket Bali Dewata -> pantai/pura yang iconic dan menarik
  @{ Out='pkg3.jpg'; Q=@('Tanah Lot sunset Bali','Pura Besakih Bali','Seminyak Beach Bali') },
  # pkg6 = Sewa Bus Pariwisata -> interior atau eksterior bus pariwisata tanpa branding lain
  @{ Out='pkg6.jpg'; Q=@('Luxury coach bus interior','Tourism bus road Indonesia','Pariwisata road trip Java') },
  # pkg2 = Wisata Religi Wali Songo -> masjid wali songo / sunan
  @{ Out='pkg2.jpg'; Q=@('Masjid Agung Demak','Sunan Kalijaga mosque','Kudus Menara Mosque') },
  # feature = section "Travel and Enjoy" -> landscape Indonesia yang wow
  @{ Out='feature.jpg'; Q=@('Labuan Bajo sunrise','Raja Ampat aerial','Bromo Tengger sunrise panorama') }
)

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'

function Find-Image([string]$search) {
  $q = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&format=json"
  Start-Sleep -Seconds 10
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1200 -and $ii.height -ge 700) {
      return @{ page = $p.title; url = $ii.thumburl; w = $ii.width; h = $ii.height }
    }
  }
  return $null
}

foreach ($t in $targets) {
  $dest = Join-Path $dir $t.Out
  $done = $false
  foreach ($q in $t.Q) {
    Write-Output "  Mencari '$q'..."
    try {
      $hit = Find-Image $q
    } catch {
      Write-Output "  Rate limit, tunggu 30 detik..."
      Start-Sleep -Seconds 30
      try { $hit = Find-Image $q } catch { Write-Output "  Gagal lagi, skip query ini."; continue }
    }
    if ($hit) {
      Invoke-WebRequest -Uri $hit.url -OutFile $dest -UserAgent $ua -TimeoutSec 120
      Write-Output "[$($t.Out)] OK via '$q' | $($hit.w)x$($hit.h) | $($hit.page)"
      $done = $true
      break
    }
  }
  if (-not $done) { Write-Output "[$($t.Out)] FAILED semua query" }
}

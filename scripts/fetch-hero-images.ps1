$ErrorActionPreference = 'Stop'

$targets = @(
  @{ Out = 'hero1.jpg'; Search = 'Borobudur sunrise' },
  @{ Out = 'hero2.jpg'; Search = 'Bali beach Indonesia' },
  @{ Out = 'hero3.jpg'; Search = 'Gunung Bromo sunrise' },
  @{ Out = 'hero4.jpg'; Search = 'Mount Rinjani Lombok' },
  @{ Out = 'hero5.jpg'; Search = 'Sunan Ampel Mosque Surabaya' }
)

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'
New-Item -ItemType Directory -Force $dir | Out-Null

foreach ($t in $targets) {
  $q = [uri]::EscapeDataString($t.Search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1920&format=json"
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  $picked = $null
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1200 -and $ii.height -ge 800) {
      $picked = @{ page = $p.title; url = $ii.thumburl; w = $ii.width; h = $ii.height }
      break
    }
  }
  if (-not $picked) {
    Write-Output "[$($t.Out)] NO-CANDIDATE for '$($t.Search)'"
    continue
  }
  $dest = Join-Path $dir $t.Out
  Invoke-WebRequest -Uri $picked.url -OutFile $dest -UserAgent $ua -TimeoutSec 120
  Write-Output "[$($t.Out)] OK $($picked.page) $($picked.w)x$($picked.h)"
}

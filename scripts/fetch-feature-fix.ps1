$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'

$queries = @(
  'Bromo Tengger Semeru panorama landscape',
  'Bali rice terraces landscape',
  'Mount Rinjani panorama',
  'Indonesia landscape nature',
  'Kawah Ijen landscape'
)

function Find-Image([string]$search) {
  $q = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1920&format=json"
  Start-Sleep -Seconds 10
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    # pastikan landscape: lebar > tinggi, min 1600x900
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1600 -and $ii.height -ge 800 -and $ii.width -gt $ii.height) {
      return @{ page = $p.title; url = $ii.thumburl; w = $ii.width; h = $ii.height }
    }
  }
  return $null
}

$dest = Join-Path $dir 'feature.jpg'
foreach ($q in $queries) {
  Write-Output "  Mencari '$q'..."
  try { $hit = Find-Image $q } catch { Start-Sleep 30; $hit = Find-Image $q }
  if ($hit) {
    Invoke-WebRequest -Uri $hit.url -OutFile $dest -UserAgent $ua -TimeoutSec 120
    Write-Output "[feature.jpg] OK via '$q' | $($hit.w)x$($hit.h) | $($hit.page)"
    break
  }
}

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$ua = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'

# Cari dengan filter nama file mengandung kata Indonesia/Bali/Bromo/Rinjani/Jawa
$queries = @(
  'Tegallalang rice terrace Bali',
  'Kawah Ijen Banyuwangi',
  'Coban Rondo waterfall Malang',
  'Prambanan temple Yogyakarta',
  'Borobudur landscape aerial'
)

function Find-Image([string]$search) {
  $q = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=15&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1920&format=json"
  Start-Sleep -Seconds 10
  $r = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    $title = $p.title.ToLower()
    $isIndo = ($title -match 'bali|bromo|rinjani|java|indonesia|ijen|borobudur|prambanan|malang|jogja|lombok|tegallalang|coban')
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1600 -and $ii.height -ge 800 -and $ii.width -gt $ii.height -and $isIndo) {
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
  } else {
    Write-Output "  Tidak ada kandidat landscape Indonesia."
  }
}

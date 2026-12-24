$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$targets = @(
  @{ Out='pkg4.jpg'; Q=@('Karimun Jawa island beach','Karimunjawa snorkeling','Karimun Jawa') },
  @{ Out='pkg7.jpg'; Q=@('Dieng Plateau Wonosobo','Telaga Warna Dieng','Kawah Sikidang Dieng') },
  @{ Out='pkg8.jpg'; Q=@('Bus pariwisata interior Indonesia','Luxury coach interior','Tourist bus Indonesia') }
)

$ua  = 'ArianaTourSite/1.0 (dev; contact via repository)'
$dir = Join-Path $PSScriptRoot '..\public\assets'

function Find-Image([string]$search) {
  $q   = [uri]::EscapeDataString($search)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&format=json"
  Start-Sleep -Seconds 10
  $r     = Invoke-RestMethod -Uri $api -UserAgent $ua -TimeoutSec 40
  $pages = @($r.query.pages.PSObject.Properties.Value) | Sort-Object index
  foreach ($p in $pages) {
    $ii = $p.imageinfo[0]
    if ($ii.mime -eq 'image/jpeg' -and $ii.width -ge 1000 -and $ii.height -ge 600 -and $ii.width -gt $ii.height) {
      return @{ page=$p.title; url=$ii.thumburl; w=$ii.width; h=$ii.height }
    }
  }
  return $null
}

foreach ($t in $targets) {
  $dest = Join-Path $dir $t.Out
  $done = $false
  foreach ($q in $t.Q) {
    Write-Output "  Mencari '$q'..."
    try { $hit = Find-Image $q }
    catch { Write-Output "  Rate limit, tunggu 30 dtk..."; Start-Sleep 30; try { $hit = Find-Image $q } catch { continue } }
    if ($hit) {
      Invoke-WebRequest -Uri $hit.url -OutFile $dest -UserAgent $ua -TimeoutSec 120
      Write-Output "[$($t.Out)] OK '$q' | $($hit.w)x$($hit.h) | $($hit.page)"
      $done = $true; break
    }
  }
  if (-not $done) { Write-Output "[$($t.Out)] FAILED" }
}

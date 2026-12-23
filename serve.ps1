# Runs the editor on this computer only, at http://localhost:8765/ . Close this window to stop it.
$root = $PSScriptRoot
$web = New-Object System.Net.HttpListener
$web.Prefixes.Add('http://localhost:8765/')
$web.Start()
Start-Process 'http://localhost:8765/'
Write-Host 'Profile Editor is running. Close this window to stop it.'
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript'; '.webp'='image/webp'; '.png'='image/png'; '.webmanifest'='application/manifest+json' }
while ($web.IsListening) {
  $c = $web.GetContext()
  $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath.TrimStart('/'))
  if (-not $p) { $p = 'index.html' }
  $f = [IO.Path]::GetFullPath((Join-Path $root $p))
  $r = $c.Response
  try {
    if ($f.StartsWith($root + [IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $f -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($f); $t = $types[[IO.Path]::GetExtension($f)]
      if ($t) { $r.ContentType = $t }
      $r.OutputStream.Write($b, 0, $b.Length)
    } else { $r.StatusCode = 404 }
    $r.Close()
  } catch {}
}

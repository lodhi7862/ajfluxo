$base = Get-Content -Raw 'd:/Projects/AJFLUXO/public/_logo.b64'
$pre = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="AJ FLUXO favicon">'
$pre += '<image href="data:image/png;base64,'
$post = '" width="64" height="64" preserveAspectRatio="xMidYMid slice" /></svg>'
$svg = $pre + $base + $post
Set-Content -Path 'd:/Projects/AJFLUXO/public/favicon.svg' -Value $svg -Encoding utf8
Set-Content -Path 'd:/Projects/AJFLUXO/dist/favicon.svg' -Value $svg -Encoding utf8

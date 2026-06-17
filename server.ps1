$port = 8080

Write-Host "Server berjalan"

python -m http.server $port --bind 0.0.0.0
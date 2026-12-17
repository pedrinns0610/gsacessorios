# Troca o domínio provisório pelo definitivo e cria o arquivo CNAME do GitHub Pages.
# Uso: .\definir-dominio.ps1 -Dominio "www.gscelulares.com.br"
param(
  [Parameter(Mandatory = $true)][string]$Dominio
)

$Dominio = $Dominio.Trim().ToLower() -replace '^https?://', '' -replace '/+$', ''
$antigo = 'www.seudominio.com.br'
$pasta = $PSScriptRoot
$arquivos = @('index.html', '404.html', 'robots.txt', 'sitemap.xml')
$utf8 = New-Object System.Text.UTF8Encoding($false)

foreach ($nome in $arquivos) {
  $caminho = Join-Path $pasta $nome
  if (Test-Path $caminho) {
    $texto = [System.IO.File]::ReadAllText($caminho, $utf8)
    $novo = $texto.Replace($antigo, $Dominio)
    [System.IO.File]::WriteAllText($caminho, $novo, $utf8)
    Write-Host "OK  $nome"
  }
}

[System.IO.File]::WriteAllText((Join-Path $pasta 'CNAME'), $Dominio, $utf8)
Write-Host "OK  CNAME -> $Dominio"
Write-Host "Pronto. Envie as alteracoes para o GitHub."

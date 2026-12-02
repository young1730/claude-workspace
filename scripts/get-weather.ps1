# 서울 광진구 날씨 + 미세먼지를 가져와 weather.txt 아래에 덧붙이는 스크립트
# 데이터: Open-Meteo (무료, API 키 필요 없음) https://open-meteo.com
# 실행: powershell -ExecutionPolicy Bypass -File scripts\get-weather.ps1

# ── 설정 ──────────────────────────────────────────
$Lat      = 37.5385          # 광진구 위도
$Lon      = 127.0823         # 광진구 경도
$Place    = "서울 광진구"
$OutFile  = Join-Path (Split-Path $PSScriptRoot -Parent) "weather.txt"   # claude-workspace\weather.txt

# ── 날씨 코드 → 한글 ──────────────────────────────
function Get-WeatherText([int]$code) {
    switch ($code) {
        0  { "맑음" }
        1  { "대체로 맑음" }
        2  { "구름 조금" }
        3  { "흐림" }
        {$_ -in 45,48}       { "안개" }
        {$_ -in 51,53,55}    { "이슬비" }
        {$_ -in 56,57}       { "어는 이슬비" }
        {$_ -in 61,63,65}    { "비" }
        {$_ -in 66,67}       { "어는 비" }
        {$_ -in 71,73,75,77} { "눈" }
        {$_ -in 80,81,82}    { "소나기" }
        {$_ -in 85,86}       { "소낙눈" }
        {$_ -in 95,96,99}    { "뇌우" }
        default { "알 수 없음($code)" }
    }
}

# ── 미세먼지 등급 (환경부 기준) ───────────────────
function Get-Pm10Grade([double]$v) {
    if ($v -le 30) { "좋음" } elseif ($v -le 80) { "보통" } elseif ($v -le 150) { "나쁨" } else { "매우나쁨" }
}
function Get-Pm25Grade([double]$v) {
    if ($v -le 15) { "좋음" } elseif ($v -le 35) { "보통" } elseif ($v -le 75) { "나쁨" } else { "매우나쁨" }
}

# ── 실행 ──────────────────────────────────────────
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$days  = "일","월","화","수","목","금","토"
$now   = Get-Date
$stamp = "{0} ({1}) {2}" -f $now.ToString("yyyy-MM-dd"), $days[[int]$now.DayOfWeek], $now.ToString("HH:mm")

try {
    $wUrl = "https://api.open-meteo.com/v1/forecast?latitude=$Lat&longitude=$Lon" +
            "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m" +
            "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
            "&timezone=Asia%2FSeoul&forecast_days=1"
    $aUrl = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=$Lat&longitude=$Lon" +
            "&current=pm10,pm2_5&timezone=Asia%2FSeoul"

    $w = Invoke-RestMethod -Uri $wUrl -TimeoutSec 30
    $a = Invoke-RestMethod -Uri $aUrl -TimeoutSec 30

    $c   = $w.current
    $d   = $w.daily
    $pm10 = [math]::Round([double]$a.current.pm10)
    $pm25 = [math]::Round([double]$a.current.pm2_5)

    $text = @"
===== $stamp · $Place =====
날씨     : $(Get-WeatherText $c.weather_code) / 현재 $($c.temperature_2m)℃ (체감 $($c.apparent_temperature)℃)
오늘     : 최저 $($d.temperature_2m_min[0])℃ / 최고 $($d.temperature_2m_max[0])℃ / 강수확률 $($d.precipitation_probability_max[0])%
습도·바람: 습도 $($c.relative_humidity_2m)% / 바람 $($c.wind_speed_10m)km/h
미세먼지 : $pm10 ㎍/㎥ ($(Get-Pm10Grade $pm10))
초미세먼지: $pm25 ㎍/㎥ ($(Get-Pm25Grade $pm25))

"@
}
catch {
    $text = @"
===== $stamp · $Place =====
[실패] 날씨 정보를 가져오지 못했습니다: $($_.Exception.Message)

"@
}

Add-Content -Path $OutFile -Value $text -Encoding UTF8
Write-Output $text

$baseUrl = "https://swasthyahospital.com/img/"
$localBase = "img/"

$images = @(
    "favicon.png",
    "logo.png",
    "slider/slide4-1.jpg",
    "slider/slide4-4.jpg",
    "slider/slide4-2.jpg",
    "slider/slide4-3.jpg",
    "about/about1.png",
    "team/team22.png",
    "team/team23.png",
    "department/department4.jpg",
    "department/department3.jpg",
    "ambulance.jpg",
    "figure/figure1.jpg",
    "figure/figure9.jpg",
    "testimonial/testimonial3.jpg",
    "footerlogo.png"
)

foreach ($image in $images) {
    $url = $baseUrl + $image
    $localPath = $localBase + $image
    $localDir = Split-Path $localPath -Parent

    if (!(Test-Path $localDir)) {
        New-Item -ItemType Directory -Path $localDir -Force
    }

    try {
        Invoke-WebRequest -Uri $url -OutFile $localPath -ErrorAction Stop
        Write-Host "Downloaded: $image"
    } catch {
        Write-Host "Failed to download: $image - $($_.Exception.Message)"
    }
}

Write-Host "Image download process completed."

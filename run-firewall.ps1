$sh = New-Object -ComObject Shell.Application
$sh.ShellExecute("powershell.exe", "-NoProfile -WindowStyle Hidden -Command netsh advfirewall firewall add rule name=VitePort5000 dir=in action=allow protocol=TCP localport=5000 profile=any", "", "runas", 0)

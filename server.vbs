' Starts the local site server hidden on port 80.
Option Explicit
Dim sh, folder, py
folder = Left(WScript.ScriptFullName, InStrRev(WScript.ScriptFullName, "\"))
py = "C:\Users\eyupe\AppData\Local\Microsoft\WindowsApps\pythonw.exe"
Set sh = CreateObject("WScript.Shell")
sh.Run """" & py & """ -m http.server 80 --directory """ & folder & """", 0, False

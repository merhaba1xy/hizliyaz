' Opens Hizli Yaz as a chromeless app window at http://hizliyaz.localhost/
Option Explicit
Dim sh, folder, http, i, ok, edge
folder = Left(WScript.ScriptFullName, InStrRev(WScript.ScriptFullName, "\"))
edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
Set sh = CreateObject("WScript.Shell")

sh.Run "wscript.exe """ & folder & "server.vbs""", 0, True

Set http = CreateObject("MSXML2.XMLHTTP")
For i = 1 To 40
  ok = False
  On Error Resume Next
  http.Open "GET", "http://hizliyaz.localhost/", False
  http.Send
  ok = (Err.Number = 0 And http.Status = 200)
  Err.Clear
  On Error GoTo 0
  If ok Then Exit For
  WScript.Sleep 250
Next

sh.Run """" & edge & """ --app=http://hizliyaz.localhost/ --window-size=1280,820", 1, False

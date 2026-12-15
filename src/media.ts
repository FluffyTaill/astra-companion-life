// What is playing: the title and the artist from Windows' own media controls (what the volume pop-up
// shows), asked every 12 s while the function is on. Nothing is recorded and no sound is heard.
import * as import_node_child_process from "node:child_process";

// waits for a WinRT call in Windows PowerShell (shared with the text reading in eyes.ts)
export const AWAIT_PS = `
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation\`1' })[0]
function Await($op, $type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(15000) | Out-Null; $t.Result }`;
export const MEDIA_PS = `
[Console]::OutputEncoding = [Text.Encoding]::UTF8
${AWAIT_PS}
$null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager, Windows.Media.Control, ContentType = WindowsRuntime]
$null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties, Windows.Media.Control, ContentType = WindowsRuntime]
$mgr = Await ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager]::RequestAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager])
while ($true) {
  $o = @{ title = ''; artist = ''; playing = $false; app = '' }
  try {
    $s = $mgr.GetCurrentSession()
    if ($s) {
      $p = Await ($s.TryGetMediaPropertiesAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties])
      $o = @{ title = "$($p.Title)"; artist = "$($p.Artist)"; playing = ("$($s.GetPlaybackInfo().PlaybackStatus)" -eq 'Playing'); app = "$($s.SourceAppUserModelId)" }
    }
  } catch {}
  [Console]::Out.WriteLine((ConvertTo-Json $o -Compress)); [Console]::Out.Flush()
  Start-Sleep -Seconds 12
}`;
export function parseMedia(line) {
  try {
    const m = JSON.parse(line);
    const t = (x) => String(x || "").replace(/\s+/g, " ").trim().slice(0, 120);
    // " - Topic" is what YouTube adds to an artist's own channel
    return { title: t(m.title), artist: t(m.artist).replace(/ - Topic$/, ""), playing: !!m.playing, app: t(m.app).toLowerCase() };
  } catch {
    return null;
  }
}
// → stop(); `onMedia` hears each look
export function watchMedia(onMedia) {
  let child = null, stopped = false;
  const start = () => {
    if (stopped) return;
    child = import_node_child_process.spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(MEDIA_PS, "utf16le").toString("base64")],
      { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] });
    child.unref();
    child.stdout.unref?.();
    child.stdout.setEncoding("utf8");
    let buf = "";
    child.stdout.on("data", (d) => {
      const lines = (buf += d).split(/\r?\n/);
      buf = lines.pop();
      for (const l of lines) {
        const m = parseMedia(l.replace(/^﻿/, ""));
        if (m) onMedia(m);
      }
    });
    child.on("error", () => {});
    child.on("exit", () => setTimeout(start, 60000).unref());
  };
  start();
  return () => {
    stopped = true;
    child?.kill();
  };
}

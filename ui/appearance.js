
function applyAppearance(a) {
  const root=document.documentElement,theme=["astra","gothic","violet","light"].includes(a?.theme)?a.theme:"astra";
  root.dataset.clTheme=theme; root.dataset.clCompact=String(a?.compact===true);
  const props=["--accent","--accent-soft","--accent-text","--on-accent","--color-accent-hover","--color-toggle-on","--color-link"];
  props.forEach(p=>root.style.removeProperty(p));
  if(!/^#[0-9a-f]{6}$/i.test(a?.accent||"")) return;
  const hex=a.accent;
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const linear=rgb.map(n=>{n/=255;return n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4});
  const luminance=.2126*linear[0]+.7152*linear[1]+.0722*linear[2];
  const dark=theme==="light" || (theme==="astra" && root.dataset.theme==="light");
  const text="#"+rgb.map(n=>Math.round(n*(dark ? .53 : .55)+(dark?0:255*.45)).toString(16).padStart(2,"0")).join("");
  root.style.setProperty("--accent",hex);root.style.setProperty("--accent-soft",hex+"26");
  root.style.setProperty("--on-accent",luminance>.179?"#15111c":"#fff");
  root.style.setProperty("--accent-text",text);root.style.setProperty("--color-link",text);
  root.style.setProperty("--color-accent-hover",hex);root.style.setProperty("--color-toggle-on",hex);
}

export const styles = `
:root{
  --bg:#050915;
  --panel: rgba(13,18,34,0.68);
  --panel2: rgba(8,12,24,0.78);
  --txt:#F4F7FF;
  --muted: rgba(244,247,255,0.74);
  --gold1:#FFE08A;
  --gold2:#FFB100;
  --blue1:#2D7CFF;
  --blue2:#1B4DBA;
  --line: rgba(255,255,255,0.14);
  --shadow: 0 30px 90px rgba(0,0,0,0.70);
  --shadow2: 0 18px 55px rgba(0,0,0,0.55);
  --r: 18px;
  --r2: 24px;
  --sans: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}
*{ box-sizing:border-box; }
a{ color:inherit; text-decoration:none; }
body{ font: 15px/1.55 var(--sans); color: var(--txt); background: var(--bg); }

.bg{
  position: fixed; inset: 0; z-index: -3;
  background:
    radial-gradient(1100px 680px at 20% 10%, rgba(45,124,255,.18), transparent 55%),
    radial-gradient(900px 560px at 80% 15%, rgba(255,177,0,.14), transparent 55%),
    radial-gradient(1000px 680px at 60% 95%, rgba(34,211,238,.08), transparent 55%),
    linear-gradient(180deg, #050915 0%, #050915 55%, #040712 100%);
}
.grid{
  position: fixed; inset: 0; z-index: -2; opacity: .14; pointer-events:none;
  background-image:
    linear-gradient(to right, rgba(255,255,255,.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.09) 1px, transparent 1px);
  background-size: 70px 70px;
  mask-image: radial-gradient(820px 520px at 50% 18%, #000, transparent 70%);
}

.shell{ max-width: 1200px; margin: 0 auto; padding: 22px 16px 80px; }
.topbar{
  display:flex; align-items:center; justify-content:center;
  height: 34px; font-weight: 900; font-size: 12px;
  background: rgba(0,0,0,.55); border-bottom: 1px solid rgba(255,255,255,.12);
}
.topbar b{ color: var(--gold2); letter-spacing:.5px; }

.nav{
  position: sticky; top: 0; z-index: 50;
  backdrop-filter: blur(14px);
  background: rgba(6,10,22,.72);
  border-bottom: 1px solid rgba(255,255,255,.10);
}
.navin{
  max-width: 1200px; margin:0 auto; padding: 12px 16px;
  display:flex; align-items:center; justify-content:space-between; gap: 14px;
}
.brand{ display:flex; align-items:center; gap: 10px; font-weight: 1000; letter-spacing:.6px; }
.brand img{ width: 26px; height: 26px; }
.links{
  display:flex; gap: 18px; font-weight: 850; color: rgba(255,255,255,.86);
}
.links a{ opacity:.90; }
.links a:hover{ opacity:1; }
.actions{ display:flex; gap: 10px; align-items:center; }
.btn{
  display:inline-flex; align-items:center; justify-content:center;
  padding: 10px 14px; border-radius: 12px;
  border: 1px solid rgba(255,255,255,.16);
  background: rgba(255,255,255,.06);
  color: var(--txt); font-weight: 950; cursor: pointer;
}
.btn.gold{
  background: linear-gradient(180deg, var(--gold1) 0%, var(--gold2) 100%);
  border-color: rgba(255,177,0,.38);
  color: #1A1408;
  box-shadow: 0 14px 46px rgba(255,177,0,.18);
}
.btn.blue{
  background: linear-gradient(180deg, var(--blue1) 0%, var(--blue2) 100%);
  border-color: rgba(45,124,255,.40);
}

.hamburger{ display:none; width:42px; height:42px; border-radius:12px; }
.hamburger span{ width:18px; height:2px; background: rgba(255,255,255,.86); display:block; border-radius:2px; }
.hamburger .stack{ display:grid; gap:5px; }

@media(max-width: 980px){
  .links{ display:none; }
  .hamburger{ display:inline-flex; align-items:center; justify-content:center; }
}

.hero{
  margin-top: 18px;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.12);
  box-shadow: var(--shadow);
  position: relative;
  background: #0A0F24;
}
.hero::before{
  content:""; position:absolute; inset:0;
  background:
    linear-gradient(90deg, rgba(6,10,22,.93) 0%, rgba(6,10,22,.72) 35%, rgba(6,10,22,.35) 62%, rgba(6,10,22,.82) 100%),
    url("/assets/hero.png");
  background-size: cover; background-position: center;
  filter: saturate(1.08) contrast(1.06);
  transform: scale(1.02);
}
.hero::after{
  content:""; position:absolute; inset:0;
  background:
    radial-gradient(980px 520px at 18% 35%, rgba(45,124,255,.22), transparent 60%),
    radial-gradient(720px 420px at 75% 26%, rgba(255,177,0,.18), transparent 60%);
  pointer-events:none;
}
.heroin{
  position: relative;
  padding: 34px;
  display:grid;
  grid-template-columns: 1.05fr .95fr;
  gap: 24px;
  align-items: center;
}
@media(max-width: 980px){
  .heroin{ grid-template-columns: 1fr; padding: 22px; }
}

.h1{ font-size: 46px; line-height:1.05; letter-spacing: -0.9px; font-weight: 1100; margin:0 0 10px; }
.sub{ font-size: 18px; font-weight: 900; color: rgba(255,255,255,.92); }
.sub .t{ color: var(--gold2); }
.bullets{ margin: 16px 0 0; padding-left: 18px; color: rgba(255,255,255,.86); font-weight: 850; }
.bullets li{ margin: 7px 0; }
.ctaRow{ display:flex; gap: 12px; flex-wrap: wrap; margin-top: 18px; }

.miniPrice{
  margin-top: 14px;
  display:flex; gap: 14px; align-items:center; flex-wrap: wrap;
  background: rgba(0,0,0,.28);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 16px;
  padding: 10px 12px;
  font-weight: 900;
}
.miniPrice b{ color: var(--gold2); }
.pill{
  border: 1px dashed rgba(255,255,255,.22);
  padding: 8px 10px;
  border-radius: 14px;
  font-weight: 950;
  background: rgba(255,255,255,.05);
}

.presale{
  background: rgba(8,12,24,.76);
  border: 1px solid rgba(255,255,255,.16);
  border-radius: 18px;
  box-shadow: var(--shadow2);
  backdrop-filter: blur(12px);
  overflow: hidden;
}
.presaleTop{
  padding: 16px 16px 12px;
  border-bottom: 1px solid rgba(255,255,255,.10);
}
.presaleTitle{ font-weight: 1100; letter-spacing:.2px; margin:0 0 6px; }
.psGrid{ display:grid; grid-template-columns: 1fr auto; gap: 12px; align-items:start; }
.psList{ margin: 0; padding-left: 18px; color: rgba(255,255,255,.86); font-weight: 850; }
.psList li{ margin: 6px 0; }
.priceBig{ font-size: 34px; font-weight: 1200; }
.priceBig .d{ font-size: 20px; vertical-align: top; opacity: .95; }

.psBody{ padding: 12px 16px 16px; }
.tokensLeft{
  display:flex; justify-content:space-between; align-items:center; gap: 10px;
  background: rgba(0,0,0,.28);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 14px;
  padding: 10px 12px;
  font-weight: 950;
  margin-top: 10px;
}
.tokensLeft b{ color: #32D3FF; } /* like screenshot turquoise */

.chartWrap{
  margin-top: 12px;
  border-radius: 14px;
  overflow:hidden;
  border: 1px solid rgba(255,255,255,.10);
  background: rgba(0,0,0,.28);
  position: relative;
}
.chartWrap canvas{ width: 100%; height: 170px; display:block; }
.chartTag{
  position:absolute; right: 12px; bottom: 12px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255,177,0,.30);
  background: rgba(0,0,0,.35);
  color: var(--gold2);
  font-weight: 1000;
}

.psActions{
  display:flex; gap: 10px; margin-top: 12px;
}
.psActions .btn{ flex: 1; }

.partners{
  position: relative;
  padding: 14px 18px;
  background: rgba(0,0,0,.26);
  border-top: 1px solid rgba(255,255,255,.10);
  display:flex; justify-content:center;
}
.partners img{ max-width: 940px; width: 100%; opacity: .95; }

.cards{ margin-top: 18px; display:grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
@media(max-width: 980px){ .cards{ grid-template-columns: 1fr; } }
.card{
  border-radius: 16px;
  overflow:hidden;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.05);
  box-shadow: 0 16px 46px rgba(0,0,0,.38);
}
.card img{ width: 100%; height: 170px; object-fit: cover; display:block; }
.card .cap{ padding: 12px 14px; font-weight: 1050; }
.footer{ margin-top: 26px; text-align:center; color: rgba(255,255,255,.60); font-weight: 850; font-size: 12px; }
`;

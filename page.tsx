import Link from "next/link";
export default function Dashboard(){
  return (
    <div style={{minHeight:"100vh", background:"#050915", color:"#F3F6FF", padding:18, fontFamily:"ui-sans-serif,system-ui"}}>
      <div style={{maxWidth:1100, margin:"0 auto", border:"1px solid rgba(255,255,255,.14)", borderRadius:18, background:"rgba(255,255,255,.06)", padding:18}}>
        <div style={{display:"flex", justifyContent:"space-between", gap:12, flexWrap:"wrap", alignItems:"center"}}>
          <b>HELIOGRID Dashboard (Mock)</b>
          <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
            <Link href="/" style={{textDecoration:"none", color:"#F3F6FF", padding:"10px 14px", border:"1px solid rgba(255,255,255,.16)", borderRadius:12, background:"rgba(255,255,255,.06)", fontWeight:900}}>← Back</Link>
            <a href="#" style={{textDecoration:"none", color:"#1A1408", padding:"10px 14px", border:"1px solid rgba(255,177,0,.38)", borderRadius:12, background:"linear-gradient(180deg,#FFE08A,#FFB100)", fontWeight:950}}>Connect Wallet</a>
          </div>
        </div>
        <p style={{fontSize:12, color:"rgba(255,255,255,.70)", fontWeight:850, marginTop:10}}>
          Placeholder. Next: packages, credits, instances, billing.
        </p>
      </div>
    </div>
  );
}

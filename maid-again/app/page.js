'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import { supabase } from '../lib/supabase';

const COLORS = ["Dusty Rose","Blush","Champagne","Sage Green","Dusty Blue","Navy","Burgundy","Mauve","Terracotta","Coral","Lavender","Hunter Green","Black","Slate Gray","Ice Blue","Gold","Rose Gold","Emerald","Plum","Taupe","Cognac","Teal","Baby Pink","Mocha","Wine"];
const SIZES = ["0","2","4","6","8","10","12","14","16","18","20","22","24","26","28"];
const CONDITIONS = ["New with tags","Like new","Gently used","Visible wear"];
const STYLE_LIST = ["Long/Maxi","Midi","Short/Mini","A-Line","Mermaid","Empire Waist","Wrap","Off-Shoulder","One-Shoulder","Strapless","V-Neck","Halter"];
const MATERIALS = ["Chiffon","Satin","Tulle","Velvet","Lace","Crepe","Sequin","Jersey","Organza","Charmeuse","Mesh"];
const BRANDS = ["Azazie","Birdy Grey","David Bridal","BHLDN","Jenny Yoo","Show Me Your Mumu","Dessy","Alfred Sung","Bill Levkoff","Lulus","Revelry","Kennedy Blue","Other"];
const HEIGHT_LIST = ["Under 5ft","5ft 0-2in","5ft 3-5in","5ft 6-8in","5ft 9-11in","6ft+"];
const SHIP_OPTS = ["Standard 5-7 days","Expedited 2-3 days","Local Pickup","All Options"];
const CHX = {"Dusty Rose":"#DCAE96","Blush":"#F2C4C4","Champagne":"#F7E7CE","Sage Green":"#B2BDA0","Dusty Blue":"#8BA7BF","Navy":"#1B2A4A","Burgundy":"#6B1C2A","Mauve":"#C9A0B5","Terracotta":"#C4704B","Coral":"#F08080","Lavender":"#B4A7D6","Hunter Green":"#355E3B","Black":"#1A1A1A","Slate Gray":"#708090","Ice Blue":"#C5DCE8","Gold":"#D4AF37","Rose Gold":"#C7938E","Emerald":"#3B7A57","Plum":"#6B3A6B","Taupe":"#B5A999","Cognac":"#9A5B3E","Teal":"#367588","Baby Pink":"#F4C2C2","Mocha":"#967259","Wine":"#722F37"};

const t = { bg:"#FDFBF9", bg2:"#F7F3EF", bg3:"#EDE8E1", fg:"#2C2420", fg2:"#6B5E54", fg3:"#9B8E84", ac:"#C4856C", ac2:"#A66B52", acs:"#F0DDD4", ff:"'Cormorant Garamond',Georgia,serif", fb:"'DM Sans',system-ui,sans-serif", r:12, rs:8 };

function DressCard({ l, onClick }) {
  const pct = l.original_price ? Math.round((1 - l.price / l.original_price) * 100) : 0;
  const img = l.images?.[0]?.image_url || l.photos?.[0] || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=530&fit=crop';
  return (
    <div onClick={onClick} style={{ background:"white", borderRadius:t.r, overflow:"hidden", border:"1px solid "+t.bg3, cursor:"pointer", position:"relative" }}>
      <div style={{ position:"absolute", top:10, left:10, fontSize:".66rem", padding:"3px 9px", borderRadius:20, background:"rgba(255,255,255,.9)", fontWeight:600, color:t.fg2, zIndex:1 }}>{l.condition}</div>
      {l.bust_measurement && <div style={{ position:"absolute", top:32, left:10, fontSize:".6rem", padding:"2px 7px", borderRadius:20, background:"rgba(46,125,50,.85)", color:"white", fontWeight:700, zIndex:1 }}>Verified</div>}
      <img src={img} alt="" style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", background:t.bg2, display:"block" }} loading="lazy" />
      <div style={{ padding:"12px 14px 14px" }}>
        <div style={{ fontSize:".68rem", textTransform:"uppercase", letterSpacing:".08em", color:t.fg3, fontWeight:600 }}>{l.brand}</div>
        <div style={{ fontFamily:t.ff, fontSize:"1.05rem", fontWeight:600, margin:"3px 0 7px", lineHeight:1.3 }}>{l.title}</div>
        <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:8 }}>
          <span style={{ fontSize:".7rem", padding:"2px 9px", borderRadius:20, background:t.bg2, color:t.fg2 }}>Size {l.size}</span>
          <span style={{ fontSize:".7rem", padding:"2px 9px", borderRadius:20, background:t.bg2, color:t.fg2 }}>{l.color}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          <strong style={{ fontSize:"1.05rem", color:t.ac2, fontWeight:700 }}>${l.price}</strong>
          {l.original_price && <s style={{ fontSize:".82rem", color:t.fg3 }}>${l.original_price}</s>}
          {pct > 0 && <span style={{ fontSize:".68rem", color:"#2e7d32", fontWeight:600 }}>{pct}% off</span>}
        </div>
      </div>
    </div>
  );
}

function HomePage({ go, listings }) {
  const [q, setQ] = useState('');
  return (
    <div>
      <section style={{ padding:"70px 20px 50px", textAlign:"center", background:"linear-gradient(180deg,"+t.acs+" 0%,"+t.bg+" 100%)" }}>
        <div style={{ display:"inline-block", fontSize:".75rem", fontWeight:600, textTransform:"uppercase", letterSpacing:".12em", color:t.ac2, background:"white", padding:"6px 16px", borderRadius:20, marginBottom:16, border:"1px solid "+t.acs }}>The Bridesmaid Dress Marketplace</div>
        <h1 style={{ fontFamily:t.ff, fontSize:"clamp(2.2rem,5vw,3.5rem)", fontWeight:700, lineHeight:1.1, marginBottom:14 }}>Give your dress a<br/>second aisle moment</h1>
        <p style={{ fontSize:"1.05rem", color:t.fg2, maxWidth:500, margin:"0 auto 28px" }}>Buy and sell pre-loved bridesmaid dresses. Save money, reduce waste, look stunning.</p>
        <div style={{ maxWidth:460, margin:"0 auto", position:"relative" }}>
          <input style={{ width:"100%", padding:"14px 18px", borderRadius:50, border:"1.5px solid "+t.bg3, background:"white", fontSize:"1rem", outline:"none" }} placeholder="Search by color, brand, size..." value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&q.trim()&&go({p:'browse',search:q})} />
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:36, marginTop:32 }}>
          <div><strong style={{ fontFamily:t.ff, fontSize:"1.7rem", display:"block" }}>{listings.length}</strong><span style={{ fontSize:".75rem", color:t.fg3, textTransform:"uppercase" }}>Dresses</span></div>
          <div><strong style={{ fontFamily:t.ff, fontSize:"1.7rem", display:"block" }}>25</strong><span style={{ fontSize:".75rem", color:t.fg3, textTransform:"uppercase" }}>Colors</span></div>
          <div><strong style={{ fontFamily:t.ff, fontSize:"1.7rem", display:"block" }}>13</strong><span style={{ fontSize:".75rem", color:t.fg3, textTransform:"uppercase" }}>Brands</span></div>
        </div>
      </section>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 20px" }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.4rem", fontWeight:600, margin:"28px 0 16px" }}>Shop by Color</h3>
        <div style={{ display:"flex", gap:10, overflowX:"auto", paddingBottom:10 }}>
          {COLORS.slice(0,15).map(c=>(
            <div key={c} onClick={()=>go({p:'browse',color:c})} style={{ flexShrink:0, display:"flex", alignItems:"center", gap:8, padding:"9px 16px", borderRadius:50, border:"1.5px solid "+t.bg3, background:"white", fontSize:".83rem", fontWeight:500, cursor:"pointer", whiteSpace:"nowrap" }}>
              <div style={{ width:13, height:13, borderRadius:"50%", background:CHX[c], border:"1px solid rgba(0,0,0,.08)" }}/>{c}
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.4rem", fontWeight:600, margin:"28px 0 16px" }}>Recently Listed</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:18, paddingBottom:40 }}>
          {listings.slice(0,4).map(l=><DressCard key={l.id} l={l} onClick={()=>go({p:'detail',id:l.id})} />)}
        </div>
        {listings.length===0 && <p style={{ textAlign:"center", color:t.fg3, padding:"40px 0" }}>No dresses listed yet. Be the first to sell!</p>}
        <div style={{ textAlign:"center", paddingBottom:30 }}>
          <button onClick={()=>go({p:'browse'})} style={{ padding:"13px 24px", borderRadius:t.rs, fontSize:".88rem", fontWeight:600, border:"1.5px solid "+t.bg3, background:"white", color:t.fg, cursor:"pointer" }}>Browse All Dresses</button>
        </div>
      </div>
    </div>
  );
}

function BrowsePage({ go, listings, init }) {
  const [f, setF] = useState({ colors:init?.color?[init.color]:[], sizes:[], minP:'', maxP:'', search:init?.search||'' });
  const tog = (k,v) => setF(p=>({...p,[k]:p[k].includes(v)?p[k].filter(x=>x!==v):[...p[k],v]}));
  const res = useMemo(()=>listings.filter(l=>{
    if(f.colors.length&&!f.colors.includes(l.color))return false;
    if(f.sizes.length&&!f.sizes.includes(l.size))return false;
    if(f.minP&&l.price<+f.minP)return false;
    if(f.maxP&&l.price>+f.maxP)return false;
    if(f.search&&!(l.title+' '+l.brand+' '+l.color+' '+(l.description||'')).toLowerCase().includes(f.search.toLowerCase()))return false;
    return true;
  }),[listings,f]);
  const inp = { width:"100%", padding:"7px 11px", borderRadius:t.rs, border:"1.5px solid "+t.bg3, fontSize:".83rem", outline:"none" };
  const lab = { fontSize:".72rem", textTransform:"uppercase", letterSpacing:".1em", color:t.fg3, fontWeight:600, marginBottom:8, display:"block" };
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 20px" }}>
      <button onClick={()=>go({p:'home'})} style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:".83rem", color:t.fg2, padding:"10px 0", cursor:"pointer", background:"none", border:"none" }}>Back</button>
      <h2 style={{ fontFamily:t.ff, fontSize:"1.5rem", marginBottom:3 }}>Browse Dresses{f.colors.length===1?' in '+f.colors[0]:''}</h2>
      <p style={{ color:t.fg3, fontSize:".88rem", marginBottom:14 }}>{res.length} found</p>
      <div style={{ display:"flex", gap:22, padding:"24px 0" }}>
        <div style={{ width:220, flexShrink:0 }}>
          <div style={{ marginBottom:18 }}><span style={lab}>Search</span><input style={inp} placeholder="Keyword..." value={f.search} onChange={e=>setF(p=>({...p,search:e.target.value}))}/></div>
          <div style={{ marginBottom:18 }}><span style={lab}>Price</span><div style={{ display:"flex", gap:8 }}><input style={{...inp,width:75}} placeholder="Min" type="number" value={f.minP} onChange={e=>setF(p=>({...p,minP:e.target.value}))}/><span>-</span><input style={{...inp,width:75}} placeholder="Max" type="number" value={f.maxP} onChange={e=>setF(p=>({...p,maxP:e.target.value}))}/></div></div>
          <div style={{ marginBottom:18 }}><span style={lab}>Color</span>{COLORS.slice(0,10).map(c=><label key={c} style={{ display:"flex", alignItems:"center", gap:7, fontSize:".83rem", padding:"3px 0", cursor:"pointer" }}><input type="checkbox" checked={f.colors.includes(c)} onChange={()=>tog('colors',c)} style={{ accentColor:t.ac }}/><div style={{ width:11, height:11, borderRadius:"50%", background:CHX[c] }}/>{c}</label>)}</div>
          <div style={{ marginBottom:18 }}><span style={lab}>Size</span>{SIZES.slice(0,10).map(s=><label key={s} style={{ display:"flex", alignItems:"center", gap:7, fontSize:".83rem", padding:"3px 0", cursor:"pointer" }}><input type="checkbox" checked={f.sizes.includes(s)} onChange={()=>tog('sizes',s)} style={{ accentColor:t.ac }}/>{s}</label>)}</div>
        </div>
        <div style={{ flex:1, display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14, alignContent:"start" }}>
          {res.length===0&&<div style={{ textAlign:"center", padding:"50px 20px", color:t.fg3 }}>No dresses match.</div>}
          {res.map(l=><DressCard key={l.id} l={l} onClick={()=>go({p:'detail',id:l.id})}/>)}
        </div>
      </div>
    </div>
  );
}

function DetailPage({ go, l, user }) {
  const [ii, setII] = useState(0);
  const [modal, setModal] = useState(null);
  const [ae, setAE] = useState('');
  const [alertSet, setAlertSet] = useState(false);
  const [my, setMy] = useState({ bust:'', waist:'', hips:'', len:'' });
  const [fitR, setFitR] = useState(null);
  const [msg, setMsg] = useState('');

  if (!l) return <div style={{ textAlign:"center", padding:60, color:t.fg3 }}>Not found</div>;
  const pct = l.original_price ? Math.round((1 - l.price / l.original_price) * 100) : 0;
  const m = l.bust_measurement ? { bust:l.bust_measurement, waist:l.waist_measurement, hips:l.hips_measurement, len:l.length_measurement } : null;
  const photos = l.images?.map(i=>i.image_url) || l.photos || [];

  useEffect(()=>{
    if(!m)return;
    const vals=[my.bust,my.waist,my.hips,my.len];
    if(!vals.some(v=>v)){setFitR(null);return}
    const diffs=[];
    if(my.bust)diffs.push(Math.abs(+my.bust-m.bust));
    if(my.waist)diffs.push(Math.abs(+my.waist-m.waist));
    if(my.hips)diffs.push(Math.abs(+my.hips-m.hips));
    if(my.len)diffs.push(Math.abs(+my.len-m.len));
    if(!diffs.length)return;
    const mx=Math.max(...diffs);
    setFitR(mx<=1?'good':mx<=2?'close':'off');
  },[my]);

  const act = async (type) => {
    if(!user){setModal('auth');return}
    if(type==='buy'||type==='contact'){
      setModal(type);
    }
  };

  const sendRequest = async (type) => {
    await supabase.from('purchase_requests').insert({
      listing_id: l.id,
      buyer_id: user.id,
      seller_id: l.user_id,
      message: type === 'buy' ? 'Purchase request' : msg,
      status: 'pending'
    });
    setModal('sent');
  };

  const setAlert = async () => {
    if(!ae.includes('@')) return;
    await supabase.from('dress_alerts').insert({ email:ae, brand:l.brand, color:l.color, style:l.style });
    setAlertSet(true);
  };

  const box = { padding:"16px 18px", background:t.bg2, borderRadius:t.r, marginBottom:18 };
  const al = { fontSize:".68rem", textTransform:"uppercase", letterSpacing:".08em", color:t.fg3, display:"block", marginBottom:1 };
  const av = { fontSize:".88rem", fontWeight:500 };
  const btn = { padding:"13px 24px", borderRadius:t.rs, fontSize:".88rem", fontWeight:600, border:"none", cursor:"pointer", width:"100%" };

  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 20px" }}>
      <button onClick={()=>go({p:'browse'})} style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:".83rem", color:t.fg2, padding:"10px 0", cursor:"pointer", background:"none", border:"none" }}>Back</button>
      <div style={{ display:"flex", gap:36, padding:"24px 0 50px", flexWrap:"wrap" }}>
        <div style={{ width:"55%", minWidth:280, flexShrink:0 }}>
          {photos.length > 0 && <img src={photos[ii]} alt="" style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", borderRadius:t.r, background:t.bg2, display:"block" }}/>}
          {photos.length>1&&<div style={{ display:"flex", gap:7, marginTop:9 }}>{photos.map((p,i)=><img key={i} src={p} alt="" onClick={()=>setII(i)} style={{ width:65, height:65, objectFit:"cover", borderRadius:t.rs, cursor:"pointer", border:i===ii?"2px solid "+t.ac:"2px solid transparent" }}/>)}</div>}
        </div>
        <div style={{ flex:1, minWidth:280 }}>
          <div style={{ fontSize:".73rem", textTransform:"uppercase", letterSpacing:".1em", color:t.fg3, fontWeight:600 }}>{l.brand}</div>
          <h1 style={{ fontFamily:t.ff, fontSize:"1.9rem", fontWeight:700, margin:"6px 0 14px", lineHeight:1.2 }}>{l.title}</h1>
          <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:14 }}>
            <strong style={{ fontSize:"1.7rem", color:t.ac2, fontWeight:700 }}>${l.price}</strong>
            {l.original_price&&<s style={{ fontSize:"1rem", color:t.fg3 }}>${l.original_price}</s>}
            {pct>0&&<span style={{ fontSize:".78rem", color:"#2e7d32", fontWeight:600, background:"#e8f5e9", padding:"3px 10px", borderRadius:20 }}>Save {pct}%</span>}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, ...box }}>
            <div><span style={al}>Size</span><span style={av}>{l.size}{l.altered_size&&l.altered_size!==l.size?' (altered to '+l.altered_size+')':''}</span></div>
            <div><span style={al}>Color</span><span style={{...av,display:"flex",alignItems:"center",gap:5}}><div style={{ width:11,height:11,borderRadius:"50%",background:CHX[l.color] }}/>{l.color}</span></div>
            <div><span style={al}>Style</span><span style={av}>{l.style}</span></div>
            <div><span style={al}>Material</span><span style={av}>{l.material}</span></div>
            <div><span style={al}>Condition</span><span style={av}>{l.condition}</span></div>
            <div><span style={al}>Height</span><span style={av}>{l.height}</span></div>
            <div style={{ gridColumn:"1/-1" }}><span style={al}>Shipping</span><span style={av}>{l.shipping}{l.expedited_fee?' (+$'+l.expedited_fee+' express)':''}</span></div>
            {l.alteration_notes&&<div style={{ gridColumn:"1/-1" }}><span style={al}>Alterations</span><span style={av}>{l.alteration_notes}</span></div>}
          </div>
          {m&&<div>
            <div style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".1em", color:t.fg3, fontWeight:600, marginBottom:8 }}>Measurements (inches)</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, ...box }}>
              {[['bust','Bust'],['waist','Waist'],['hips','Hips'],['len','Length']].map(([k,label])=><div key={k} style={{ textAlign:"center" }}><span style={{ fontSize:"1.1rem", fontWeight:700, display:"block" }}>{m[k]}</span><span style={{ fontSize:".62rem", textTransform:"uppercase", color:t.fg3 }}>{label}</span></div>)}
            </div>
            <div style={{ background:"white", border:"1.5px solid "+t.bg3, borderRadius:t.r, padding:"14px 18px", marginBottom:20 }}>
              <h4 style={{ fontFamily:t.ff, fontSize:"1rem", marginBottom:10 }}>Will this fit me?</h4>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:7 }}>
                {['bust','waist','hips','len'].map(k=><div key={k}><span style={{ fontSize:".7rem", color:t.fg2, display:"block", marginBottom:2 }}>My {k==='len'?'length':k}</span><input type="number" placeholder={String(m[k])} value={my[k]} onChange={e=>setMy(p=>({...p,[k]:e.target.value}))} style={{ width:"100%", padding:"5px 7px", borderRadius:6, border:"1.5px solid "+t.bg3, fontSize:".83rem", outline:"none" }}/></div>)}
              </div>
              {fitR==='good'&&<div style={{ marginTop:10, padding:"9px 12px", borderRadius:8, fontSize:".83rem", fontWeight:500, background:"#e8f5e9", color:"#2e7d32" }}>Great fit! Within 1 inch.</div>}
              {fitR==='close'&&<div style={{ marginTop:10, padding:"9px 12px", borderRadius:8, fontSize:".83rem", fontWeight:500, background:"#fff8e1", color:"#e65100" }}>Close, within 2 inches. Minor alterations may help.</div>}
              {fitR==='off'&&<div style={{ marginTop:10, padding:"9px 12px", borderRadius:8, fontSize:".83rem", fontWeight:500, background:"#fce4ec", color:"#c62828" }}>3+ inch difference. Alterations likely needed.</div>}
            </div>
          </div>}
          <div style={{ fontSize:".93rem", color:t.fg2, lineHeight:1.7, marginBottom:20 }}><h4 style={{ fontFamily:t.ff, fontSize:"1.1rem", marginBottom:6, color:t.fg }}>Description</h4>{l.description}</div>
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:14, background:t.bg2, borderRadius:t.r, marginBottom:18 }}>
            <div style={{ width:40, height:40, borderRadius:"50%", background:t.acs, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:t.ff, fontSize:"1.1rem", fontWeight:700, color:t.ac2 }}>{(l.seller_name||'S')[0]}</div>
            <div><div style={{ fontWeight:600, fontSize:".9rem" }}>{l.seller_name||'Seller'}</div><div style={{ fontSize:".78rem", color:t.fg3 }}>{l.seller_location||''}</div></div>
          </div>
          <div style={{ display:"flex", gap:9, marginBottom:14 }}>
            <button style={{ ...btn, background:t.ac, color:"white" }} onClick={()=>act('buy')}>Request to Buy</button>
            <button style={{ ...btn, background:"white", border:"1.5px solid "+t.bg3, color:t.fg }} onClick={()=>act('contact')}>Contact Seller</button>
          </div>
          <div style={{ background:t.acs, border:"1.5px solid "+t.ac, borderRadius:t.r, padding:"14px 18px" }}>
            <h4 style={{ fontFamily:t.ff, fontSize:".95rem", marginBottom:3, color:t.ac2 }}>Same Dress Alert</h4>
            <p style={{ fontSize:".8rem", color:t.fg2, marginBottom:8 }}>Get notified when another {l.brand} {l.color} is listed.</p>
            {alertSet?<div style={{ fontSize:".83rem", color:t.ac2, fontWeight:600 }}>Alert set!</div>
            :<div style={{ display:"flex", gap:7 }}><input style={{ flex:1, padding:"7px 11px", borderRadius:t.rs, border:"1.5px solid rgba(166,107,82,.3)", fontSize:".83rem", outline:"none", background:"white" }} placeholder="your@email.com" value={ae} onChange={e=>setAE(e.target.value)}/><button style={{ padding:"7px 16px", borderRadius:t.rs, border:"none", background:t.ac, color:"white", fontWeight:600, fontSize:".83rem", cursor:"pointer" }} onClick={setAlert}>Set Alert</button></div>}
          </div>
        </div>
      </div>
      {modal==='auth'&&<div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={()=>setModal(null)}><div style={{ background:"white", borderRadius:t.r, padding:28, maxWidth:420, width:"100%" }} onClick={e=>e.stopPropagation()}><h3 style={{ fontFamily:t.ff, fontSize:"1.3rem", marginBottom:10 }}>Sign in required</h3><p style={{ color:t.fg2, fontSize:".88rem", marginBottom:18 }}>Create a free account to contact sellers.</p><button style={{ ...btn, background:t.ac, color:"white" }} onClick={()=>{setModal(null);go({p:'auth',mode:'signup'})}}>Create Account</button><button style={{ ...btn, background:"white", border:"1.5px solid "+t.bg3, color:t.fg, marginTop:7 }} onClick={()=>{setModal(null);go({p:'auth',mode:'login'})}}>Sign In</button></div></div>}
      {(modal==='buy'||modal==='contact')&&<div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={()=>setModal(null)}><div style={{ background:"white", borderRadius:t.r, padding:28, maxWidth:420, width:"100%" }} onClick={e=>e.stopPropagation()}><h3 style={{ fontFamily:t.ff, fontSize:"1.3rem", marginBottom:10 }}>{modal==='buy'?'Request to Buy':'Contact Seller'}</h3><p style={{ color:t.fg2, fontSize:".88rem", marginBottom:18 }}>{modal==='buy'?'Your request will be sent to the seller.':'Send a message to the seller.'}</p>{modal==='contact'&&<textarea value={msg} onChange={e=>setMsg(e.target.value)} style={{ width:"100%", padding:"9px 12px", borderRadius:t.rs, border:"1.5px solid "+t.bg3, fontSize:".88rem", outline:"none", minHeight:70, marginBottom:10, fontFamily:t.fb }} placeholder="Hi! I am interested..."/>}<button style={{ ...btn, background:t.ac, color:"white" }} onClick={()=>sendRequest(modal)}>Send</button></div></div>}
      {modal==='sent'&&<div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={()=>setModal(null)}><div style={{ background:"white", borderRadius:t.r, padding:28, maxWidth:420, width:"100%" }} onClick={e=>e.stopPropagation()}><h3 style={{ fontFamily:t.ff, fontSize:"1.3rem", marginBottom:10 }}>Sent!</h3><p style={{ color:t.fg2, fontSize:".88rem", marginBottom:18 }}>The seller has been notified.</p><button style={{ ...btn, background:t.ac, color:"white" }} onClick={()=>setModal(null)}>Got it</button></div></div>}
    </div>
  );
}

function CreatePage({ go, user, onCreated }) {
  const blank = { title:'', brand:'', color:'', size:'', altSz:'', height:'', dStyle:'', material:'', condition:'', price:'', origPrice:'', desc:'', altNotes:'', photos:[], photoFiles:[], ship:'Standard 5-7 days', expFee:'', bust:'', waist:'', hips:'', len:'', pCk:false };
  const [f, setF] = useState(blank);
  const [aiL, setAiL] = useState(false);
  const [toast, setToast] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const ref = useRef();
  const show = msg => { setToast(msg); setTimeout(()=>setToast(''),3000) };

  if (!user) return <div style={{ maxWidth:680, margin:"0 auto", padding:"60px 20px", textAlign:"center" }}><h1 style={{ fontFamily:t.ff, fontSize:"1.9rem", marginBottom:8 }}>Sell Your Dress</h1><p style={{ color:t.fg2, marginBottom:20 }}>Create an account first.</p><button style={{ padding:"13px 24px", borderRadius:t.rs, fontSize:".88rem", fontWeight:600, border:"none", background:t.ac, color:"white", cursor:"pointer" }} onClick={()=>go({p:'auth',mode:'signup'})}>Create Account</button></div>;

  const s = (k,v) => setF(p=>({...p,[k]:v}));
  const addP = e => {
    const files = Array.from(e.target.files).slice(0, 10 - f.photos.length);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => setF(p=>({...p, photos:[...p.photos, ev.target.result], photoFiles:[...p.photoFiles, file]}));
      reader.readAsDataURL(file);
    });
  };

  const genAI = async () => {
    if(!f.brand&&!f.color){show('Fill brand and color first');return}
    setAiL(true);
    try {
      const res = await fetch('/api/generate-description', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ brand:f.brand, color:f.color, size:f.size, style:f.dStyle, material:f.material, condition:f.condition })
      });
      const data = await res.json();
      if (data.description) s('desc', data.description);
    } catch { show('AI failed, write your own!'); }
    setAiL(false);
  };

  const submit = async () => {
    if(!f.brand||!f.color||!f.size||!f.price||!f.condition){show('Fill all required fields');return}
    if(f.photos.length<2){show('Add at least 2 photos');return}
    if(!f.pCk){show('Confirm photos are real');return}
    setSubmitting(true);

    try {
      // 1. Create listing
      const { data: listing, error } = await supabase.from('listings').insert({
        user_id: user.id,
        title: f.title || (f.brand+' '+f.color+' '+f.dStyle).trim(),
        brand: f.brand, color: f.color, size: f.size,
        altered_size: f.altSz || null, height: f.height || null,
        style: f.dStyle || null, material: f.material || null,
        condition: f.condition, price: +f.price,
        original_price: f.origPrice ? +f.origPrice : null,
        description: f.desc || null, alteration_notes: f.altNotes || null,
        shipping: f.ship, expedited_fee: f.expFee ? +f.expFee : null,
        bust_measurement: f.bust ? +f.bust : null,
        waist_measurement: f.waist ? +f.waist : null,
        hips_measurement: f.hips ? +f.hips : null,
        length_measurement: f.len ? +f.len : null,
        photo_verified: true,
        seller_name: user.user_metadata?.full_name || user.email?.split('@')[0],
        seller_location: '',
      }).select().single();

      if (error) throw error;

      // 2. Upload photos and create image records
      for (let i = 0; i < f.photoFiles.length; i++) {
        const file = f.photoFiles[i];
        const filePath = `${listing.id}/${Date.now()}-${i}.${file.name.split('.').pop()}`;
        const { error: uploadErr } = await supabase.storage.from('dress-images').upload(filePath, file);
        if (!uploadErr) {
          const { data: { publicUrl } } = supabase.storage.from('dress-images').getPublicUrl(filePath);
          await supabase.from('listing_images').insert({ listing_id: listing.id, image_url: publicUrl, display_order: i });
        }
      }

      show('Listed!');
      onCreated();
      setTimeout(()=>{ setToast(''); go({p:'detail',id:listing.id}); }, 1200);
    } catch (err) {
      show('Error creating listing: ' + (err.message || 'Unknown error'));
    }
    setSubmitting(false);
  };

  const inp = { padding:"9px 12px", borderRadius:t.rs, border:"1.5px solid "+t.bg3, fontSize:".88rem", outline:"none", background:"white", width:"100%" };
  const lab = { fontSize:".78rem", fontWeight:600, color:t.fg2, display:"block", marginBottom:4 };
  const Sel = ({ label, value, opts, onChange, req }) => <div><span style={lab}>{label}{req?' *':''}</span><select style={inp} value={value} onChange={e=>onChange(e.target.value)}><option value="">Select...</option>{opts.map(o=><option key={o} value={o}>{o}</option>)}</select></div>;

  return (
    <div style={{ maxWidth:680, margin:"0 auto", padding:"32px 20px 70px" }}>
      <button onClick={()=>go({p:'home'})} style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:".83rem", color:t.fg2, padding:"10px 0", cursor:"pointer", background:"none", border:"none" }}>Back</button>
      <h1 style={{ fontFamily:t.ff, fontSize:"1.9rem", fontWeight:700, marginBottom:6 }}>List Your Dress</h1>
      <p style={{ color:t.fg2, marginBottom:28 }}>More detail = faster sale. * = required.</p>
      <div style={{ marginBottom:28 }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.15rem", fontWeight:600, marginBottom:14, paddingBottom:7, borderBottom:"1px solid "+t.bg3 }}>Photos (2-10 required)</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:9 }}>
          {f.photos.map((p,i)=><div key={i} style={{ aspectRatio:"1", borderRadius:t.rs, overflow:"hidden", background:t.bg2 }}><img src={p} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/></div>)}
          {f.photos.length<10&&<div onClick={()=>ref.current?.click()} style={{ aspectRatio:"1", borderRadius:t.rs, border:"2px dashed "+t.bg3, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", cursor:"pointer", background:t.bg2 }}><span style={{ fontSize:"1.4rem", color:t.fg3 }}>+</span><span style={{ fontSize:".62rem", color:t.fg3 }}>Add</span></div>}
        </div>
        <input ref={ref} type="file" accept="image/*" multiple hidden onChange={addP}/>
        <div style={{ padding:"10px 14px", background:"#fff8e1", borderRadius:t.rs, marginTop:10, fontSize:".78rem", color:"#795548" }}>Photos must be of the actual dress. Fake photos will be removed.</div>
        <label style={{ display:"flex", alignItems:"center", gap:7, marginTop:8, fontSize:".83rem", color:t.fg2 }}><input type="checkbox" checked={f.pCk} onChange={e=>s('pCk',e.target.checked)} style={{ accentColor:t.ac }}/> I confirm these are photos of the actual dress</label>
      </div>
      <div style={{ marginBottom:28 }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.15rem", fontWeight:600, marginBottom:14, paddingBottom:7, borderBottom:"1px solid "+t.bg3 }}>Dress Details</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <Sel label="Brand" value={f.brand} opts={BRANDS} onChange={v=>s('brand',v)} req/>
          <Sel label="Color" value={f.color} opts={COLORS} onChange={v=>s('color',v)} req/>
          <Sel label="Size" value={f.size} opts={SIZES} onChange={v=>s('size',v)} req/>
          <Sel label="Altered Size" value={f.altSz} opts={SIZES} onChange={v=>s('altSz',v)}/>
          <Sel label="Style" value={f.dStyle} opts={STYLE_LIST} onChange={v=>s('dStyle',v)}/>
          <Sel label="Material" value={f.material} opts={MATERIALS} onChange={v=>s('material',v)}/>
          <Sel label="Condition" value={f.condition} opts={CONDITIONS} onChange={v=>s('condition',v)} req/>
          <Sel label="Height" value={f.height} opts={HEIGHT_LIST} onChange={v=>s('height',v)}/>
        </div>
      </div>
      <div style={{ marginBottom:28 }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.15rem", fontWeight:600, marginBottom:14, paddingBottom:7, borderBottom:"1px solid "+t.bg3 }}>Measurements (recommended)</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          {[['Bust','bust'],['Waist','waist'],['Hips','hips'],['Length','len']].map(([label,key])=><div key={key}><span style={lab}>{label} (inches)</span><input style={inp} type="number" placeholder="e.g. 34" value={f[key]} onChange={e=>s(key,e.target.value)}/></div>)}
        </div>
      </div>
      <div style={{ marginBottom:28 }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.15rem", fontWeight:600, marginBottom:14, paddingBottom:7, borderBottom:"1px solid "+t.bg3 }}>Pricing</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <div><span style={lab}>Your Price (USD) *</span><input style={inp} type="number" placeholder="75" value={f.price} onChange={e=>s('price',e.target.value)}/></div>
          <div><span style={lab}>Original Price</span><input style={inp} type="number" placeholder="150" value={f.origPrice} onChange={e=>s('origPrice',e.target.value)}/></div>
        </div>
      </div>
      <div style={{ marginBottom:28 }}>
        <h3 style={{ fontFamily:t.ff, fontSize:"1.15rem", fontWeight:600, marginBottom:14, paddingBottom:7, borderBottom:"1px solid "+t.bg3 }}>Description</h3>
        <button disabled={aiL} onClick={genAI} style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px", borderRadius:t.rs, border:"1.5px solid "+t.ac, background:t.acs, color:t.ac2, fontSize:".83rem", fontWeight:600, cursor:"pointer", marginBottom:7, opacity:aiL?0.6:1 }}>{aiL?'Writing...':'Generate with AI'}<span style={{ fontSize:".58rem", padding:"1px 5px", background:t.ac, color:"white", borderRadius:10, fontWeight:700 }}>AI</span></button>
        <textarea style={{ ...inp, minHeight:90, resize:"vertical" }} placeholder="Describe condition, fit, occasion..." value={f.desc} onChange={e=>s('desc',e.target.value)}/>
      </div>
      <button disabled={submitting} style={{ padding:"13px 24px", borderRadius:t.rs, fontSize:".88rem", fontWeight:600, border:"none", background:t.ac, color:"white", cursor:"pointer", width:"100%", opacity:submitting?0.6:1 }} onClick={submit}>{submitting?'Publishing...':'Publish Listing'}</button>
      {toast&&<div style={{ position:"fixed", bottom:20, right:20, background:t.fg, color:"white", padding:"12px 22px", borderRadius:t.rs, fontSize:".88rem", zIndex:400 }}>{toast}</div>}
    </div>
  );
}

function AuthPage({ go, mode, onAuth }) {
  const [m, setM] = useState(mode || 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const inp = { padding:"9px 12px", borderRadius:t.rs, border:"1.5px solid "+t.bg3, fontSize:".88rem", outline:"none", background:"white", width:"100%" };

  const sub = async () => {
    if(!email||!pass){setErr('Fill all fields');return}
    if(m==='signup'&&!name){setErr('Name required');return}
    setLoading(true); setErr('');
    try {
      if (m === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password: pass, options: { data: { full_name: name } } });
        if (error) throw error;
        onAuth();
        go({ p: 'home' });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        onAuth();
        go({ p: 'home' });
      }
    } catch (e) {
      setErr(e.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth:380, margin:"50px auto", padding:"0 20px" }}>
      <div style={{ textAlign:"center", marginBottom:20, cursor:"pointer" }} onClick={()=>go({p:'home'})}><span style={{ fontFamily:t.ff, fontSize:"1.7rem", fontWeight:700 }}>Maid <span style={{ color:t.ac }}>Again</span></span></div>
      <div style={{ background:"white", borderRadius:t.r, padding:32, border:"1px solid "+t.bg3 }}>
        <h2 style={{ fontFamily:t.ff, fontSize:"1.7rem", textAlign:"center", marginBottom:7 }}>{m==='signup'?'Create Account':'Welcome Back'}</h2>
        <p style={{ textAlign:"center", color:t.fg2, fontSize:".88rem", marginBottom:24 }}>{m==='signup'?'Join free':'Sign in'}</p>
        {err&&<p style={{ color:"#c44", fontSize:".83rem", textAlign:"center", marginBottom:10 }}>{err}</p>}
        {m==='signup'&&<div style={{ marginBottom:14 }}><span style={{ fontSize:".78rem", fontWeight:600, color:t.fg2, display:"block", marginBottom:4 }}>Name</span><input style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder="Jane Smith"/></div>}
        <div style={{ marginBottom:14 }}><span style={{ fontSize:".78rem", fontWeight:600, color:t.fg2, display:"block", marginBottom:4 }}>Email</span><input style={inp} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="jane@email.com"/></div>
        <div style={{ marginBottom:14 }}><span style={{ fontSize:".78rem", fontWeight:600, color:t.fg2, display:"block", marginBottom:4 }}>Password</span><input style={inp} type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="........"/></div>
        <button disabled={loading} style={{ padding:"13px 24px", borderRadius:t.rs, fontSize:".88rem", fontWeight:600, border:"none", background:t.ac, color:"white", cursor:"pointer", width:"100%", marginTop:6, opacity:loading?0.6:1 }} onClick={sub}>{loading?'Loading...':(m==='signup'?'Create Account':'Sign In')}</button>
        <div style={{ textAlign:"center", marginTop:18, fontSize:".83rem", color:t.fg2 }}>{m==='signup'?'Have an account? ':'No account? '}<button onClick={()=>{setM(m==='signup'?'login':'signup');setErr('')}} style={{ background:"none", border:"none", color:t.ac2, fontWeight:600, textDecoration:"underline", fontSize:".83rem", cursor:"pointer" }}>{m==='signup'?'Sign In':'Sign Up'}</button></div>
      </div>
    </div>
  );
}

export default function App() {
  const [pg, setPg] = useState({ p: 'home' });
  const [user, setUser] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    const { data } = await supabase
      .from('listings')
      .select('*, images:listing_images(*)')
      .eq('status', 'active')
      .order('created_at', { ascending: false });
    if (data) setListings(data);
    setLoading(false);
  };

  useEffect(() => {
    // Check auth
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });
    // Fetch listings
    fetchListings();
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [pg.p, pg.id]);

  const go = p => setPg(p);
  const signOut = async () => { await supabase.auth.signOut(); setUser(null); go({ p: 'home' }); };

  const currentPage = pg.p === 'home' ? <HomePage go={go} listings={listings} />
    : pg.p === 'browse' ? <BrowsePage go={go} listings={listings} init={pg} />
    : pg.p === 'detail' ? <DetailPage go={go} l={listings.find(x => x.id === pg.id)} user={user} />
    : pg.p === 'create' ? <CreatePage go={go} user={user} onCreated={fetchListings} />
    : pg.p === 'auth' ? <AuthPage go={go} mode={pg.mode} onAuth={()=>supabase.auth.getUser().then(({data:{user}})=>setUser(user))} />
    : <HomePage go={go} listings={listings} />;

  if (loading) return <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', fontFamily:t.ff, fontSize:'1.5rem', color:t.fg3 }}>Loading...</div>;

  return (
    <div style={{ fontFamily:t.fb, background:t.bg, color:t.fg, minHeight:"100vh" }}>
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(253,251,249,.92)", backdropFilter:"blur(16px)", borderBottom:"1px solid "+t.bg3, padding:"0 20px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
          <div style={{ fontFamily:t.ff, fontSize:"1.65rem", fontWeight:700, cursor:"pointer" }} onClick={()=>go({p:'home'})}>Maid <span style={{ color:t.ac }}>Again</span></div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <button style={{ padding:"8px 16px", borderRadius:t.rs, fontSize:".875rem", fontWeight:500, color:t.fg2, border:"none", background:"none", cursor:"pointer" }} onClick={()=>go({p:'browse'})}>Browse</button>
            {user ? (
              <>
                <button style={{ padding:"8px 16px", borderRadius:t.rs, fontSize:".875rem", fontWeight:500, border:"1.5px solid "+t.bg3, background:"white", color:t.fg, cursor:"pointer" }} onClick={()=>go({p:'create'})}>+ Sell</button>
                <button style={{ padding:"8px 16px", borderRadius:t.rs, fontSize:".875rem", fontWeight:500, color:t.fg2, border:"none", background:"none", cursor:"pointer" }} onClick={signOut}>Sign Out</button>
              </>
            ) : (
              <>
                <button style={{ padding:"8px 16px", borderRadius:t.rs, fontSize:".875rem", fontWeight:500, color:t.fg2, border:"none", background:"none", cursor:"pointer" }} onClick={()=>go({p:'auth',mode:'login'})}>Sign In</button>
                <button style={{ padding:"8px 16px", borderRadius:t.rs, fontSize:".875rem", fontWeight:600, background:t.ac, color:"white", border:"none", cursor:"pointer" }} onClick={()=>go({p:'auth',mode:'signup'})}>Join Free</button>
              </>
            )}
          </div>
        </div>
      </nav>
      {currentPage}
      {pg.p !== 'auth' && (
        <footer style={{ background:t.fg, color:"white", padding:"36px 20px", marginTop:50 }}>
          <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:18 }}>
            <div><h4 style={{ fontFamily:t.ff, fontSize:"1.3rem", marginBottom:10 }}>Maid <span style={{ color:t.ac }}>Again</span></h4><p style={{ fontSize:".83rem", color:"rgba(255,255,255,.5)", maxWidth:220, lineHeight:1.6 }}>Pre-loved bridesmaid dresses.</p></div>
            <div><h4 style={{ fontFamily:t.ff, fontSize:"1.05rem", marginBottom:10 }}>Shop</h4><button style={{ display:"block", fontSize:".83rem", color:"rgba(255,255,255,.6)", marginBottom:5, cursor:"pointer", background:"none", border:"none" }} onClick={()=>go({p:'browse'})}>Browse</button><button style={{ display:"block", fontSize:".83rem", color:"rgba(255,255,255,.6)", cursor:"pointer", background:"none", border:"none" }} onClick={()=>go({p:'create'})}>Sell</button></div>
          </div>
          <div style={{ maxWidth:1200, margin:"20px auto 0", paddingTop:16, borderTop:"1px solid rgba(255,255,255,.12)", fontSize:".78rem", color:"rgba(255,255,255,.35)", textAlign:"center" }}>2026 Maid Again</div>
        </footer>
      )}
    </div>
  );
}

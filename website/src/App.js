import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── THEMES ───────────────────────────────────────────────────────────────────
export const THEMES = {
 voyage: {
  id:"voyage", name:"Voyage", label:"Blue & Gold",
  primary:"#1A6B8A", primaryDk:"#0F4A63", primaryLt:"#E0F4FF",
  accent:"#D4A017", accentLt:"#FEF3C7",
  bg:"#FFFFFF", bgAlt:"#F0F7FC", bgDark:"#0A1628",
  text:"#0F172A", muted:"#475569", lite:"#94A3B8",
  card:"#FFFFFF", border:"#E2E8F0",
  r:"12px", rSm:"8px", rLg:"24px",
  font:"'Inter',sans-serif", fontD:"'Playfair Display',Georgia,serif",
  shadow:"0 4px 20px rgba(26,107,138,.12)", shadowLg:"0 20px 60px rgba(26,107,138,.2)",
  heroGrad:"linear-gradient(160deg,rgba(10,22,40,.88) 0%,rgba(26,107,138,.65) 100%)",
  navBg:"rgba(255,255,255,.97)", btnRadius:"8px",
 },
 trek: {
  id:"trek", name:"Trek", label:"Earthy & Warm",
  primary:"#5C3D2E", primaryDk:"#3D271E", primaryLt:"#FDF0E6",
  accent:"#2D6A4F", accentLt:"#D8F3DC",
  bg:"#FFFBF5", bgAlt:"#FDF0E6", bgDark:"#1B1208",
  text:"#2D1810", muted:"#6B4C3B", lite:"#A07B6A",
  card:"#FFFFFF", border:"#E8D5C4",
  r:"4px", rSm:"2px", rLg:"6px",
  font:"'Inter',sans-serif", fontD:"'Georgia',serif",
  shadow:"0 4px 20px rgba(92,61,46,.15)", shadowLg:"0 20px 60px rgba(92,61,46,.25)",
  heroGrad:"linear-gradient(160deg,rgba(27,18,8,.9) 0%,rgba(92,61,46,.65) 100%)",
  navBg:"rgba(255,251,245,.97)", btnRadius:"2px",
 },
 luxe: {
  id:"luxe", name:"Luxe", label:"Minimal & Luxury",
  primary:"#18181B", primaryDk:"#000000", primaryLt:"#F4F4F5",
  accent:"#C9A96E", accentLt:"#FDF5E0",
  bg:"#FAFAFA", bgAlt:"#F4F4F5", bgDark:"#09090B",
  text:"#09090B", muted:"#71717A", lite:"#A1A1AA",
  card:"#FFFFFF", border:"#E4E4E7",
  r:"2px", rSm:"1px", rLg:"2px",
  font:"'Inter',sans-serif", fontD:"'Georgia',serif",
  shadow:"0 1px 8px rgba(0,0,0,.08)", shadowLg:"0 20px 60px rgba(0,0,0,.12)",
  heroGrad:"linear-gradient(160deg,rgba(0,0,0,.82) 0%,rgba(0,0,0,.45) 100%)",
  navBg:"rgba(250,250,250,.97)", btnRadius:"1px",
 },
};

const ThemeCtx = createContext(THEMES.voyage);
const useTh = () => useContext(ThemeCtx);

// ─── DEMO / FALLBACK DATA ─────────────────────────────────────────────────────
const DEMO = {
 company:{
  name:"Safarnaama Holidays", tagline:"Crafting Unforgettable Journeys Since 2015",
  phone:"+91 98976 10033", email:"enquiry@safarnaama.com",
  address:"New Delhi, India", whatsapp:"919897610033",
  instagram:"https://instagram.com/safarnaama",
  facebook:"https://facebook.com/safarnaama",
  hero_image:"https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1800&q=80",
  hero_heading:"Discover the World\nWith Safarnaama",
  hero_sub:"Personalised travel experiences crafted just for you — from weekend getaways to world tours.",
  stats:[
   {label:"Happy Travellers",value:"8,500+"},
   {label:"Destinations",value:"120+"},
   {label:"Years Experience",value:"10+"},
   {label:"Expert Team",value:"25+"},
  ],
 },
 packages:[
  {id:"p1",title:"Golden Triangle",dest:"Delhi · Agra · Jaipur",nights:5,price:24999,curr:"INR",img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80",cat:"India",featured:true,rating:4.9,reviews:124,badge:"Bestseller"},
  {id:"p2",title:"Vietnam Explorer",dest:"Hanoi · Ha Long · Hội An",nights:7,price:59999,curr:"INR",img:"https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",cat:"Asia",featured:true,rating:4.8,reviews:89,badge:"Popular"},
  {id:"p3",title:"Swiss Alps Escape",dest:"Zurich · Interlaken · Zermatt",nights:8,price:189999,curr:"INR",img:"https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=600&q=80",cat:"Europe",featured:true,rating:5.0,reviews:56,badge:"Luxury"},
  {id:"p4",title:"Bali Serenity",dest:"Seminyak · Ubud · Nusa Penida",nights:6,price:49999,curr:"INR",img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",cat:"Asia",featured:false,rating:4.7,reviews:112,badge:""},
  {id:"p5",title:"Maldives Luxury",dest:"Malé · Maafushi",nights:5,price:149999,curr:"INR",img:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80",cat:"Island",featured:true,rating:5.0,reviews:43,badge:"Luxury"},
  {id:"p6",title:"Spiti Valley Trek",dest:"Shimla · Spiti · Manali",nights:9,price:32999,curr:"INR",img:"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80",cat:"India",featured:false,rating:4.8,reviews:78,badge:"Adventure"},
 ],
 destinations:[
  {id:"d1",name:"Vietnam",img:"https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",pkgs:8,tag:"Timeless Culture & Scenery"},
  {id:"d2",name:"Bali",img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",pkgs:6,tag:"Island of Gods"},
  {id:"d3",name:"Europe",img:"https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=800&q=80",pkgs:15,tag:"History, Art & Alpine Peaks"},
  {id:"d4",name:"Maldives",img:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",pkgs:5,tag:"Azure Waters & Coral Reefs"},
  {id:"d5",name:"Rajasthan",img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",pkgs:12,tag:"Land of Maharajas"},
  {id:"d6",name:"Thailand",img:"https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&q=80",pkgs:9,tag:"Temples, Beaches & Cuisine"},
 ],
 testimonials:[
  {id:"t1",name:"Priya Sharma",dest:"Vietnam",rating:5,text:"Absolutely magical! Safarnaama took care of every detail. Our Vietnam trip was seamless and unforgettable.",init:"PS",date:"Nov 2024"},
  {id:"t2",name:"Rahul & Neha",dest:"Maldives",rating:5,text:"Our honeymoon was perfect. The over-water villa, private dinners, sunset cruise — Safarnaama truly went above and beyond.",init:"RN",date:"Oct 2024"},
  {id:"t3",name:"The Kapoor Family",dest:"Europe",rating:5,text:"Travelling Europe with 2 kids seemed daunting, but the team planned it brilliantly. Kid-friendly, smooth, 10/10!",init:"KF",date:"Sep 2024"},
  {id:"t4",name:"Anand Verma",dest:"Spiti Valley",rating:5,text:"Best road trip of my life. The route, camps, monastery visits — all curated perfectly. They understand what travellers want.",init:"AV",date:"Aug 2024"},
 ],
 blog:[
  {id:"b1",title:"10 Hidden Gems in Vietnam You Must Visit",exc:"Beyond the usual tourist trail lies a Vietnam that few travellers ever discover.",img:"https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",date:"Dec 10, 2024",read:"5 min",cat:"Destination Guides"},
  {id:"b2",title:"How to Plan Your First Europe Trip from India",exc:"Visas, budgets, itinerary planning — everything a first-timer needs to know.",img:"https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=600&q=80",date:"Nov 28, 2024",read:"8 min",cat:"Travel Tips"},
  {id:"b3",title:"Maldives on a Budget: Yes, It's Possible",exc:"Think the Maldives is only for millionaires? Think again.",img:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80",date:"Nov 15, 2024",read:"6 min",cat:"Budget Travel"},
 ],
};

// ─── UTILITY ──────────────────────────────────────────────────────────────────
const fmtPrice = (p,c="INR") => `${c==="INR"?"₹":c} ${Number(p).toLocaleString("en-IN")}`;

function Stars({n=5,size=14}){
 const th=useTh();
 return <span style={{display:"inline-flex",gap:1}}>{[...Array(5)].map((_,i)=><span key={i} style={{fontSize:size,color:i<Math.round(n)?th.accent:"#CBD5E1"}}>★</span>)}</span>;
}

function Btn({children,onClick,variant="primary",size="md",full,style:sx={}}){
 const th=useTh();
 const bg=variant==="primary"?th.primary:variant==="accent"?th.accent:variant==="outline"?"transparent":"#F1F5F9";
 const cl=variant==="primary"?"#fff":variant==="accent"?"#fff":variant==="outline"?th.primary:th.text;
 const bd=variant==="outline"?`2px solid ${th.primary}`:"none";
 const pd=size==="sm"?"8px 18px":size==="lg"?"14px 36px":"11px 26px";
 const fs=size==="sm"?12:size==="lg"?16:14;
 return(
  <button onClick={onClick} style={{background:bg,color:cl,border:bd,borderRadius:th.btnRadius,padding:pd,fontSize:fs,fontWeight:600,fontFamily:th.font,cursor:"pointer",width:full?"100%":"auto",letterSpacing:.3,transition:"all .2s",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,...sx}}>
   {children}
  </button>
 );
}

function Badge({children,color}){
 const th=useTh();
 const c=color||th.accent;
 return <span style={{background:c+"22",color:c,fontSize:10,fontWeight:700,letterSpacing:.7,textTransform:"uppercase",padding:"3px 9px",borderRadius:4,fontFamily:th.font}}>{children}</span>;
}

function SectionLabel({children}){
 const th=useTh();
 return(
  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
   <span style={{width:32,height:2,background:th.accent,display:"inline-block"}}/>
   <span style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:th.accent,fontFamily:th.font}}>{children}</span>
   <span style={{width:32,height:2,background:th.accent,display:"inline-block"}}/>
  </div>
 );
}

function SectionHead({label,title,sub,align="center"}){
 const th=useTh();
 return(
  <div style={{textAlign:align,marginBottom:48}}>
   {label&&<SectionLabel>{label}</SectionLabel>}
   <h2 style={{fontFamily:th.fontD,fontSize:"clamp(26px,4vw,42px)",fontWeight:700,color:th.text,lineHeight:1.2,marginBottom:12}}>{title}</h2>
   {sub&&<p style={{color:th.muted,fontSize:16,maxWidth:560,margin:align==="center"?"0 auto":"0",lineHeight:1.7}}>{sub}</p>}
  </div>
 );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({page,setPage,company,portalCustomer,onPortalClick}){
 const th=useTh();
 const [scrolled,setScrolled]=useState(false);
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const h=()=>setScrolled(window.scrollY>60);
  window.addEventListener("scroll",h,{passive:true});
  return()=>window.removeEventListener("scroll",h);
 },[]);
 const links=[["home","Home"],["packages","Packages"],["destinations","Destinations"],["about","About Us"],["blog","Blog"],["contact","Contact"]];
 const solid=scrolled||page!=="home";
 const navStyle={position:"fixed",top:0,left:0,right:0,zIndex:1000,background:solid?th.navBg:"transparent",backdropFilter:solid?"blur(16px)":"none",borderBottom:solid?`1px solid ${th.border}`:"none",transition:"all .3s",padding:"0 5%"};
 const textCol=solid?th.text:"#fff";
 return(
  <nav style={navStyle}>
   <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:68,maxWidth:1240,margin:"0 auto"}}>
    {/* Logo */}
    <button onClick={()=>setPage("home")} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
     {company?.logo
      ? <div style={{background:"#fff",borderRadius:8,padding:"4px 10px",display:"flex",alignItems:"center",boxShadow:"0 1px 4px rgba(0,0,0,.12)"}}>
          <img src={company.logo} alt="logo" style={{height:32,maxWidth:110,objectFit:"contain",display:"block"}}/>
        </div>
      : <><div style={{width:36,height:36,borderRadius:8,background:solid?th.primary:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:th.fontD,fontSize:16,fontWeight:700,color:"#fff"}}>S</div>
          <span style={{fontFamily:th.fontD,fontSize:17,fontWeight:700,color:textCol,letterSpacing:.5}}>{company?.name||"Safarnaama"}</span></>
     }
    </button>
    {/* Desktop links */}
    <div style={{display:"flex",gap:4,alignItems:"center"}} className="desk-nav">
     {links.map(([k,l])=>(
      <button key={k} onClick={()=>{setPage(k);setOpen(false);window.scrollTo({top:0,behavior:"smooth"});}} style={{background:"none",border:"none",cursor:"pointer",padding:"6px 14px",fontSize:13,fontWeight:page===k?700:500,color:page===k?(solid?th.primary:"#FFD700"):textCol,borderRadius:th.rSm,fontFamily:th.font,letterSpacing:.2,position:"relative"}}>
       {l}
       {page===k&&<span style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:20,height:2,background:solid?th.primary:th.accent,borderRadius:1}}/>}
      </button>
     ))}
     <div style={{width:1,height:20,background:solid?"#E2E8F0":"rgba(255,255,255,.3)",margin:"0 6px"}}/>
     <button onClick={onPortalClick} style={{background:"none",border:`1px solid ${solid?"#E2E8F0":"rgba(255,255,255,.4)"}`,borderRadius:th.rSm,padding:"6px 14px",fontSize:12,fontWeight:600,color:textCol,cursor:"pointer",fontFamily:th.font,display:"flex",alignItems:"center",gap:6}}>
      {portalCustomer?`👤 ${portalCustomer.name?.split(" ")[0]}`:"My Account"}
     </button>
     <Btn size="sm" onClick={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}}>Book Now</Btn>
    </div>
    {/* Hamburger */}
    <button onClick={()=>setOpen(o=>!o)} style={{display:"none",background:"none",border:"none",cursor:"pointer",padding:4,color:textCol,fontSize:22}} className="mob-menu">
     {open?"✕":"☰"}
    </button>
   </div>
   {/* Mobile menu */}
   {open&&(
    <div style={{background:th.bg,borderTop:`1px solid ${th.border}`,padding:"12px 5%"}}>
     {links.map(([k,l])=>(
      <button key={k} onClick={()=>{setPage(k);setOpen(false);window.scrollTo({top:0,behavior:"smooth"});}} style={{display:"block",width:"100%",textAlign:"left",background:"none",border:"none",cursor:"pointer",padding:"12px 0",fontSize:15,fontWeight:page===k?700:500,color:page===k?th.primary:th.text,fontFamily:th.font,borderBottom:`1px solid ${th.border}`}}>
       {l}
      </button>
     ))}
     <div style={{paddingTop:12,display:"flex",flexDirection:"column",gap:10}}>
      <button onClick={()=>{onPortalClick();setOpen(false);}} style={{width:"100%",background:"none",border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"11px 16px",fontSize:14,fontWeight:600,color:th.text,cursor:"pointer",fontFamily:th.font,display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
       {portalCustomer?`👤 ${portalCustomer.name?.split(" ")[0]}`:"👤 My Account"}
      </button>
      <Btn full onClick={()=>{setPage("contact");setOpen(false);window.scrollTo({top:0,behavior:"smooth"});}}>Book Now</Btn>
     </div>
    </div>
   )}
   <style>{`
    @media(max-width:768px){.desk-nav{display:none!important}.mob-menu{display:block!important}}
   `}</style>
  </nav>
 );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({company,setPage}){
 const th=useTh();
 const links=[["home","Home"],["packages","Packages"],["destinations","Destinations"],["about","About Us"],["blog","Blog"],["contact","Contact"]];
 return(
  <footer style={{background:th.bgDark,color:"rgba(255,255,255,.85)",padding:"64px 5% 32px"}}>
   <div style={{maxWidth:1240,margin:"0 auto"}}>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1.5fr",gap:40,marginBottom:48}} className="footer-grid">
     <div>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
       <div style={{width:38,height:38,borderRadius:8,background:th.primary,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:th.fontD,fontSize:17,fontWeight:700,color:"#fff"}}>S</div>
       <span style={{fontFamily:th.fontD,fontSize:18,fontWeight:700,color:"#fff"}}>{company?.name||"Safarnaama Holidays"}</span>
      </div>
      <p style={{fontSize:13,lineHeight:1.8,color:"rgba(255,255,255,.6)",marginBottom:20,maxWidth:280}}>{company?.tagline||"Crafting unforgettable journeys tailored to your dreams."}</p>
      <div style={{display:"flex",gap:10}}>
       {company?.instagram&&<a href={company.instagram} target="_blank" rel="noopener noreferrer" style={{width:36,height:36,borderRadius:th.rSm,background:"rgba(255,255,255,.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16,transition:"background .2s"}}>📸</a>}
       {company?.facebook&&<a href={company.facebook} target="_blank" rel="noopener noreferrer" style={{width:36,height:36,borderRadius:th.rSm,background:"rgba(255,255,255,.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16}}>📘</a>}
       {company?.whatsapp&&<a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{width:36,height:36,borderRadius:th.rSm,background:"rgba(255,255,255,.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16}}>💬</a>}
      </div>
     </div>
     <div>
      <h4 style={{fontFamily:th.fontD,fontSize:14,fontWeight:700,color:"#fff",marginBottom:16,letterSpacing:.5}}>Quick Links</h4>
      {links.map(([k,l])=><button key={k} onClick={()=>{setPage(k);window.scrollTo({top:0,behavior:"smooth"});}} style={{display:"block",background:"none",border:"none",cursor:"pointer",padding:"4px 0",fontSize:13,color:"rgba(255,255,255,.6)",fontFamily:th.font,textAlign:"left",transition:"color .2s"}}>{l}</button>)}
     </div>
     <div>
      <h4 style={{fontFamily:th.fontD,fontSize:14,fontWeight:700,color:"#fff",marginBottom:16,letterSpacing:.5}}>Top Destinations</h4>
      {["Maldives","Vietnam","Europe","Bali","Rajasthan","Thailand"].map(d=><div key={d} style={{padding:"4px 0",fontSize:13,color:"rgba(255,255,255,.6)"}}>{d}</div>)}
     </div>
     <div>
      <h4 style={{fontFamily:th.fontD,fontSize:14,fontWeight:700,color:"#fff",marginBottom:16,letterSpacing:.5}}>Get in Touch</h4>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
       {company?.phone&&<div style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:13,color:"rgba(255,255,255,.7)"}}><span>📞</span>{company.phone}</div>}
       {company?.email&&<div style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:13,color:"rgba(255,255,255,.7)"}}><span>✉️</span>{company.email}</div>}
       {company?.address&&<div style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:13,color:"rgba(255,255,255,.7)"}}><span>📍</span>{company.address}</div>}
      </div>
      <div style={{marginTop:20}}>
       <Btn onClick={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}} sx={{background:th.accent,color:"#fff"}}>Plan Your Trip ✈️</Btn>
      </div>
     </div>
    </div>
    <div style={{borderTop:"1px solid rgba(255,255,255,.1)",paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
     <p style={{fontSize:12,color:"rgba(255,255,255,.4)"}}>© 2025 {company?.name||"Safarnaama Holidays"}. All rights reserved.</p>
     <p style={{fontSize:12,color:"rgba(255,255,255,.4)"}}>Crafted with ❤️ for travellers</p>
    </div>
   </div>
   <style>{`
    @media(max-width:768px){.footer-grid{grid-template-columns:1fr!important}}
   `}</style>
  </footer>
 );
}

// ─── WHATSAPP FLOAT BUTTON ────────────────────────────────────────────────────
function WAFloat({whatsapp,phone}){
 const th=useTh();
 const [show,setShow]=useState(false);
 useEffect(()=>{setTimeout(()=>setShow(true),3000);},[]);
 const num=whatsapp||"919897610033";
 const msg=encodeURIComponent("Hi! I'm interested in a holiday package. Please help me plan my trip.");
 return(
  <div style={{position:"fixed",bottom:24,right:24,zIndex:9000,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8}}>
   {show&&(
    <div style={{background:"#fff",borderRadius:12,boxShadow:"0 8px 32px rgba(0,0,0,.18)",padding:"14px 18px",maxWidth:220,animation:"slideUp .4s ease both"}}>
     <p style={{fontSize:13,fontWeight:600,color:th.text,marginBottom:4}}>Chat with us! 👋</p>
     <p style={{fontSize:11,color:th.muted,marginBottom:12,lineHeight:1.5}}>Plan your dream trip in minutes.</p>
     <a href={`https://wa.me/${num}?text=${msg}`} target="_blank" rel="noopener noreferrer" style={{display:"block",background:"#25D366",color:"#fff",borderRadius:8,padding:"8px 14px",fontSize:12,fontWeight:700,textAlign:"center",textDecoration:"none"}}>💬 Start Chat</a>
     <button onClick={()=>setShow(false)} style={{position:"absolute",top:6,right:8,background:"none",border:"none",cursor:"pointer",fontSize:14,color:th.muted}}>✕</button>
    </div>
   )}
   <a href={`https://wa.me/${num}?text=${msg}`} target="_blank" rel="noopener noreferrer" style={{width:56,height:56,borderRadius:"50%",background:"#25D366",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(37,211,102,.4)",animation:"float 3s ease-in-out infinite",fontSize:26,textDecoration:"none"}}>
    <svg viewBox="0 0 24 24" width={28} height={28} fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.555 4.11 1.52 5.838L0 24l6.335-1.495A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.83 9.83 0 01-5.012-1.374l-.36-.214-3.727.879.925-3.63-.235-.374A9.804 9.804 0 012.18 12c0-5.418 4.402-9.818 9.82-9.818 5.418 0 9.818 4.4 9.818 9.818 0 5.418-4.4 9.818-9.818 9.818z"/></svg>
   </a>
  </div>
 );
}

// ─── LEAD CAPTURE POPUP ───────────────────────────────────────────────────────
function LeadPopup({company,onClose}){
 const th=useTh();
 const [form,setForm]=useState({name:"",phone:"",dest:""});
 const [sent,setSent]=useState(false);
 const submit=async(e)=>{
  e.preventDefault();
  try{
   await fetch("/api/public/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:form.name,phone:form.phone,destination:form.dest,source:"Instagram/Website Popup",notes:"Lead from website popup"})});
  }catch{}
  setSent(true);
 };
 return(
  <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:10000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
   <div style={{background:th.bg,borderRadius:th.r,maxWidth:420,width:"100%",overflow:"hidden",boxShadow:th.shadowLg,animation:"slideUp .4s ease both"}}>
    <div style={{background:th.heroGrad,backgroundImage:`${th.heroGrad},url(https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&q=60)`,backgroundSize:"cover",backgroundPosition:"center",padding:"32px 28px 24px",textAlign:"center"}}>
     <div style={{fontSize:32,marginBottom:8}}>✈️</div>
     <h3 style={{fontFamily:th.fontD,color:"#fff",fontSize:22,fontWeight:700,marginBottom:6}}>Plan Your Dream Trip!</h3>
     <p style={{color:"rgba(255,255,255,.8)",fontSize:13}}>Get a free personalised itinerary in 24 hours</p>
    </div>
    {!sent?(
     <form onSubmit={submit} style={{padding:"24px 28px"}}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
       <input required value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="Your Name" style={{border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"10px 14px",fontSize:14,outline:"none",fontFamily:th.font}}/>
       <input required value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))} placeholder="Phone / WhatsApp" style={{border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"10px 14px",fontSize:14,outline:"none",fontFamily:th.font}}/>
       <input value={form.dest} onChange={e=>setForm(p=>({...p,dest:e.target.value}))} placeholder="Dream Destination (optional)" style={{border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"10px 14px",fontSize:14,outline:"none",fontFamily:th.font}}/>
       <button type="submit" style={{background:th.primary,color:"#fff",border:"none",borderRadius:th.btnRadius,padding:"12px",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:th.font}}>Get Free Quote 🎉</button>
       <p style={{fontSize:11,textAlign:"center",color:th.muted}}>No spam. We'll reply via WhatsApp.</p>
      </div>
     </form>
    ):(
     <div style={{padding:"32px 28px",textAlign:"center"}}>
      <div style={{fontSize:40,marginBottom:12}}>🎉</div>
      <h4 style={{fontFamily:th.fontD,fontSize:20,color:th.text,marginBottom:8}}>You're all set!</h4>
      <p style={{color:th.muted,fontSize:14}}>We'll reach out within 24 hours with your personalised itinerary.</p>
     </div>
    )}
    <button onClick={onClose} style={{position:"absolute",top:12,right:14,background:"rgba(255,255,255,.2)",border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"#fff",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
   </div>
  </div>
 );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HeroSection({company,setPage}){
 const th=useTh();
 const [idx,setIdx]=useState(0);
 const imgs=[company?.hero_image,"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1800&q=80","https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1800&q=80"];
 useEffect(()=>{const t=setInterval(()=>setIdx(i=>(i+1)%imgs.length),5000);return()=>clearInterval(t);},[]);
 const lines=(company?.hero_heading||"Discover the World\nWith Safarnaama").split("\n");
 return(
  <section style={{position:"relative",height:"100vh",minHeight:580,overflow:"hidden"}}>
   {imgs.map((src,i)=>(
    <div key={i} style={{position:"absolute",inset:0,backgroundImage:`url(${src})`,backgroundSize:"cover",backgroundPosition:"center",transition:"opacity 1.2s ease",opacity:i===idx?1:0}}/>
   ))}
   <div style={{position:"absolute",inset:0,background:th.heroGrad}}/>
   <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"0 20px",paddingTop:68}}>
    <div style={{animation:"slideUp .8s ease both"}}>
     <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.2)",borderRadius:30,padding:"6px 16px",marginBottom:20}}>
      <span style={{width:7,height:7,borderRadius:"50%",background:th.accent,display:"inline-block",animation:"pulse 2s ease-in-out infinite"}}/>
      <span style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,.9)",letterSpacing:1,textTransform:"uppercase"}}>Personalised Travel Experiences</span>
     </div>
     <h1 style={{fontFamily:th.fontD,fontSize:"clamp(36px,6vw,72px)",fontWeight:900,color:"#fff",lineHeight:1.1,marginBottom:20,textShadow:"0 2px 20px rgba(0,0,0,.3)"}}>
      {lines.map((l,i)=><span key={i} style={{display:"block"}}>{l}</span>)}
     </h1>
     <p style={{fontSize:"clamp(14px,2vw,18px)",color:"rgba(255,255,255,.85)",maxWidth:560,lineHeight:1.7,marginBottom:36}}>{company?.hero_sub||"Personalised travel experiences crafted just for you"}</p>
     <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
      <Btn size="lg" onClick={()=>{setPage("packages");window.scrollTo({top:0,behavior:"smooth"});}} sx={{background:th.accent,color:"#fff",boxShadow:`0 8px 24px ${th.accent}55`}}>Explore Packages ✈️</Btn>
      <Btn size="lg" onClick={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}} variant="outline" sx={{borderColor:"rgba(255,255,255,.6)",color:"#fff"}}>Plan My Trip →</Btn>
     </div>
    </div>
   </div>
   {/* Slide dots */}
   <div style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",gap:6}}>
    {imgs.map((_,i)=><button key={i} onClick={()=>setIdx(i)} style={{width:i===idx?24:8,height:8,borderRadius:4,background:i===idx?"#fff":"rgba(255,255,255,.4)",border:"none",cursor:"pointer",transition:"all .3s"}}/>)}
   </div>
   {/* Scroll arrow */}
   <div style={{position:"absolute",bottom:28,right:40,animation:"float 2s ease-in-out infinite"}}>
    <svg width={24} height={24} viewBox="0 0 24 24" fill="rgba(255,255,255,.7)"><path d="M7 10l5 5 5-5z"/></svg>
   </div>
  </section>
 );
}

function StatsBar({stats}){
 const th=useTh();
 const data=stats||DEMO.company.stats;
 return(
  <div style={{background:th.primary,padding:"28px 5%"}}>
   <div style={{maxWidth:1240,margin:"0 auto",display:"grid",gridTemplateColumns:`repeat(${data.length},1fr)`,gap:20}} className="stats-grid">
    {data.map((s,i)=>(
     <div key={i} style={{textAlign:"center",padding:"8px 0",borderRight:i<data.length-1?`1px solid rgba(255,255,255,.2)`:"none"}}>
      <div style={{fontFamily:th.fontD,fontSize:"clamp(22px,3vw,32px)",fontWeight:700,color:"#fff",marginBottom:4}}>{s.value}</div>
      <div style={{fontSize:12,color:"rgba(255,255,255,.75)",letterSpacing:.5,textTransform:"uppercase",fontWeight:500}}>{s.label}</div>
     </div>
    ))}
   </div>
   <style>{`@media(max-width:600px){.stats-grid{grid-template-columns:1fr 1fr!important}}`}</style>
  </div>
 );
}

function PackageCard({pkg,onViewPkg,onEnquire}){
 const th=useTh();
 const [hover,setHover]=useState(false);
 return(
  <div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} style={{borderRadius:th.r,overflow:"hidden",background:th.card,boxShadow:hover?th.shadowLg:th.shadow,transition:"all .3s",transform:hover?"translateY(-6px)":"translateY(0)",border:`1px solid ${th.border}`,cursor:"pointer"}} onClick={()=>onViewPkg&&onViewPkg(pkg)}>
   <div style={{position:"relative",paddingTop:"62%",overflow:"hidden"}}>
    <img src={pkg.img||"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80"} alt={pkg.title} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s",transform:hover?"scale(1.05)":"scale(1)"}}/>
    <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.5) 0%,transparent 50%)"}}/>
    {pkg.badge&&<div style={{position:"absolute",top:12,left:12}}><Badge color={pkg.badge==="Luxury"?th.accent:th.primary}>{pkg.badge}</Badge></div>}
    {(pkg.days||[]).length>0&&<div style={{position:"absolute",top:12,right:12,background:"rgba(0,0,0,.55)",backdropFilter:"blur(4px)",borderRadius:6,padding:"3px 9px",fontSize:10,color:"#fff",fontWeight:600}}>{(pkg.days||[]).length} Days</div>}
   </div>
   <div style={{padding:"16px 18px 20px"}}>
    <div style={{fontSize:11,color:th.muted,fontWeight:600,letterSpacing:.5,textTransform:"uppercase",marginBottom:4}}>{pkg.dest}</div>
    <h3 style={{fontFamily:th.fontD,fontSize:17,fontWeight:700,color:th.text,marginBottom:10}}>{pkg.title}</h3>
    {pkg.highlights?.length>0&&<p style={{fontSize:12,color:th.muted,marginBottom:10,lineHeight:1.6}}>{pkg.highlights.slice(0,2).join(" · ")}</p>}
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
     <div>
      <span style={{fontSize:11,color:th.muted}}>{pkg.nights}N/{Number(pkg.nights)+1}D · Starting</span>
      <div style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.primary}}>{fmtPrice(pkg.price,pkg.curr)}</div>
      <span style={{fontSize:10,color:th.muted}}>per person</span>
     </div>
     <div style={{display:"flex",gap:6}}>
      <Btn size="sm" variant="outline" onClick={(e)=>{e.stopPropagation();onViewPkg&&onViewPkg(pkg);}}>Details</Btn>
      <Btn size="sm" onClick={(e)=>{e.stopPropagation();onEnquire&&onEnquire(pkg);}}>Enquire</Btn>
     </div>
    </div>
   </div>
  </div>
 );
}

function FeaturedPackages({packages,setPage,onEnquire,onViewPkg}){
 const th=useTh();
 const all=packages||[];
 const featured=all.length>0?all.filter(p=>p.featured!==false).slice(0,3):DEMO.packages.slice(0,3);
 return(
  <section style={{padding:"80px 5%",background:th.bg}}>
   <div style={{maxWidth:1240,margin:"0 auto"}}>
    <SectionHead label="Our Packages" title="Most Popular Packages" sub="Handpicked journeys that our travellers love the most — perfectly balanced between discovery, comfort and value."/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}} className="pkg-grid">
     {featured.map(p=><PackageCard key={p.id} pkg={p} onViewPkg={onViewPkg} onEnquire={onEnquire}/>)}
    </div>
    <div style={{textAlign:"center",marginTop:40}}>
     <Btn variant="outline" size="lg" onClick={()=>{setPage("packages");window.scrollTo({top:0,behavior:"smooth"});}}>View All Packages →</Btn>
    </div>
   </div>
   <style>{`@media(max-width:900px){.pkg-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.pkg-grid{grid-template-columns:1fr!important}}`}</style>
  </section>
 );
}

function DestinationsStrip({destinations,setPage}){
 const th=useTh();
 const dests=(destinations||DEMO.destinations).slice(0,6);
 return(
  <section style={{padding:"80px 5%",background:th.bgAlt}}>
   <div style={{maxWidth:1240,margin:"0 auto"}}>
    <SectionHead label="Explore" title="Top Destinations" sub="From tropical beaches to mountain peaks — find your perfect escape."/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}} className="dest-grid">
     {dests.map((d,i)=>(
      <div key={d.id} onClick={()=>{setPage("destinations");window.scrollTo({top:0,behavior:"smooth"});}} style={{position:"relative",borderRadius:th.r,overflow:"hidden",cursor:"pointer",paddingTop:i===0||i===3?"70%":"46%",background:"#000"}}>
       <img src={d.img} alt={d.name} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:.85,transition:"all .4s"}} className="dest-img"/>
       <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.7) 0%,transparent 55%)"}}/>
       <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"16px 20px"}}>
        <h3 style={{fontFamily:th.fontD,fontSize:18,fontWeight:700,color:"#fff",marginBottom:2}}>{d.name}</h3>
        <div style={{fontSize:11,color:"rgba(255,255,255,.75)",fontWeight:500}}>{d.pkgs} packages · {d.tag}</div>
       </div>
      </div>
     ))}
    </div>
   </div>
   <style>{`@media(max-width:768px){.dest-grid{grid-template-columns:1fr 1fr!important}}.dest-img:hover{transform:scale(1.05);opacity:1}`}</style>
  </section>
 );
}

function WhyUs({company={}}){
 const th=useTh();
 const points=[
  {icon:"🧭",title:"Expert Planning",desc:"10+ years crafting bespoke itineraries. Every detail — hotels, transfers, visas — handled for you."},
  {icon:"💎",title:"Best Value",desc:"Direct partnerships with hotels and airlines mean lower prices and exclusive perks that you won't find online."},
  {icon:"🤝",title:"Personal Service",desc:"A dedicated travel manager, available on WhatsApp throughout your trip. No bots, no call centres."},
  {icon:"🛡️",title:"Safe & Trusted",desc:"Licensed travel agency with 8,500+ happy travellers. Fully insured, IATA affiliated, 24/7 emergency support."},
 ];
 return(
  <section style={{padding:"80px 5%",background:th.bgDark,overflow:"hidden",position:"relative"}}>
   <div style={{position:"absolute",top:-80,right:-80,width:400,height:400,borderRadius:"50%",background:th.primary,opacity:.08,pointerEvents:"none"}}/>
   <div style={{maxWidth:1240,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}} className="why-grid">
    <div>
     <SectionLabel>Why Choose Us</SectionLabel>
     <h2 style={{fontFamily:th.fontD,fontSize:"clamp(26px,4vw,42px)",fontWeight:700,color:"#fff",lineHeight:1.2,marginBottom:16}}>{company.about_title||<>Travel Better,<br/>Stress Less.</>}</h2>
     <p style={{color:"rgba(255,255,255,.65)",fontSize:15,lineHeight:1.8,marginBottom:28}}>{company.about_text||"We believe every journey should be as remarkable as its destination. That's why we obsess over every detail so you can focus on making memories."}</p>
     <div style={{display:"flex",gap:12,alignItems:"center"}}>
      <div style={{textAlign:"center"}}>
       <div style={{fontFamily:th.fontD,fontSize:28,fontWeight:700,color:th.accent}}>4.9/5</div>
       <Stars n={5} size={14}/>
       <div style={{fontSize:11,color:"rgba(255,255,255,.5)",marginTop:4}}>1,200+ reviews</div>
      </div>
      <div style={{width:1,height:60,background:"rgba(255,255,255,.15)"}}/>
      <div style={{textAlign:"center"}}>
       <div style={{fontFamily:th.fontD,fontSize:28,fontWeight:700,color:th.accent}}>98%</div>
       <div style={{fontSize:12,color:"rgba(255,255,255,.65)",marginTop:4}}>Repeat customers</div>
      </div>
      <div style={{width:1,height:60,background:"rgba(255,255,255,.15)"}}/>
      <div style={{textAlign:"center"}}>
       <div style={{fontFamily:th.fontD,fontSize:28,fontWeight:700,color:th.accent}}>24/7</div>
       <div style={{fontSize:12,color:"rgba(255,255,255,.65)",marginTop:4}}>Support available</div>
      </div>
     </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
     {points.map((p,i)=>(
      <div key={i} style={{background:"rgba(255,255,255,.06)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,.1)",borderRadius:th.r,padding:"24px 20px"}}>
       <div style={{fontSize:28,marginBottom:12}}>{p.icon}</div>
       <h4 style={{fontFamily:th.fontD,fontSize:15,fontWeight:700,color:"#fff",marginBottom:8}}>{p.title}</h4>
       <p style={{fontSize:12,color:"rgba(255,255,255,.6)",lineHeight:1.7}}>{p.desc}</p>
      </div>
     ))}
    </div>
   </div>
   <style>{`@media(max-width:768px){.why-grid{grid-template-columns:1fr!important}}`}</style>
  </section>
 );
}

function Testimonials({testimonials}){
 const th=useTh();
 const [cur,setCur]=useState(0);
 const data=testimonials||DEMO.testimonials;
 useEffect(()=>{const t=setInterval(()=>setCur(i=>(i+1)%data.length),4500);return()=>clearInterval(t);},[data.length]);
 return(
  <section style={{padding:"80px 5%",background:th.bg}}>
   <div style={{maxWidth:900,margin:"0 auto",textAlign:"center"}}>
    <SectionHead label="Reviews" title="What Our Travellers Say"/>
    <div style={{position:"relative",minHeight:220}}>
     {data.map((t,i)=>(
      <div key={t.id} style={{position:i===cur?"relative":"absolute",inset:0,opacity:i===cur?1:0,transition:"opacity .6s ease",pointerEvents:i===cur?"auto":"none"}}>
       <div style={{background:th.bgAlt,borderRadius:th.r,padding:"40px 48px",border:`1px solid ${th.border}`,position:"relative"}} className="tcard">
        <div style={{fontSize:48,color:th.accent,fontFamily:"Georgia",lineHeight:1,position:"absolute",top:16,left:28,opacity:.3}}>"</div>
        <p style={{fontFamily:th.fontD,fontSize:"clamp(16px,2vw,20px)",color:th.text,lineHeight:1.8,marginBottom:28,fontStyle:"italic",position:"relative"}}>{t.text}</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
         <div style={{width:48,height:48,borderRadius:"50%",background:th.primary,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:th.fontD,fontSize:16,fontWeight:700,color:"#fff",flexShrink:0}}>{t.init}</div>
         <div style={{textAlign:"left"}}>
          <div style={{fontWeight:700,color:th.text,fontSize:14}}>{t.name}</div>
          <div style={{fontSize:12,color:th.muted}}>{t.dest} · {t.date}</div>
          <Stars n={t.rating} size={12}/>
         </div>
        </div>
       </div>
      </div>
     ))}
    </div>
    <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:24}}>
     {data.map((_,i)=><button key={i} onClick={()=>setCur(i)} style={{width:i===cur?28:8,height:8,borderRadius:4,background:i===cur?th.primary:th.border,border:"none",cursor:"pointer",transition:"all .3s"}}/>)}
    </div>
   </div>
   <style>{`@media(max-width:600px){.tcard{padding:28px 20px!important}}`}</style>
  </section>
 );
}

function BlogPreview({blog,setPage}){
 const th=useTh();
 const posts=(blog||DEMO.blog).slice(0,3);
 return(
  <section style={{padding:"80px 5%",background:th.bgAlt}}>
   <div style={{maxWidth:1240,margin:"0 auto"}}>
    <SectionHead label="Travel Inspiration" title="Stories & Travel Tips"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}} className="blog-grid">
     {posts.map(p=>(
      <article key={p.id} onClick={()=>{setPage("blog");window.scrollTo({top:0,behavior:"smooth"});}} style={{borderRadius:th.r,overflow:"hidden",background:th.card,boxShadow:th.shadow,cursor:"pointer",border:`1px solid ${th.border}`,transition:"transform .3s,box-shadow .3s"}} className="blog-card">
       <div style={{paddingTop:"60%",position:"relative",overflow:"hidden"}}>
        <img src={p.img} alt={p.title} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}} className="blog-img"/>
       </div>
       <div style={{padding:"20px 20px 24px"}}>
        <div style={{display:"flex",gap:8,marginBottom:10}}>
         <Badge>{p.cat}</Badge>
         <span style={{fontSize:11,color:th.muted}}>{p.read}</span>
        </div>
        <h3 style={{fontFamily:th.fontD,fontSize:16,fontWeight:700,color:th.text,lineHeight:1.4,marginBottom:8}}>{p.title}</h3>
        <p style={{fontSize:13,color:th.muted,lineHeight:1.7,marginBottom:12}}>{p.exc}</p>
        <span style={{fontSize:12,color:th.primary,fontWeight:600}}>{p.date} →</span>
       </div>
      </article>
     ))}
    </div>
    <div style={{textAlign:"center",marginTop:36}}>
     <Btn variant="outline" onClick={()=>{setPage("blog");window.scrollTo({top:0,behavior:"smooth"});}}>View All Articles →</Btn>
    </div>
   </div>
   <style>{`@media(max-width:900px){.blog-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.blog-grid{grid-template-columns:1fr!important}}.blog-card:hover{transform:translateY(-4px)!important;box-shadow:0 12px 40px rgba(0,0,0,.12)!important}.blog-card:hover .blog-img{transform:scale(1.05)}`}</style>
  </section>
 );
}

function CTASection({company,setPage}){
 const th=useTh();
 return(
  <section style={{padding:"80px 5%",background:`linear-gradient(135deg,${th.primaryDk} 0%,${th.primary} 100%)`,position:"relative",overflow:"hidden"}}>
   <div style={{position:"absolute",top:-60,right:-60,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
   <div style={{position:"absolute",bottom:-80,left:-40,width:260,height:260,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
   <div style={{maxWidth:720,margin:"0 auto",textAlign:"center",position:"relative"}}>
    <div style={{fontSize:40,marginBottom:16}}>✈️</div>
    <h2 style={{fontFamily:th.fontD,fontSize:"clamp(26px,4vw,42px)",fontWeight:700,color:"#fff",lineHeight:1.2,marginBottom:16}}>Ready for Your Next Adventure?</h2>
    <p style={{color:"rgba(255,255,255,.8)",fontSize:16,lineHeight:1.7,marginBottom:36}}>Tell us your dream destination. We'll craft a personalised itinerary, handle every booking, and be with you every step of the journey.</p>
    <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
     <Btn size="lg" onClick={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}} sx={{background:th.accent,color:"#fff",boxShadow:`0 8px 24px rgba(0,0,0,.2)`}}>Start Planning Now</Btn>
     {company?.whatsapp&&<a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hi! I'd like to plan a trip.")}`} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",color:"#fff",border:"2px solid rgba(255,255,255,.4)",borderRadius:th.btnRadius,padding:"14px 28px",fontSize:16,fontWeight:600,textDecoration:"none",fontFamily:th.font}}>
      💬 Chat on WhatsApp
     </a>}
    </div>
   </div>
  </section>
 );
}

function HomePage({data,setPage,onEnquire,onViewPkg,showPopup}){
 return(
  <>
   <HeroSection company={data.company} setPage={setPage}/>
   <StatsBar stats={data.company?.stats}/>
   <FeaturedPackages packages={data.packages} setPage={setPage} onEnquire={onEnquire} onViewPkg={onViewPkg}/>
   <DestinationsStrip destinations={data.destinations} setPage={setPage}/>
   <WhyUs company={data.company}/>
   <Testimonials testimonials={data.testimonials}/>
   <BlogPreview blog={data.blog} setPage={setPage}/>
   <CTASection company={data.company} setPage={setPage}/>
  </>
 );
}

// ─── PACKAGES PAGE ────────────────────────────────────────────────────────────
function PackagesPage({packages,setPage,onEnquire,onViewPkg}){
 const th=useTh();
 const all=packages||DEMO.packages;
 const cats=["All",...[...new Set(all.map(p=>p.cat))]];
 const [cat,setCat]=useState("All");
 const [sort,setSort]=useState("featured");
 const [search,setSearch]=useState("");
 let filtered=all.filter(p=>cat==="All"||p.cat===cat).filter(p=>!search||p.title.toLowerCase().includes(search.toLowerCase())||p.dest.toLowerCase().includes(search.toLowerCase()));
 if(sort==="price_asc") filtered=[...filtered].sort((a,b)=>a.price-b.price);
 else if(sort==="price_desc") filtered=[...filtered].sort((a,b)=>b.price-a.price);
 else if(sort==="nights") filtered=[...filtered].sort((a,b)=>a.nights-b.nights);
 else filtered=[...filtered].sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   <div style={{background:`linear-gradient(160deg,${th.primaryDk} 0%,${th.primary} 100%)`,padding:"60px 5% 80px",textAlign:"center"}}>
    <SectionLabel>All Packages</SectionLabel>
    <h1 style={{fontFamily:th.fontD,fontSize:"clamp(28px,5vw,52px)",fontWeight:700,color:"#fff",marginBottom:12}}>Find Your Perfect Package</h1>
    <p style={{color:"rgba(255,255,255,.75)",fontSize:15,maxWidth:500,margin:"0 auto"}}>From budget escapes to luxury retreats — a package for every traveller.</p>
   </div>
   <div style={{background:th.bgAlt,borderBottom:`1px solid ${th.border}`,padding:"16px 5%",position:"sticky",top:68,zIndex:100}}>
    <div style={{maxWidth:1240,margin:"0 auto",display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
     <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search packages…" style={{border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"8px 14px",fontSize:13,outline:"none",fontFamily:th.font,flex:"1 1 180px",background:th.bg}}/>
     <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
      {cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"6px 14px",borderRadius:th.rSm,border:`1px solid ${cat===c?th.primary:th.border}`,background:cat===c?th.primary:"transparent",color:cat===c?"#fff":th.text,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:th.font,transition:"all .2s"}}>{c}</button>)}
     </div>
     <select value={sort} onChange={e=>setSort(e.target.value)} style={{border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"8px 12px",fontSize:12,outline:"none",fontFamily:th.font,background:th.bg,color:th.text}}>
      <option value="featured">Featured First</option>
      <option value="price_asc">Price: Low → High</option>
      <option value="price_desc">Price: High → Low</option>
      <option value="nights">Duration</option>
     </select>
    </div>
   </div>
   <div style={{maxWidth:1240,margin:"0 auto",padding:"40px 5%"}}>
    {filtered.length===0?(<div style={{textAlign:"center",padding:"60px 0",color:th.muted,fontSize:15}}>No packages found. Try different filters.</div>):(
     <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}} className="pkg-grid">
      {filtered.map(p=><PackageCard key={p.id} pkg={p} onViewPkg={onViewPkg} onEnquire={onEnquire}/>)}
     </div>
    )}
   </div>
   <style>{`@media(max-width:900px){.pkg-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.pkg-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

// ─── DESTINATIONS PAGE ────────────────────────────────────────────────────────
function DestinationsPage({destinations,setPage}){
 const th=useTh();
 const dests=destinations||DEMO.destinations;
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   <div style={{background:`linear-gradient(160deg,${th.primaryDk} 0%,${th.primary} 100%)`,padding:"60px 5% 80px",textAlign:"center"}}>
    <SectionLabel>Where to Go</SectionLabel>
    <h1 style={{fontFamily:th.fontD,fontSize:"clamp(28px,5vw,52px)",fontWeight:700,color:"#fff",marginBottom:12}}>Explore Destinations</h1>
    <p style={{color:"rgba(255,255,255,.75)",fontSize:15,maxWidth:500,margin:"0 auto"}}>Dreaming of a place? We've been there, we know it, and we'll take you there.</p>
   </div>
   <div style={{maxWidth:1240,margin:"0 auto",padding:"60px 5%"}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} className="dest-pg-grid">
     {dests.map((d,i)=>(
      <div key={d.id} onClick={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}} style={{position:"relative",borderRadius:th.r,overflow:"hidden",paddingTop:"72%",cursor:"pointer",boxShadow:th.shadow,background:"#000"}}>
       <img src={d.img} alt={d.name} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:.82,transition:"all .4s"}} className="dest-img2"/>
       <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.72) 0%,transparent 50%)"}}/>
       <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"24px"}}>
        <h3 style={{fontFamily:th.fontD,fontSize:22,fontWeight:700,color:"#fff",marginBottom:4}}>{d.name}</h3>
        <p style={{fontSize:12,color:"rgba(255,255,255,.75)",marginBottom:12}}>{d.tag}</p>
        <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"rgba(255,255,255,.15)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.25)",borderRadius:20,padding:"5px 12px"}}>
         <span style={{fontSize:11,color:"#fff",fontWeight:600}}>{d.pkgs} Packages Available</span>
        </div>
       </div>
      </div>
     ))}
    </div>
   </div>
   <CTASection company={DEMO.company} setPage={setPage}/>
   <style>{`@media(max-width:900px){.dest-pg-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.dest-pg-grid{grid-template-columns:1fr!important}}.dest-img2:hover{opacity:1;transform:scale(1.04)}`}</style>
  </div>
 );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({company}){
 const th=useTh();
 const co=company||DEMO.company;
 const team=[
  {name:"Suman Lata Sharma",role:"Co-Founder",desc:"The visionary behind Safarnaama's growth, Suman's dedication, industry wisdom, and leadership have built this organisation from the ground up — earning the trust of thousands of travellers across the country.",init:"SS"},
  {name:"Pulkit Bhardwaj",role:"Founder",desc:"A passionate traveller and tech entrepreneur, Pulkit founded Safarnaama to blend his love for exploration with cutting-edge technology — delivering experiences that are as seamless as they are memorable.",init:"PB"},
  {name:"Amit Sharma",role:"Director",desc:"With a distinguished background as a Medical Regional Head, Amit brings exceptional leadership, strategic planning, and corporate expertise to Safarnaama — ensuring every journey is flawlessly executed.",init:"AS"},
 ];
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   <div style={{background:`linear-gradient(160deg,${th.primaryDk} 0%,${th.primary} 100%)`,padding:"60px 5% 80px",textAlign:"center"}}>
    <SectionLabel>Our Story</SectionLabel>
    <h1 style={{fontFamily:th.fontD,fontSize:"clamp(28px,5vw,52px)",fontWeight:700,color:"#fff",marginBottom:12}}>About Safarnaama</h1>
    <p style={{color:"rgba(255,255,255,.75)",fontSize:15,maxWidth:560,margin:"0 auto"}}>{co.tagline}</p>
   </div>
   <section style={{padding:"80px 5%",background:th.bg}}>
    <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"center"}} className="about-grid">
     <div>
      <SectionLabel>Who We Are</SectionLabel>
      <h2 style={{fontFamily:th.fontD,fontSize:"clamp(24px,3vw,36px)",fontWeight:700,color:th.text,marginBottom:20}}>Passionate Travellers, Expert Planners</h2>
      <p style={{color:th.muted,lineHeight:1.8,marginBottom:16}}>Safarnaama Holidays was born from a simple belief: travel should be transformative, not stressful. Founded in 2015, we started as a small team of travel enthusiasts who wanted to share their love of exploration.</p>
      <p style={{color:th.muted,lineHeight:1.8,marginBottom:28}}>Today, we craft journeys for 8,500+ travellers each year — from first-time fliers to seasoned globe-trotters. Every itinerary is built from scratch, tailored to your pace, budget, and bucket list.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
       {(co.stats||DEMO.company.stats).map((s,i)=>(
        <div key={i} style={{background:th.bgAlt,borderRadius:th.r,padding:"20px 16px",textAlign:"center",border:`1px solid ${th.border}`}}>
         <div style={{fontFamily:th.fontD,fontSize:26,fontWeight:700,color:th.primary}}>{s.value}</div>
         <div style={{fontSize:12,color:th.muted,marginTop:4}}>{s.label}</div>
        </div>
       ))}
      </div>
     </div>
     <div style={{borderRadius:th.r,overflow:"hidden",boxShadow:th.shadowLg,paddingTop:"80%",position:"relative"}}>
      <img src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800&q=80" alt="Team" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
     </div>
    </div>
   </section>
   <section style={{padding:"80px 5%",background:th.bgAlt}}>
    <div style={{maxWidth:1100,margin:"0 auto"}}>
     <SectionHead label="Meet the Team" title="The People Behind Your Journey" sub="A team of dedicated travel professionals who've walked these paths themselves."/>
     <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} className="team-grid">
      {team.map(m=>(
       <div key={m.name} style={{background:th.card,borderRadius:th.r,padding:"24px 20px",textAlign:"center",border:`1px solid ${th.border}`,boxShadow:th.shadow}}>
        {m.img
         ? <img src={m.img} alt={m.name} style={{width:80,height:80,borderRadius:"50%",objectFit:"cover",margin:"0 auto 16px",border:`3px solid ${th.primaryLt}`}}/>
         : <div style={{width:80,height:80,borderRadius:"50%",background:`linear-gradient(135deg,${th.primary},${th.accent})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",fontSize:26,fontWeight:700,color:"#fff",fontFamily:th.fontD,border:`3px solid ${th.primaryLt}`}}>{m.init}</div>
        }
        <h4 style={{fontFamily:th.fontD,fontSize:16,fontWeight:700,color:th.text,marginBottom:4}}>{m.name}</h4>
        <div style={{fontSize:11,color:th.primary,fontWeight:600,letterSpacing:.5,textTransform:"uppercase",marginBottom:10}}>{m.role}</div>
        <p style={{fontSize:12,color:th.muted,lineHeight:1.6}}>{m.desc}</p>
       </div>
      ))}
     </div>
    </div>
   </section>
   <style>{`@media(max-width:900px){.about-grid{grid-template-columns:1fr!important}.team-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:500px){.team-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({company}){
 const th=useTh();
 const co=company||DEMO.company;
 const [form,setForm]=useState({name:"",email:"",phone:"",dest:"",date:"",pax:2,budget:"",msg:""});
 const [status,setStatus]=useState("idle");
 const fld=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
 const inp={border:`1px solid ${th.border}`,borderRadius:th.rSm,padding:"11px 14px",fontSize:14,outline:"none",fontFamily:th.font,background:th.bg,color:th.text,width:"100%",boxSizing:"border-box",transition:"border-color .2s"};
 const submit=async(e)=>{
  e.preventDefault();
  setStatus("sending");
  try{
   const r=await fetch("/api/public/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,source:"Website Contact Form",notes:form.msg})});
   setStatus(r.ok?"success":"error");
  }catch{setStatus("error");}
 };
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   <div style={{background:`linear-gradient(160deg,${th.primaryDk} 0%,${th.primary} 100%)`,padding:"60px 5% 80px",textAlign:"center"}}>
    <SectionLabel>Plan Your Trip</SectionLabel>
    <h1 style={{fontFamily:th.fontD,fontSize:"clamp(28px,5vw,52px)",fontWeight:700,color:"#fff",marginBottom:12}}>Start Your Journey</h1>
    <p style={{color:"rgba(255,255,255,.75)",fontSize:15,maxWidth:500,margin:"0 auto"}}>Tell us your dream — we'll handle everything else.</p>
   </div>
   <div style={{maxWidth:1100,margin:"0 auto",padding:"64px 5%",display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:56,alignItems:"start"}} className="contact-grid">
    <div>
     <h2 style={{fontFamily:th.fontD,fontSize:26,fontWeight:700,color:th.text,marginBottom:8}}>Send Us Your Enquiry</h2>
     <p style={{color:th.muted,marginBottom:28,fontSize:14}}>We'll reply within 2 hours with a personalised plan.</p>
     {status==="success"?(
      <div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:th.r,padding:"32px",textAlign:"center"}}>
       <div style={{fontSize:40,marginBottom:12}}>🎉</div>
       <h3 style={{fontFamily:th.fontD,fontSize:20,color:"#15803D",marginBottom:8}}>Enquiry Received!</h3>
       <p style={{color:"#166534",fontSize:14}}>We'll reach out within 2 hours with your personalised itinerary.</p>
      </div>
     ):(
      <form onSubmit={submit} style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Full Name *</label><input required value={form.name} onChange={fld("name")} placeholder="Your full name" style={inp}/></div>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Phone / WhatsApp *</label><input required value={form.phone} onChange={fld("phone")} placeholder="+91 XXXXXXXXXX" style={inp}/></div>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Email</label><input type="email" value={form.email} onChange={fld("email")} placeholder="you@example.com" style={inp}/></div>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Dream Destination *</label><input required value={form.dest} onChange={fld("dest")} placeholder="e.g. Vietnam, Maldives" style={inp}/></div>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Travel Date</label><input type="date" value={form.date} onChange={fld("date")} style={inp}/></div>
       <div><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Number of Travellers</label><input type="number" min={1} value={form.pax} onChange={fld("pax")} style={inp}/></div>
       <div style={{gridColumn:"1/-1"}}><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Budget Range</label>
        <select value={form.budget} onChange={fld("budget")} style={inp}>
         <option value="">— Select budget —</option>
         <option>Under ₹25,000</option>
         <option>₹25,000 – ₹50,000</option>
         <option>₹50,000 – ₹1,00,000</option>
         <option>₹1,00,000 – ₹2,00,000</option>
         <option>Above ₹2,00,000</option>
        </select>
       </div>
       <div style={{gridColumn:"1/-1"}}><label style={{display:"block",fontSize:12,fontWeight:600,color:th.muted,marginBottom:6,letterSpacing:.4,textTransform:"uppercase"}}>Tell us more</label><textarea rows={4} value={form.msg} onChange={fld("msg")} placeholder="Special requests, preferences, trip purpose…" style={{...inp,resize:"vertical",lineHeight:1.6}}/></div>
       <div style={{gridColumn:"1/-1"}}>
        <button type="submit" disabled={status==="sending"} style={{width:"100%",background:th.primary,color:"#fff",border:"none",borderRadius:th.btnRadius,padding:"14px",fontSize:15,fontWeight:700,cursor:status==="sending"?"not-allowed":"pointer",fontFamily:th.font,transition:"opacity .2s",opacity:status==="sending"?.7:1}}>
         {status==="sending"?"Sending…":"Send Enquiry ✈️"}
        </button>
        {status==="error"&&<p style={{color:"#dc2626",fontSize:12,marginTop:8,textAlign:"center"}}>Something went wrong. Please try WhatsApp instead.</p>}
       </div>
      </form>
     )}
    </div>
    <div>
     <div style={{background:th.bgAlt,borderRadius:th.r,padding:"28px",border:`1px solid ${th.border}`,marginBottom:20}}>
      <h3 style={{fontFamily:th.fontD,fontSize:18,fontWeight:700,color:th.text,marginBottom:20}}>Contact Details</h3>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
       {co.phone&&<a href={`tel:${co.phone}`} style={{display:"flex",gap:12,alignItems:"center",color:th.text,textDecoration:"none"}}><div style={{width:40,height:40,borderRadius:th.rSm,background:th.primaryLt,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18}}>📞</div><div><div style={{fontSize:13,fontWeight:600,color:th.text}}>{co.phone}</div><div style={{fontSize:11,color:th.muted}}>Mon–Sat, 9am–7pm</div></div></a>}
       {co.email&&<a href={`mailto:${co.email}`} style={{display:"flex",gap:12,alignItems:"center",color:th.text,textDecoration:"none"}}><div style={{width:40,height:40,borderRadius:th.rSm,background:th.primaryLt,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18}}>✉️</div><div><div style={{fontSize:13,fontWeight:600,color:th.text}}>{co.email}</div><div style={{fontSize:11,color:th.muted}}>Reply within 2 hours</div></div></a>}
       {co.address&&<div style={{display:"flex",gap:12,alignItems:"flex-start"}}><div style={{width:40,height:40,borderRadius:th.rSm,background:th.primaryLt,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18}}>📍</div><div style={{fontSize:13,fontWeight:600,color:th.text,paddingTop:8}}>{co.address}</div></div>}
      </div>
     </div>
     {co.whatsapp&&<a href={`https://wa.me/${co.whatsapp}?text=${encodeURIComponent("Hi! I'd like to enquire about a trip.")}`} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:10,background:"#25D366",color:"#fff",borderRadius:th.btnRadius,padding:"14px 20px",fontSize:14,fontWeight:700,textDecoration:"none",fontFamily:th.font,justifyContent:"center"}}>
      <svg viewBox="0 0 24 24" width={20} height={20} fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.555 4.11 1.52 5.838L0 24l6.335-1.495A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.83 9.83 0 01-5.012-1.374l-.36-.214-3.727.879.925-3.63-.235-.374A9.804 9.804 0 012.18 12c0-5.418 4.402-9.818 9.82-9.818 5.418 0 9.818 4.4 9.818 9.818 0 5.418-4.4 9.818-9.818 9.818z"/></svg>
      Chat on WhatsApp
     </a>}
     {co.instagram&&<a href={co.instagram} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:10,background:"linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",color:"#fff",borderRadius:th.btnRadius,padding:"14px 20px",fontSize:14,fontWeight:700,textDecoration:"none",fontFamily:th.font,justifyContent:"center",marginTop:10}}>
      📸 Follow on Instagram
     </a>}
    </div>
   </div>
   <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

// ─── BLOG PAGE ────────────────────────────────────────────────────────────────
function BlogPage({blog}){
 const th=useTh();
 const [sel,setSel]=useState(null);
 const posts=blog||DEMO.blog;
 const cats=["All",...[...new Set(posts.map(p=>p.cat))]];
 const [cat,setCat]=useState("All");
 const filtered=posts.filter(p=>cat==="All"||p.cat===cat);
 if(sel){
  const post=posts.find(p=>p.id===sel);
  return(
   <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
    <div style={{maxWidth:800,margin:"0 auto",padding:"40px 5%"}}>
     <button onClick={()=>setSel(null)} style={{background:"none",border:"none",cursor:"pointer",color:th.primary,fontWeight:600,fontSize:14,marginBottom:28,display:"flex",alignItems:"center",gap:6,fontFamily:th.font}}>← Back to Blog</button>
     <img src={post.img} alt={post.title} style={{width:"100%",borderRadius:th.r,marginBottom:28,maxHeight:400,objectFit:"cover"}}/>
     <div style={{display:"flex",gap:12,marginBottom:16}}>
      <Badge>{post.cat}</Badge>
      <span style={{fontSize:12,color:th.muted}}>{post.date} · {post.read}</span>
     </div>
     <h1 style={{fontFamily:th.fontD,fontSize:"clamp(22px,4vw,36px)",fontWeight:700,color:th.text,lineHeight:1.3,marginBottom:20}}>{post.title}</h1>
     <p style={{color:th.muted,fontSize:16,lineHeight:1.9}}>{post.exc} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
   </div>
  );
 }
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   <div style={{background:`linear-gradient(160deg,${th.primaryDk} 0%,${th.primary} 100%)`,padding:"60px 5% 80px",textAlign:"center"}}>
    <SectionLabel>Travel Stories</SectionLabel>
    <h1 style={{fontFamily:th.fontD,fontSize:"clamp(28px,5vw,52px)",fontWeight:700,color:"#fff",marginBottom:12}}>Travel Inspiration & Tips</h1>
    <p style={{color:"rgba(255,255,255,.75)",fontSize:15,maxWidth:500,margin:"0 auto"}}>Guides, tips and stories to inspire your next journey.</p>
   </div>
   <div style={{maxWidth:1240,margin:"0 auto",padding:"40px 5%"}}>
    <div style={{display:"flex",gap:8,marginBottom:32,flexWrap:"wrap"}}>
     {cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"6px 16px",borderRadius:th.rSm,border:`1px solid ${cat===c?th.primary:th.border}`,background:cat===c?th.primary:"transparent",color:cat===c?"#fff":th.text,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:th.font,transition:"all .2s"}}>{c}</button>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}} className="blog-grid">
     {filtered.map(p=>(
      <article key={p.id} onClick={()=>setSel(p.id)} style={{borderRadius:th.r,overflow:"hidden",background:th.card,boxShadow:th.shadow,cursor:"pointer",border:`1px solid ${th.border}`,transition:"transform .3s,box-shadow .3s"}} className="blog-card">
       <div style={{paddingTop:"60%",position:"relative",overflow:"hidden"}}>
        <img src={p.img} alt={p.title} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}} className="blog-img"/>
       </div>
       <div style={{padding:"20px 20px 24px"}}>
        <div style={{display:"flex",gap:8,marginBottom:10}}>
         <Badge>{p.cat}</Badge>
         <span style={{fontSize:11,color:th.muted}}>{p.read}</span>
        </div>
        <h3 style={{fontFamily:th.fontD,fontSize:17,fontWeight:700,color:th.text,lineHeight:1.4,marginBottom:8}}>{p.title}</h3>
        <p style={{fontSize:13,color:th.muted,lineHeight:1.7,marginBottom:12}}>{p.exc}</p>
        <span style={{fontSize:12,color:th.primary,fontWeight:600}}>{p.date} → Read More</span>
       </div>
      </article>
     ))}
    </div>
   </div>
   <style>{`@media(max-width:900px){.blog-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.blog-grid{grid-template-columns:1fr!important}}.blog-card:hover{transform:translateY(-4px)!important}.blog-card:hover .blog-img{transform:scale(1.05)}`}</style>
  </div>
 );
}

// ─── PACKAGE DETAIL PAGE ──────────────────────────────────────────────────────
function PackageDetailPage({pkg,onBack,onEnquire,company}){
 const th=useTh();
 const days=pkg.days||[];
 const hotels=pkg.hotels||[];
 const inc=(pkg.inclusions||[]);
 const exc=(pkg.exclusions||[]);
 const highlights=(pkg.highlights||[]);
 const incList=Array.isArray(inc)?inc:(typeof inc==="string"?inc.split(/\n|,/).map(s=>s.trim()).filter(Boolean):[]);
 const excList=Array.isArray(exc)?exc:(typeof exc==="string"?exc.split(/\n|,/).map(s=>s.trim()).filter(Boolean):[]);
 return(
  <div style={{paddingTop:68,minHeight:"100vh",background:th.bg}}>
   {/* Hero */}
   <div style={{position:"relative",height:420,overflow:"hidden",background:th.bgDark}}>
    <img src={pkg.img||"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80"} alt={pkg.title} style={{width:"100%",height:"100%",objectFit:"cover",opacity:.7}}/>
    <div style={{position:"absolute",inset:0,background:th.heroGrad}}/>
    <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"40px 5%"}}>
     <div style={{maxWidth:900,margin:"0 auto"}}>
      <button onClick={onBack} style={{background:"rgba(255,255,255,.15)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:6,padding:"6px 14px",fontSize:12,cursor:"pointer",marginBottom:14,fontFamily:th.font}}>← All Packages</button>
      <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
       {pkg.badge&&<Badge color={th.accent}>{pkg.badge}</Badge>}
       <Badge color="rgba(255,255,255,.25)">{pkg.cat}</Badge>
      </div>
      <h1 style={{fontFamily:th.fontD,fontSize:"clamp(26px,5vw,48px)",fontWeight:900,color:"#fff",marginBottom:8,lineHeight:1.1}}>{pkg.title}</h1>
      <p style={{color:"rgba(255,255,255,.85)",fontSize:14}}>{pkg.dest}</p>
     </div>
    </div>
   </div>

   {/* Sticky price bar */}
   <div style={{background:th.card,borderBottom:`1px solid ${th.border}`,padding:"14px 5%",position:"sticky",top:68,zIndex:90,boxShadow:th.shadow}}>
    <div style={{maxWidth:900,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
     <div style={{display:"flex",gap:28,flexWrap:"wrap"}}>
      <div><div style={{fontSize:10,color:th.muted,fontWeight:600,letterSpacing:.5,textTransform:"uppercase"}}>Duration</div><div style={{fontWeight:700,color:th.text,fontSize:14}}>{pkg.nights}N / {Number(pkg.nights)+1}D</div></div>
      {hotels.length>0&&<div><div style={{fontSize:10,color:th.muted,fontWeight:600,letterSpacing:.5,textTransform:"uppercase"}}>Hotels</div><div style={{fontWeight:700,color:th.text,fontSize:14}}>{hotels.length} Properties</div></div>}
      {days.length>0&&<div><div style={{fontSize:10,color:th.muted,fontWeight:600,letterSpacing:.5,textTransform:"uppercase"}}>Itinerary</div><div style={{fontWeight:700,color:th.text,fontSize:14}}>{days.length} Days Planned</div></div>}
     </div>
     <div style={{display:"flex",alignItems:"center",gap:16}}>
      <div style={{textAlign:"right"}}>
       <div style={{fontSize:10,color:th.muted}}>Starting from</div>
       <div style={{fontFamily:th.fontD,fontSize:24,fontWeight:800,color:th.primary}}>{fmtPrice(pkg.price,pkg.curr)}</div>
       <div style={{fontSize:10,color:th.muted}}>per person</div>
      </div>
      <Btn onClick={onEnquire} sx={{background:th.accent,color:"#fff"}}>Book This Package</Btn>
     </div>
    </div>
   </div>

   <div style={{maxWidth:900,margin:"0 auto",padding:"40px 5%",display:"grid",gridTemplateColumns:"1fr 320px",gap:36,alignItems:"start"}} className="detail-grid">
    <div>
     {/* Overview */}
     {pkg.description&&<div style={{marginBottom:36}}>
      <h2 style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.text,marginBottom:14}}>Overview</h2>
      <p style={{color:th.muted,lineHeight:1.9,fontSize:15}}>{pkg.description}</p>
     </div>}

     {/* Highlights */}
     {highlights.length>0&&<div style={{marginBottom:36}}>
      <h2 style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.text,marginBottom:14}}>Highlights</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
       {highlights.map((h,i)=>(
        <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",background:th.bgAlt,borderRadius:th.rSm,padding:"10px 14px",border:`1px solid ${th.border}`}}>
         <span style={{color:th.accent,fontSize:16,flexShrink:0}}>✓</span>
         <span style={{fontSize:13,color:th.text,lineHeight:1.5}}>{h}</span>
        </div>
       ))}
      </div>
     </div>}

     {/* Day-wise Itinerary */}
     {days.length>0&&<div style={{marginBottom:36}}>
      <h2 style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.text,marginBottom:20}}>Day-wise Itinerary</h2>
      <div style={{position:"relative",paddingLeft:28}}>
       <div style={{position:"absolute",left:10,top:8,bottom:8,width:2,background:`linear-gradient(to bottom,${th.primary},${th.accent})`,borderRadius:1}}/>
       {days.map((day,i)=>(
        <div key={i} style={{position:"relative",marginBottom:28}}>
         <div style={{position:"absolute",left:-23,top:4,width:16,height:16,borderRadius:"50%",background:th.primary,border:`2px solid ${th.bg}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontSize:7,color:"#fff",fontWeight:700}}>{day.day||i+1}</span>
         </div>
         <div style={{background:th.card,border:`1px solid ${th.border}`,borderRadius:th.r,padding:"20px 22px",boxShadow:th.shadow}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
           <span style={{background:th.primaryLt,color:th.primary,borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700}}>Day {day.day||i+1}</span>
           {day.title&&<h3 style={{fontFamily:th.fontD,fontSize:16,fontWeight:700,color:th.text}}>{day.title}</h3>}
          </div>
          {day.description&&<p style={{color:th.muted,fontSize:14,lineHeight:1.8,marginBottom:day.activities?.length>0?10:0}}>{day.description}</p>}
          {day.activities?.length>0&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>
           {day.activities.map((a,j)=><span key={j} style={{background:th.bgAlt,color:th.text,borderRadius:4,padding:"4px 10px",fontSize:11,fontWeight:500,border:`1px solid ${th.border}`}}>{a}</span>)}
          </div>}
         </div>
        </div>
       ))}
      </div>
     </div>}

     {/* Hotels */}
     {hotels.length>0&&<div style={{marginBottom:36}}>
      <h2 style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.text,marginBottom:16}}>Accommodation</h2>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
       {hotels.map((h,i)=>(
        <div key={i} style={{background:th.card,border:`1px solid ${th.border}`,borderRadius:th.r,padding:"16px 20px",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",boxShadow:th.shadow}}>
         <div style={{width:44,height:44,borderRadius:th.rSm,background:th.primaryLt,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🏨</div>
         <div style={{flex:1,minWidth:120}}>
          <div style={{fontWeight:700,color:th.text,fontSize:14}}>{h.name}</div>
          <div style={{fontSize:12,color:th.muted}}>{h.city}{h.location?` · ${h.location}`:""}</div>
         </div>
         {h.category&&<div style={{background:th.accentLt,color:th.accent,borderRadius:6,padding:"4px 12px",fontSize:11,fontWeight:700}}>{h.category}</div>}
         {h.nights&&<div style={{fontSize:12,color:th.muted}}>{h.nights} night{h.nights>1?"s":""}</div>}
        </div>
       ))}
      </div>
     </div>}

     {/* Inclusions / Exclusions */}
     {(incList.length>0||excList.length>0)&&<div style={{marginBottom:36}}>
      <h2 style={{fontFamily:th.fontD,fontSize:20,fontWeight:700,color:th.text,marginBottom:16}}>Inclusions & Exclusions</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}} className="inc-grid">
       {incList.length>0&&<div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:th.r,padding:"18px 20px"}}>
        <div style={{fontWeight:700,color:"#15803D",fontSize:13,marginBottom:12}}>✓ Included</div>
        {incList.map((item,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:8}}><span style={{color:"#22C55E",flexShrink:0,fontSize:14}}>✓</span><span style={{fontSize:13,color:"#166534",lineHeight:1.5}}>{item}</span></div>)}
       </div>}
       {excList.length>0&&<div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:th.r,padding:"18px 20px"}}>
        <div style={{fontWeight:700,color:"#991B1B",fontSize:13,marginBottom:12}}>✕ Not Included</div>
        {excList.map((item,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:8}}><span style={{color:"#EF4444",flexShrink:0,fontSize:14}}>✕</span><span style={{fontSize:13,color:"#991B1B",lineHeight:1.5}}>{item}</span></div>)}
       </div>}
      </div>
     </div>}
    </div>

    {/* Sticky sidebar */}
    <div style={{position:"sticky",top:140}}>
     <div style={{background:th.card,border:`1px solid ${th.border}`,borderRadius:th.r,padding:"24px 22px",boxShadow:th.shadow}}>
      <div style={{fontFamily:th.fontD,fontSize:26,fontWeight:800,color:th.primary,marginBottom:4}}>{fmtPrice(pkg.price,pkg.curr)}</div>
      <div style={{fontSize:12,color:th.muted,marginBottom:20}}>per person · {pkg.nights} nights</div>
      <Btn full onClick={onEnquire} sx={{background:th.accent,color:"#fff",marginBottom:12,justifyContent:"center"}}>Enquire Now ✈️</Btn>
      {company?.whatsapp&&<a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the "${pkg.title}" package. Please share the details.`)}`} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"#25D366",color:"#fff",borderRadius:th.btnRadius,padding:"11px",fontSize:13,fontWeight:700,textDecoration:"none",fontFamily:th.font}}>
       💬 WhatsApp Us
      </a>}
      {(pkg.nights||days.length>0)&&<div style={{marginTop:20,paddingTop:16,borderTop:`1px solid ${th.border}`}}>
       <div style={{fontSize:11,fontWeight:700,color:th.muted,textTransform:"uppercase",letterSpacing:.5,marginBottom:10}}>Quick Facts</div>
       {[["Duration",`${pkg.nights}N / ${Number(pkg.nights)+1}D`],["Destination",pkg.dest],["Category",pkg.cat],["Days Planned",days.length>0?`${days.length} days`:"—"],["Hotels",hotels.length>0?`${hotels.length} properties`:"—"]].filter(([,v])=>v&&v!=="—").map(([k,v])=>(
        <div key={k} style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:12}}>
         <span style={{color:th.muted}}>{k}</span>
         <span style={{fontWeight:600,color:th.text}}>{v}</span>
        </div>
       ))}
      </div>}
     </div>
    </div>
   </div>
   <style>{`@media(max-width:768px){.detail-grid{grid-template-columns:1fr!important}.inc-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

// ─── CUSTOMER PORTAL ──────────────────────────────────────────────────────────
const PortalCtx = createContext(null);
const usePortal = () => useContext(PortalCtx);

function portalFetch(path, opts = {}) {
 const tok = localStorage.getItem("sfn_portal_token");
 return fetch(path, { ...opts, headers: { "Content-Type": "application/json", ...(tok ? { Authorization: `Bearer ${tok}` } : {}), ...(opts.headers || {}) } });
}

function PortalSetPassword({ token, customer, onDone }) {
 const th = useTh();
 const [pw, setPw] = useState("");
 const [pw2, setPw2] = useState("");
 const [err, setErr] = useState("");
 const [saving, setSaving] = useState(false);
 const inp = { border:`1px solid ${th.border}`, borderRadius:th.rSm, padding:"11px 14px", fontSize:14, outline:"none", fontFamily:th.font, width:"100%", boxSizing:"border-box", background:th.bg };
 const submit = async e => {
  e.preventDefault(); setErr("");
  if (pw.length < 6) return setErr("Password must be at least 6 characters");
  if (pw !== pw2) return setErr("Passwords do not match");
  setSaving(true);
  try {
   const r = await fetch("/api/portal/change-password", { method:"POST", headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` }, body: JSON.stringify({ new_password: pw }) });
   const d = await r.json();
   if (!r.ok) { setErr(d.error||"Failed to update password"); }
   else { onDone({ ...customer, must_reset_password: false }); }
  } catch { setErr("Connection error — please try again"); }
  setSaving(false);
 };
 return (
  <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.55)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
   <div style={{ background:th.card, borderRadius:th.r, boxShadow:th.shadowLg, width:"100%", maxWidth:420, overflow:"hidden" }}>
    <div style={{ background:`linear-gradient(135deg,${th.primaryDk},${th.primary})`, padding:"28px 32px 20px", textAlign:"center" }}>
     <div style={{ fontSize:32, marginBottom:8 }}>🔐</div>
     <h2 style={{ fontFamily:th.fontD, fontSize:20, fontWeight:700, color:"#fff", marginBottom:6 }}>Set Your Password</h2>
     <p style={{ color:"rgba(255,255,255,.8)", fontSize:13 }}>You logged in with a temporary password.<br/>Please set a new one to continue.</p>
    </div>
    <form onSubmit={submit} style={{ padding:"28px 32px", display:"flex", flexDirection:"column", gap:14 }}>
     <div>
      <label style={{ fontSize:11, fontWeight:600, color:th.muted, display:"block", marginBottom:4 }}>New Password</label>
      <input required type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="At least 6 characters" style={inp}/>
     </div>
     <div>
      <label style={{ fontSize:11, fontWeight:600, color:th.muted, display:"block", marginBottom:4 }}>Confirm Password</label>
      <input required type="password" value={pw2} onChange={e=>setPw2(e.target.value)} placeholder="Repeat your password" style={inp}/>
     </div>
     {err && <div style={{ background:"#FEF2F2", color:"#DC2626", borderRadius:th.rSm, padding:"8px 12px", fontSize:12 }}>{err}</div>}
     <button type="submit" disabled={saving} style={{ background:th.primary, color:"#fff", border:"none", borderRadius:th.btnRadius, padding:"13px", fontSize:15, fontWeight:700, cursor:saving?"not-allowed":"pointer", opacity:saving?.7:1 }}>
      {saving ? "Saving…" : "Set Password & Continue"}
     </button>
    </form>
   </div>
  </div>
 );
}

function PortalLogin({ onLogin }) {
 const th = useTh();
 const [mode, setMode] = useState("login"); // "login" | "register" | "forgot" | "verify"
 const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
 const [fpEmail, setFpEmail] = useState("");
 const [fpCode, setFpCode] = useState("");
 const [fpPwd, setFpPwd] = useState("");
 const [fpPwd2, setFpPwd2] = useState("");
 const [err, setErr] = useState("");
 const [info, setInfo] = useState("");
 const [loading, setLoading] = useState(false);
 const [mustReset, setMustReset] = useState(null);
 const fld = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
 const inp = { border: `1px solid ${th.border}`, borderRadius: th.rSm, padding: "11px 14px", fontSize: 14, outline: "none", fontFamily: th.font, width: "100%", boxSizing: "border-box", background: th.bg };

 const submit = async e => {
  e.preventDefault(); setErr(""); setLoading(true);
  try {
   const r = await fetch(`/api/portal/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
   const d = await r.json();
   if (!r.ok) { setErr(d.error || "Something went wrong"); } else {
    localStorage.setItem("sfn_portal_token", d.token);
    localStorage.setItem("sfn_portal_user", JSON.stringify(d.customer));
    if (d.customer?.must_reset_password) {
     setMustReset({ token: d.token, customer: d.customer });
    } else {
     onLogin(d.customer);
    }
   }
  } catch { setErr("Connection error — please check that the server is running and try again."); }
  setLoading(false);
 };

 const sendForgotCode = async e => {
  e.preventDefault(); setErr(""); setInfo(""); setLoading(true);
  try {
   const r = await fetch("/api/portal/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: fpEmail }) });
   const d = await r.json();
   if (!r.ok) { setErr(d.error || "Failed to send code."); setLoading(false); return; }
   if (d.code_fallback) {
    // Email not configured — show code directly on screen
    setFpCode(d.code_fallback);
    setInfo(`⚠️ Email delivery is not configured. Your reset code is shown below — enter it now.`);
   } else {
    setInfo("A 6-digit code has been sent to your email. Check your inbox (and spam folder).");
   }
   setMode("verify");
  } catch { setErr("Failed to send code. Please check the server is running."); }
  setLoading(false);
 };

 const verifyAndReset = async e => {
  e.preventDefault(); setErr(""); setLoading(true);
  if (fpPwd !== fpPwd2) { setErr("Passwords do not match."); setLoading(false); return; }
  if (fpPwd.length < 6) { setErr("Password must be at least 6 characters."); setLoading(false); return; }
  try {
   const r = await fetch("/api/portal/reset-password-verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: fpEmail, code: fpCode, new_password: fpPwd }) });
   const d = await r.json();
   if (!r.ok) { setErr(d.error || "Verification failed"); } else {
    setInfo("Password updated! You can now sign in.");
    setMode("login"); setFpCode(""); setFpPwd(""); setFpPwd2("");
    setForm(p => ({ ...p, email: fpEmail, password: "" }));
   }
  } catch { setErr("Connection error. Please try again."); }
  setLoading(false);
 };

 const headerLabel = { login: "Sign In", register: "Create Account", forgot: "Forgot Password", verify: "Reset Password" };
 const headerSub = { login: "Access your itineraries, invoices & more", register: "Create your travel portal account", forgot: "Enter your email to receive a reset code", verify: "Enter the code sent to your email" };

 return (
  <>
  {mustReset && <PortalSetPassword token={mustReset.token} customer={mustReset.customer} onDone={c => { localStorage.setItem("sfn_portal_user", JSON.stringify(c)); setMustReset(null); onLogin(c); }}/>}
  <div style={{ minHeight: "100vh", background: th.bgAlt, display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 16px" }}>
   <div style={{ background: th.card, borderRadius: th.r, boxShadow: th.shadowLg, width: "100%", maxWidth: 420, overflow: "hidden" }}>
    <div style={{ background: `linear-gradient(135deg,${th.primaryDk},${th.primary})`, padding: "32px 32px 24px", textAlign: "center" }}>
     <div style={{ fontSize: 36, marginBottom: 10 }}>✈️</div>
     <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{headerLabel[mode]}</h2>
     <p style={{ color: "rgba(255,255,255,.75)", fontSize: 13 }}>{headerSub[mode]}</p>
    </div>
    <div style={{ padding: "28px 32px" }}>

     {/* Login / Register tabs */}
     {(mode === "login" || mode === "register") && <>
      <div style={{ display: "flex", background: th.bgAlt, borderRadius: th.r, padding: 4, marginBottom: 24 }}>
       {["login","register"].map(m => <button key={m} onClick={() => { setMode(m); setErr(""); setInfo(""); }} style={{ flex: 1, padding: "8px", borderRadius: th.rSm, border: "none", background: mode === m ? th.primary : "transparent", color: mode === m ? "#fff" : th.muted, fontWeight: mode === m ? 700 : 400, fontSize: 13, cursor: "pointer", fontFamily: th.font, transition: "all .2s" }}>{m === "login" ? "Sign In" : "Register"}</button>)}
      </div>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
       {mode === "register" && <input required value={form.name} onChange={fld("name")} placeholder="Full Name" style={inp}/>}
       <input required type="email" value={form.email} onChange={fld("email")} placeholder="Email Address" style={inp}/>
       {mode === "register" && <input value={form.phone} onChange={fld("phone")} placeholder="Phone / WhatsApp" style={inp}/>}
       <input required type="password" value={form.password} onChange={fld("password")} placeholder="Password" style={inp}/>
       {err && <div style={{ background: "#FEF2F2", color: "#DC2626", borderRadius: th.rSm, padding: "8px 12px", fontSize: 12 }}>{err}</div>}
       {info && <div style={{ background: "#F0FDF4", color: "#15803D", borderRadius: th.rSm, padding: "8px 12px", fontSize: 12 }}>{info}</div>}
       <button type="submit" disabled={loading} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.btnRadius, padding: "13px", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? .7 : 1, fontFamily: th.font }}>
        {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
       </button>
       {mode === "login" && <button type="button" onClick={() => { setMode("forgot"); setFpEmail(form.email); setErr(""); setInfo(""); }} style={{ background: "none", border: "none", color: th.primary, fontSize: 13, cursor: "pointer", textDecoration: "underline", padding: "4px 0", fontFamily: th.font }}>Forgot your password?</button>}
      </form>
     </>}

     {/* Forgot password — enter email */}
     {mode === "forgot" && (
      <form onSubmit={sendForgotCode} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
       <p style={{ fontSize: 13, color: th.muted, margin: "0 0 4px" }}>Enter the email address linked to your portal account. We'll send a 6-digit code.</p>
       <input required type="email" value={fpEmail} onChange={e => setFpEmail(e.target.value)} placeholder="your@email.com" style={inp}/>
       {err && <div style={{ background: "#FEF2F2", color: "#DC2626", borderRadius: th.rSm, padding: "8px 12px", fontSize: 12 }}>{err}</div>}
       <button type="submit" disabled={loading} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.btnRadius, padding: "13px", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? .7 : 1, fontFamily: th.font }}>
        {loading ? "Sending…" : "Send Reset Code"}
       </button>
       <button type="button" onClick={() => { setMode("login"); setErr(""); setInfo(""); }} style={{ background: "none", border: "none", color: th.muted, fontSize: 13, cursor: "pointer", fontFamily: th.font }}>← Back to Sign In</button>
      </form>
     )}

     {/* Verify code + set new password */}
     {mode === "verify" && (
      <form onSubmit={verifyAndReset} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
       {info && <div style={{ background: "#EFF6FF", color: "#1D4ED8", borderRadius: th.rSm, padding: "10px 14px", fontSize: 13, lineHeight: 1.5 }}>{info}</div>}
       <div>
        <label style={{ fontSize: 11, fontWeight: 600, color: th.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: .5 }}>Email</label>
        <input type="email" value={fpEmail} onChange={e => setFpEmail(e.target.value)} style={{ ...inp, background: th.bgAlt }} placeholder="your@email.com"/>
       </div>
       <div>
        <label style={{ fontSize: 11, fontWeight: 600, color: th.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: .5 }}>6-Digit Code</label>
        <input required value={fpCode} onChange={e => setFpCode(e.target.value)} placeholder="Enter code from email" maxLength={6} style={{ ...inp, letterSpacing: 4, fontSize: 18, textAlign: "center" }}/>
       </div>
       <div>
        <label style={{ fontSize: 11, fontWeight: 600, color: th.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: .5 }}>New Password</label>
        <input required type="password" value={fpPwd} onChange={e => setFpPwd(e.target.value)} placeholder="At least 6 characters" style={inp}/>
       </div>
       <div>
        <label style={{ fontSize: 11, fontWeight: 600, color: th.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: .5 }}>Confirm Password</label>
        <input required type="password" value={fpPwd2} onChange={e => setFpPwd2(e.target.value)} placeholder="Repeat new password" style={inp}/>
       </div>
       {err && <div style={{ background: "#FEF2F2", color: "#DC2626", borderRadius: th.rSm, padding: "8px 12px", fontSize: 12 }}>{err}</div>}
       <button type="submit" disabled={loading} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.btnRadius, padding: "13px", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? .7 : 1, fontFamily: th.font }}>
        {loading ? "Verifying…" : "Reset Password"}
       </button>
       <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <button type="button" onClick={() => { setMode("forgot"); setErr(""); setInfo(""); }} style={{ background: "none", border: "none", color: th.primary, fontSize: 12, cursor: "pointer", fontFamily: th.font, textDecoration: "underline" }}>Resend Code</button>
        <button type="button" onClick={() => { setMode("login"); setErr(""); setInfo(""); }} style={{ background: "none", border: "none", color: th.muted, fontSize: 12, cursor: "pointer", fontFamily: th.font }}>Back to Sign In</button>
       </div>
      </form>
     )}

    </div>
   </div>
  </div>
  </>
 );
}

function PortalDashboard({ customer, setPortalPage }) {
 const th = useTh();
 const tiles = [
  { id: "my-packages", icon: "📦", label: "My Packages", desc: "View packages shared with you" },
  { id: "my-invoices", icon: "🧾", label: "My Invoices", desc: "View & download invoices" },
  { id: "my-vouchers", icon: "🎫", label: "My Vouchers", desc: "Hotel & service vouchers" },
  { id: "my-trip",     icon: "🗺️", label: "Trip Details", desc: "Itinerary & travel info" },
  { id: "my-support",  icon: "🆘", label: "Support",      desc: "Raise a ticket or query" },
 ];
 return (
  <div style={{ paddingTop: 68, minHeight: "100vh", background: th.bgAlt }}>
   <div style={{ background: `linear-gradient(135deg,${th.primaryDk},${th.primary})`, padding: "40px 5%" }}>
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
     <div style={{ fontSize: 28, marginBottom: 6 }}>👋</div>
     <h1 style={{ fontFamily: th.fontD, fontSize: "clamp(22px,4vw,32px)", fontWeight: 700, color: "#fff", marginBottom: 6 }}>Welcome, {customer?.name?.split(" ")[0]}!</h1>
     <p style={{ color: "rgba(255,255,255,.75)", fontSize: 14 }}>Your personal travel portal · {customer?.email}</p>
    </div>
   </div>
   <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 5%" }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16 }}>
     {tiles.map(t => (
      <div key={t.id} onClick={() => setPortalPage(t.id)} style={{ background: th.card, borderRadius: th.r, padding: "28px 20px", textAlign: "center", cursor: "pointer", border: `1px solid ${th.border}`, boxShadow: th.shadow, transition: "all .2s" }} className="portal-tile">
       <div style={{ fontSize: 36, marginBottom: 12 }}>{t.icon}</div>
       <div style={{ fontFamily: th.fontD, fontWeight: 700, fontSize: 15, color: th.text, marginBottom: 6 }}>{t.label}</div>
       <div style={{ fontSize: 12, color: th.muted }}>{t.desc}</div>
      </div>
     ))}
    </div>
   </div>
   <style>{`.portal-tile:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.12)!important}`}</style>
  </div>
 );
}

// ── Print/download helper: opens new window with HTML and triggers print dialog
function printDoc(html, title) {
 const w = window.open("", "_blank", "width=900,height=700");
 if (!w) { alert("Allow popups to download this document."); return; }
 w.document.write(`<!DOCTYPE html><html><head><title>${title}</title><style>
  *{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:13px;color:#1e293b;background:#fff;padding:24px}
  h1{font-size:20px;color:#0F4A63}h2{font-size:15px;color:#0F4A63;margin:16px 0 8px}
  table{width:100%;border-collapse:collapse;margin:12px 0}th,td{border:1px solid #e2e8f0;padding:8px 10px;text-align:left}
  th{background:#f0f7fc;font-weight:700}tr:nth-child(even){background:#fafafa}
  .row{display:flex;gap:24px;margin:8px 0;flex-wrap:wrap}.lbl{color:#64748b;font-size:11px;text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px}
  .val{font-weight:600}.badge{display:inline-block;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:700}
  .header{background:#0D2030;color:#E8F4FD;padding:16px 20px;border-radius:8px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center}
  .total-row td{font-weight:700;background:#f0f7fc}.divider{border:none;border-top:1px solid #e2e8f0;margin:16px 0}
  @media print{body{padding:0}button{display:none!important}}
 </style></head><body>${html}<br/><button onclick="window.print()" style="margin-top:16px;background:#0F4A63;color:#fff;border:none;border-radius:6px;padding:10px 24px;font-size:14px;cursor:pointer">🖨 Print / Save as PDF</button></body></html>`);
 w.document.close();
}

function buildInvoiceHtml(inv) {
 const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "—";
 const fmtAmt = n => "₹" + Number(n||0).toLocaleString("en-IN");
 const statusColor = { Paid:"#166534", paid:"#166534", "Partially Paid":"#92400E", partial:"#92400E", Sent:"#1D4ED8", Draft:"#64748B" }[inv.status] || "#64748B";
 const statusBg = { Paid:"#DCFCE7", paid:"#DCFCE7", "Partially Paid":"#FEF3C7", partial:"#FEF3C7", Sent:"#EFF6FF", Draft:"#F1F5F9" }[inv.status] || "#F1F5F9";
 const items = Array.isArray(inv.items) ? inv.items : [];
 const rows = items.map(it => `<tr><td>${it.description||""}</td><td style="text-align:center">${it.qty||1}</td><td style="text-align:right">${fmtAmt(it.rate)}</td><td style="text-align:right">${fmtAmt(it.amount)}</td></tr>`).join("");
 return `
  <div class="header"><div><div style="font-size:18px;font-weight:700">Safarnaama Holidays</div><div style="font-size:11px;opacity:.7">enquiry@safarnaama.com · +91 98976 10033</div></div><div style="text-align:right"><div style="font-size:14px;font-weight:700">INVOICE</div><div>${inv.invoice_no||inv.id}</div></div></div>
  <div class="row"><div><div class="lbl">Billed To</div><div class="val">${inv.lead_name||inv.client_name||"—"}</div></div><div><div class="lbl">Destination</div><div class="val">${inv.destination||"—"}</div></div><div><div class="lbl">Date</div><div class="val">${fmtDate(inv.date||inv.created_at)}</div></div><div><div class="lbl">Due Date</div><div class="val">${fmtDate(inv.due_date)}</div></div><div><div class="lbl">Status</div><div class="val"><span class="badge" style="background:${statusBg};color:${statusColor}">${inv.status||"Draft"}</span></div></div></div>
  <hr class="divider"/>
  ${items.length>0 ? `<table><thead><tr><th>Description</th><th style="text-align:center">Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">Amount</th></tr></thead><tbody>${rows}<tr class="total-row"><td colspan="3" style="text-align:right">Subtotal</td><td style="text-align:right">${fmtAmt(inv.subtotal)}</td></tr><tr><td colspan="3" style="text-align:right">GST (5%)</td><td style="text-align:right">${fmtAmt(inv.gst)}</td></tr><tr class="total-row"><td colspan="3" style="text-align:right;font-size:15px">TOTAL</td><td style="text-align:right;font-size:15px">${fmtAmt(inv.total)}</td></tr>${Number(inv.paid_amount)>0?`<tr><td colspan="3" style="text-align:right;color:#166534">Amount Paid</td><td style="text-align:right;color:#166534">${fmtAmt(inv.paid_amount)}</td></tr><tr><td colspan="3" style="text-align:right;color:#991B1B;font-weight:700">Balance Due</td><td style="text-align:right;color:#991B1B;font-weight:700">${fmtAmt((inv.total||0)-(inv.paid_amount||0))}</td></tr>`:""}</tbody></table>` : "<p style='color:#64748b'>No line items.</p>"}
  ${inv.notes ? `<div style="margin-top:12px;padding:10px 14px;background:#f8fafc;border-radius:6px;font-size:12px;color:#475569"><strong>Notes:</strong> ${inv.notes}</div>` : ""}`;
}

function buildVoucherHtml(v) {
 const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "—";
 const vt = v.voucher_type || "Hotel";
 const typeColor = { Hotel:"#1A6B8A", Flight:"#7c3aed", Transfer:"#0891b2", Activity:"#d97706", Package:"#0D2030" }[vt]||"#1A6B8A";
 const field = (l, val) => val ? `<div><div class="lbl">${l}</div><div class="val">${val}</div></div>` : "";
 // Normalize field names — CRM uses `hotel` (flat or inside hotel_stays[]), `adults` (not `pax`)
 const hs0 = Array.isArray(v.hotel_stays) ? v.hotel_stays[0] : null;
 const hotelName = v.hotel || hs0?.hotel || v.hotel_name;
 const paxCount = v.adults || v.pax;
 const checkIn = v.check_in || hs0?.check_in;
 const checkOut = v.check_out || hs0?.check_out;
 const roomType = v.room_type || hs0?.room_type;
 const mealPlan = v.meal_plan || hs0?.meal_plan;
 const bookingRef = v.booking_ref || hs0?.booking_ref;
 // Flights array — CRM stores them in v.flights JSONB
 const flights = Array.isArray(v.flights) && v.flights.length ? v.flights : null;
 const f0 = flights ? flights[0] : v;
 let body = "";
 if (vt === "Hotel") body = `<div class="row">${field("Hotel",hotelName)}${field("Address",v.hotel_address)}${field("Destination",v.destination)}${field("Check-in",fmtDate(checkIn))}${field("Check-out",fmtDate(checkOut))}${field("Room Type",roomType)}${field("Meal Plan",mealPlan)}${field("Pax",paxCount)}${field("Confirmation No",v.confirmation_no)}${field("Booking Ref",bookingRef)}</div>`;
 else if (vt === "Flight") body = `<div class="row">${field("Airline",f0.airline)}${field("Flight No",f0.flight_no)}${field("PNR",f0.pnr)}${field("From",f0.from)}${field("To",f0.to)}${field("Departure",f0.departure||f0.date)}${field("Arrival",f0.arrival)}${field("Class",f0.travel_class||f0.class)}${field("Baggage",f0.baggage)}${field("Passengers",f0.passengers)}</div>`;
 else if (vt === "Transfer") { const t0 = Array.isArray(v.transfers)&&v.transfers.length?v.transfers[0]:v; body = `<div class="row">${field("Vehicle",t0.vehicle_type||v.vehicle_type)}${field("Pickup",t0.pickup_from||v.pickup_location)}${field("Drop-off",t0.drop_to||v.dropoff_location)}${field("Date",fmtDate(t0.date||v.pickup_date))}${field("Time",t0.pickup_time||v.pickup_time)}${field("Driver",t0.driver_name||v.driver_name)}${field("Driver Phone",t0.driver_contact||v.driver_phone)}${field("Booking Ref",bookingRef)}</div>`; }
 else if (vt === "Activity") body = `<div class="row">${field("Activity",v.activity_name)}${field("Date",fmtDate(v.activity_date))}${field("Meeting Point",v.meeting_point)}${field("Time",v.activity_time)}${field("Duration",v.duration)}${field("Guide",v.guide_name)}${field("Operator",v.operator)}${field("Booking Ref",bookingRef)}</div>`;
 else body = `<div class="row">${field("Package",v.package_name||v.package_title||v.destination)}${field("Destination",v.destination)}${field("Travel Date",fmtDate(v.travel_date))}${field("Return Date",fmtDate(v.return_date))}${field("Pax",paxCount)}${field("Duration",v.duration)}</div>`;
 return `
  <div class="header" style="background:${typeColor}"><div><div style="font-size:18px;font-weight:700">Safarnaama Holidays</div><div style="font-size:11px;opacity:.7">enquiry@safarnaama.com · +91 98976 10033</div></div><div style="text-align:right"><div style="font-size:14px;font-weight:700">${vt.toUpperCase()} VOUCHER</div><div>${v.voucher_no||v.id}</div></div></div>
  <div class="row">${field("Guest",v.client_name)}${field("Destination",v.destination)}${field("Travel Date",fmtDate(v.travel_date))}${field("Return Date",fmtDate(v.return_date))}${field("Pax",paxCount)}</div>
  <hr class="divider"/>
  ${body}
  ${v.special_notes ? `<div style="margin-top:12px;padding:10px 14px;background:#f8fafc;border-radius:6px;font-size:12px;color:#475569"><strong>Notes:</strong> ${v.special_notes}</div>` : ""}
  ${v.emergency_contact ? `<div style="margin-top:8px;font-size:12px;color:#475569">Emergency Contact: <strong>${v.emergency_contact}</strong></div>` : ""}`;
}

function PortalInvoices() {
 const th = useTh();
 const [items, setItems] = useState(null);
 const [err, setErr] = useState("");
 const [expanded, setExpanded] = useState({});
 useEffect(() => {
  portalFetch("/api/portal/invoices").then(async r => {
   const d = await r.json();
   if (!r.ok) setErr(d.error || `HTTP ${r.status}`);
   else setItems(Array.isArray(d) ? d : []);
  }).catch(e => { setErr(e.message); setItems([]); });
 }, []);
 const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";
 const fmtAmt = n => "₹" + Number(n||0).toLocaleString("en-IN");
 const toggle = id => setExpanded(p => ({ ...p, [id]: !p[id] }));
 const statusStyle = s => {
  const map = { Paid:"#DCFCE7|#166534", paid:"#DCFCE7|#166534", "Partially Paid":"#FEF3C7|#92400E", partial:"#FEF3C7|#92400E", Sent:"#EFF6FF|#1D4ED8", Draft:"#F1F5F9|#64748B" };
  const [bg, color] = (map[s]||"#F1F5F9|#64748B").split("|");
  return { background:bg, color };
 };
 return (
  <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 5%" }}>
   <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: th.text, marginBottom: 20 }}>🧾 My Invoices</h2>
   {err && <div style={{ background:"#FEF2F2", color:"#DC2626", borderRadius:th.rSm, padding:"10px 14px", fontSize:13, marginBottom:16 }}>Error: {err}</div>}
   {!items ? <div style={{ color: th.muted }}>Loading…</div> : items.length === 0 ? <div style={{ textAlign: "center", padding: "50px 0", color: th.muted }}><div style={{ fontSize: 40, marginBottom: 12 }}>📄</div>No invoices yet. Invoices created for your booking will appear here.</div> : (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
     {items.map(inv => {
      const isOpen = !!expanded[inv.id];
      const ss = statusStyle(inv.status);
      const items_ = Array.isArray(inv.items) ? inv.items : [];
      return (
       <div key={inv.id} style={{ background: th.card, border: `1px solid ${th.border}`, borderRadius: th.r, overflow: "hidden" }}>
        {/* Summary row */}
        <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", cursor: "pointer" }} onClick={() => toggle(inv.id)}>
         <div style={{ flex: 1, minWidth: 160 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: th.text }}>{inv.invoice_no || `INV-${inv.id?.slice(-6)}`}</div>
          <div style={{ fontSize: 12, color: th.muted }}>{fmtDate(inv.date || inv.created_at)}{inv.destination ? ` · ${inv.destination}` : ""}{inv.lead_name ? ` · ${inv.lead_name}` : ""}</div>
         </div>
         <div style={{ fontFamily: th.fontD, fontSize: 18, fontWeight: 700, color: th.primary }}>{fmtAmt(inv.total)}</div>
         <div style={{ ...ss, borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>{inv.status || "Draft"}</div>
         <div style={{ fontSize: 18, color: th.muted, userSelect: "none" }}>{isOpen ? "▲" : "▼"}</div>
        </div>
        {/* Expanded detail */}
        {isOpen && (
         <div style={{ borderTop: `1px solid ${th.border}`, padding: "20px" }}>
          {/* Info grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 16 }}>
           {[["Invoice No", inv.invoice_no], ["Date", fmtDate(inv.date || inv.created_at)], ["Due Date", fmtDate(inv.due_date)], ["Destination", inv.destination]].filter(([,v])=>v).map(([l,v]) => (
            <div key={l}><div style={{ fontSize: 10, color: th.muted, textTransform: "uppercase", letterSpacing: .5, marginBottom: 2 }}>{l}</div><div style={{ fontWeight: 600, fontSize: 13 }}>{v}</div></div>
           ))}
          </div>
          {/* Line items table */}
          {items_.length > 0 && (
           <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
             <thead><tr style={{ background: th.bgAlt }}>{["Description","Qty","Rate","Amount"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: h === "Description" ? "left" : "right", border: `1px solid ${th.border}`, fontWeight: 600, fontSize: 12 }}>{h}</th>)}</tr></thead>
             <tbody>
              {items_.map((it, i) => (
               <tr key={i} style={{ background: i%2===0 ? "#fff" : th.bgAlt }}>
                <td style={{ padding:"8px 10px", border:`1px solid ${th.border}` }}>{it.description||"—"}</td>
                <td style={{ padding:"8px 10px", border:`1px solid ${th.border}`, textAlign:"right" }}>{it.qty||1}</td>
                <td style={{ padding:"8px 10px", border:`1px solid ${th.border}`, textAlign:"right" }}>{fmtAmt(it.rate)}</td>
                <td style={{ padding:"8px 10px", border:`1px solid ${th.border}`, textAlign:"right", fontWeight:600 }}>{fmtAmt(it.amount)}</td>
               </tr>
              ))}
             </tbody>
            </table>
           </div>
          )}
          {/* Totals */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
           <div style={{ width: 260 }}>
            {[["Subtotal", inv.subtotal], ["GST (5%)", inv.gst]].map(([l,v]) => v != null ? (
             <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 13, color: th.muted }}><span>{l}</span><span>{fmtAmt(v)}</span></div>
            ) : null)}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 16, fontWeight: 700, color: th.text, borderTop: `2px solid ${th.border}`, marginTop: 4 }}><span>Total</span><span style={{ color: th.primary }}>{fmtAmt(inv.total)}</span></div>
            {Number(inv.paid_amount) > 0 && <>
             <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 13, color: "#166534" }}><span>Paid</span><span>{fmtAmt(inv.paid_amount)}</span></div>
             <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 13, fontWeight: 700, color: "#991B1B" }}><span>Balance Due</span><span>{fmtAmt((inv.total||0) - (inv.paid_amount||0))}</span></div>
            </>}
           </div>
          </div>
          {inv.notes && <div style={{ marginTop: 12, padding: "10px 14px", background: th.bgAlt, borderRadius: th.rSm, fontSize: 12, color: th.muted }}><strong>Notes:</strong> {inv.notes}</div>}
          {/* Actions */}
          <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
           <button onClick={() => printDoc(buildInvoiceHtml(inv), `Invoice ${inv.invoice_no||inv.id}`)} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.rSm, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>⬇ Download / Print</button>
          </div>
         </div>
        )}
       </div>
      );
     })}
    </div>
   )}
  </div>
 );
}

function PortalDocuments() {
 const th = useTh();
 const [items, setItems] = useState(null);
 const [downloading, setDownloading] = useState(null);
 useEffect(() => {
  portalFetch("/api/portal/documents").then(r => r.json()).then(d => setItems(Array.isArray(d) ? d : [])).catch(() => setItems([]));
 }, []);

 const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" }) : "";
 const fmtBytes = b => b > 1048576 ? (b/1048576).toFixed(1)+" MB" : b > 1024 ? (b/1024).toFixed(0)+" KB" : b+" B";
 const docIcon = t => ({ passport:"🛂", aadhar:"🪪", visa:"🌐", pan:"💳", ticket:"✈️", hotel_voucher:"🏨", insurance:"🛡️", photo:"🖼️", other:"📄" }[t] || "📄");

 const download = async (doc) => {
  setDownloading(doc.id);
  try {
   const r = await portalFetch(`/api/portal/documents/${doc.id}/url`);
   const d = await r.json();
   if (r.ok) window.open(d.url, "_blank");
  } catch {}
  setDownloading(null);
 };

 return (
  <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 5%" }}>
   <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: th.text, marginBottom: 20 }}>📂 My Documents</h2>
   {!items ? (
    <div style={{ color: th.muted }}>Loading…</div>
   ) : items.length === 0 ? (
    <div style={{ textAlign: "center", padding: "60px 0", color: th.muted }}>
     <div style={{ fontSize: 48, marginBottom: 14 }}>📂</div>
     <div style={{ fontWeight: 700, fontSize: 16, color: th.text, marginBottom: 6 }}>No shared documents yet</div>
     <div style={{ fontSize: 13 }}>Your travel agent will share important documents here — itineraries, tickets, hotel vouchers and more.</div>
    </div>
   ) : (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
     {items.map(doc => (
      <div key={doc.id} style={{ background: th.card, border: `1px solid ${th.border}`, borderRadius: th.r, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
       <div style={{ fontSize: 32, flexShrink: 0 }}>{docIcon(doc.doc_type)}</div>
       <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: th.text, marginBottom: 3 }}>
         {doc.portal_label || doc.original_name || doc.file_name}
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", fontSize: 11, color: th.muted }}>
         {doc.notes && <span>{doc.notes}</span>}
         <span>{fmtBytes(doc.file_size)}</span>
         <span>Shared {fmtDate(doc.created_at)}</span>
        </div>
       </div>
       <button onClick={() => download(doc)} disabled={downloading === doc.id}
        style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.rSm, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", opacity: downloading === doc.id ? .6 : 1 }}>
        {downloading === doc.id ? "Opening…" : "⬇ Download"}
       </button>
      </div>
     ))}
    </div>
   )}
  </div>
 );
}

function PortalVouchers() {
 const th = useTh();
 const [items, setItems] = useState(null);
 const [expanded, setExpanded] = useState({});
 useEffect(() => { portalFetch("/api/portal/vouchers").then(r => r.json()).then(d => setItems(Array.isArray(d) ? d : [])).catch(() => setItems([])); }, []);
 const toggle = id => setExpanded(p => ({ ...p, [id]: !p[id] }));
 const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "—";
 const Field = ({ label, value }) => value ? (
  <div style={{ minWidth: 120 }}>
   <div style={{ fontSize: 10, color: th.muted, textTransform: "uppercase", letterSpacing: .5, marginBottom: 2 }}>{label}</div>
   <div style={{ fontWeight: 600, fontSize: 13, color: th.text }}>{value}</div>
  </div>
 ) : null;
 const typeColor = { Hotel:"#1A6B8A", Flight:"#7c3aed", Transfer:"#0891b2", Activity:"#d97706", Package:"#0D2030" };
 return (
  <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 5%" }}>
   <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: th.text, marginBottom: 20 }}>🎫 My Vouchers</h2>
   {!items ? <div style={{ color: th.muted }}>Loading…</div> : items.length === 0 ? <div style={{ textAlign: "center", padding: "50px 0", color: th.muted }}><div style={{ fontSize: 40, marginBottom: 12 }}>🎫</div>No vouchers yet.</div> : (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
     {items.map(v => {
      const vt = v.voucher_type || "Hotel";
      const tc = typeColor[vt] || "#1A6B8A";
      const isOpen = !!expanded[v.id];
      return (
       <div key={v.id} style={{ background: th.card, border: `1px solid ${th.border}`, borderRadius: th.r, overflow: "hidden" }}>
        {/* Summary row */}
        <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", cursor: "pointer" }} onClick={() => toggle(v.id)}>
         <div style={{ width: 40, height: 40, borderRadius: 10, background: tc + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
          {{ Hotel:"🏨", Flight:"✈️", Transfer:"🚗", Activity:"🎯", Package:"📦" }[vt]||"🎫"}
         </div>
         <div style={{ flex: 1, minWidth: 160 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: th.text }}>{v.hotel || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.hotel : null) || v.hotel_name || v.activity_name || v.package_name || v.vehicle_type || v.airline || "Voucher"}</div>
          <div style={{ fontSize: 12, color: th.muted }}>{v.voucher_no || v.id?.slice(0,8)}{v.destination ? ` · ${v.destination}` : ""}{v.check_in ? ` · ${fmtDate(v.check_in)}` : v.travel_date ? ` · ${fmtDate(v.travel_date)}` : ""}</div>
         </div>
         <div style={{ background: tc + "22", color: tc, borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>{vt}</div>
         <div style={{ fontSize: 18, color: th.muted, userSelect: "none" }}>{isOpen ? "▲" : "▼"}</div>
        </div>
        {/* Expanded detail */}
        {isOpen && (
         <div style={{ borderTop: `1px solid ${th.border}`, padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 14, marginBottom: 16 }}>
           <Field label="Guest" value={v.client_name}/>
           <Field label="Destination" value={v.destination}/>
           <Field label="Travel Date" value={fmtDate(v.travel_date)}/>
           <Field label="Return Date" value={fmtDate(v.return_date)}/>
           <Field label="Pax" value={v.adults || v.pax}/>
           <Field label="Duration" value={v.duration}/>
           {/* Hotel */}
           <Field label="Hotel" value={v.hotel || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.hotel : null) || v.hotel_name}/>
           <Field label="Check-in" value={fmtDate(v.check_in || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.check_in : null))}/>
           <Field label="Check-out" value={fmtDate(v.check_out || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.check_out : null))}/>
           <Field label="Room Type" value={v.room_type || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.room_type : null)}/>
           <Field label="Meal Plan" value={v.meal_plan || (Array.isArray(v.hotel_stays) ? v.hotel_stays[0]?.meal_plan : null)}/>
           <Field label="Confirmation No" value={v.confirmation_no}/>
           <Field label="Booking Ref" value={v.booking_ref}/>
           {/* Flight — CRM stores flat fields or in v.flights[] array */}
           {(() => { const f0 = Array.isArray(v.flights)&&v.flights.length ? v.flights[0] : v; return (<>
            <Field label="Airline" value={f0.airline}/>
            <Field label="Flight No" value={f0.flight_no}/>
            <Field label="PNR" value={f0.pnr}/>
            <Field label="From" value={f0.from}/>
            <Field label="To" value={f0.to}/>
            <Field label="Departure" value={f0.departure||f0.date}/>
            <Field label="Arrival" value={f0.arrival}/>
            <Field label="Class" value={f0.travel_class||f0.class}/>
           </>); })()}
           {/* Transfer — CRM stores in v.transfers[] array */}
           {(() => { const t0 = Array.isArray(v.transfers)&&v.transfers.length ? v.transfers[0] : v; return (<>
            <Field label="Vehicle" value={t0.vehicle_type||v.vehicle_type}/>
            <Field label="Pickup" value={t0.pickup_from||v.pickup_location}/>
            <Field label="Drop-off" value={t0.drop_to||v.dropoff_location}/>
            <Field label="Pickup Date" value={fmtDate(t0.date||v.pickup_date)}/>
            <Field label="Pickup Time" value={t0.pickup_time||v.pickup_time}/>
            <Field label="Driver" value={t0.driver_name||v.driver_name}/>
            <Field label="Driver Phone" value={t0.driver_contact||v.driver_phone}/>
           </>); })()}
           {/* Activity */}
           <Field label="Activity" value={v.activity_name}/>
           <Field label="Activity Date" value={fmtDate(v.activity_date)}/>
           <Field label="Meeting Point" value={v.meeting_point}/>
           <Field label="Time" value={v.activity_time}/>
           <Field label="Operator" value={v.operator}/>
           <Field label="Guide" value={v.guide_name}/>
          </div>
          {v.special_notes && <div style={{ padding: "10px 14px", background: th.bgAlt, borderRadius: th.rSm, fontSize: 12, color: th.muted, marginBottom: 14 }}><strong>Notes:</strong> {v.special_notes}</div>}
          {v.emergency_contact && <div style={{ fontSize: 12, color: th.muted, marginBottom: 14 }}>Emergency Contact: <strong>{v.emergency_contact}</strong></div>}
          <button onClick={() => printDoc(buildVoucherHtml(v), `Voucher ${v.voucher_no||v.id}`)} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.rSm, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>⬇ Download / Print</button>
         </div>
        )}
       </div>
      );
     })}
    </div>
   )}
  </div>
 );
}

function PortalTrip() {
 const th = useTh();
 const [trip, setTrip] = useState(undefined); // undefined=loading, null=not activated
 const [lastRefresh, setLastRefresh] = useState(null);
 const [refreshing, setRefreshing] = useState(false);
 const fmtDate = d => { if (!d) return "—"; try { return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}); } catch { return d; } };
 const fmtTime = t => t || "";

 const loadTrip = async () => {
  try {
   const d = await portalFetch("/api/portal/trip").then(r => r.json());
   setTrip(d);
   setLastRefresh(new Date());
  } catch { setTrip(null); }
 };

 useEffect(() => {
  loadTrip();
  const interval = setInterval(loadTrip, 30000); // auto-refresh every 30s
  return () => clearInterval(interval);
 }, []);

 if (trip === undefined) return <div style={{ padding:"60px 5%", color:th.muted, textAlign:"center" }}>Loading…</div>;

 if (!trip) return (
  <div style={{ maxWidth:700, margin:"0 auto", padding:"80px 5%", textAlign:"center" }}>
   <div style={{ fontSize:56, marginBottom:16 }}>✈️</div>
   <div style={{ fontFamily:th.fontD, fontSize:20, fontWeight:700, color:th.text, marginBottom:10 }}>No Active Trip</div>
   <p style={{ fontSize:14, color:th.muted, lineHeight:1.8 }}>Your trip tracking will appear here once your booking is confirmed and activated by our team. You'll see day-wise details, transport info, and live updates from us.</p>
  </div>
 );

 const updateTypeStyle = t => ({
  flight:    { bg:"#EFF6FF", color:"#1D4ED8", icon:"✈️", label:"Flight Info" },
  reminder:  { bg:"#FFF7ED", color:"#C2410C", icon:"⏰", label:"Reminder" },
  important: { bg:"#FEF2F2", color:"#DC2626", icon:"❗", label:"Important" },
  info:      { bg:"#F0FDF4", color:"#15803D", icon:"ℹ️", label:"Update" },
 }[t] || { bg:"#F8FAFC", color:"#475569", icon:"💬", label:"Message" });

 return (
  <div style={{ maxWidth:900, margin:"0 auto", padding:"32px 5%" }}>
   {/* Header */}
   <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:12 }}>
    <div>
     <h2 style={{ fontFamily:th.fontD, fontSize:22, fontWeight:700, color:th.text, marginBottom:4 }}>🗺️ {trip.title || "My Trip"}</h2>
     {trip.destination && <div style={{ fontSize:14, color:th.muted }}>{trip.destination}{trip.start_date ? ` · ${fmtDate(trip.start_date)}${trip.end_date ? ` → ${fmtDate(trip.end_date)}` : ""}` : ""}</div>}
    </div>
    <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
     <button onClick={async () => { setRefreshing(true); await loadTrip(); setRefreshing(false); }} disabled={refreshing} style={{ background:th.bgAlt, border:`1px solid ${th.border}`, borderRadius:th.rSm, padding:"6px 14px", fontSize:12, color:th.muted, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
      <span style={{ display:"inline-block", animation: refreshing ? "spin 1s linear infinite" : "none" }}>↻</span> {refreshing ? "Refreshing…" : "Refresh Updates"}
     </button>
     {lastRefresh && <div style={{ fontSize:10, color:th.muted }}>Last updated {lastRefresh.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</div>}
    </div>
   </div>
   <style>{`.spin{animation:spin 1s linear infinite}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

   <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:24 }} className="trip-grid">
    {/* Left: days timeline */}
    <div>
     {(trip.days||[]).length === 0
      ? <div style={{ background:th.card, border:`1px solid ${th.border}`, borderRadius:th.r, padding:"32px", textAlign:"center", color:th.muted, fontSize:14 }}>Day-wise details will appear here.</div>
      : (trip.days||[]).map((day, i) => (
       <div key={i} style={{ display:"flex", gap:0, marginBottom:16 }}>
        {/* Timeline spine */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginRight:16, flexShrink:0 }}>
         <div style={{ width:36, height:36, borderRadius:"50%", background:th.primary, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, flexShrink:0 }}>{day.day||i+1}</div>
         {i < (trip.days||[]).length-1 && <div style={{ width:2, flex:1, background:th.border, minHeight:20, marginTop:4 }}/>}
        </div>
        {/* Day card */}
        <div style={{ flex:1, background:th.card, border:`1px solid ${th.border}`, borderRadius:th.r, padding:"16px 20px", marginBottom:4 }}>
         <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
          <div>
           <div style={{ fontFamily:th.fontD, fontWeight:700, fontSize:15, color:th.text }}>{day.place || `Day ${day.day||i+1}`}</div>
           {day.date && <div style={{ fontSize:12, color:th.muted, marginTop:2 }}>{fmtDate(day.date)}</div>}
          </div>
          {day.pickup_time && <div style={{ background:th.bgAlt, borderRadius:6, padding:"4px 10px", fontSize:12, fontWeight:700, color:th.primary, flexShrink:0 }}>⏰ {fmtTime(day.pickup_time)}</div>}
         </div>
         {day.activity && <div style={{ fontSize:13, color:th.muted, lineHeight:1.7, marginBottom:10 }}>{day.activity}</div>}
         <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
          {day.pickup_point && <div style={{ background:th.bgAlt, borderRadius:6, padding:"5px 10px", fontSize:12 }}><span style={{ color:th.muted }}>📍 Pickup: </span><span style={{ fontWeight:600, color:th.text }}>{day.pickup_point}</span></div>}
          {day.cab && <div style={{ background:th.bgAlt, borderRadius:6, padding:"5px 10px", fontSize:12 }}><span style={{ color:th.muted }}>🚗 </span><span style={{ fontWeight:600, color:th.text }}>{day.cab}</span></div>}
          {day.hotel && <div style={{ background:th.bgAlt, borderRadius:6, padding:"5px 10px", fontSize:12 }}><span style={{ color:th.muted }}>🏨 </span><span style={{ fontWeight:600, color:th.text }}>{day.hotel}</span></div>}
         </div>
         {(day.driver_name || day.driver_phone) && (
          <div style={{ marginTop:10, paddingTop:10, borderTop:`1px solid ${th.border}`, display:"flex", gap:20, flexWrap:"wrap" }}>
           {day.driver_name && <div style={{ fontSize:12 }}><span style={{ color:th.muted }}>Driver: </span><span style={{ fontWeight:700 }}>{day.driver_name}</span></div>}
           {day.driver_phone && <div style={{ fontSize:12 }}><span style={{ color:th.muted }}>Contact: </span><a href={`tel:${day.driver_phone}`} style={{ fontWeight:700, color:th.primary, textDecoration:"none" }}>{day.driver_phone}</a></div>}
          </div>
         )}
         {day.notes && <div style={{ marginTop:8, fontSize:12, color:th.muted, fontStyle:"italic" }}>{day.notes}</div>}
        </div>
       </div>
      ))
     }
    </div>

    {/* Right: updates feed */}
    <div>
     <div style={{ fontFamily:th.fontD, fontWeight:700, fontSize:15, color:th.text, marginBottom:12 }}>📢 Updates from Team</div>
     {(trip.updates||[]).length === 0
      ? <div style={{ background:th.card, border:`1px solid ${th.border}`, borderRadius:th.r, padding:"24px 16px", textAlign:"center", color:th.muted, fontSize:13 }}>No updates yet. We'll post important messages here.</div>
      : [...(trip.updates||[])].reverse().map(u => {
       const s = updateTypeStyle(u.update_type);
       return (
        <div key={u.id} style={{ background:s.bg, border:`1px solid ${s.color}22`, borderRadius:th.r, padding:"12px 16px", marginBottom:10 }}>
         <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
          <span style={{ fontSize:14 }}>{s.icon}</span>
          <span style={{ fontSize:11, fontWeight:700, color:s.color, textTransform:"uppercase", letterSpacing:.5 }}>{s.label}</span>
          <span style={{ fontSize:10, color:th.muted, marginLeft:"auto" }}>{new Date(u.created_at).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
         </div>
         <div style={{ fontSize:13, color:th.text, lineHeight:1.7 }}>{u.message}</div>
         {u.author_name && <div style={{ fontSize:11, color:th.muted, marginTop:6 }}>— {u.author_name}</div>}
        </div>
       );
      })
     }
    </div>
   </div>
   <style>{`@media(max-width:680px){.trip-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

function TicketThread({ ticket }) {
 const th = useTh();
 const [comments, setComments] = useState(null);
 const [msg, setMsg] = useState("");
 const [posting, setPosting] = useState(false);
 const [sendErr, setSendErr] = useState("");
 const bottomRef = useRef(null);
 useEffect(() => {
  portalFetch(`/api/portal/support/${ticket.id}/comments`)
   .then(r => r.json()).then(setComments).catch(e => { setComments([]); console.error("Load comments:", e); });
 }, [ticket.id]);
 useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [comments]);
 const send = async e => {
  e.preventDefault();
  if (!msg.trim()) return;
  setSendErr(""); setPosting(true);
  try {
   const r = await portalFetch(`/api/portal/support/${ticket.id}/comments`, { method: "POST", body: JSON.stringify({ message: msg.trim() }) });
   const c = await r.json();
   if (r.ok) { setComments(p => [...(p||[]), c]); setMsg(""); }
   else setSendErr(c.error || "Failed to send reply.");
  } catch (ex) { setSendErr("Connection error: " + ex.message); }
  setPosting(false);
 };
 const inp = { border:`1px solid ${th.border}`, borderRadius:th.rSm, padding:"9px 12px", fontSize:13, outline:"none", fontFamily:th.font, background:th.bg, flex:1, minWidth:0 };
 return (
  <div style={{ marginTop: 12, borderTop: `1px solid ${th.border}`, paddingTop: 12 }}>
   {/* Description */}
   {ticket.description && <div style={{ background: th.bgAlt, borderRadius: th.rSm, padding: "10px 12px", fontSize: 13, color: th.muted, lineHeight: 1.7, marginBottom: 10 }}>{ticket.description}</div>}
   {/* Thread */}
   <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12, maxHeight: 260, overflowY: "auto" }}>
    {!comments ? <div style={{ fontSize: 12, color: th.muted }}>Loading…</div> : comments.length === 0 ? <div style={{ fontSize: 12, color: th.muted, fontStyle: "italic" }}>No replies yet. We'll respond here soon.</div> : comments.map(c => (
     <div key={c.id} style={{ display: "flex", flexDirection: "column", alignItems: c.author_type === "customer" ? "flex-end" : "flex-start" }}>
      <div style={{ maxWidth: "80%", background: c.author_type === "customer" ? th.primary : th.card, color: c.author_type === "customer" ? "#fff" : th.text, borderRadius: c.author_type === "customer" ? "12px 12px 2px 12px" : "12px 12px 12px 2px", padding: "8px 12px", fontSize: 13, lineHeight: 1.6, border: c.author_type === "agent" ? `1px solid ${th.border}` : "none" }}>
       {c.message}
      </div>
      <div style={{ fontSize: 10, color: th.muted, marginTop: 2, paddingLeft: 4, paddingRight: 4 }}>{c.author_type === "agent" ? `🛡️ ${c.author_name}` : "You"} · {new Date(c.created_at).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</div>
     </div>
    ))}
    <div ref={bottomRef}/>
   </div>
   {/* Reply box */}
   {ticket.status !== "closed" && <form onSubmit={send} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {sendErr && <div style={{ background: "#FEF2F2", color: "#DC2626", borderRadius: th.rSm, padding: "7px 10px", fontSize: 12 }}>{sendErr}</div>}
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
     <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Type a reply…" style={inp}/>
     <button type="submit" disabled={posting || !msg.trim()} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.rSm, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0, opacity: posting ? .6 : 1 }}>Send</button>
    </div>
   </form>}
   {ticket.status === "closed" && <div style={{ fontSize: 12, color: th.muted, fontStyle: "italic" }}>This ticket is closed.</div>}
  </div>
 );
}

function PortalSupport() {
 const th = useTh();
 const [tickets, setTickets] = useState(null);
 const [openId, setOpenId] = useState(null);
 const [form, setForm] = useState({ subject: "", description: "", priority: "medium" });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);
 const [submitErr, setSubmitErr] = useState("");
 useEffect(() => { portalFetch("/api/portal/support").then(r => r.json()).then(setTickets).catch(() => setTickets([])); }, []);
 const submit = async e => {
  e.preventDefault(); setSubmitting(true); setSubmitErr("");
  try {
   const r = await portalFetch("/api/portal/support", { method: "POST", body: JSON.stringify(form) });
   const t = await r.json();
   if (r.ok) {
    setTickets(p => [t, ...(p||[])]);
    setForm({ subject:"", description:"", priority:"medium" });
    setSubmitted(true); setOpenId(t.id);
    setTimeout(() => setSubmitted(false), 4000);
   } else {
    setSubmitErr(t.error || "Failed to submit ticket. Please try again.");
   }
  } catch (ex) { setSubmitErr("Connection error: " + ex.message); }
  setSubmitting(false);
 };
 const inp = { border: `1px solid ${th.border}`, borderRadius: th.rSm, padding: "10px 12px", fontSize: 13, outline: "none", fontFamily: th.font, width: "100%", boxSizing: "border-box", background: th.bg };
 const statusColor = s => s === "open" ? { bg:"#EFF6FF",color:"#1D4ED8" } : s === "resolved" ? { bg:"#DCFCE7",color:"#166534" } : { bg:"#F1F5F9",color:"#64748B" };
 return (
  <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 5%" }}>
   <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: th.text, marginBottom: 20 }}>🆘 Support</h2>
   <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 32 }} className="support-grid">
    <div>
     <h3 style={{ fontFamily: th.fontD, fontSize: 16, fontWeight: 700, color: th.text, marginBottom: 14 }}>Raise a Ticket</h3>
     {submitted && <div style={{ background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: th.rSm, padding: "10px 14px", fontSize: 13, color: "#166534", marginBottom: 12 }}>✓ Ticket submitted! Our team will respond soon.</div>}
     {submitErr && <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: th.rSm, padding: "10px 14px", fontSize: 13, color: "#DC2626", marginBottom: 12 }}>{submitErr}</div>}
     <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <input required value={form.subject} onChange={e => setForm(p => ({...p, subject: e.target.value}))} placeholder="Subject" style={inp}/>
      <textarea rows={4} value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} placeholder="Describe your issue or query…" style={{ ...inp, resize: "vertical", lineHeight: 1.6 }}/>
      <select value={form.priority} onChange={e => setForm(p => ({...p, priority: e.target.value}))} style={inp}>
       <option value="low">Low Priority</option>
       <option value="medium">Medium Priority</option>
       <option value="high">High Priority — Urgent</option>
      </select>
      <button type="submit" disabled={submitting} style={{ background: th.primary, color: "#fff", border: "none", borderRadius: th.btnRadius, padding: "12px", fontWeight: 700, fontSize: 14, cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? .7 : 1, fontFamily: th.font }}>
       {submitting ? "Submitting…" : "Submit Ticket"}
      </button>
     </form>
    </div>
    <div>
     <h3 style={{ fontFamily: th.fontD, fontSize: 16, fontWeight: 700, color: th.text, marginBottom: 14 }}>My Tickets</h3>
     {!tickets ? <div style={{ color: th.muted, fontSize: 13 }}>Loading…</div> : tickets.length === 0 ? <div style={{ color: th.muted, fontSize: 13 }}>No tickets yet.</div> : (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
       {tickets.map(t => {
        const sc = statusColor(t.status);
        const isOpen = openId === t.id;
        return (
         <div key={t.id} style={{ background: th.card, border: `1px solid ${isOpen ? th.primary : th.border}`, borderRadius: th.r, overflow: "hidden", transition: "border-color .2s" }}>
          <div onClick={() => setOpenId(isOpen ? null : t.id)} style={{ padding: "12px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
           <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: th.text }}>{t.subject}</div>
            <div style={{ fontSize: 11, color: th.muted, marginTop: 2 }}>{t.priority} priority · {new Date(t.created_at).toLocaleDateString("en-IN")}</div>
           </div>
           <span style={{ background: sc.bg, color: sc.color, borderRadius: 4, padding: "2px 8px", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{t.status}</span>
           <span style={{ fontSize: 13, color: th.muted, flexShrink: 0 }}>{isOpen ? "▲" : "▼"}</span>
          </div>
          {isOpen && <div style={{ padding: "0 14px 14px" }}><TicketThread ticket={t}/></div>}
         </div>
        );
       })}
      </div>
     )}
    </div>
   </div>
   <style>{`@media(max-width:600px){.support-grid{grid-template-columns:1fr!important}}`}</style>
  </div>
 );
}

function PortalLayout({ customer, setCustomer, portalPage, setPortalPage, setPage }) {
 const th = useTh();
 const logout = () => { localStorage.removeItem("sfn_portal_token"); localStorage.removeItem("sfn_portal_user"); setCustomer(null); setPage("home"); };
 const navItems = [
  { id: "dashboard",    label: "Dashboard", icon: "🏠" },
  { id: "my-packages",  label: "Packages",  icon: "📦" },
  { id: "my-invoices",  label: "Invoices",  icon: "🧾" },
  { id: "my-vouchers",  label: "Vouchers",  icon: "🎫" },
  { id: "my-documents", label: "Documents", icon: "📂" },
  { id: "my-trip",      label: "Trip",      icon: "🗺️" },
  { id: "my-support",   label: "Support",   icon: "🆘" },
 ];
 return (
  <div style={{ paddingTop: 68, minHeight: "100vh", background: th.bgAlt }}>
   <div style={{ background: th.card, borderBottom: `1px solid ${th.border}`, padding: "0 5%" }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", gap: 4, overflowX: "auto", paddingBottom: 1 }}>
     {navItems.map(n => (
      <button key={n.id} onClick={() => setPortalPage(n.id)} style={{ background: "none", border: "none", borderBottom: `2px solid ${portalPage === n.id ? th.primary : "transparent"}`, color: portalPage === n.id ? th.primary : th.muted, cursor: "pointer", padding: "12px 14px", fontSize: 13, fontWeight: portalPage === n.id ? 700 : 400, fontFamily: th.font, display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", transition: "all .2s" }}>
       <span>{n.icon}</span>{n.label}
      </button>
     ))}
     <div style={{ flex: 1 }}/>
     <button onClick={logout} style={{ background: "none", border: "none", color: th.muted, cursor: "pointer", fontSize: 12, padding: "12px 8px", fontFamily: th.font }}>Sign Out</button>
    </div>
   </div>
   <div>
    {portalPage === "dashboard"    && <PortalDashboard customer={customer} setPortalPage={setPortalPage}/>}
    {portalPage === "my-packages"  && <PortalPackagesPage/>}
    {portalPage === "my-invoices"  && <PortalInvoices/>}
    {portalPage === "my-vouchers"  && <PortalVouchers/>}
    {portalPage === "my-documents" && <PortalDocuments/>}
    {portalPage === "my-trip"      && <PortalTrip/>}
    {portalPage === "my-support"   && <PortalSupport/>}
   </div>
  </div>
 );
}

function ItineraryCard({ p, fmtDay, th }) {
 const [open, setOpen] = useState(false);
 const [daysExpanded, setDaysExpanded] = useState(false);
 const days = p.days || [];

 const downloadPackage = () => {
  const fmtDate = d => { try { return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); } catch { return d||""; } };
  const daysHtml = days.length > 0 ? `<h2>Day-wise Itinerary</h2><table><thead><tr><th>Day</th><th>Title</th><th>Description</th></tr></thead><tbody>
   ${days.map((d,i) => {
    const actText = Array.isArray(d.activities) ? d.activities.map(a => typeof a==="string"?a:(a.title||a.desc||"")).filter(Boolean).join(", ") : (typeof d.activities==="string"?d.activities:"");
    return `<tr><td style="text-align:center;white-space:nowrap">Day ${d.day_number||d.day||i+1}${d.date?`<br/><small>${fmtDate(d.date)}</small>`:""}` +
     `</td><td style="white-space:nowrap">${d.title||""}</td><td>${d.description||actText||""}</td></tr>`;
   }).join("")}
  </tbody></table>` : (p.generated_html ? p.generated_html : "");
  const html = `
   <div class="header"><div><div style="font-size:18px;font-weight:700">Safarnaama Holidays</div><div style="font-size:11px;opacity:.7">enquiry@safarnaama.com · +91 98976 10033</div></div></div>
   <h1>${p.title||"Itinerary"}</h1>
   ${p.destination ? `<div class="row"><div><div class="lbl">Destination</div><div class="val">${p.destination}</div></div></div>` : ""}
   <hr class="divider"/>
   ${daysHtml}
   ${p.notes ? `<div style="margin-top:12px;padding:10px 14px;background:#f8fafc;border-radius:6px;font-size:12px;color:#475569"><strong>Notes:</strong> ${p.notes}</div>` : ""}`;
  printDoc(html, `Package — ${p.title||p.destination||"Itinerary"}`);
 };

 return (
  <div style={{ background: th.card, border: `1px solid ${th.border}`, borderRadius: th.r, overflow: "hidden" }}>
   {/* Header — always visible, click to toggle */}
   <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
    {p.cover_image_url && <img src={p.cover_image_url} alt="" style={{ width: 56, height: 56, borderRadius: th.rSm, objectFit: "cover", flexShrink: 0 }}/>}
    <div style={{ flex: 1, minWidth: 0 }}>
     <div style={{ fontFamily: th.fontD, fontSize: 16, fontWeight: 700, color: th.text }}>{p.title || "Itinerary"}</div>
     {p.destination && <div style={{ fontSize: 12, color: th.muted, marginTop: 2 }}>📍 {p.destination}{days.length > 0 ? ` · ${days.length} days` : ""}</div>}
    </div>
    <div style={{ fontSize: 18, color: th.muted, userSelect: "none" }}>{open ? "▲" : "▼"}</div>
   </div>
   {/* Expanded content */}
   {open && (
    <div style={{ borderTop: `1px solid ${th.border}`, padding: "16px 20px" }}>
     {p.generated_html
      ? <div style={{ fontSize: 13, color: th.text, lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: p.generated_html }}/>
      : days.length > 0 && (
       <div>
        <div style={{ display: "flex", flexDirection: "column" }}>
         {(daysExpanded ? days : days.slice(0, 3)).map(fmtDay)}
        </div>
        {days.length > 3 && (
         <button onClick={e => { e.stopPropagation(); setDaysExpanded(d => !d); }} style={{ background: "none", border: `1px solid ${th.border}`, borderRadius: th.rSm, padding: "6px 14px", fontSize: 12, color: th.primary, cursor: "pointer", marginTop: 4 }}>
          {daysExpanded ? "Show less ▲" : `Show all ${days.length} days ▼`}
         </button>
        )}
       </div>
      )
     }
     <button onClick={e => { e.stopPropagation(); downloadPackage(); }} style={{ marginTop: 14, background: th.primary, color: "#fff", border: "none", borderRadius: th.rSm, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>⬇ Download / Print</button>
    </div>
   )}
  </div>
 );
}

function PortalPackagesPage() {
 const th = useTh();
 const [packages, setPackages] = useState(null);
 useEffect(() => {
  portalFetch("/api/portal/packages").then(r => r.json()).then(d => setPackages(Array.isArray(d) ? d : [])).catch(() => setPackages([]));
 }, []);

 const fmtDay = (day, i) => {
  const actText = Array.isArray(day.activities)
   ? day.activities.map(a => typeof a === "string" ? a : (a.title || a.desc || "")).filter(Boolean).join(" · ")
   : (typeof day.activities === "string" ? day.activities : "");
  return (
   <div key={i} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: `1px solid ${th.border}` }}>
    <div style={{ fontWeight: 700, fontSize: 12, color: th.primary }}>Day {day.day_number || day.day || i+1}{day.title ? ` — ${day.title}` : ""}</div>
    {(day.description || actText) && <div style={{ fontSize: 12, color: th.muted, lineHeight: 1.6, marginTop: 2 }}>{day.description || actText}</div>}
   </div>
  );
 };

 return (
  <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 5%" }}>
   <h2 style={{ fontFamily: th.fontD, fontSize: 22, fontWeight: 700, color: th.text, marginBottom: 4 }}>📦 My Packages</h2>
   <p style={{ fontSize: 13, color: th.muted, marginBottom: 20 }}>Itineraries and packages shared with you by our team.</p>
   {!packages ? <div style={{ color: th.muted }}>Loading…</div> : packages.length === 0 ? <div style={{ textAlign: "center", padding: "50px 0", color: th.muted }}><div style={{ fontSize: 40, marginBottom: 12 }}>📦</div><div style={{ fontWeight: 600, marginBottom: 8 }}>No packages yet</div><p style={{ fontSize: 13 }}>Packages and itineraries shared by our team will appear here.</p></div> : (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
     {packages.map(p => <ItineraryCard key={p.id} p={p} fmtDay={fmtDay} th={th}/>)}
    </div>
   )}
  </div>
 );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App(){
 const [themeName,setThemeName]=useState("voyage");
 const [page,setPage]=useState("home");
 const [data,setData]=useState(DEMO);
 const [popup,setPopup]=useState(false);
 const [enquireFor,setEnquireFor]=useState(null);
 const [selectedPkg,setSelectedPkg]=useState(null);
 // Portal state
 const [portalCustomer,setPortalCustomer]=useState(()=>{
  try{ const u=localStorage.getItem("sfn_portal_user"); return u?JSON.parse(u):null; }catch{ return null; }
 });
 const [portalPage,setPortalPage]=useState("dashboard");
 const theme=THEMES[themeName]||THEMES.voyage;

 useEffect(()=>{
  fetch("/api/public/theme").then(r=>r.json()).then(d=>{
   if(d?.theme) setThemeName(d.theme);
  }).catch(()=>{});
 },[]);

 useEffect(()=>{
  fetch("/api/public/website-data").then(r=>r.json()).then(d=>{
   if(d&&Array.isArray(d.packages)) setData(prev=>({...prev,packages:d.packages}));
  }).catch(()=>{});
 },[]);

 useEffect(()=>{
  fetch("/api/public/company").then(r=>r.json()).then(d=>{
   if(d&&Object.keys(d).length>0) setData(prev=>({...prev,company:{...prev.company,...d}}));
  }).catch(()=>{});
 },[]);

 useEffect(()=>{
  fetch("/api/public/blog").then(r=>r.json()).then(d=>{
   if(d?.posts?.length>0) setData(prev=>({...prev,blog:d.posts.map(p=>({id:p.id,title:p.title,exc:p.excerpt,img:p.image_url,date:p.published_at,read:p.read_time,cat:p.category,slug:p.slug}))}));
  }).catch(()=>{});
 },[]);

 // ── Auto-login from email link (?auto_login=TOKEN&goto=my-trip) ──────────────
 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const tok=params.get("auto_login");
  if(!tok) return;
  window.history.replaceState({},"",window.location.pathname); // clean URL
  fetch("/api/portal/me",{headers:{Authorization:`Bearer ${tok}`}})
   .then(r=>r.ok?r.json():null)
   .then(customer=>{
    if(!customer) return;
    localStorage.setItem("sfn_portal_token",tok);
    localStorage.setItem("sfn_portal_user",JSON.stringify(customer));
    setPortalCustomer(customer);
    setPortalPage(params.get("goto")||"my-trip");
    setPage("portal");
   })
   .catch(()=>{});
 },[]);// eslint-disable-line

 // ── Load portal config when running on a client's custom domain ───────────────
 useEffect(()=>{
  const h=window.location.hostname.toLowerCase();
  const isMain=h==="localhost"||/railway\.app$/.test(h)||/safarnaamaholidays/.test(h)||/safarnaama-crm/.test(h);
  if(isMain) return;
  fetch("/api/portal-config-by-domain")
   .then(r=>r.json())
   .then(portal=>{
    if(!portal?.website_config) return;
    const wc=portal.website_config;
    // Parse "₹49,999/person" → number for fmtPrice
    const parsePrice=str=>{
     if(typeof str==="number") return str;
     const m=String(str).replace(/[₹,\s]/g,"").match(/\d+/);
     return m?parseInt(m[0]):0;
    };
    // Parse "7 Days / 6 Nights" → 6 (nights count)
    const parseNights=str=>{
     if(!str) return "";
     const n=String(str).match(/(\d+)\s*[Nn]ight/);
     if(n) return parseInt(n[1]);
     const d=String(str).match(/(\d+)\s*[Dd]ay/);
     return d?Math.max(1,parseInt(d[1])-1):str;
    };
    if(wc.theme) setThemeName(wc.theme);
    setData(prev=>({
     ...prev,
     company:{
      ...prev.company,
      name:         wc.company_name  || prev.company.name,
      tagline:      wc.tagline       || prev.company.tagline,
      logo:         wc.logo_url      || null,
      phone:        wc.phone         || prev.company.phone,
      email:        wc.email         || prev.company.email,
      address:      wc.address       || prev.company.address,
      whatsapp:     wc.whatsapp      || prev.company.whatsapp,
      instagram:    wc.instagram     || prev.company.instagram,
      facebook:     wc.facebook      || prev.company.facebook,
      hero_image:   wc.hero_image    || prev.company.hero_image,
      hero_heading: wc.hero_headline || prev.company.hero_heading,
      hero_sub:     wc.hero_sub      || prev.company.hero_sub,
      stats:(wc.stats||[]).filter(s=>s.value).length>0
       ? wc.stats.filter(s=>s.value)
       : prev.company.stats,
      about_title: wc.about_title || null,
      about_text:  wc.about_text  || null,
     },
     packages:Array.isArray(wc.packages)&&wc.packages.length>0
      ? wc.packages.map((p,i)=>({
         id:       p.id||`cp${i}`,
         title:    p.title||"Package",
         dest:     p.dest||"",
         nights:   parseNights(p.duration),
         price:    parsePrice(p.price),
         curr:     "INR",
         img:      p.image_url||"",
         cat:      p.cat||"Package",
         featured: i<3,
         rating:   4.8,
         reviews:  0,
         badge:    p.badge||"",
         description: p.description||"",
         highlights:  p.highlights||"",
        }))
      : prev.packages,
    }));
   })
   .catch(()=>{});
 },[]);

 useEffect(()=>{
  const t=setTimeout(()=>setPopup(true),18000);
  return()=>clearTimeout(t);
 },[]);

 const isPortalPage = page==="portal";
 const handleEnquire=()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});};

 const handlePortalLogin=(customer)=>{
  setPortalCustomer(customer);
  setPortalPage("dashboard");
 };

 // Hide footer/floats on portal pages
 const hideChrome = isPortalPage;

 return(
  <ThemeCtx.Provider value={theme}>
   <div style={{minHeight:"100vh",background:theme.bg,color:theme.text,fontFamily:theme.font}}>
    <Navbar page={page} setPage={p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}} company={data.company} portalCustomer={portalCustomer} onPortalClick={()=>setPage("portal")}/>
    {!isPortalPage&&<>
     {page==="home"&&<HomePage data={data} setPage={setPage} onEnquire={handleEnquire} onViewPkg={pkg=>{setSelectedPkg(pkg);setPage("package-detail");window.scrollTo({top:0,behavior:"smooth"});}}/>}
     {page==="packages"&&<PackagesPage packages={data.packages} setPage={setPage} onEnquire={handleEnquire} onViewPkg={pkg=>{setSelectedPkg(pkg);setPage("package-detail");window.scrollTo({top:0,behavior:"smooth"});}}/>}
     {page==="package-detail"&&selectedPkg&&<PackageDetailPage pkg={selectedPkg} onBack={()=>{setPage("packages");window.scrollTo({top:0,behavior:"smooth"});}} onEnquire={()=>{setPage("contact");window.scrollTo({top:0,behavior:"smooth"});}} company={data.company}/>}
     {page==="destinations"&&<DestinationsPage destinations={data.destinations} setPage={setPage}/>}
     {page==="about"&&<AboutPage company={data.company}/>}
     {page==="contact"&&<ContactPage company={data.company}/>}
     {page==="blog"&&<BlogPage blog={data.blog}/>}
     <Footer company={data.company} setPage={setPage}/>
     <WAFloat whatsapp={data.company?.whatsapp} phone={data.company?.phone}/>
     {popup&&<LeadPopup company={data.company} onClose={()=>setPopup(false)}/>}
    </>}
    {isPortalPage&&(
     portalCustomer
      ? <PortalLayout customer={portalCustomer} setCustomer={setPortalCustomer} portalPage={portalPage} setPortalPage={setPortalPage} setPage={setPage}/>
      : <PortalLogin onLogin={handlePortalLogin}/>
    )}
   </div>
  </ThemeCtx.Provider>
 );
}

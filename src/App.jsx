import { useState, useEffect } from "react";

// ─── Storage (localStorage) ──────────────────────────────────────────────────
const STORE_KEY = "7beauty_v1";
async function loadData() {
  try { const v = localStorage.getItem(STORE_KEY); return v ? JSON.parse(v) : null; }
  catch { return null; }
}
async function saveData(data) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
}

// ─── Brand palette (from logo: gold, taupe, green, cream) ─────────────────────
const B = {
  gold:       "#A8884A",
  goldLight:  "#C9A96E",
  goldDark:   "#7A6030",
  taupe:      "#7D6A55",
  taupeLight: "#B09880",
  cream:      "#FAF6EF",
  creamDark:  "#F0E8D8",
  green:      "#4A7C59",
  greenLight: "#D4E8D8",
  white:      "#FFFFFF",
  dark:       "#2C2416",
  gray:       "#8C7B6B",
  grayLight:  "#EDE5D8",
};

const SPACES = [
  { id:"C1", name:"Coiffure 1", icon:"✂️", color:"#A8884A", light:"#F5EDD8" },
  { id:"C2", name:"Coiffure 2", icon:"✂️", color:"#8B7240", light:"#EDE3CC" },
  { id:"C3", name:"Coiffure 3", icon:"✂️", color:"#6E5C32", light:"#E5D9BF" },
  { id:"M1", name:"Manicure 1", icon:"💅", color:"#7D6A55", light:"#EBE0D2" },
  { id:"M2", name:"Manicure 2", icon:"💅", color:"#634F3C", light:"#E0D0BC" },
  { id:"PD", name:"Pédicure",   icon:"🦶", color:"#4A7C59", light:"#D4E8D8" },
  { id:"B1", name:"Box 1",      icon:"🚪", color:"#7A6030", light:"#EAE0C8" },
  { id:"B2", name:"Box 2",      icon:"🚪", color:"#5C4820", light:"#DDD0B0" },
];

const STATUTS_PMT = ["✅ Payé","⏳ En attente","🔄 Partiel","❌ Annulé"];
const STATUTS_RES = ["✅ Confirmé","⏳ En attente","❌ Annulé","🔁 Reporté"];
const SPECIALITES  = ["Coiffure","Maquillage","Manicure","Pédicure","Esthétique","Massage","Épilation","Autre"];
const MONTHS_FR    = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const DAYS_SHORT   = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

const DEFAULT_PROS = [
  { id:1, nom:"Marie Dupont",    nomEntreprise:"Marie Coiffure",    siret:"12345678900001", specialite:"Coiffure",   tel:"06 12 34 56 78", email:"marie@mail.com",  espace:"C1", notes:"" },
  { id:2, nom:"Sophie Martin",   nomEntreprise:"Sophie Style",      siret:"12345678900002", specialite:"Coiffure",   tel:"06 23 45 67 89", email:"sophie@mail.com", espace:"C2", notes:"" },
  { id:3, nom:"Clara Lefèvre",   nomEntreprise:"Clara Nails",       siret:"12345678900003", specialite:"Manicure",   tel:"06 34 56 78 90", email:"clara@mail.com",  espace:"M1", notes:"Nail art" },
  { id:4, nom:"Laura Petit",     nomEntreprise:"Laura Pédi",        siret:"12345678900004", specialite:"Pédicure",   tel:"06 67 89 01 23", email:"laura@mail.com",  espace:"PD", notes:"" },
  { id:5, nom:"Emma Rousseau",   nomEntreprise:"Emma Hair",         siret:"12345678900005", specialite:"Coiffure",   tel:"06 78 90 12 34", email:"emma@mail.com",   espace:"C3", notes:"" },
  { id:6, nom:"Nadia Benmoussa", nomEntreprise:"Nadia Beauty",      siret:"12345678900006", specialite:"Manicure",   tel:"06 89 01 23 45", email:"nadia@mail.com",  espace:"M2", notes:"" },
  { id:7, nom:"Julie Bernard",   nomEntreprise:"Julie Esthétique",  siret:"12345678900007", specialite:"Esthétique", tel:"06 45 67 89 01", email:"julie@mail.com",  espace:"B1", notes:"" },
  { id:8, nom:"Amina Diallo",    nomEntreprise:"Amina Massage",     siret:"12345678900008", specialite:"Massage",    tel:"06 56 78 90 12", email:"amina@mail.com",  espace:"B2", notes:"" },
];
const DEFAULT_RES = [
  { id:1, date:"2026-03-16", dateDebut:"2026-03-16", dateFin:"2026-03-16", dureeNb:1, dureeUnit:"jour",    proId:1, espace:"C1", montant:105, statutPmt:"✅ Payé",       statutRes:"✅ Confirmé", notes:"" },
  { id:2, date:"2026-03-16", dateDebut:"2026-03-16", dateFin:"2026-03-22", dureeNb:1, dureeUnit:"semaine", proId:2, espace:"C2", montant:96,  statutPmt:"⏳ En attente", statutRes:"✅ Confirmé", notes:"" },
  { id:3, date:"2026-03-17", dateDebut:"2026-03-17", dateFin:"2026-03-17", dureeNb:1, dureeUnit:"jour",    proId:3, espace:"M1", montant:60,  statutPmt:"✅ Payé",       statutRes:"✅ Confirmé", notes:"Nail art" },
  { id:4, date:"2026-03-17", dateDebut:"2026-03-17", dateFin:"2026-03-17", dureeNb:1, dureeUnit:"jour",    proId:6, espace:"M2", montant:66,  statutPmt:"✅ Payé",       statutRes:"✅ Confirmé", notes:"" },
  { id:5, date:"2026-03-18", dateDebut:"2026-03-18", dateFin:"2026-04-17", dureeNb:1, dureeUnit:"mois",    proId:4, espace:"PD", montant:75,  statutPmt:"⏳ En attente", statutRes:"✅ Confirmé", notes:"" },
  { id:6, date:"2026-03-19", dateDebut:"2026-03-19", dateFin:"2026-03-19", dureeNb:1, dureeUnit:"jour",    proId:5, espace:"C3", montant:105, statutPmt:"🔄 Partiel",    statutRes:"✅ Confirmé", notes:"Acompte versé" },
  { id:7, date:"2026-03-20", dateDebut:"2026-03-20", dateFin:"2026-03-26", dureeNb:1, dureeUnit:"semaine", proId:7, espace:"B1", montant:90,  statutPmt:"⏳ En attente", statutRes:"✅ Confirmé", notes:"" },
  { id:8, date:"2026-03-21", dateDebut:"2026-03-21", dateFin:"2026-03-21", dureeNb:1, dureeUnit:"jour",    proId:8, espace:"B2", montant:84,  statutPmt:"✅ Payé",       statutRes:"✅ Confirmé", notes:"" },
];

const genId   = arr => arr.length ? Math.max(...arr.map(x=>x.id))+1 : 1;
const fmtDate = d => { if(!d) return ""; const [y,m,day]=d.split("-"); return `${day}/${m}/${y}`; };
const today   = () => new Date().toISOString().split("T")[0];
const getDIM  = (y,m) => new Date(y,m+1,0).getDate();
const getFDOW = (y,m) => (new Date(y,m,1).getDay()+6)%7;

function statusColor(s) {
  if (!s) return B.gray;
  if (s.includes("Confirmé")||s.includes("Payé")) return B.green;
  if (s.includes("attente")||s.includes("Partiel")) return "#9A6820";
  if (s.includes("Annulé")) return "#8B2020";
  return B.taupe;
}

// ─── Notification ─────────────────────────────────────────────────────────────
function Notif({ msg, onClose }) {
  useEffect(()=>{ const t=setTimeout(onClose,3000); return ()=>clearTimeout(t); },[onClose]);
  return (
    <div style={{ position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:9999,
      background:`linear-gradient(135deg,${B.goldDark},${B.gold})`,color:"#fff",
      padding:"11px 22px",borderRadius:30,fontSize:13,fontWeight:600,
      boxShadow:"0 4px 24px rgba(122,96,48,.45)",maxWidth:"88vw",textAlign:"center",
      animation:"popIn .3s cubic-bezier(.34,1.56,.64,1)" }}>
      {msg}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab,setTab]             = useState("dash");
  const [pros,setPros]           = useState(DEFAULT_PROS);
  const [reservations,setRes]    = useState(DEFAULT_RES);
  const [loaded,setLoaded]       = useState(false);
  const [notif,setNotif]         = useState(null);
  const [calView,setCalView]     = useState({year:2026,month:2,spaceId:null});
  const [modalRes,setModalRes]   = useState(null);
  const [modalPro,setModalPro]   = useState(null);
  const [filterSpace,setFS]      = useState("all");
  const [filterPmt,setFP]        = useState("all");
  const [detailRes,setDetailRes] = useState(null);

  useEffect(()=>{loadData().then(d=>{ if(d){if(d.pros)setPros(d.pros);if(d.reservations)setRes(d.reservations);} setLoaded(true); });},[]);
  useEffect(()=>{ if(loaded) saveData({pros,reservations}); },[pros,reservations,loaded]);

  const notify  = msg => setNotif(msg);
  const space   = id  => SPACES.find(s=>s.id===id)||SPACES[0];
  const proById = id  => pros.find(p=>p.id===id);

  const totalRevenu = reservations.filter(r=>r.statutPmt==="✅ Payé").reduce((s,r)=>s+(r.montant||0),0);
  const nbConfirme  = reservations.filter(r=>r.statutRes==="✅ Confirmé").length;
  const nbAttente   = reservations.filter(r=>r.statutPmt==="⏳ En attente").length;
  const resAujourd  = reservations.filter(r=>r.date===today()).length;
  const resForDay   = d => reservations.filter(r=>r.date===d&&(!calView.spaceId||r.espace===calView.spaceId));
  const filteredRes = reservations
    .filter(r=>filterSpace==="all"||r.espace===filterSpace)
    .filter(r=>filterPmt==="all"||r.statutPmt===filterPmt)
    .sort((a,b)=>b.date.localeCompare(a.date));

  const tabs=[
    {id:"dash",icon:"🏠",label:"Accueil"},
    {id:"cal", icon:"📅",label:"Calendrier"},
    {id:"list",icon:"📋",label:"Réservations"},
    {id:"pros",icon:"👩",label:"Pros"},
    {id:"pay", icon:"💰",label:"Paiements"},
  ];

  return (
    <div style={{fontFamily:"'Cormorant Garamond',serif",background:B.cream,minHeight:"100vh",maxWidth:480,margin:"0 auto",paddingBottom:84}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lato:wght@300;400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes popIn{from{opacity:0;transform:translateX(-50%) scale(.85)}to{opacity:1;transform:translateX(-50%) scale(1)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes glow{0%,100%{box-shadow:0 4px 20px rgba(168,136,74,.45)}50%{box-shadow:0 4px 28px rgba(168,136,74,.75)}}
        input,select,textarea{font-family:'Lato',sans-serif}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:${B.gold};border-radius:3px}
      `}</style>

      {notif && <Notif msg={notif} onClose={()=>setNotif(null)}/>}

      {/* ── HEADER ── */}
      <header style={{background:`linear-gradient(150deg,${B.goldDark} 0%,${B.gold} 55%,${B.goldLight} 100%)`,
        padding:"12px 20px 12px",position:"sticky",top:0,zIndex:100,
        boxShadow:"0 3px 20px rgba(122,96,48,.35)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <svg viewBox="0 0 320 80" width="200" height="50" xmlns="http://www.w3.org/2000/svg">
          {/* Cercle doré décoratif */}
          <circle cx="36" cy="40" r="28" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
          {/* Chiffre 7 stylisé */}
          <text x="36" y="53" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="700" fontSize="38" fill="white" style={{textShadow:"0 2px 8px rgba(0,0,0,0.3)"}}>7</text>
          {/* Trait décoratif */}
          <line x1="72" y1="25" x2="72" y2="55" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
          {/* Texte BEAUTY */}
          <text x="84" y="38" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize="22" fill="white" letterSpacing="4">BEAUTY</text>
          {/* Sous-titre */}
          <text x="84" y="57" fontFamily="Lato, sans-serif" fontWeight="300" fontSize="9" fill="rgba(255,255,255,0.82)" letterSpacing="3.5">ESPACE COWORKING BEAUTÉ</text>
          {/* Étoiles décoratives */}
          <text x="280" y="30" fontSize="9" fill="rgba(255,255,255,0.7)">✦</text>
          <text x="295" y="45" fontSize="7" fill="rgba(255,255,255,0.5)">✦</text>
          <text x="275" y="52" fontSize="6" fill="rgba(255,255,255,0.4)">✦</text>
        </svg>
      </header>

      {/* ── CONTENT ── */}
      <div style={{animation:"fadeUp .35s ease"}}>
        {tab==="dash" && <Dashboard reservations={reservations} pros={pros} totalRevenu={totalRevenu}
          nbConfirme={nbConfirme} nbAttente={nbAttente} resAujourd={resAujourd}
          setDetailRes={setDetailRes} proById={proById} space={space} fmtDate={fmtDate}/>}
        {tab==="cal"  && <CalendarView calView={calView} setCalView={setCalView}
          resForDay={resForDay} proById={proById} space={space}
          setDetailRes={setDetailRes} setModalRes={setModalRes}/>}
        {tab==="list" && <ListView filteredRes={filteredRes} filterSpace={filterSpace} setFilterSpace={setFS}
          filterPmt={filterPmt} setFilterPmt={setFP} proById={proById} space={space}
          fmtDate={fmtDate} setDetailRes={setDetailRes}/>}
        {tab==="pros" && <ProsView pros={pros} reservations={reservations} space={space} setModalPro={setModalPro}/>}
        {tab==="pay"  && <PayView reservations={reservations} setReservations={setRes}
          proById={proById} space={space} fmtDate={fmtDate} notify={notify} totalRevenu={totalRevenu}/>}
      </div>

      {/* ── BOTTOM NAV ── */}
      <nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",
        width:"100%",maxWidth:480,background:B.white,borderTop:`1px solid ${B.grayLight}`,
        display:"flex",zIndex:200,boxShadow:"0 -2px 16px rgba(122,96,48,.1)"}}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)}
            style={{flex:1,padding:"10px 2px 8px",border:"none",background:"none",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",gap:2,
              color:tab===t.id?B.gold:B.gray,
              borderTop:tab===t.id?`2px solid ${B.gold}`:"2px solid transparent",transition:"all .2s"}}>
            <span style={{fontSize:18}}>{t.icon}</span>
            <span style={{fontFamily:"'Lato',sans-serif",fontSize:9,fontWeight:tab===t.id?700:400,
              letterSpacing:"1px",textTransform:"uppercase"}}>{t.label}</span>
          </button>
        ))}
      </nav>

      {/* ── FAB ── */}
      {(tab==="list"||tab==="cal") && (
        <button onClick={()=>setModalRes("new")}
          style={{position:"fixed",bottom:88,right:20,width:52,height:52,borderRadius:"50%",
            background:`linear-gradient(135deg,${B.goldDark},${B.goldLight})`,border:"none",
            color:"#fff",fontSize:28,cursor:"pointer",display:"flex",alignItems:"center",
            justifyContent:"center",zIndex:150,animation:"glow 2.5s infinite"}}>
          +
        </button>
      )}

      {/* ── MODALS ── */}
      {detailRes && (
        <DetailModal res={detailRes} onClose={()=>setDetailRes(null)}
          proById={proById} space={space} fmtDate={fmtDate}
          onEdit={()=>{setModalRes(detailRes);setDetailRes(null);}}
          onDelete={()=>{setRes(r=>r.filter(x=>x.id!==detailRes.id));setDetailRes(null);notify("🗑️ Réservation supprimée");}}/>
      )}
      {modalRes && (
        <ResModal res={modalRes==="new"?null:modalRes} pros={pros} onClose={()=>setModalRes(null)}
          onSave={data=>{
            if(data.id){setRes(r=>r.map(x=>x.id===data.id?data:x));notify("✅ Réservation modifiée");}
            else{setRes(r=>[...r,{...data,id:genId(reservations)}]);notify("✅ Réservation ajoutée");}
            setModalRes(null);
          }}/>
      )}
      {modalPro && (
        <ProModal pro={modalPro==="new"?null:modalPro} onClose={()=>setModalPro(null)}
          onSave={data=>{
            if(data.id){setPros(p=>p.map(x=>x.id===data.id?data:x));notify("✅ Profil modifié");}
            else{setPros(p=>[...p,{...data,id:genId(pros)}]);notify("✅ Professionnel·le ajouté·e");}
            setModalPro(null);
          }}
          onDelete={id=>{setPros(p=>p.filter(x=>x.id!==id));setModalPro(null);notify("Profil supprimé");}}/>
      )}
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({reservations,pros,totalRevenu,nbConfirme,nbAttente,resAujourd,setDetailRes,proById,space,fmtDate}) {
  const todayStr=today();
  const upcoming=reservations.filter(r=>r.date>=todayStr&&r.statutRes!=="❌ Annulé")
    .sort((a,b)=>a.date.localeCompare(b.date)||a.debut.localeCompare(b.debut)).slice(0,6);
  return (
    <div style={{padding:"20px 16px 0"}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
        {[
          {label:"Revenus encaissés",val:`${totalRevenu} €`,emoji:"💶",color:B.green,  bg:B.greenLight},
          {label:"Confirmées",       val:nbConfirme,        emoji:"✅",color:B.goldDark,bg:"#F5EDD8"},
          {label:"Paiements att.",   val:nbAttente,         emoji:"⏳",color:"#9A6820", bg:"#F5E8CC"},
          {label:"Aujourd'hui",      val:resAujourd,        emoji:"📅",color:B.taupe,   bg:B.grayLight},
        ].map(k=>(
          <div key={k.label} style={{background:k.bg,borderRadius:16,padding:"15px 13px",
            border:`1px solid ${k.color}22`,boxShadow:"0 2px 8px rgba(0,0,0,.04)"}}>
            <div style={{fontSize:22,marginBottom:5}}>{k.emoji}</div>
            <div style={{fontFamily:"'Lato',sans-serif",fontSize:22,fontWeight:800,color:k.color,lineHeight:1}}>{k.val}</div>
            <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray,marginTop:5,lineHeight:1.3}}>{k.label}</div>
          </div>
        ))}
      </div>

      <Stitle>Vos 8 espaces</Stitle>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:20}}>
        {SPACES.map(sp=>{
          const nb=reservations.filter(r=>r.espace===sp.id&&r.date>=todayStr&&r.statutRes==="✅ Confirmé").length;
          return (
            <div key={sp.id} style={{background:sp.light,borderRadius:13,padding:"10px 5px",
              textAlign:"center",border:`1px solid ${sp.color}44`}}>
              <div style={{fontSize:18}}>{sp.icon}</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:9,fontWeight:700,
                color:sp.color,marginTop:3,lineHeight:1.3}}>{sp.name}</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:9,color:B.gray,marginTop:1}}>{nb} à venir</div>
            </div>
          );
        })}
      </div>

      <Stitle>Prochaines réservations</Stitle>
      {upcoming.length===0&&<Empty text="Aucune réservation à venir"/>}
      {upcoming.map(r=><RCard key={r.id} r={r} pro={proById(r.proId)} sp={space(r.espace)} fmtDate={fmtDate} onClick={()=>setDetailRes(r)}/>)}
    </div>
  );
}

// ─── CALENDAR ─────────────────────────────────────────────────────────────────
function CalendarView({calView,setCalView,resForDay,proById,space,setDetailRes,setModalRes}) {
  const {year,month,spaceId}=calView;
  const dim=getDIM(year,month), fdow=getFDOW(year,month);
  const cells=[...Array(fdow).fill(null),...Array.from({length:dim},(_,i)=>i+1)];
  const prev=()=>month===0?setCalView(v=>({...v,year:v.year-1,month:11})):setCalView(v=>({...v,month:v.month-1}));
  const next=()=>month===11?setCalView(v=>({...v,year:v.year+1,month:0})):setCalView(v=>({...v,month:v.month+1}));
  const td=new Date(), isTd=d=>d===td.getDate()&&month===td.getMonth()&&year===td.getFullYear();
  return (
    <div style={{padding:"16px 12px 0"}}>
      <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:10}}>
        <Chip active={!spaceId} color={B.gold} onClick={()=>setCalView(v=>({...v,spaceId:null}))}>Tous</Chip>
        {SPACES.map(sp=>(
          <Chip key={sp.id} active={spaceId===sp.id} color={sp.color}
            onClick={()=>setCalView(v=>({...v,spaceId:v.spaceId===sp.id?null:sp.id}))}>
            {sp.icon} {sp.name}
          </Chip>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 4px 12px"}}>
        <button onClick={prev} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:B.gold,padding:"0 8px"}}>‹</button>
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontWeight:600,fontSize:20,color:B.dark}}>
          {MONTHS_FR[month]} {year}
        </span>
        <button onClick={next} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:B.gold,padding:"0 8px"}}>›</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",marginBottom:4}}>
        {DAYS_SHORT.map(d=>(
          <div key={d} style={{textAlign:"center",fontFamily:"'Lato',sans-serif",fontSize:10,fontWeight:700,
            color:d==="Sam"||d==="Dim"?B.gold:B.gray,letterSpacing:"1px",padding:"3px 0"}}>{d}</div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
        {cells.map((day,i)=>{
          if(!day) return <div key={`e${i}`}/>;
          const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const reses=resForDay(ds), has=reses.length>0;
          return (
            <div key={day} onClick={()=>has?setDetailRes(reses[0]):setModalRes("new")}
              style={{minHeight:52,borderRadius:10,padding:"4px 3px",
                background:isTd(day)?`${B.gold}20`:has?B.white:B.cream,
                border:isTd(day)?`2px solid ${B.gold}`:has?`1px solid ${B.gold}55`:`1px solid ${B.grayLight}`,
                cursor:"pointer"}}>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:12,fontWeight:isTd(day)?800:400,
                color:isTd(day)?B.goldDark:B.dark,textAlign:"center"}}>{day}</div>
              {reses.slice(0,3).map((r,ri)=>{
                const sp=SPACES.find(s=>s.id===r.espace)||SPACES[0];
                return <div key={ri} style={{width:"100%",height:4,borderRadius:2,background:sp.color,marginTop:2}}/>;
              })}
              {reses.length>3&&<div style={{fontFamily:"'Lato',sans-serif",fontSize:8,color:B.gold,textAlign:"center",fontWeight:700}}>+{reses.length-3}</div>}
            </div>
          );
        })}
      </div>
      <MonthList year={year} month={month} resForDay={resForDay} proById={proById} space={space} setDetailRes={setDetailRes}/>
    </div>
  );
}

function MonthList({year,month,resForDay,proById,space,setDetailRes}) {
  const dim=getDIM(year,month), all=[];
  for(let d=1;d<=dim;d++){
    const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    resForDay(ds).forEach(r=>all.push({...r,ds,day:d}));
  }
  if(!all.length) return <Empty text="Aucune réservation ce mois-ci" style={{marginTop:20}}/>;
  return (
    <div style={{marginTop:18}}>
      <Stitle>Réservations du mois</Stitle>
      {all.map(r=><RCard key={r.id} r={r} pro={proById(r.proId)} sp={space(r.espace)}
        fmtDate={()=>`${String(r.day).padStart(2,"0")}/${String(month+1).padStart(2,"0")}`}
        onClick={()=>setDetailRes(r)}/>)}
    </div>
  );
}

// ─── LIST ─────────────────────────────────────────────────────────────────────
function ListView({filteredRes,filterSpace,setFilterSpace,filterPmt,setFilterPmt,proById,space,fmtDate,setDetailRes}) {
  return (
    <div style={{padding:"16px 12px 0"}}>
      <div style={{display:"flex",gap:8,marginBottom:12}}>
        <select value={filterSpace} onChange={e=>setFilterSpace(e.target.value)} style={selStyle}>
          <option value="all">Tous les espaces</option>
          {SPACES.map(sp=><option key={sp.id} value={sp.id}>{sp.icon} {sp.name}</option>)}
        </select>
        <select value={filterPmt} onChange={e=>setFilterPmt(e.target.value)} style={selStyle}>
          <option value="all">Tous paiements</option>
          {STATUTS_PMT.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div style={{fontFamily:"'Lato',sans-serif",fontSize:12,color:B.gray,marginBottom:10}}>{filteredRes.length} réservation(s)</div>
      {filteredRes.length===0&&<Empty text="Aucune réservation"/>}
      {filteredRes.map(r=><RCard key={r.id} r={r} pro={proById(r.proId)} sp={space(r.espace)} fmtDate={fmtDate} onClick={()=>setDetailRes(r)}/>)}
    </div>
  );
}

// ─── PROS ─────────────────────────────────────────────────────────────────────
function ProsView({pros,reservations,space,setModalPro}) {
  return (
    <div style={{padding:"16px 12px 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <Stitle noMb>Professionnels ({pros.length})</Stitle>
        <GoldBtn small onClick={()=>setModalPro("new")}>+ Ajouter</GoldBtn>
      </div>
      {pros.map(pro=>{
        const sp=space(pro.espace);
        const nb=reservations.filter(r=>r.proId===pro.id).length;
        const ca=reservations.filter(r=>r.proId===pro.id&&r.statutPmt==="✅ Payé").reduce((s,r)=>s+(r.montant||0),0);
        const ini=pro.nom.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();
        return (
          <div key={pro.id} onClick={()=>setModalPro(pro)}
            style={{background:B.white,borderRadius:16,padding:"14px 16px",marginBottom:8,
              border:`1px solid ${sp.color}33`,boxShadow:"0 1px 8px rgba(0,0,0,.05)",cursor:"pointer"}}>
            <div style={{display:"flex",gap:12,alignItems:"center"}}>
              <div style={{width:46,height:46,borderRadius:"50%",flexShrink:0,
                background:`linear-gradient(135deg,${sp.color},${B.goldLight})`,
                display:"flex",alignItems:"center",justifyContent:"center",
                color:"#fff",fontFamily:"'Lato',sans-serif",fontSize:16,fontWeight:700}}>{ini}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:16,color:B.dark}}>{pro.nom}</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:12,color:sp.color,marginTop:1}}>{pro.specialite} · {sp.icon} {sp.name}</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray,marginTop:2}}>{pro.tel}{pro.nomEntreprise ? ` · ${pro.nomEntreprise}` : ""}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:14,color:B.green}}>{ca}€</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:10,color:B.gray}}>{nb} résa</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── INVOICE GENERATOR ────────────────────────────────────────────────────────
function InvoiceModal({res,pro,space,fmtDate,onClose}) {
  const sp = space(res.espace);
  const invoiceNum = `FAC-${res.id}-${new Date().getFullYear()}`;
  const dateFacture = new Date().toLocaleDateString("fr-FR");
  const dureeStr = res.dureeNb && res.dureeUnit ? `${res.dureeNb} ${res.dureeUnit}(s)` : (res.debut && res.fin ? `${res.debut} – ${res.fin}` : "—");
  const dateDebut = fmtDate(res.dateDebut || res.date);
  const dateFin = fmtDate(res.dateFin || res.date);

  const printInvoice = () => {
    const w = window.open("","_blank","width=700,height=900");
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Facture ${invoiceNum}</title>
    <style>
      body{font-family:'Helvetica Neue',Arial,sans-serif;margin:0;padding:40px;color:#2C2416;background:#fff}
      .header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:40px;padding-bottom:20px;border-bottom:3px solid #A8884A}
      .logo{font-size:32px;font-weight:900;color:#7A6030;letter-spacing:4px}.logo span{color:#A8884A}
      .logo-sub{font-size:10px;letter-spacing:3px;color:#8C7B6B;margin-top:2px;text-transform:uppercase}
      .invoice-title{font-size:28px;font-weight:300;color:#A8884A;text-align:right}
      .invoice-num{font-size:13px;color:#8C7B6B;text-align:right;margin-top:4px}
      .parties{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-bottom:36px}
      .party-label{font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#A8884A;font-weight:700;margin-bottom:8px}
      .party-name{font-size:16px;font-weight:700;margin-bottom:4px}
      .party-info{font-size:13px;color:#666;line-height:1.7}
      table{width:100%;border-collapse:collapse;margin-bottom:24px}
      th{background:#7A6030;color:#fff;padding:11px 14px;text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:1px}
      td{padding:12px 14px;border-bottom:1px solid #EDE5D8;font-size:13px}
      tr:last-child td{border-bottom:none}
      .total-row{background:#FAF6EF}
      .total-row td{font-weight:700;font-size:15px;color:#7A6030}
      .footer{margin-top:40px;padding-top:20px;border-top:1px solid #EDE5D8;font-size:11px;color:#8C7B6B;text-align:center;line-height:1.8}
      .badge{display:inline-block;padding:3px 12px;border-radius:20px;background:#D4E8D8;color:#4A7C59;font-weight:700;font-size:12px}
    </style></head><body>
    <div class="header">
      <div>
        <div class="logo"><span>7</span> BEAUTY</div>
        <div class="logo-sub">Espace Coworking Beauté</div>
        <div style="margin-top:12px;font-size:12px;color:#666;line-height:1.7">
          53 bis Rue André Joineau<br>93310 Le Pré Saint-Gervais<br>SIRET : 93378200500013
        </div>
      </div>
      <div>
        <div class="invoice-title">FACTURE</div>
        <div class="invoice-num">N° ${invoiceNum}</div>
        <div class="invoice-num" style="margin-top:4px">Date : ${dateFacture}</div>
        <div style="margin-top:10px"><span class="badge">✅ Payé</span></div>
      </div>
    </div>
    <div class="parties">
      <div>
        <div class="party-label">Créancier</div>
        <div class="party-name">7 Beauty</div>
        <div class="party-info">53 bis Rue André Joineau<br>93310 Le Pré Saint-Gervais<br>SIRET : 93378200500013</div>
      </div>
      <div>
        <div class="party-label">Client(e)</div>
        <div class="party-name">${pro?.nom||"—"}</div>
        <div class="party-info">
          ${pro?.nomEntreprise ? pro.nomEntreprise + "<br>" : ""}
          ${pro?.siret ? "SIRET : " + pro.siret + "<br>" : ""}
          ${pro?.tel || ""}${pro?.tel && pro?.email ? "<br>" : ""}${pro?.email || ""}
        </div>
      </div>
    </div>
    <table>
      <thead><tr><th>Prestation</th><th>Espace</th><th>Période</th><th>Durée</th><th style="text-align:right">Montant</th></tr></thead>
      <tbody>
        <tr>
          <td>${pro?.specialite||"Location d'espace"}</td>
          <td>${sp.icon} ${sp.name}</td>
          <td>${dateDebut}${dateDebut!==dateFin?" → "+dateFin:""}</td>
          <td>${dureeStr}</td>
          <td style="text-align:right;font-weight:600">${res.montant} €</td>
        </tr>
        <tr class="total-row">
          <td colspan="4" style="text-align:right;text-transform:uppercase;font-size:11px;letter-spacing:1px">Total TTC</td>
          <td style="text-align:right">${res.montant} €</td>
        </tr>
      </tbody>
    </table>
    ${res.notes ? `<div style="margin-bottom:20px;padding:12px 16px;background:#FAF6EF;border-left:3px solid #A8884A;font-size:13px;color:#666"><strong>Notes :</strong> ${res.notes}</div>` : ""}
    <div class="footer">
      7 Beauty · 53 bis Rue André Joineau · 93310 Le Pré Saint-Gervais · SIRET 93378200500013<br>
      Merci de votre confiance · Facture générée le ${dateFacture}
    </div>
    <script>window.onload=()=>window.print();</script>
    </body></html>`);
    w.document.close();
  };

  return (
    <MW onClose={onClose} title={`Facture ${invoiceNum}`}>
      <div style={{padding:"16px 20px 20px"}}>
        {/* Aperçu facture */}
        <div style={{background:B.white,border:`1px solid ${B.grayLight}`,borderRadius:12,padding:"16px",marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,paddingBottom:12,borderBottom:`2px solid ${B.gold}`}}>
            <div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,fontSize:20,color:B.goldDark,letterSpacing:3}}>7 BEAUTY</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:9,color:B.gray,letterSpacing:2}}>ESPACE COWORKING BEAUTÉ</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray,marginTop:6,lineHeight:1.6}}>
                53 bis Rue André Joineau<br/>93310 Le Pré Saint-Gervais<br/>SIRET : 93378200500013
              </div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:16,color:B.gold}}>FACTURE</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray}}>N° {invoiceNum}</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray}}>Date : {dateFacture}</div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            <div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:9,color:B.gold,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Créancier</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:13,color:B.dark}}>7 Beauty</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray,lineHeight:1.6}}>53 bis Rue André Joineau<br/>93310 Le Pré Saint-Gervais</div>
            </div>
            <div>
              <div style={{fontFamily:"'Lato',sans-serif",fontSize:9,color:B.gold,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Client(e)</div>
              <div style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:13,color:B.dark}}>{pro?.nom||"—"}</div>
              {pro?.nomEntreprise&&<div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray}}>{pro.nomEntreprise}</div>}
              {pro?.siret&&<div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray}}>SIRET : {pro.siret}</div>}
            </div>
          </div>
          {[
            ["Espace",`${sp.icon} ${sp.name}`],
            ["Période",`${dateDebut}${dateDebut!==dateFin?" → "+dateFin:""}`],
            ["Durée",dureeStr],
            ["Prestation",pro?.specialite||"Location d'espace"],
          ].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${B.creamDark}`,fontFamily:"'Lato',sans-serif",fontSize:12}}>
              <span style={{color:B.gray}}>{k}</span><span style={{fontWeight:600,color:B.dark}}>{v}</span>
            </div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:12,padding:"10px 12px",background:B.creamDark,borderRadius:8}}>
            <span style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:13,color:B.goldDark,textTransform:"uppercase",letterSpacing:1}}>Total TTC</span>
            <span style={{fontFamily:"'Lato',sans-serif",fontWeight:800,fontSize:16,color:B.goldDark}}>{res.montant} €</span>
          </div>
        </div>
        <GoldBtn onClick={printInvoice} style={{width:"100%",marginBottom:8}}>🖨️ Imprimer / Télécharger PDF</GoldBtn>
        <button onClick={onClose} style={{width:"100%",padding:"11px",borderRadius:12,border:`1px solid ${B.grayLight}`,background:B.white,color:B.gray,fontFamily:"'Lato',sans-serif",fontSize:13,cursor:"pointer"}}>Fermer</button>
      </div>
    </MW>
  );
}

// ─── PAY ──────────────────────────────────────────────────────────────────────
function PayView({reservations,setReservations,proById,space,fmtDate,notify,totalRevenu}) {
  const [invoiceRes, setInvoiceRes] = useState(null);
  const att=reservations.filter(r=>r.statutPmt==="⏳ En attente");
  const paid=reservations.filter(r=>r.statutPmt==="✅ Payé");
  const totAtt=att.reduce((s,r)=>s+(r.montant||0),0);
  const totAnn=reservations.filter(r=>r.statutPmt==="❌ Annulé").reduce((s,r)=>s+(r.montant||0),0);
  const mark=id=>{setReservations(rs=>rs.map(r=>r.id===id?{...r,statutPmt:"✅ Payé"}:r));notify("💶 Payé !");};
  return (
    <div style={{padding:"16px 12px 0"}}>
      {invoiceRes && <InvoiceModal res={invoiceRes} pro={proById(invoiceRes.proId)} space={space} fmtDate={fmtDate} onClose={()=>setInvoiceRes(null)}/>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:18}}>
        {[
          {l:"Encaissé",   v:`${totalRevenu}€`, bg:B.greenLight,  c:B.green},
          {l:"En attente", v:`${totAtt}€`,      bg:"#F5E8CC",     c:"#9A6820"},
          {l:"Annulé",     v:`${totAnn}€`,      bg:"#F5D8D8",     c:"#8B2020"},
        ].map(k=>(
          <div key={k.l} style={{background:k.bg,borderRadius:14,padding:"12px 8px",textAlign:"center",border:`1px solid ${k.c}22`}}>
            <div style={{fontFamily:"'Lato',sans-serif",fontSize:18,fontWeight:800,color:k.c}}>{k.v}</div>
            <div style={{fontFamily:"'Lato',sans-serif",fontSize:10,color:B.gray,marginTop:3}}>{k.l}</div>
          </div>
        ))}
      </div>
      <Stitle>⏳ En attente ({att.length})</Stitle>
      {att.length===0&&<Empty text="Tout est à jour 🎉"/>}
      {att.map(r=>{
        const pro=proById(r.proId),sp=space(r.espace);
        return (
          <div key={r.id} style={{background:B.white,borderRadius:14,padding:"12px 14px",marginBottom:8,
            border:"1px solid #E8D8B8",boxShadow:"0 1px 6px rgba(0,0,0,.05)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700,fontSize:15,color:B.dark}}>{pro?.nom||"—"}</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:12,color:B.gray}}>{fmtDate(r.dateDebut||r.date)} · {sp.icon} {sp.name}</div>
              </div>
              <div style={{fontFamily:"'Lato',sans-serif",fontWeight:800,fontSize:17,color:"#9A6820"}}>{r.montant}€</div>
            </div>
            <button onClick={()=>mark(r.id)} style={{marginTop:10,width:"100%",padding:"10px",borderRadius:10,border:"none",
              background:`linear-gradient(135deg,${B.green},#5A9A6A)`,color:"#fff",
              fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>
              ✅ Marquer comme payé
            </button>
          </div>
        );
      })}
      <Stitle style={{marginTop:16}}>📜 Historique</Stitle>
      {[...reservations].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>{
        const pro=proById(r.proId),sp=space(r.espace);
        const c=statusColor(r.statutPmt);
        const isPaid = r.statutPmt==="✅ Payé";
        return (
          <div key={r.id} style={{background:B.white,borderRadius:12,padding:"10px 14px",marginBottom:6,
            border:`1px solid ${B.grayLight}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:B.dark}}>{pro?.nom||"—"}</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray}}>{fmtDate(r.dateDebut||r.date)} · {sp.icon} {sp.name}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:14,color:B.dark}}>{r.montant}€</div>
                <div style={{fontFamily:"'Lato',sans-serif",fontSize:10,color:c}}>{r.statutPmt}</div>
              </div>
            </div>
            {isPaid && (
              <button onClick={()=>setInvoiceRes(r)} style={{marginTop:8,width:"100%",padding:"8px",borderRadius:9,border:`1px solid ${B.gold}`,
                background:"transparent",color:B.goldDark,fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:12,cursor:"pointer",
                display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
                🧾 Générer une facture
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── DETAIL MODAL ─────────────────────────────────────────────────────────────
function DetailModal({res,onClose,proById,space,fmtDate,onEdit,onDelete}) {
  const pro=proById(res.proId),sp=space(res.espace);
  return (
    <MW onClose={onClose} title="Réservation">
      <div style={{padding:"16px 20px 10px"}}>
        <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:16,
          paddingBottom:14,borderBottom:`1px solid ${B.grayLight}`}}>
          <div style={{width:50,height:50,borderRadius:14,background:sp.light,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>{sp.icon}</div>
          <div>
            <div style={{fontWeight:700,fontSize:18,color:B.dark}}>{pro?.nom||"—"}</div>
            <div style={{fontFamily:"'Lato',sans-serif",fontSize:13,color:sp.color}}>{pro?.specialite} · {sp.name}</div>
          </div>
        </div>
        {[
          ["📅 Début",fmtDate(res.dateDebut||res.date)],
          ...(res.dateFin&&res.dateFin!==(res.dateDebut||res.date)?[["📅 Fin",fmtDate(res.dateFin)]]:[]  ),
          ...(res.dureeNb&&res.dureeUnit?[["⏱️ Durée",`${res.dureeNb} ${res.dureeUnit}(s)`]]:[]),
          ["💶 Montant",`${res.montant} €`],["💳 Paiement",res.statutPmt],["📌 Statut",res.statutRes],
          ...(res.notes?[["📝 Notes",res.notes]]:[]),
          ...(pro?.tel?[["📞 Tél",pro.tel]]:[]),
          ...(pro?.email?[["✉️ Email",pro.email]]:[]),
        ].map(([k,v])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",
            borderBottom:`1px solid ${B.creamDark}`,fontFamily:"'Lato',sans-serif",fontSize:14}}>
            <span style={{color:B.gray}}>{k}</span>
            <span style={{fontWeight:500,color:B.dark}}>{v}</span>
          </div>
        ))}
        <div style={{display:"flex",gap:10,marginTop:18}}>
          <GoldBtn onClick={onEdit} style={{flex:1}}>✏️ Modifier</GoldBtn>
          <button onClick={()=>{if(confirm("Supprimer ?"))onDelete();}}
            style={{padding:"12px 16px",borderRadius:12,border:"none",background:"#F5D8D8",
              color:"#8B2020",fontFamily:"'Lato',sans-serif",fontWeight:700,cursor:"pointer"}}>🗑️</button>
        </div>
      </div>
    </MW>
  );
}

// ─── RES MODAL ────────────────────────────────────────────────────────────────
function ResModal({res,pros,onClose,onSave}) {
  const [form,setForm]=useState(res||{dateDebut:today(),dateFin:today(),
    dureeNb:1,dureeUnit:"jour",
    proId:pros[0]?.id||1,espace:"C1",montant:0,statutPmt:"⏳ En attente",statutRes:"✅ Confirmé",notes:""});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  return (
    <MW onClose={onClose} title={res?"Modifier":"Nouvelle réservation"}>
      <div style={{padding:"0 18px 18px",display:"flex",flexDirection:"column",gap:13}}>
        <FL t="Professionnel(le)">
          <select value={form.proId} onChange={e=>set("proId",parseInt(e.target.value))} style={inpS}>
            {pros.map(p=><option key={p.id} value={p.id}>{p.nom} — {p.specialite}</option>)}
          </select>
        </FL>
        <FL t="Espace">
          <select value={form.espace} onChange={e=>set("espace",e.target.value)} style={inpS}>
            {SPACES.map(sp=><option key={sp.id} value={sp.id}>{sp.icon} {sp.name}</option>)}
          </select>
        </FL>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <FL t="Date de début"><input type="date" value={form.dateDebut||form.date||today()} onChange={e=>set("dateDebut",e.target.value)} style={inpS}/></FL>
          <FL t="Date de fin"><input type="date" value={form.dateFin||form.date||today()} onChange={e=>set("dateFin",e.target.value)} style={inpS}/></FL>
        </div>
        <FL t="Durée">
          <div style={{display:"flex",gap:8}}>
            <input type="number" value={form.dureeNb||1} onChange={e=>set("dureeNb",parseInt(e.target.value)||1)} style={{...inpS,width:80,flexShrink:0}} min={1}/>
            <select value={form.dureeUnit||"jour"} onChange={e=>set("dureeUnit",e.target.value)} style={{...inpS,flex:1}}>
              <option value="jour">Jour(s)</option>
              <option value="semaine">Semaine(s)</option>
              <option value="mois">Mois</option>
            </select>
          </div>
        </FL>
        <FL t="Montant (€)"><input type="number" value={form.montant} onChange={e=>set("montant",parseFloat(e.target.value)||0)} style={inpS} min={0}/></FL>
        <FL t="Paiement">
          <select value={form.statutPmt} onChange={e=>set("statutPmt",e.target.value)} style={inpS}>
            {STATUTS_PMT.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </FL>
        <FL t="Statut">
          <select value={form.statutRes} onChange={e=>set("statutRes",e.target.value)} style={inpS}>
            {STATUTS_RES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </FL>
        <FL t="Notes"><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} style={{...inpS,minHeight:56,resize:"vertical"}} placeholder="Notes..."/></FL>
        <GoldBtn onClick={()=>onSave(form)} style={{marginTop:4}}>{res?"💾 Enregistrer":"➕ Ajouter"}</GoldBtn>
      </div>
    </MW>
  );
}

// ─── PRO MODAL ────────────────────────────────────────────────────────────────
function ProModal({pro,onClose,onSave,onDelete}) {
  const [form,setForm]=useState(pro||{nom:"",nomEntreprise:"",siret:"",specialite:"Coiffure",tel:"",email:"",espace:"C1",notes:""});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  return (
    <MW onClose={onClose} title={pro?"Modifier le profil":"Nouveau professionnel"}>
      <div style={{padding:"0 18px 18px",display:"flex",flexDirection:"column",gap:13}}>
        <FL t="Nom complet"><input value={form.nom} onChange={e=>set("nom",e.target.value)} style={inpS} placeholder="Prénom Nom"/></FL>
        <FL t="Nom entreprise"><input value={form.nomEntreprise||""} onChange={e=>set("nomEntreprise",e.target.value)} style={inpS} placeholder="Nom de l'entreprise"/></FL>
        <FL t="SIRET"><input value={form.siret||""} onChange={e=>set("siret",e.target.value)} style={inpS} placeholder="000 000 000 00000"/></FL>
        <FL t="Spécialité">
          <select value={form.specialite} onChange={e=>set("specialite",e.target.value)} style={inpS}>
            {SPECIALITES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </FL>
        <FL t="Espace habituel">
          <select value={form.espace} onChange={e=>set("espace",e.target.value)} style={inpS}>
            {SPACES.map(sp=><option key={sp.id} value={sp.id}>{sp.icon} {sp.name}</option>)}
          </select>
        </FL>
        <FL t="Téléphone"><input value={form.tel} onChange={e=>set("tel",e.target.value)} style={inpS} placeholder="06 XX XX XX XX"/></FL>
        <FL t="Email"><input type="email" value={form.email} onChange={e=>set("email",e.target.value)} style={inpS} placeholder="email@exemple.com"/></FL>
        <FL t="Notes"><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} style={{...inpS,minHeight:52,resize:"vertical"}} placeholder="Notes..."/></FL>
        <GoldBtn onClick={()=>onSave(form)}>{pro?"💾 Enregistrer":"➕ Ajouter"}</GoldBtn>
        {pro&&<button onClick={()=>{if(confirm(`Supprimer ${pro.nom} ?`))onDelete(pro.id);}}
          style={{padding:"11px",borderRadius:12,border:"none",background:"#F5D8D8",
            color:"#8B2020",fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer"}}>
          🗑️ Supprimer ce profil
        </button>}
      </div>
    </MW>
  );
}

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function RCard({r,pro,sp,fmtDate,onClick}) {
  return (
    <div onClick={onClick} style={{background:B.white,borderRadius:16,padding:"13px 15px",marginBottom:8,
      border:`1px solid ${sp.color}33`,boxShadow:"0 1px 8px rgba(0,0,0,.05)",cursor:"pointer",
      display:"flex",gap:12,alignItems:"center"}}>
      <div style={{width:42,height:42,borderRadius:12,background:sp.light,flexShrink:0,
        display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{sp.icon}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontWeight:700,fontSize:15,color:B.dark,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pro?.nom||"—"}</div>
        <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:B.gray,marginTop:1}}>
          {typeof fmtDate==="function"?fmtDate(r.dateDebut||r.date):r.date}{r.dateFin&&r.dateFin!==(r.dateDebut||r.date)?" → "+fmtDate(r.dateFin):""}
          {r.dureeNb&&r.dureeUnit ? ` · ${r.dureeNb} ${r.dureeUnit}` : ""}
        </div>
        <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,color:sp.color,fontWeight:600,marginTop:1}}>{sp.name}</div>
      </div>
      <div style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"'Lato',sans-serif",fontWeight:800,fontSize:15,color:B.dark}}>{r.montant}€</div>
        <div style={{fontFamily:"'Lato',sans-serif",fontSize:10,color:statusColor(r.statutPmt),marginTop:2}}>{r.statutPmt}</div>
      </div>
    </div>
  );
}

function MW({children,onClose,title}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(44,36,22,.6)",zIndex:500,
      display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:B.cream,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:480,
        maxHeight:"92vh",overflowY:"auto",animation:"slideUp .3s cubic-bezier(.34,1.1,.64,1)",
        paddingBottom:"env(safe-area-inset-bottom,16px)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:"18px 18px 14px",borderBottom:`1px solid ${B.grayLight}`,
          position:"sticky",top:0,background:B.cream,zIndex:10}}>
          <span style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",
            fontSize:19,fontWeight:600,color:B.goldDark}}>{title||"Détail"}</span>
          <button onClick={onClose} style={{background:B.grayLight,border:"none",borderRadius:"50%",
            width:32,height:32,fontSize:18,cursor:"pointer",color:B.gray,
            display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Stitle({children,noMb,style:s}) {
  return <div style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontWeight:600,
    fontSize:17,color:B.goldDark,marginBottom:noMb?0:10,...s}}>{children}</div>;
}
function Chip({children,active,color,onClick}) {
  return <button onClick={onClick} style={{flexShrink:0,padding:"5px 12px",borderRadius:20,
    border:`1.5px solid ${active?color:B.grayLight}`,cursor:"pointer",
    background:active?color:B.white,color:active?"#fff":B.gray,
    fontFamily:"'Lato',sans-serif",fontSize:11,fontWeight:600,
    transition:"all .2s",whiteSpace:"nowrap"}}>{children}</button>;
}
function GoldBtn({children,onClick,small,style:s}) {
  return <button onClick={onClick} style={{padding:small?"7px 16px":"13px 20px",borderRadius:12,
    border:"none",cursor:"pointer",background:`linear-gradient(135deg,${B.goldDark},${B.goldLight})`,
    color:"#fff",fontFamily:"'Lato',sans-serif",fontWeight:700,fontSize:small?12:14,
    boxShadow:`0 2px 12px rgba(168,136,74,.3)`,...s}}>{children}</button>;
}
function Empty({text}) {
  return <p style={{fontFamily:"'Lato',sans-serif",textAlign:"center",color:B.gray,
    fontSize:13,padding:"18px 0",fontStyle:"italic"}}>{text}</p>;
}
function FL({t,children}) {
  return <div>
    <div style={{fontFamily:"'Lato',sans-serif",fontSize:11,fontWeight:700,color:B.gray,
      marginBottom:5,textTransform:"uppercase",letterSpacing:"1px"}}>{t}</div>
    {children}
  </div>;
}

const inpS={width:"100%",padding:"10px 14px",borderRadius:10,
  border:`1.5px solid ${B.grayLight}`,fontSize:14,outline:"none",
  background:B.white,color:B.dark};
const selStyle={flex:1,padding:"9px 10px",borderRadius:10,
  border:`1.5px solid ${B.grayLight}`,fontSize:12,
  background:B.white,color:B.dark,fontFamily:"'Lato',sans-serif"};

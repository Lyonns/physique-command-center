// Dashboard rendering + interactions, ported from the original single-file page.
// The drawing code is unchanged; only data loading, saving and AI now go through this app's /api routes.
/* eslint-disable */
let started=false;
export function initDashboard(){
if(started)return;started=true;


/* Default Scorecard tiers and benchmark builds, shown until Notion answers. No personal data lives here. */
const SNAP={
log:[],
sc:[
["Weight","Bodyweight (7-day avg)","lb",[190,200,210,240,260],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",188.5,31.3],
["Body Fat (RFM)","Body fat % — RFM","%",[25,18,14,11,7],"Avg man,Fit,Athletic,Lean,Contest lean",25,7],
["Body Fat (Navy)","Body fat % — Navy","%",[25,18,14,11,7],"Avg man,Fit,Athletic,Lean,Contest lean",25,7],
["Lean Mass","Lean mass","lb",[145,155,175,205,225],"Avg man,Fit,Strong natural,Linebacker,Guts / peak"],
["FFMI","FFMI","index",[19,21,23,25,27],"Avg man,Fit,Strong natural,Natural ceiling,Enhanced pro",19,2],
["Natural Waist","Natural waist","in",[37,34.5,33,31.5,30],"Avg man,Fit,Athletic,Lean,Wasp waist"],
["Navel Waist","Waist at navel","in",[39,36,34,32.5,31],"Avg man,Fit,Athletic,Lean,Contest lean",37.03,4.4],
["Neck","Neck","in",[15.5,16.3,17.5,19,20],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",15.66,1.01],
["Mid-Chest","Chest (nipple line)","in",[41.5,43,45,48,51],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",41.68,3.44],
["Sub-Pec Relaxed","Sub-pec / rib cage","in",[36.5,37.5,39.5,42,44],"Avg man,Fit,Strong natural,Linebacker,Guts / peak"],
["Breathing Range","Breathing range","in",[2,2.5,3,4,5],"Avg man,Good,Athletic,Swimmer,Elite"],
["Lat-Spread Chest","Lat-spread chest","in",[43,45.5,48,51,54],"Avg man,Fit,Strong natural,Linebacker,Guts / peak"],
["Bidelt Circ","Shoulder circumference","in",[46.4,48.5,51,54,57],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",46.4,2.5],
["Bidelt Width","Shoulder width","in",[20.1,20.8,21.5,22.5,23.5],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",20.1,1.28],
["Bicep Flexed","Bicep flexed","in",[14.1,15,16.5,17.5,20],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",14.1,1.36],
["Bicep Relaxed","Bicep relaxed","in",[13.1,13.8,15.2,16.2,18.5],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",13.1,1.3],
["Forearm Flexed","Forearm flexed","in",[12.2,12.8,13.8,14.5,15.5],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",12.21,.87],
["Forearm Relaxed","Forearm relaxed","in",[11.6,12.1,13,13.8,14.8],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",11.6,.85],
["Hips","Hips / glutes","in",[40,41,42,44,46],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",40.14,3.02],
["Thigh","Upper thigh","in",[24.6,25.5,26.5,28,30],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",24.61,2.3],
["Calf","Calf","in",[15.4,16,16.8,17.5,18.5],"Avg man,Fit,Strong natural,Linebacker,Guts / peak",15.44,1.17],
["Chest:Waist","Chest : waist","ratio",[1.15,1.25,1.33,1.4,1.48],"Avg man,Fit,Athletic,Elite,Classic bodybuilder"],
["Shoulder:Waist","Shoulder : waist","ratio",[1.35,1.45,1.55,1.62,1.7],"Avg man,Fit,Athletic,Golden ratio,Classic bodybuilder"],
["Power Trio Spread","Neck / arm / calf spread","in",[3,2,1.5,1,.5],"Unbalanced,Fair,Good,Balanced,Classic"],
["Grip","Grip strength","lb",[105,120,135,150,170],"Avg man,Fit,Strong,Very strong,Elite",112,19],
["Pinch Hold","Plate pinch hold","s",[20,30,45,60,90],"Avg man,Fit,Strong,Very strong,Elite"]
].map(a=>({Key:a[0],Metric:a[1],Unit:a[2],T1:a[3][0],T2:a[3][1],T3:a[3][2],T4:a[3][3],T5:a[3][4],"Tier Names":a[4],"Pop Mean":a[5],"Pop SD":a[6]})),
bm:[
["Average man",1,"Typical 6'2\" American man, scaled from US Army survey averages.",200,25,15.9,42.5,47.5,36,14.3,12.3,41,25,15.7],
["Pro soccer player",2,"Lean endurance athlete: small upper body, strong legs, tiny waist.",178,10,15.3,39.5,46,30.5,13.5,11.7,38.5,23.5,15.4],
["Elite sprinter",3,"Power athlete: dense shoulders and arms, very lean, big glutes.",192,7,16,42,49.5,30.5,15.5,12.6,40.5,25.5,15.6],
["Heavyweight boxer",4,"Big frame, thick neck and back, functional but not shredded.",235,16,18,46,52,35,16,13.5,42.5,26.5,16.5],
["NFL linebacker",5,"~6'2\" 240 lb: armored yoke, thick neck, powerful hips and thighs.",240,14,18.8,47,54,34.5,17,13.8,44,27.5,17],
["Silver Era bodybuilder",6,"Steve Reeves-style classic: balanced neck/arm/calf, wide shoulders, tiny waist.",222,8,18.75,51,57,30,18.75,15,40,26.5,18.75],
["Modern classic physique",7,"Today's Classic Physique pro at 6'2\", off-season fullness.",235,9,18,51,57,31,19.5,15,41,28,18],
["Guts / peak",8,"The end goal: mass-monster armor plating that still moves like an athlete.",265,12,20,54,60,34,21,16.5,46,31,19.5]
].map(a=>({Build:a[0],Order:a[1],Blurb:a[2],Weight:a[3],"Body Fat":a[4],Neck:a[5],Chest:a[6],Shoulders:a[7],Waist:a[8],Bicep:a[9],Forearm:a[10],Hips:a[11],Thigh:a[12],Calf:a[13]})),
nu:[]
};

/* Measurements: Scorecard key → label, group, how to read it from a check-in */
const DEF=[
["Weight","Body comp",r=>r.w],["Body Fat (Best)","Body comp",r=>r.bfB],["Body Fat (Scan)","Body comp",r=>r.scanBf],["Body Fat (Calipers)","Body comp",r=>r.bfC],["Body Fat (RFM)","Body comp",r=>r.bfR],["Body Fat (Navy)","Body comp",r=>r.bfN],["Skinfold Total","Body comp",r=>r.sfT],["Lean Mass","Body comp",r=>r.lean],["FFMI","Body comp",r=>r.ffmi],
["Neck","Shoulders & neck",r=>r.neck],["Bidelt Circ","Shoulders & neck",r=>r.bdc],["Bidelt Width","Shoulders & neck",r=>r.bdw],
["Mid-Chest","Torso",r=>r.mid],["Sub-Pec Relaxed","Torso",r=>r.subR],["Breathing Range","Torso",r=>r.breath],["Lat-Spread Chest","Torso",r=>r.lat],["Natural Waist","Torso",r=>r.nat],["Navel Waist","Torso",r=>r.nav],
["Bicep Flexed","Arms",r=>r.biF],["Bicep Relaxed","Arms",r=>r.biR],["Forearm Flexed","Arms",r=>r.faF],["Forearm Relaxed","Arms",r=>r.faR],
["Hips","Legs",r=>r.hips],["Thigh","Legs",r=>r.thigh],["Calf","Legs",r=>r.calf],
["Chest:Waist","Proportions",r=>r.cw],["Shoulder:Waist","Proportions",r=>r.sw],["Power Trio Spread","Proportions",r=>r.trio],
["Thigh:Waist","Proportions",r=>r.tw],["Max Asymmetry","Proportions",r=>r.asym],
["Grip","Grip & tendons",r=>r.grip],["Pinch Hold","Grip & tendons",r=>r.pinch],["Dead Hang","Grip & tendons",r=>r.hang]
];
let HEIGHT_IN=70,HEIGHT_M=HEIGHT_IN*.0254; // set from the server profile (PROFILE_HEIGHT_IN)
/* Fallback Scorecard rows for metrics added after the Dec 14 snapshot (Notion's rows win when present). */
const DEFAULT_SC={
  "Thigh:Waist":{Metric:"Thigh : waist",Unit:"ratio",T1:.67,T2:.72,T3:.77,T4:.83,T5:.9,"Tier Names":"Avg man,Fit,Athletic,Classic,Silver Era"},
  "Max Asymmetry":{Metric:"Max L/R asymmetry",Unit:"%",T1:6,T2:4,T3:3,T4:2,T5:1,"Tier Names":"Uneven,Fair,Good,Balanced,Symmetric"},
  "Skinfold Total":{Metric:"Skinfold total (mm)",Unit:"mm"},
  "Dead Hang":{Metric:"Dead hang",Unit:"s",T1:45,T2:60,T3:90,T4:120,T5:180,"Tier Names":"Avg man,Fit,Strong,Very strong,Elite"}};
/* ---------- Measurement cadence ----------
   How often each raw measurement is due; the Scorecard's Cadence column overrides these.
   Derived stats (body-fat formulas, lean mass, FFMI, ratios) follow their inputs, so they have none. */
const CAD_DAYS={Daily:1,Biweekly:14,Monthly:28,Quarterly:91,Yearly:365};
const CAD_ORDER=["Daily","Biweekly","Monthly","Quarterly","Yearly"];
const CAD_DEF={"Weight":"Daily","Natural Waist":"Biweekly","Navel Waist":"Biweekly","Neck":"Biweekly","Mid-Chest":"Monthly","Lat-Spread Chest":"Monthly","Bidelt Circ":"Monthly","Bidelt Width":"Monthly",
  "Bicep Flexed":"Monthly","Bicep Relaxed":"Monthly","Forearm Flexed":"Monthly","Forearm Relaxed":"Monthly","Hips":"Monthly","Thigh":"Monthly","Calf":"Monthly","Body Fat (Calipers)":"Monthly",
  "Sub-Pec Relaxed":"Quarterly","Breathing Range":"Quarterly","Grip":"Quarterly","Pinch Hold":"Quarterly","Dead Hang":"Quarterly"};
const DERIVED=new Set(["Body Fat (Best)","Body Fat (Scan)","Skinfold Total","Body Fat (RFM)","Body Fat (Navy)","Lean Mass","FFMI","Chest:Waist","Shoulder:Waist","Power Trio Spread","Thigh:Waist","Max Asymmetry"]);
/* Frame constants: skeletal, barely change. Logged in Body Log, not scored on the tier ladder. */
const FRAME=[["Wrist","Wrist","wrist","Yearly"],["Ankle","Ankle","ankle","Yearly"],["Biacromial Width","Biacromial (bone) width","biac","Yearly"],["Arm Span","Arm span","span","Once"]];
/* ---------- Attraction lens ----------
   A second ladder on the traits that rating studies link to how attractive women find a man's body.
   Thresholds are estimates for a 6'2" man; edit them in the Scorecard (Invisible Line / Attractive At / Head-Turner At). */
const APPEAL_DEF={"Body Fat (Best)":[15,12,10],"Body Fat (Calipers)":[15,12,10],"Body Fat (RFM)":[15,12,10],"Body Fat (Navy)":[15,12,10],"FFMI":[20.5,22,23.5],"Shoulder:Waist":[1.45,1.55,1.62],"Chest:Waist":[1.22,1.3,1.38],"Bicep Flexed":[15,16,17]};
const APPEAL_NAMES=["Invisible","Noticed","Attractive","Head-turner"];
const APPEAL_WHY={"Body Fat":"Leaner is rated more attractive down to roughly 10%; going leaner than ~8% isn't rated higher.",
  "FFMI":"Women in rating studies prefer a clearly muscular body over an average one, but ratings level off before bodybuilder size.",
  "Shoulder:Waist":"The V-taper. Upper-body width relative to the waist is one of the strongest predictors of male body attractiveness.",
  "Chest:Waist":"Waist-to-chest ratio was the single strongest predictor in classic rating studies (smaller waist relative to chest = more attractive).",
  "Bicep Flexed":"Arms are the most visible muscle in everyday clothes, and cues of upper-body strength drive most of the rating."};
const ACOL="#ff4fa3";
/* Calipers reuse the body-fat tiers from the Scorecard; tape labels say what they really measure. */
const SC_ALIAS={"Body Fat (Best)":"Body Fat (RFM)","Body Fat (Scan)":"Body Fat (RFM)","Body Fat (Calipers)":"Body Fat (RFM)"};
const LABELS={"Body Fat (Best)":"Body fat % — best estimate (scan, else calipers 60% + Navy 40%)","Body Fat (Scan)":"Body fat % — body scan (InBody / DEXA)","Body Fat (Calipers)":"Body fat % — calipers","Body Fat (RFM)":"Body fat % — RFM (tape; reads high on lean, tall men)","Body Fat (Navy)":"Body fat % — Navy (tape; reads low with a thick neck)"};
const GROUPS=["All","Body comp","Shoulders & neck","Torso","Arms","Legs","Proportions","Grip & tendons"];
const BMAP=[["Weight","Weight","Weight"],["Body Fat","Body Fat (RFM)","Body fat"],["Neck","Neck","Neck"],["Chest","Mid-Chest","Chest"],["Shoulders","Bidelt Circ","Shoulders"],["Waist","Natural Waist","Waist"],["Bicep","Bicep Flexed","Bicep"],["Forearm","Forearm Flexed","Forearm"],["Hips","Hips","Hips"],["Thigh","Thigh","Thigh"],["Calf","Calf","Calf"]];
const LOWER=new Set(["Body Fat","Waist"]);
const STOPS=[[0,"#2b1d55"],[1,"#3f63f2"],[2,"#33c6e0"],[3,"#8ff26a"],[4,"#f5c542"],[5,"#f26b2a"],[6,"#9e1b14"]];

const S={raw:{log:SNAP.log,sc:SNAP.sc,bm:SNAP.bm,nu:SNAP.nu,li:[]},lift:null,lmode:"e1",lbw:false,live:{},metric:true,sel:"Bicep Flexed",grp:"All",sort:"weak",q:"",build:null,M:[],rows:[],builds:[],nut:[]};
try{const g=localStorage.getItem("pcc-sel");if(g)S.sel=g}catch(e){}
let useCm=false;try{useCm=localStorage.getItem("pcc-units")==="cm"}catch(e){}

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{if(v===null||v===undefined||v==="")return null;if(typeof v==="string"&&v.startsWith("formulaResult"))return null;const n=Number(v);return Number.isFinite(n)?n:null};
const avg=(a,b)=>a==null&&b==null?null:a==null?b:b==null?a:(a+b)/2;
const r2=x=>Math.round(x*100)/100;
const hexToRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function lvColor(L){if(L==null)return"#33445a";const x=Math.max(0,Math.min(6,L));for(let i=0;i<STOPS.length-1;i++){const[a,c1]=STOPS[i],[b,c2]=STOPS[i+1];if(x<=b){const t=(x-a)/(b-a),p=hexToRgb(c1),q=hexToRgb(c2);return"rgb("+p.map((v,j)=>Math.round(v+(q[j]-v)*t)).join(",")+")"}}return STOPS[6][1]}
function txtCol(L){return L==null?"#8aa3bf":L<1?"#a99bff":L<2?"#7d9bff":lvColor(L)}
const ord=n=>{n=Math.round(n);const s=["th","st","nd","rd"],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
function localISO(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function parseDay(s){if(!s)return null;const[y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d)}
const fmtDate=d=>d?d.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}):"—";

/* ---------- Body fat ----------
   Calipers (Jackson-Pollock, Siri equation) are the most reliable at-home method for lean, muscular men.
   7-site if all 7 are logged, otherwise 3-site (chest, abdomen, thigh). */
let AGE=30; // from PROFILE_AGE; used by the caliper formula (effect is ~0.1 %-pt per 2 years)
const SF_SITES=["Chest","Abdomen","Thigh","Triceps","Subscapular","Suprailiac","Midaxillary"];
function calipers(sf){if(!sf)return null;const v=k=>sf[k];
  let bd=null;
  if(SF_SITES.every(k=>v(k)!=null)){const S7=SF_SITES.reduce((a,k)=>a+v(k),0);bd=1.112-0.00043499*S7+0.00000055*S7*S7-0.00028826*AGE}
  else if(["Chest","Abdomen","Thigh"].every(k=>v(k)!=null)){const S3=v("Chest")+v("Abdomen")+v("Thigh");bd=1.10938-0.0008267*S3+0.0000016*S3*S3-0.0002574*AGE}
  return bd?r2(495/bd-450):null}
/* Inverse: the skinfold total (mm) that gives a body-fat %, for the 7- or 3-site formula at your age. */
function sfAt(bf,n){const bd=495/(bf+450);const[a,b,c0]=n===7?[.00000055,-.00043499,1.112-.00028826*AGE]:[.0000016,-.0008267,1.10938-.0002574*AGE];
  const c=c0-bd,D=b*b-4*a*c;return D<0?null:r2((-b-Math.sqrt(D))/(2*a))}
/* Which body-fat number drives lean mass, FFMI, builds and the overall level:
   calipers once you've logged them, otherwise the Navy tape formula. RFM stays visible but can't read
   below ~15% for a 6'2" frame unless the waist is under ~30", so it isn't used as the primary. */
/* Best estimate: calipers and Navy blended 60/40 when a check-in has both, otherwise whichever one it has.
   RFM is only used when no check-in has calipers or Navy, because it can't read lean, tall men.
   BF_ERR is the likely error (± percentage points) shown as a range: two independent methods narrow it. */
let BF_METHOD="B";
const BF_KEY={B:"Body Fat (Best)",R:"Body Fat (RFM)"};
const BF_SRC={E:"rough estimate",S:"body scan",CN:"calipers + Navy",C:"calipers",N:"Navy tape",R:"RFM tape"};
const BF_ERR={E:5,S:3.5,CN:2.5,C:3.5,N:4,R:5};
let SF_N=7; // skinfold total uses 7 sites if the latest caliper check-in has all 7, otherwise chest + abdomen + thigh
function check(raw){
  const g=k=>num(raw[k]);
  const r={date:parseDay(raw["date:Date:start"]||raw.Date),type:raw.Type||"",notes:raw.Notes||"",
    w:g("Weight (lb)"),nat:g("Natural Waist"),nav:g("Navel Waist"),neck:g("Neck"),subR:g("Sub-Pec Relaxed"),subE:g("Sub-Pec Exhale"),subI:g("Sub-Pec Inhale"),
    mid:g("Mid-Chest"),lat:g("Lat-Spread Chest"),bdc:g("Bidelt Circ"),bdw:g("Bidelt Width"),hips:g("Hips"),pinch:g("Pinch Hold (s)"),
    biFL:g("Bicep Flexed L"),biFR:g("Bicep Flexed R"),biRL:g("Bicep Relaxed L"),biRR:g("Bicep Relaxed R"),faFL:g("Forearm Flexed L"),faFR:g("Forearm Flexed R"),
    faRL:g("Forearm Relaxed L"),faRR:g("Forearm Relaxed R"),thL:g("Thigh L"),thR:g("Thigh R"),caL:g("Calf L"),caR:g("Calf R"),gL:g("Grip L (lb)"),gR:g("Grip R (lb)"),
    wrist:g("Wrist"),ankle:g("Ankle"),biac:g("Biacromial Width"),span:g("Arm Span"),hang:g("Dead Hang (s)"),reminder:String(raw.Reminder||"").trim(),
    scanType:String(raw["Scan Type"]||"").trim(),scanBf:g("Scan Body Fat %"),scanLean:g("Scan Lean Mass (lb)"),scanSmm:g("Scan Muscle Mass (lb)"),scanVfa:g("Scan Visceral Fat"),scanBmr:g("Scan BMR (kcal)"),scanPa:g("Scan Phase Angle"),scanEcw:g("Scan ECW/TBW"),bfEst:g("Body Fat Estimate %"),
    sf:Object.fromEntries(SF_SITES.map(k=>[k,g("SF "+k+" (mm)")]))};
  r.logged=r.w!=null||r.neck!=null||r.nat!=null||r.mid!=null||r.scanBf!=null;
  return r;
}
/* Derived stats. Runs after the check-in weight may have been replaced by the Daily Log 7-day average. */
function derive(r){
  r.biF=avg(r.biFL,r.biFR);r.biR=avg(r.biRL,r.biRR);r.faF=avg(r.faFL,r.faFR);r.faR=avg(r.faRL,r.faRR);r.thigh=avg(r.thL,r.thR);r.calf=avg(r.caL,r.caR);r.grip=avg(r.gL,r.gR);
  r.bfR=r.nav?r2(64-20*HEIGHT_IN/r.nav):null;
  r.bfN=r.nav&&r.neck&&r.nav>r.neck?r2(86.010*Math.log10(r.nav-r.neck)-70.041*Math.log10(HEIGHT_IN)+36.76):null;
  r.bfC=calipers(r.sf);
  /* A lab scan on the same day wins: it measures directly, where calipers and tape estimate. */
  r.bfSrc=r.scanBf!=null?"S":r.bfC!=null&&r.bfN!=null?"CN":r.bfC!=null?"C":r.bfN!=null?"N":r.bfEst!=null?"E":BF_METHOD==="R"&&r.bfR!=null?"R":null;
  r.bfB=r.bfSrc==="S"?r.scanBf:r.bfSrc==="CN"?r2(.6*r.bfC+.4*r.bfN):r.bfSrc==="C"?r.bfC:r.bfSrc==="N"?r.bfN:r.bfSrc==="E"?r.bfEst:r.bfSrc==="R"?r.bfR:null;
  r.bfErr=r.bfSrc==="S"&&/dexa/i.test(r.scanType)?2:r.bfSrc?BF_ERR[r.bfSrc]:null;
  r.bf=r.bfB;
  const sites=SF_SITES.slice(0,SF_N);r.sfT=sites.every(k=>r.sf[k]!=null)?r2(sites.reduce((a,k)=>a+r.sf[k],0)):null;
  r.lean=r.w!=null&&r.bf!=null?r2(r.w*(1-r.bf/100)):null;
  r.ffmi=r.lean!=null?r2(r.lean*.4536/HEIGHT_M**2+6.1*(1.8-HEIGHT_M)):null;
  r.cw=r.mid&&r.nat?r2(r.mid/r.nat):null;r.sw=r.bdc&&r.nat?r2(r.bdc/r.nat):null;
  r.breath=r.subI!=null&&r.subE!=null?r2(r.subI-r.subE):null;
  r.trio=r.neck!=null&&r.biF!=null&&r.calf!=null?r2(Math.max(r.neck,r.biF,r.calf)-Math.min(r.neck,r.biF,r.calf)):null;
  r.tw=r.thigh&&r.nat?r2(r.thigh/r.nat):null;
  /* Largest left/right difference across paired limbs, as % of that limb's average. Needs both sides logged. */
  const pairs=[["Bicep flexed",r.biFL,r.biFR],["Bicep relaxed",r.biRL,r.biRR],["Forearm flexed",r.faFL,r.faFR],["Forearm relaxed",r.faRL,r.faRR],["Thigh",r.thL,r.thR],["Calf",r.caL,r.caR]]
    .filter(p=>p[1]!=null&&p[2]!=null).map(([n,l,rr])=>({n,d:r2(Math.abs(l-rr)/((l+rr)/2)*100),big:l>rr?"left":"right"}));
  const worst=pairs.sort((a,b)=>b.d-a.d)[0];r.asym=worst?worst.d:null;r.asymPart=worst&&worst.d>0?worst.n+" ("+worst.big+" bigger)":worst?worst.n:"";
  return r;
}
function level(x,T){if(x==null||T.some(t=>t==null))return null;const[a,b,c,d,e]=T,s=e>a?1:-1;let L;
  if(x*s<a*s)L=Math.max(0,1-(a-x)/(b-a));else if(x*s<b*s)L=1+(x-a)/(b-a);else if(x*s<c*s)L=2+(x-b)/(c-b);else if(x*s<d*s)L=3+(x-c)/(d-c);else if(x*s<e*s)L=4+(x-d)/(e-d);else L=Math.min(6,5+(x-e)/(e-d));return r2(L)}
function pct(x,m,sd,lower){if(x==null||m==null||!sd)return null;const z=(x-m)/sd*(lower?-1:1);return Math.round(1000/(1+Math.exp(-(1.5976*z+.070566*z**3))))/10}

function build(){
  S.nut=S.raw.nu.map(n=>({d:parseDay(n["date:Date:start"]||n.Date),cal:num(n.Calories),w:num(n["Weight (lb)"]),p:num(n["Protein (g)"]),c:num(n["Carbs (g)"]),f:num(n["Fat (g)"])})).filter(n=>n.d).sort((a,b)=>a.d-b.d);
  /* Bodyweight = 7-day average of Daily Log weigh-ins (needs 3+ in the week); falls back to the check-in scale reading. */
  const dw=S.nut.filter(n=>n.w!=null);
  const avg7=d=>{const a=dw.filter(n=>n.d<=d&&n.d>d-7*864e5);return a.length>=3?r2(a.reduce((x,n)=>x+n.w,0)/a.length):null};
  const rows=S.raw.log.map(check).filter(r=>r.date).sort((a,b)=>a.date-b.date);
  BF_METHOD=rows.some(r=>r.scanBf!=null||r.bfEst!=null||calipers(r.sf)!=null||(r.nav&&r.neck&&r.nav>r.neck))?"B":"R";
  const lastSf=[...rows].reverse().find(r=>["Chest","Abdomen","Thigh"].every(k=>r.sf[k]!=null));
  SF_N=lastSf&&SF_SITES.every(k=>lastSf.sf[k]!=null)?7:3;
  LABELS["Skinfold Total"]="Skinfold total ("+(SF_N===7?"7 sites":"chest + abdomen + thigh")+", mm) — lower is leaner";
  BMAP[1][1]=BF_KEY[BF_METHOD];
  rows.forEach(r=>{if(r.logged){const a=avg7(r.date);if(a!=null)r.w=a}derive(r)});
  S.rows=rows;S.cyc=cycles();
  const dailyW=dw.map(n=>({d:n.d,v:avg7(n.d)})).filter(p=>p.v!=null);
  const scBy={};S.raw.sc.forEach(s=>{if(s.Key)scBy[s.Key]=s});
  /* Skinfold total gets the body-fat tiers converted to mm (same caliper formula, run backwards). */
  {const bs=Object.assign({},scBy["Body Fat (RFM)"]||{});let bT=["T1","T2","T3","T4","T5"].map(t=>num(bs[t]));if(bT.some(x=>x==null))bT=[25,18,14,11,7];
   const sT=bT.map(b=>sfAt(b,SF_N));const d={Metric:"Skinfold total (mm)",Unit:"mm","Tier Names":bs["Tier Names"]||"Avg man,Fit,Athletic,Lean,Contest lean"};
   if(sT.every(x=>x!=null))sT.forEach((x,j)=>d["T"+(j+1)]=x);DEFAULT_SC["Skinfold Total"]=d}
  S.M=DEF.map(([k,grp,get])=>{
    const s=Object.assign({},DEFAULT_SC[k]||{},k==="Skinfold Total"?{}:scBy[k]||scBy[SC_ALIAS[k]]||{},LABELS[k]?{Metric:LABELS[k]}:{});const T=["T1","T2","T3","T4","T5"].map(t=>num(s[t]));
    const names=String(s["Tier Names"]||"T1,T2,T3,T4,T5").split(",").map(x=>x.trim());
    const series=k==="Weight"&&dailyW.length>=3?rows.filter(r=>r.w!=null&&r.date<dailyW[0].d).map(r=>({d:r.date,v:r.w})).concat(dailyW):rows.map(r=>({d:r.date,v:get(r)})).filter(p=>p.v!=null);
    const now=series.length?series[series.length-1].v:null,start=series.length?series[0].v:null;
    const lower=T[4]!=null&&T[0]!=null&&T[4]<T[0];
    const L=level(now,T);
    return{k,grp,aux:(/^Body Fat/.test(k)&&k!==BF_KEY[BF_METHOD])||k==="Skinfold Total",label:s.Metric||k,unit:s.Unit||"in",T,names,series,now,start,change:series.length>1?r2(now-start):null,lower,L,
      pct:pct(now,num(s["Pop Mean"]),num(s["Pop SD"]),lower),popMean:num(s["Pop Mean"]),sd:num(s["Pop SD"]),
      cad:DERIVED.has(k)?null:(CAD_DAYS[s.Cadence]?s.Cadence:CAD_DEF[k]||null),
      A:(a=>a.every(x=>x!=null)?a:APPEAL_DEF[k]||null)(["Invisible Line","Attractive At","Head-Turner At"].map(c=>num(s[c])))};
  });
  /* Frame constants: latest reading of each. */
  S.frame={};FRAME.forEach(([k,,f])=>{const r=[...rows].reverse().find(x=>x[f]!=null);S.frame[f]=r?{v:r[f],d:r.date}:null});
  S.reminders=rows.filter(r=>r.reminder).map(r=>({d:r.date,t:r.reminder}));
  S.asymPart=(rows.filter(r=>r.asym!=null).pop()||{}).asymPart||"";
  S.builds=S.raw.bm.filter(b=>b.Build).map(b=>({name:b.Build,order:num(b.Order)??99,blurb:b.Blurb||"",v:Object.fromEntries(BMAP.map(([c])=>[c,num(b[c])]))})).sort((a,b)=>a.order-b.order);
}
const M=k=>S.M.find(m=>m.k===k);
/* How much men typically vary in a measurement (population SD), used to put gaps on one scale. */
const SD_ALIAS={"Natural Waist":"Navel Waist","Sub-Pec Relaxed":"Mid-Chest","Lat-Spread Chest":"Mid-Chest","Body Fat (Navy)":"Body Fat (RFM)","Body Fat (Calipers)":"Body Fat (RFM)","Body Fat (Best)":"Body Fat (RFM)","Body Fat (Scan)":"Body Fat (RFM)"};
function sdOf(k){const m=M(k);if(!m)return null;if(m.sd)return m.sd;const a=SD_ALIAS[k];if(a&&M(a)&&M(a).sd)return M(a).sd;return m.T[0]!=null&&m.T[4]!=null?Math.abs(m.T[4]-m.T[0])/4||null:null}
/* Overall level: average within each body region first, then across regions, so regions with many
   overlapping stats (e.g. 5 body-comp numbers that all come from weight + waist) don't dominate. */
function overall(list){const by={};list.forEach(m=>{if(m.L!=null&&!m.aux)(by[m.grp]=by[m.grp]||[]).push(m.L)});const gs=Object.values(by).map(a=>a.reduce((x,y)=>x+y,0)/a.length);return gs.length?{L:gs.reduce((x,y)=>x+y,0)/gs.length,groups:gs.length,by:Object.fromEntries(Object.entries(by).map(([g,a])=>[g,a.reduce((x,y)=>x+y,0)/a.length]))}:null}
/* ---------- Whole-physique score ----------
   One weighted score on the same 0–6 scale as each measurement. Muscle (FFMI) counts most because it sums up
   every lean pound you carry; leanness and the V-taper come next because they decide how that muscle shows.
   An area with nothing logged is left out and the remaining weights are scaled up to 100%. */
const PHYS=[["Muscle (FFMI)",25,()=>["FFMI"]],["Leanness",15,()=>[BF_KEY[BF_METHOD]]],["V-taper",12,()=>["Shoulder:Waist","Chest:Waist"]],
  ["Shoulders",10,()=>["Bidelt Circ","Bidelt Width"]],["Arms",10,()=>["Bicep Flexed","Bicep Relaxed","Forearm Flexed","Forearm Relaxed"]],
  ["Legs",10,()=>["Thigh","Calf","Thigh:Waist"]],["Chest & back",8,()=>["Mid-Chest","Lat-Spread Chest"]],["Neck",5,()=>["Neck"]],["Waist",5,()=>["Natural Waist","Navel Waist"]]];
const PHYS_NAMES=["Avg man","Fit","Strong natural","Linebacker","Guts / peak"];
function physique(getL){const parts=PHYS.map(([name,w,ks])=>{const keys=ks();const ls=keys.map(getL).filter(x=>x!=null);return{name,w,keys,L:ls.length?ls.reduce((a,b)=>a+b,0)/ls.length:null}});
  const on=parts.filter(p=>p.L!=null);if(!on.length)return null;const tw=on.reduce((a,p)=>a+p.w,0);
  return{L:r2(on.reduce((a,p)=>a+p.w*p.L,0)/tw),parts,n:on.length,tw}}
const physNow=()=>physique(k=>{const m=M(k);return m?m.L:null});
function physAt(d){const x=physique(k=>{const m=M(k);if(!m)return null;const p=asOf(m.series,d);return p?level(p.v,m.T):null});return x&&x.n>=5?x:null}
/* The whole-physique score as a pseudo-measurement, so the detail panel and its chart can show it. */
function physMetric(){const ph=physNow();const series=checkDates().map(d=>{const x=physAt(d);return x?{d,v:x.L}:null}).filter(Boolean);
  const now=ph?ph.L:null;if(series.length&&now!=null)series[series.length-1]={d:series[series.length-1].d,v:now};
  return{k:"__overall",grp:"Overall · weighted",label:"Whole physique",unit:"lvl",T:[1,2,3,4,5],names:PHYS_NAMES,series,now,start:series.length?series[0].v:null,
    change:series.length>1?r2(now-series[0].v):null,lower:false,L:now,A:null,pct:null,cad:null,ph}}
function physType(ph){const g=n=>(ph.parts.find(p=>p.name===n)||{}).L;const lean=g("Leanness"),mus=g("Muscle (FFMI)");if(lean==null||mus==null)return null;
  const isLean=lean>=3.5,big=mus>=3;
  return isLean&&!big?["Lean, light build","You're lean enough already. Muscle is what holds you back: eat in a surplus and train for size."]:
    isLean&&big?["Lean and muscular","Both muscle and leanness are strong. Keep building the weakest areas below."]:
    !isLean&&big?["Strong but covered","The muscle is there but fat hides some of it. A cut would show more of it."]:
    ["Early build","Build muscle first, keeping fat steady. Your score rises fastest from FFMI."]}
const curM=()=>S.sel==="__overall"?physMetric():M(S.sel)||S.M[0];
/* Least-squares slope, in value per day. */
function slopeDay(pts){if(pts.length<2)return null;const t0=pts[0].d.getTime();const xs=pts.map(p=>(p.d-t0)/864e5),ys=pts.map(p=>p.v);const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let nu=0,de=0;xs.forEach((x,i)=>{nu+=(x-mx)*(ys[i]-my);de+=(x-mx)**2});return de?nu/de:null}
function tierIdx(L){return L==null?-1:Math.min(5,Math.floor(L))}
function tierName(m){const i=tierIdx(m.L);if(i<0)return"Not logged";return i<1?"Below "+m.names[0]:m.names[i-1]}
function fmt(v,unit){if(v==null)return"—";v=r2(v);
  if(unit==="in")return useCm?(Math.round(v*2.54*10)/10)+" cm":v+" in";
  if(unit==="lb")return useCm?(Math.round(v*.4536*10)/10)+" kg":v+" lb";
  if(unit==="%")return v+"%";if(unit==="s")return v+" s";if(unit==="mm")return v+" mm";return String(v)}
function fmtD(v,unit){if(v==null)return"";const s=v>0?"+":"";if(unit==="in"&&useCm)return s+Math.round(v*2.54*10)/10+" cm";if(unit==="lb"&&useCm)return s+Math.round(v*.4536*10)/10+" kg";return s+r2(v)+(unit==="in"?" in":unit==="lb"?" lb":unit==="%"?" pts":unit==="s"?" s":unit==="mm"?" mm":"")}
function nextTier(m){const i=tierIdx(m.L);if(i<0||i>=5)return null;return{name:m.names[i],at:m.T[i],gap:r2(m.T[i]-m.now)}}
function slopeWk(m){const s=m.series.slice(-6);if(s.length<2)return null;const t0=s[0].d.getTime();const xs=s.map(p=>(p.d-t0)/6048e5),ys=s.map(p=>p.v);const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let nu=0,de=0;xs.forEach((x,i)=>{nu+=(x-mx)*(ys[i]-my);de+=(x-mx)**2});return de?nu/de:null}

/* Attraction ladder: 0 Invisible (below the line), 1 Noticed, 2 Attractive, 3 Head-turner. */
function appealIdx(m){if(!m||!m.A||m.now==null)return-1;const lo=m.A[2]<m.A[0];return m.A.filter(a=>lo?m.now<=a:m.now>=a).length}
function appealNext(m){const i=appealIdx(m);if(i<0||i>=3)return null;return{name:APPEAL_NAMES[i+1],at:m.A[i],gap:r2(m.A[i]-m.now)}}
const appealKey=k=>/^Body Fat/.test(k)?"Body Fat":k;
/* Pink ticks on the tier bar where the attraction thresholds fall (the invisible line is the tallest). */
function appealTicks(m){if(!m||!m.A)return"";return m.A.map((a,j)=>{const L=level(a,m.T);if(L==null)return"";return'<span class="atk'+(j===0?" line":"")+'" style="left:'+Math.max(0,Math.min(100,L/6*100))+'%" title="'+esc(APPEAL_NAMES[j+1]+" at "+fmt(a,m.unit))+'"></span>'}).join("")}
function barHTML(L,sm,m){const off=L==null;const pos=off?0:Math.max(0,Math.min(100,L/6*100));return'<div class="bar'+(sm?" sm":"")+(off?" off":"")+'">'+appealTicks(m)+(off?"":'<span class="mark" style="left:'+pos+'%"></span>')+"</div>"}

/* ---------- Body map ---------- */
const PARTS=[
 {k:"Neck",d:"M246 92 Q260 98 274 92 L278 118 Q260 126 242 118Z",lx:260,ly:105,side:"R",ty:70},
 {k:"Bidelt Circ",d:"M210 130 Q196 116 216 112 Q236 110 242 120 L236 150 Q214 152 206 146Z M310 130 Q324 116 304 112 Q284 110 278 120 L284 150 Q306 152 314 146Z",lx:214,ly:132,side:"L",ty:128},
 {k:"Mid-Chest",d:"M242 124 Q252 128 258 130 L258 176 Q238 180 226 168 L232 146Z M278 124 Q268 128 262 130 L262 176 Q282 180 294 168 L288 146Z",lx:290,ly:150,side:"R",ty:150},
 {k:"Sub-Pec Relaxed",d:"M228 172 Q260 188 292 172 L290 190 Q260 202 230 190Z",lx:290,ly:184,side:"R",ty:200},
 {k:"Lat-Spread Chest",d:"M224 162 L230 192 L236 238 L226 228 Q218 200 218 170Z M296 162 L290 192 L284 238 L294 228 Q302 200 302 170Z",lx:222,ly:200,side:"L",ty:250},
 {k:"Natural Waist",d:"M234 196 Q260 206 286 196 L284 262 Q260 270 236 262Z",lx:284,ly:230,side:"R",ty:250},
 {k:"Hips",d:"M236 266 Q260 274 284 266 L298 300 Q260 312 222 300Z",lx:296,ly:292,side:"R",ty:300},
 {k:"Bicep Flexed",d:"M204 150 Q196 150 194 160 L188 220 Q196 228 206 222 L214 168Z M316 150 Q324 150 326 160 L332 220 Q324 228 314 222 L306 168Z",lx:196,ly:186,side:"L",ty:190},
 {k:"Forearm Flexed",d:"M188 226 Q196 232 206 226 L200 292 Q190 296 184 290 L180 250Z M332 226 Q324 232 314 226 L320 292 Q330 296 336 290 L340 250Z",lx:188,ly:258,side:"L",ty:300},
 {k:"Thigh",d:"M224 304 Q240 312 258 308 L254 410 Q240 418 232 410 Q220 360 224 304Z M296 304 Q280 312 262 308 L266 410 Q280 418 288 410 Q300 360 296 304Z",lx:230,ly:360,side:"L",ty:370},
 {k:"Calf",d:"M232 424 Q244 430 254 424 L252 470 Q250 520 244 528 L238 528 Q228 480 232 424Z M288 424 Q276 430 266 424 L268 470 Q270 520 276 528 L282 528 Q292 480 288 424Z",lx:286,ly:470,side:"R",ty:460}
];
/* Each body-map region is colored by the average tier of all its size measurements, not just one of them. */
const REGION={"Neck":["Neck"],"Bidelt Circ":["Bidelt Circ","Bidelt Width"],"Mid-Chest":["Mid-Chest"],"Sub-Pec Relaxed":["Sub-Pec Relaxed"],"Lat-Spread Chest":["Lat-Spread Chest"],
  "Natural Waist":["Natural Waist","Navel Waist"],"Hips":["Hips"],"Bicep Flexed":["Bicep Flexed","Bicep Relaxed"],"Forearm Flexed":["Forearm Flexed","Forearm Relaxed"],"Thigh":["Thigh"],"Calf":["Calf"]};
const RNAME={"Bidelt Circ":"Shoulders","Mid-Chest":"Chest","Sub-Pec Relaxed":"Rib cage","Lat-Spread Chest":"Lats","Natural Waist":"Waist","Bicep Flexed":"Upper arm","Forearm Flexed":"Forearm","Thigh":"Thigh","Calf":"Calf","Hips":"Hips","Neck":"Neck"};
function region(k){const ms=(REGION[k]||[k]).map(M).filter(m=>m&&m.L!=null);const main=M(k);
  if(!ms.length)return{L:null,n:0,main,tier:main?tierName(main):""};
  const L=ms.reduce((a,m)=>a+m.L,0)/ms.length;const ref=main&&main.names?main:ms[0];
  return{L,n:ms.length,main,tier:tierName({L,names:ref.names})}}
function drawBody(){
  const sv=$("body");let h='<defs><radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#5fd4ff" stop-opacity=".22"/><stop offset="1" stop-color="#5fd4ff" stop-opacity="0"/></radialGradient></defs>';
  h+='<ellipse cx="260" cy="300" rx="190" ry="270" fill="url(#glow)"/>';
  const wsel=S.sel==="__overall";
  h+='<circle class="whole" cx="260" cy="300" r="250" fill="rgba(0,0,0,0)" stroke="'+(wsel?"rgba(95,212,255,.75)":"rgba(95,212,255,.12)")+'" stroke-width="'+(wsel?2:1)+'" stroke-dasharray="2 8"/><circle cx="260" cy="300" r="205" fill="none" stroke="rgba(95,212,255,'+(wsel?.3:.08)+')"/>';
  h+='<g fill="#0f1c30" stroke="rgba(95,212,255,.35)" stroke-width="1.2"><ellipse cx="260" cy="60" rx="24" ry="30"/><path d="M180 296 Q176 304 182 312 Q190 312 194 300Z M340 296 Q344 304 338 312 Q330 312 326 300Z"/><path d="M238 530 L254 530 L256 546 L232 546Z M282 530 L266 530 L264 546 L288 546Z"/><path d="M258 410 L258 424 M262 410 L262 424" stroke-opacity=".5"/></g>';
  h+='<circle cx="260" cy="160" r="7" fill="#dff8ff" opacity=".85"><animate attributeName="opacity" values=".85;.45;.85" dur="3s" repeatCount="indefinite"/></circle>';
  PARTS.forEach(p=>{const rg=region(p.k);const c=lvColor(rg.L);const sel=S.sel===p.k;
    h+='<path class="part'+(sel?" sel":"")+'" data-k="'+esc(p.k)+'" d="'+p.d+'" fill="'+c+'" fill-opacity="'+(rg.L!=null?.82:.25)+'" stroke="'+c+'" stroke-width="1.5" style="color:'+c+'" tabindex="0" role="button" aria-label="'+esc((RNAME[p.k]||p.k)+": "+(rg.L!=null?rg.tier:"not logged"))+'"></path>'});
  PARTS.forEach(p=>{const m=M(p.k);if(!m)return;const x=p.side==="L"?14:506,anchor=p.side==="L"?"start":"end",bx=p.side==="L"?150:370;
    h+='<path d="M'+p.lx+" "+p.ly+" L"+bx+" "+p.ty+" L"+(p.side==="L"?x+120:x-120)+" "+p.ty+'" fill="none" stroke="rgba(95,212,255,.35)" stroke-width="1" pointer-events="none"/><circle cx="'+p.lx+'" cy="'+p.ly+'" r="2.5" fill="#5fd4ff" pointer-events="none"/>';
    const rg=region(p.k);
    h+='<text x="'+x+'" y="'+(p.ty-6)+'" text-anchor="'+anchor+'">'+esc(RNAME[p.k]||m.label)+'</text><text class="lbl2" x="'+x+'" y="'+(p.ty+12)+'" text-anchor="'+anchor+'">'+esc(fmt(m.now,m.unit))+" · "+esc(rg.L!=null?rg.tier+(rg.n>1?" (avg of "+rg.n+")":""):"Not logged")+"</text>"});
  h+='<text class="lbl2" x="260" y="592" text-anchor="middle">'+esc(wsel?"Showing whole physique · tap a body part for one area":"Tap the space around the body for your whole-physique score")+"</text>";
  sv.innerHTML=h;
}

/* ---------- Level ring + KPIs ---------- */
function drawTop(){
  const ls=S.M.filter(m=>m.L!=null&&!m.aux);const ov=physNow();const L=ov?ov.L:null;
  const R=50,C=2*Math.PI*R,f=L==null?0:Math.min(1,L/6);const col=lvColor(L);
  $("ring").innerHTML='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="10"/><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+col+'" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+C*f+" "+C+'" transform="rotate(-90 60 60)" style="filter:drop-shadow(0 0 6px '+col+')"/><text x="60" y="66" text-anchor="middle" font-family="Chakra Petch" font-size="26" fill="#e6f1ff">'+(L==null?"—":L.toFixed(1))+'</text><text x="60" y="84" text-anchor="middle" font-size="11" fill="#8aa3bf">of 6</text>';
  const names=["Below avg","Avg man","Fit","Strong natural","Linebacker","Guts / peak"];
  $("lvlName").textContent=L==null?"No data yet":names[Math.min(5,Math.floor(L))]+" overall";
  $("lvlTxt").textContent=L==null?"Log a check-in to light up the board.":(()=>{const on=ov.parts.filter(p=>p.L!=null).sort((a,b)=>b.L-a.L);return"Weighted score across "+ov.n+" of "+PHYS.length+" areas ("+ls.length+" stats measured; muscle counts most). Strongest area: "+on[0].name+". Weakest: "+on[on.length-1].name+". Tap the space around the body map for the full breakdown."})();
  const lb=[...S.rows].reverse().find(r=>r.bfB!=null);
  const bfLab=lb?"Body fat ("+(lb.bfSrc==="S"&&lb.scanType?lb.scanType+" scan":BF_SRC[lb.bfSrc])+") · likely "+r2(Math.max(2,lb.bfB-lb.bfErr))+"–"+r2(lb.bfB+lb.bfErr)+"%":"Body fat";
  const k=[["Weight","Bodyweight"],[BF_KEY[BF_METHOD],bfLab],["FFMI","FFMI"]];
  $("kpis").innerHTML=k.map(([key,lab])=>{const m=M(key);const ch=m&&m.change!=null?fmtD(m.change,m.unit)+" since start":(m&&m.now==null&&key!=="Weight"?"needs navel waist + neck":"first reading");
    return'<div class="panel kpi"><div class="num" style="color:'+txtCol(m?m.L:null)+'">'+esc(m?fmt(m.now,m.unit):"—")+"</div><small>"+esc(lab)+" · "+esc(ch)+"</small></div>"}).join("");
  const today=parseDay(localISO(new Date()));const up=S.rows.find(r=>!r.logged&&r.date>=today)||S.rows.find(r=>!r.logged);
  if(up){const days=Math.round((up.date-today)/864e5);$("nextCi").textContent=fmtDate(up.date)+(days===0?" · today":days>0?" · in "+days+" days":" · overdue");$("nextWhat").textContent="Scheduled: "+(up.type||"check-in")+(up.type==="Monthly + Photos"?" (5 photos)":"")}
  else{$("nextCi").textContent="Schedule ended";$("nextWhat").textContent="Add rows in Body Log"}
  drawDue();
}
/* ---------- What's due, by cadence ---------- */
const SHORTL={"Weight":"weigh-in","Natural Waist":"natural waist","Navel Waist":"navel waist","Neck":"neck","Mid-Chest":"chest","Lat-Spread Chest":"lat spread","Bidelt Circ":"shoulder circ","Bidelt Width":"shoulder width",
  "Bicep Flexed":"bicep flexed","Bicep Relaxed":"bicep relaxed","Forearm Flexed":"forearm flexed","Forearm Relaxed":"forearm relaxed","Hips":"hips","Thigh":"thighs","Calf":"calves","Body Fat (Calipers)":"calipers",
  "Sub-Pec Relaxed":"sub-pec","Breathing Range":"sub-pec inhale/exhale","Grip":"grip","Pinch Hold":"plate pinch","Dead Hang":"dead hang","Wrist":"wrist","Ankle":"ankle","Biacromial Width":"biacromial width","Arm Span":"arm span"};
const BATCH={Daily:"Morning weigh-in",Biweekly:"Waists + neck",Monthly:"Full tape",Quarterly:"Rib cage, breathing, grip",Yearly:"Frame"};
function dueItems(){const today=parseDay(localISO(new Date()));const out=[];
  S.M.forEach(m=>{if(!m.cad)return;const p=m.series[m.series.length-1];out.push({k:m.k,cad:m.cad,last:p?p.d:null})});
  FRAME.forEach(([k,,f,cad])=>{const x=S.frame&&S.frame[f];out.push({k,cad,last:x?x.d:null})});
  out.forEach(it=>{const n=CAD_DAYS[it.cad];it.due=it.last&&n?new Date(it.last.getTime()+n*864e5):null;
    /* 2 days' grace so a biweekly item logged on a Monday is "due" on the Saturday before. */
    it.now=!!it.due&&it.due.getTime()-(n>1?2*864e5:0)<=today.getTime()});
  return out}
function cadInfo(k){const it=dueItems().find(x=>x.k===k);if(!it)return"";return it.cad+(it.cad==="Once"?"":it.last?(it.now?" · due now":" · next "+fmtDate(it.due).replace(/, \d{4}$/,"")):"")}
function drawDue(){const items=dueItems();let h="";
  (S.reminders||[]).forEach(r=>{h+='<div class="rem">⚑ '+esc(r.t)+' <span class="sub">('+esc(fmtDate(r.d))+" · clear the Reminder field in Body Log when done)</span></div>"});
  CAD_ORDER.forEach(c=>{const g=items.filter(x=>x.cad===c&&x.last);if(!g.length)return;const now=g.filter(x=>x.now);
    const names=now.map(x=>SHORTL[x.k]||x.k);const nxt=g.filter(x=>!x.now).sort((a,b)=>a.due-b.due)[0];
    h+='<div class="drow'+(now.length?" hot":"")+'"><span class="ctag">'+esc(c)+"</span><b>"+esc(BATCH[c])+'</b><span class="sub">'+
      (now.length?"due now · "+esc(names.length>5?names.length+" measurements":names.join(", ")):"next "+esc(nxt?fmtDate(nxt.due):"—"))+"</span></div>"});
  const never=items.filter(x=>!x.last);
  if(never.length)h+='<div class="sub" style="margin-top:6px">Not logged yet: '+esc(never.map(x=>SHORTL[x.k]||x.k).join(", "))+"</div>";
  $("due").innerHTML=h}

/* ---------- Detail panel ---------- */
/* ---------- Timeline charts: range buttons, drag to pan, pinch or Ctrl/⌘+scroll to zoom, crosshair ---------- */
const DAY=864e5;
const RANGES=[["1M",30],["3M",91],["6M",182],["1Y",365],["2Y",730],["All",0]];
const TLV={},TLB={},TLR={};
const TL_DEF="1Y"; // charts open on the past year; shorter histories show in full
function tlRange(id,key,times,redraw){TLR[id]=redraw;const dMin=Math.min(...times),dMax=Math.max(...times),today=Math.max(Date.now(),dMax);TLB[id]={dMin,today};
  const v=TLV[id]||(TLV[id]={r:TL_DEF});if(v.key!==key){v.key=key;v.t0=v.t1=null;if(!v.r)v.r=TL_DEF}
  if(v.t0!=null)return[v.t0,v.t1];
  const end=today+Math.max(2*DAY,Math.min(7*DAY,(today-dMin)*.02));
  if(v.r==="All"||(v.r==="1Y"&&end-dMin<365*DAY)){const span=Math.max(30*DAY,end-dMin);return[end-span*1.04,end]}
  return[end-RANGES.find(x=>x[0]===v.r)[1]*DAY,end]}
function tlClamp(id,t0,t1){const b=TLB[id];const lo=b.dMin-90*DAY,hi=b.today+30*DAY;const span=Math.min(Math.max(t1-t0,5*DAY),hi-lo);t0=Math.max(lo,Math.min(t0,hi-span));return[t0,t0+span]}
function tlSet(id,t0,t1){const v=TLV[id];if(!v)return;[v.t0,v.t1]=tlClamp(id,t0,t1);v.r=null;TLR[id]&&TLR[id]()}
function tlReset(id){const v=TLV[id];if(!v)return;v.t0=v.t1=null;v.r=TL_DEF;TLR[id]&&TLR[id]()}
function tlBar(id){return'<div class="tlbar" id="tl-'+id+'" data-id="'+id+'"><div class="seg tls" role="group" aria-label="Time range">'+RANGES.map(([r])=>'<button type="button" data-r="'+r+'" aria-pressed="false">'+r+"</button>").join("")+'</div><span class="tlspan"></span></div>'}
const durTxt=ms=>{const d=ms/DAY;return d<45?Math.round(d)+" days":d<700?Math.round(d/30.44)+" months":(d/365.25).toFixed(1)+" years"};
function tlUpdate(id,t0,t1,n){const el=$("tl-"+id);if(!el)return;const v=TLV[id]||{};el.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.r===v.r)));
  el.querySelector(".tlspan").textContent=t0==null?"":fmtDate(new Date(t0))+" – "+fmtDate(new Date(t1))+" · "+durTxt(t1-t0)+(n!=null?" · "+n+" point"+(n===1?"":"s")+" in view":"")}
function tlTicks(t0,t1,pw){const n=Math.max(2,Math.floor(pw/80)),span=t1-t0;const ST=[[1,0],[2,0],[7,0],[14,0],[1,1],[2,1],[3,1],[6,1],[12,1],[24,1]];
  const[k,m]=ST.find(([k,m])=>span/(k*(m?30.44:1)*DAY)<=n)||ST[ST.length-1];const out=[];const s=new Date(t0);
  if(!m){const d=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1);if(k>=7)while(d.getDay()!==1)d.setDate(d.getDate()+1);
    for(;d.getTime()<=t1;d.setDate(d.getDate()+k)){const ny=d.getMonth()===0&&d.getDate()<=k;out.push([d.getTime(),ny&&d.getDate()===1?String(d.getFullYear()):d.toLocaleDateString(undefined,{month:"short",day:"numeric"}),ny&&d.getDate()===1])}}
  else{const d=new Date(s.getFullYear(),s.getMonth()+1,1);while(d.getMonth()%Math.min(k,12)!==0)d.setMonth(d.getMonth()+1);if(k===24)while(d.getFullYear()%2)d.setFullYear(d.getFullYear()+1);
    for(;d.getTime()<=t1;d.setMonth(d.getMonth()+k)){const y=d.getMonth()===0;out.push([d.getTime(),y||k>=12?String(d.getFullYear()):d.toLocaleDateString(undefined,{month:"short"}),y])}}
  return out}
function tlAxis(t0,t1,X,g){const{pl,pr,pt,pb,W,H}=g;let h="";tlTicks(t0,t1,W-pl-pr).forEach(([t,lab,major])=>{const x=X(t);if(x<pl+8||x>W-pr-8)return;
    h+='<line x1="'+x+'" x2="'+x+'" y1="'+pt+'" y2="'+(H-pb)+'" stroke="rgba(95,212,255,'+(major?.2:.07)+')"/><text x="'+x+'" y="'+(H-6)+'" text-anchor="middle" font-size="11" fill="'+(major?"#c8d8ea":"#8aa3bf")+'"'+(major?' font-weight="600"':"")+">"+esc(lab)+"</text>"});
  const xn=X(Date.now());if(xn>=pl&&xn<=W-pr)h+='<line x1="'+xn+'" x2="'+xn+'" y1="'+pt+'" y2="'+(H-pb)+'" stroke="#ffc24a" stroke-opacity=".4" stroke-dasharray="2 3"/><text x="'+(xn-4)+'" y="'+(H-pb-5)+'" text-anchor="end" font-size="10" fill="#ffc24a" fill-opacity=".75">Today</text>';
  return h+'<clipPath id="cl-'+g.id+'"><rect x="'+pl+'" y="'+(pt-6)+'" width="'+(W-pl-pr)+'" height="'+(H-pt-pb+12)+'"/></clipPath>'}
function tlHover(sv,x){const old=sv.querySelector(".xh");if(old)old.remove();const g=sv._g,pts=sv._pts||[];if(x==null||!g||!pts.length||x<g.pl-10||x>g.W-g.pr+10)return;
  const p=pts.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);const w=Math.max(...p.lines.map(l=>l.length))*6.4+18,hh=p.lines.length*15+10;
  let bx=p.x+12;if(bx+w>g.W-4)bx=p.x-12-w;const by=Math.max(2,Math.min(g.H-g.pb-hh,p.y-hh/2));
  const el=document.createElementNS("http://www.w3.org/2000/svg","g");el.setAttribute("class","xh");
  el.innerHTML='<line x1="'+p.x+'" x2="'+p.x+'" y1="'+g.pt+'" y2="'+(g.H-g.pb)+'" stroke="#e6f1ff" stroke-opacity=".35"/><circle cx="'+p.x+'" cy="'+p.y+'" r="6.5" fill="none" stroke="#e6f1ff" stroke-width="1.5"/><rect x="'+bx+'" y="'+by+'" width="'+w+'" height="'+hh+'" rx="6" fill="#0b1628" stroke="rgba(95,212,255,.4)"/>'+p.lines.map((l,i)=>'<text x="'+(bx+9)+'" y="'+(by+19+i*15)+'" font-size="12" fill="'+(i?"#c8d8ea":"#e6f1ff")+'"'+(i?"":' font-weight="600"')+">"+esc(l)+"</text>").join("");
  sv.appendChild(el)}
function tlBind(sv,id){if(sv._tl)return;sv._tl=1;const P=new Map();let drag=null;
  const loc=e=>e.clientX-sv.getBoundingClientRect().left;
  sv.addEventListener("pointerdown",e=>{if(!sv._g||e.button>0)return;P.set(e.pointerId,loc(e));try{sv.setPointerCapture(e.pointerId)}catch(_){}
    const g=sv._g;if(P.size===1)drag={x:loc(e),t0:g.t0,t1:g.t1,moved:false};else{const xs=[...P.values()];drag={pinch:Math.abs(xs[0]-xs[1])||1,mid:(xs[0]+xs[1])/2,t0:g.t0,t1:g.t1}}});
  sv.addEventListener("pointermove",e=>{const x=loc(e);if(!P.has(e.pointerId)){tlHover(sv,x);return}P.set(e.pointerId,x);const g=sv._g,pw=g.W-g.pl-g.pr;
    if(drag&&drag.pinch&&P.size>=2){const xs=[...P.values()];const f=drag.pinch/(Math.abs(xs[0]-xs[1])||1);const tm=drag.t0+(drag.mid-g.pl)/pw*(drag.t1-drag.t0);tlSet(id,tm-(tm-drag.t0)*f,tm+(drag.t1-tm)*f)}
    else if(drag&&!drag.pinch){const dx=x-drag.x;if(Math.abs(dx)>3)drag.moved=true;if(drag.moved){const dt=-dx/pw*(drag.t1-drag.t0);tlSet(id,drag.t0+dt,drag.t1+dt)}else tlHover(sv,x)}
    sv.classList.toggle("dragging",!!(drag&&(drag.moved||drag.pinch)))});
  const up=e=>{if(drag&&!drag.moved&&!drag.pinch&&P.size===1)tlHover(sv,loc(e));P.delete(e.pointerId);if(!P.size){drag=null;sv.classList.remove("dragging")}else{const g=sv._g;drag={x:[...P.values()][0],t0:g.t0,t1:g.t1,moved:true}}};
  sv.addEventListener("pointerup",up);sv.addEventListener("pointercancel",up);sv.addEventListener("pointerleave",()=>{if(!P.size)tlHover(sv,null)});
  sv.addEventListener("wheel",e=>{const g=sv._g;if(!g)return;const pw=g.W-g.pl-g.pr;
    if(e.ctrlKey||e.metaKey){e.preventDefault();const f=Math.exp(Math.max(-1,Math.min(1,e.deltaY*.01)));const tm=g.t0+(loc(e)-g.pl)/pw*(g.t1-g.t0);tlSet(id,tm-(tm-g.t0)*f,tm+(g.t1-tm)*f)}
    else if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();const dt=e.deltaX/pw*(g.t1-g.t0);tlSet(id,g.t0+dt,g.t1+dt)}},{passive:false});
  sv.addEventListener("dblclick",()=>tlReset(id))}
document.addEventListener("click",e=>{const b=e.target.closest(".tlbar button[data-r]");if(!b)return;const id=b.closest(".tlbar").dataset.id;const v=TLV[id]||(TLV[id]={});v.r=b.dataset.r;v.t0=v.t1=null;TLR[id]&&TLR[id]()});
function tlFinish(sv,id,g,t0,t1,pts){g.id=id;g.t0=t0;g.t1=t1;sv._g=g;sv._pts=pts;tlBind(sv,id);tlUpdate(id,t0,t1,pts.length)}
const TLHINT="Drag to pan · pinch or Ctrl/⌘ + scroll to zoom · double-click to reset";

function drawDetail(){
  const m=curM();const i=tierIdx(m.L);const col=txtCol(m.L);const nt=nextTier(m);const sl=slopeWk(m);
  let proj="";if(nt&&sl){const good=(nt.gap>0&&sl>0)||(nt.gap<0&&sl<0);proj=good?"≈ "+Math.ceil(Math.abs(nt.gap/sl))+" weeks to "+nt.name+" at your current pace":"Trending away from "+nt.name}
  const boxes=[["Below avg",null]].concat(m.names.map((n,j)=>[n,m.T[j]]));
  $("detail").innerHTML='<div class="dhead"><div><span class="sub">'+esc(m.grp)+'</span><h3>'+esc(m.label)+'</h3></div><div style="text-align:right"><div class="dval" style="color:'+col+'">'+esc(fmt(m.now,m.unit))+'</div><span class="chip" style="color:'+col+'">'+esc(tierName(m))+(i>=0?" · "+i+"/5":"")+"</span></div></div>"+
   barHTML(m.L,false,m)+'<div class="boxes">'+boxes.map((b,j)=>'<div class="'+(j<=i?"on":"")+(j===i?" here":"")+'"><b>'+esc(b[0])+"</b>"+(b[1]==null?"":esc(fmt(b[1],m.unit)))+"</div>").join("")+"</div>"+
   (m.A?(()=>{const ai=appealIdx(m);return'<div class="aladder" aria-label="Attraction lens"><span class="alab">Attraction lens</span>'+APPEAL_NAMES.map((n,j)=>'<div class="'+(j<=ai?"on":"")+(j===ai?" here":"")+'"><b>'+esc(n)+"</b>"+(j?esc((m.A[2]<m.A[0]?"≤ ":"≥ ")+fmt(m.A[j-1],m.unit)):"below line")+"</div>").join("")+"</div>"})():"")+
   '<div class="dmeta">'+(m.pct!=null?"<span><b>"+esc(ord(m.pct))+"</b> percentile of US men</span>":"")+(nt?"<span>Next: <b>"+esc(nt.name)+"</b> "+esc(fmtD(nt.gap,m.unit))+"</span>":i===5?"<span><b>Peak tier reached</b></span>":"")+(m.change!=null?"<span>Since start <b>"+esc(fmtD(m.change,m.unit))+"</b></span>":"")+(proj?"<span>"+esc(proj)+"</span>":"")+(m.cad?"<span>Measure: <b>"+esc(cadInfo(m.k))+"</b></span>":"")+(appealNext(m)?'<span style="color:'+ACOL+'">Attraction: next <b>'+esc(appealNext(m).name)+"</b> "+esc(fmtD(appealNext(m).gap,m.unit))+"</span>":"")+"</div>"+
   (m.k==="__overall"?physHTML(m.ph):partHTML(m));
  /* The chart lives in its own full-width panel under the body map and the detail panel. */
  $("histp").innerHTML='<div class="hph"><div><span class="sub">History</span><h3>'+esc(m.label)+"</h3></div>"+tlBar("hist")+'</div><svg class="hist tl" id="hist" role="img" aria-label="History of '+esc(m.label)+' with tier bands"></svg><p class="tlhint">'+TLHINT+"</p>";
  drawHist(m);
}
/* Under a single measurement: the other measurements of the same body area, then its latest readings. */
function partHTML(m){let h="";const area=Object.values(REGION).find(a=>a.includes(m.k));const rel=(area||[]).filter(k=>k!==m.k).map(M).filter(Boolean);
  if(rel.length)h+='<div class="psec"><span class="alab">Same area</span>'+rel.map(r=>{const c=txtCol(r.L);return'<button type="button" class="prow prel" data-k="'+esc(r.k)+'"><div class="row"><span>'+esc(r.label)+'</span><span style="color:'+c+'">'+esc(fmt(r.now,r.unit)+" · "+tierName(r))+"</span></div>"+barHTML(r.L,true,r)+"</button>"}).join("")+"</div>";
  const pts=m.series.slice(-8).reverse();
  h+='<div class="psec"><span class="alab">Latest readings</span>'+(pts.length?'<table class="rtab"><tbody>'+pts.map((p,i)=>{const prev=pts[i+1];const d=prev?r2(p.v-prev.v):null;const L=level(p.v,m.T);
    return"<tr><td>"+esc(fmtDate(p.d))+"</td><td><b>"+esc(fmt(p.v,m.unit))+'</b></td><td class="sub">'+esc(d==null?"":fmtD(d,m.unit))+'</td><td style="color:'+txtCol(L)+'">'+esc(L==null?"":tierName({L,names:m.names}))+"</td></tr>"}).join("")+"</tbody></table>":'<p class="sub">No readings yet.</p>')+
    (m.series.length>8?'<p class="sub" style="margin:6px 0 0">Showing the latest 8 of '+m.series.length+". The chart below has them all.</p>":"")+"</div>";
  return h}
function physHTML(ph){if(!ph)return'<p class="sub">Log a check-in to get your whole-physique score.</p>';const ty=physType(ph);
  return(ty?'<div class="ptype"><b>'+esc(ty[0])+"</b> "+esc(ty[1])+"</div>":"")+'<div class="phys">'+ph.parts.map(p=>{const c=txtCol(p.L);
    return'<div class="prow'+(p.L==null?" off":"")+'"><div class="row"><span>'+esc(p.name)+' <small>'+Math.round(p.w/(p.L!=null?ph.tw:100)*100)+"%</small></span><span style=\"color:"+c+"\">"+esc(p.L==null?"not logged":tierName({L:p.L,names:PHYS_NAMES})+" · "+p.L.toFixed(1))+"</span></div>"+barHTML(p.L,true,null)+"</div>"}).join("")+
    "</div>"+(ph.n<PHYS.length?'<p class="sub" style="margin:4px 0 8px">Areas not logged yet are left out and the rest scaled up to 100%.</p>':'<div style="height:8px"></div>')}
function drawHist(m){
  const sv=$("hist");if(!sv)return;const W=sv.clientWidth||500,H=sv.clientHeight||200,pl=44,pr=10,pt=14,pb=24;
  const pts=m.series;
  if(!pts.length){sv.innerHTML='<text x="'+W/2+'" y="'+H/2+'" text-anchor="middle" fill="#8aa3bf" font-size="14">No readings yet. It appears after your first check-in with this measurement.</text>';sv._pts=[];tlUpdate("hist",null);return}
  const[t0,t1]=tlRange("hist",m.k,pts.map(p=>+p.d),()=>drawHist(curM()));
  const vis=pts.filter(p=>+p.d>=t0&&+p.d<=t1);const vals=(vis.length?vis:pts).map(p=>p.v);
  let lo=Math.min(...vals),hi=Math.max(...vals);const nt=nextTier(m);if(nt){lo=Math.min(lo,nt.at);hi=Math.max(hi,nt.at)}if(m.A){lo=Math.min(lo,m.A[0]);hi=Math.max(hi,m.A[0])}if(hi-lo<1e-9){lo-=1;hi+=1}const pad=(hi-lo)*.15;lo-=pad;hi+=pad;
  const g={pl,pr,pt,pb,W,H,id:"hist"};const X=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
  let h="";const edges=[-1e9].concat(m.lower?[...m.T].reverse():m.T).concat([1e9]);
  for(let j=0;j<6;j++){const a=Math.max(lo,Math.min(hi,edges[j])),b=Math.max(lo,Math.min(hi,edges[j+1]));if(b<=a)continue;const lv=m.lower?5-j:j;h+='<rect x="'+pl+'" y="'+Y(b)+'" width="'+(W-pl-pr)+'" height="'+(Y(a)-Y(b))+'" fill="'+lvColor(lv+.5)+'" opacity=".13"/>'}
  h+=cycBands(t0,t1,X,g);
  h+=tlAxis(t0,t1,X,g);
  m.T.forEach((t,j)=>{if(t==null||t<lo||t>hi)return;h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(t)+'" y2="'+Y(t)+'" stroke="'+lvColor(j+1)+'" stroke-opacity=".55" stroke-dasharray="3 4"/><text x="'+(W-pr)+'" y="'+(Y(t)-3)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+esc(m.names[j])+"</text>"});
  if(m.A)m.A.forEach((a,j)=>{if(a<lo||a>hi)return;h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(a)+'" y2="'+Y(a)+'" stroke="'+ACOL+'" stroke-opacity="'+(j?.45:.85)+'" stroke-width="'+(j?1:1.6)+'" stroke-dasharray="'+(j?"2 5":"8 4")+'"/><text x="'+(pl+4)+'" y="'+(Y(a)-3)+'" font-size="11" fill="'+ACOL+'">'+esc(j?APPEAL_NAMES[j+1]:"Invisible line")+"</text>"});
  [lo+pad,hi-pad].forEach(v=>{h+='<text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+esc(fmt(r2(v),m.unit).replace(/ (in|lb|cm|kg|s)$/,""))+"</text>"});
  h+='<g clip-path="url(#cl-hist)"><path d="'+pts.map((p,j)=>(j?"L":"M")+X(+p.d)+" "+Y(p.v)).join(" ")+'" fill="none" stroke="#5fd4ff" stroke-width="2.5" style="filter:drop-shadow(0 0 4px #5fd4ff)"/>';
  pts.forEach(p=>{h+='<circle cx="'+X(+p.d)+'" cy="'+Y(p.v)+'" r="4" fill="#04070d" stroke="#5fd4ff" stroke-width="2"/>'});h+="</g>";
  sv.innerHTML=h;
  tlFinish(sv,"hist",g,t0,t1,vis.map((p,i)=>{const prev=pts[pts.indexOf(p)-1];const L=level(p.v,m.T);return{x:X(+p.d),y:Y(p.v),lines:[fmtDate(p.d),fmt(p.v,m.unit)+(L!=null?" · "+(tierIdx(L)<1?"Below "+m.names[0]:m.names[tierIdx(L)-1]):""),...(prev?[fmtD(r2(p.v-prev.v),m.unit)+" vs "+fmtDate(prev.d)]:[])]}}));
}

/* ---------- Metric grid ---------- */
function spark(m){const s=m.series.slice(-12);if(s.length<2)return"";const vs=s.map(p=>p.v),lo=Math.min(...vs),hi=Math.max(...vs)||1;const d=s.map((p,j)=>(j?"L":"M")+(j/(s.length-1)*80+2)+" "+(20-(hi===lo?9:(p.v-lo)/(hi-lo)*16))).join(" ");return'<svg viewBox="0 0 84 22"><path d="'+d+'" fill="none" stroke="#5fd4ff" stroke-width="1.6"/></svg>'}
function drawGrid(){
  let list=S.M.filter(m=>(S.grp==="All"||m.grp===S.grp)&&(!S.q||m.label.toLowerCase().includes(S.q)));
  const key={weak:m=>m.L??99,strong:m=>-(m.L??-99),pct:m=>-(m.pct??-1),move:m=>-Math.abs(m.change??0),name:m=>m.label};
  list.sort((a,b)=>{const x=key[S.sort](a),y=key[S.sort](b);return typeof x==="string"?x.localeCompare(y):x-y});
  $("grid").innerHTML=list.length?list.map(m=>{const col=txtCol(m.L);const nt=nextTier(m);
    return'<button class="card'+(S.sel===m.k?" sel":"")+'" data-k="'+esc(m.k)+'"><div class="row"><span class="nm">'+esc(m.label)+'</span><span class="v" style="color:'+col+'">'+esc(fmt(m.now,m.unit))+"</span></div>"+barHTML(m.L,true,m)+'<div class="row"><span class="t" style="color:'+col+'">'+esc(tierName(m))+"</span>"+spark(m)+'</div><div class="ft"><span>'+esc(nt?"Next: "+nt.name+" "+fmtD(nt.gap,m.unit):m.L!=null&&tierIdx(m.L)>=5?"Peak tier":"Not logged yet")+"</span><span>"+esc([m.cad,m.pct!=null?ord(m.pct)+" pct":""].filter(Boolean).join(" · "))+"</span></div></button>"}).join(""):'<p class="empty">No measurements match.</p>';
}
function drawChips(){$("fchips").innerHTML=GROUPS.map(g=>'<button class="fchip" data-g="'+esc(g)+'" aria-pressed="'+(S.grp===g)+'">'+esc(g)+"</button>").join("")}

/* ---------- Builds ---------- */
function you(){const o={};BMAP.forEach(([c,k])=>{const m=M(k);o[c]=m?m.now:null});return o}
/* Per-stat gaps to a build, in population SDs. "short" > 0 means you haven't reached it yet
   (for waist and body fat, being smaller counts as reaching it). */
const closeF=z=>1/(1+(z/1.5)**2); // 0 SD short → 100%, 1 SD → 69%, 2 → 36%, 3 → 20%, 4 → 12%
function gaps(b){const y=you();const out=[];
  BMAP.forEach(([c,k,lab])=>{const t=b.v[c],v=y[c],sd=sdOf(k);if(t==null||v==null||!sd)return;
    const lower=LOWER.has(c);const short=lower?v-t:t-v;const z=short/sd;
    out.push({c,k,lab,v,t,gap:r2(t-v),z:r2(z),dz:Math.abs(v-t)/sd,reached:short<=0,score:short<=0?1:closeF(z)})});
  return out}
function match(b){const g=gaps(b);if(!g.length)return{p:null,n:0,dist:null,g,short:0};
  const p=Math.round(g.reduce((a,x)=>a+x.score,0)/g.length*100);
  const dist=Math.sqrt(g.reduce((a,x)=>a+x.dz**2,0)/g.length); // overall resemblance: RMS distance in SDs
  const sh=g.filter(x=>!x.reached);
  return{p,n:g.length,dist:r2(dist),g,short:sh.length,avgShort:sh.length?r2(sh.reduce((a,x)=>a+x.z,0)/sh.length):0}}
function drawBuilds(){
  if(!S.builds.length){$("blist").innerHTML='<p class="empty" style="padding:10px">No builds found in Notion.</p>';$("bnear").textContent="";return}
  if(!S.build||!S.builds.some(b=>b.name===S.build))S.build=(S.builds.find(b=>/linebacker/i.test(b.name))||S.builds[0]).name;
  const ms=S.builds.map(b=>[b,match(b)]);
  const near=ms.filter(([,m])=>m.dist!=null).sort((a,b)=>a[1].dist-b[1].dist)[0];
  $("bnear").innerHTML=near?"Right now your measurements most resemble <b style=\"color:var(--ink)\">"+esc(near[0].name)+"</b> (on average "+near[1].dist.toFixed(1)+" SD from it on each stat).":"";
  $("blist").innerHTML=ms.map(([b,mm])=>{const col=lvColor(mm.p==null?null:mm.p/100*6);
    const det=mm.n?(mm.short?mm.short+" of "+mm.n+" stats short, avg "+mm.avgShort+" SD to go":"All "+mm.n+" stats reached"):"";
    return'<button class="brow'+(S.build===b.name?" sel":"")+'" data-b="'+esc(b.name)+'"><span class="bn">'+esc(b.name)+'</span><span class="bp" style="color:'+col+'">'+(mm.p==null?"—":mm.p+"%")+'</span><span class="track"><span class="fill" style="display:block;width:'+(mm.p||0)+"%;background:"+col+'"></span></span><span class="bb">'+esc(b.blurb)+(det?" · "+esc(det):"")+"</span></button>"}).join("");
  drawRadar();drawGaps();
}
/* Radar on a standardized scale: each axis is "SDs from the average man", outward = bigger (smaller for waist). */
function drawRadar(){
  const sv=$("radar");const b=S.builds.find(x=>x.name===S.build);if(!b)return;$("rName").textContent=b.name;
  const W=sv.clientWidth||400,H=380,cx=W/2,cy=H/2-12,R=Math.min(W,H)/2-62;const y=you();
  const base=S.builds.find(x=>/average/i.test(x.name));
  const axes=BMAP.filter(([c,k])=>c!=="Body Fat"&&sdOf(k));
  const zOf=(src,c,k)=>{const v=src[c];const mu=base&&base.v[c]!=null?base.v[c]:(M(k)?M(k).popMean:null);if(v==null||mu==null)return null;const q=(v-mu)/sdOf(k);return LOWER.has(c)?-q:q};
  const zs=[];axes.forEach(([c,k])=>[b.v,y].forEach(src=>{const q=zOf(src,c,k);if(q!=null)zs.push(q)}));
  const lo=Math.min(-2,...zs)-.3,hi=Math.max(2,...zs)+.3;const f=q=>Math.max(0,Math.min(1,(q-lo)/(hi-lo)));
  const pt=(i,fr)=>{const a=-Math.PI/2+i/axes.length*2*Math.PI;return[cx+Math.cos(a)*R*fr,cy+Math.sin(a)*R*fr]};
  const ring=(fr,attrs)=>'<polygon points="'+axes.map((_,i)=>pt(i,fr).join(",")).join(" ")+'" fill="none" '+attrs+"/>";
  let h="";[.25,.5,.75,1].forEach(fr=>{h+=ring(fr,'stroke="rgba(95,212,255,.1)"')});
  h+=ring(f(0),'stroke="rgba(230,241,255,.45)" stroke-dasharray="4 4"');
  const[ax,ay]=pt(0,f(0));h+='<text x="'+(ax+6)+'" y="'+(ay-4)+'" font-size="11" fill="#8aa3bf">Avg man</text>';
  axes.forEach(([c,,lab],i)=>{const[x,yy]=pt(i,1);const[lx,ly]=pt(i,1.17);h+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+yy+'" stroke="rgba(95,212,255,.1)"/><text x="'+lx+'" y="'+(ly+4)+'" text-anchor="middle" font-size="12" fill="#8aa3bf">'+esc(lab+(LOWER.has(c)?" ↓":""))+"</text>"});
  const poly=(src,col,fill)=>{const ps=axes.map(([c,k],i)=>{const q=zOf(src,c,k);return q==null?null:pt(i,f(q))}).filter(Boolean);if(ps.length<3)return"";return'<polygon points="'+ps.map(p=>p.join(",")).join(" ")+'" fill="'+fill+'" stroke="'+col+'" stroke-width="2"/>'+ps.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="'+col+'"/>').join("")};
  h+=poly(b.v,"#ff5a3c","rgba(255,90,60,.14)");h+=poly(y,"#5fd4ff","rgba(95,212,255,.18)");
  const nY=axes.filter(([c,k])=>zOf(y,c,k)!=null).length;
  h+='<text x="'+cx+'" y="'+(H-20)+'" text-anchor="middle" font-size="11" fill="#8aa3bf">'+esc("Scale: SDs from the average man · outward = bigger (waist ↓: smaller)")+'</text><text x="'+cx+'" y="'+(H-5)+'" text-anchor="middle" font-size="11" fill="#8aa3bf">'+esc(nY<axes.length?"Your shape uses the "+nY+" of "+axes.length+" stats you've logged":"")+"</text>";
  sv.innerHTML=h;
}
/* Gap table for the selected build, biggest shortfall first. */
function drawGaps(){
  const b=S.builds.find(x=>x.name===S.build);if(!b)return;$("gB").textContent=b.name;
  const y=you();const g=gaps(b);const byC=Object.fromEntries(g.map(x=>[x.c,x]));
  const order=BMAP.slice().sort((p,q)=>{const a=byC[p[0]],c=byC[q[0]];return(c?c.z:-99)-(a?a.z:-99)});
  $("closest").innerHTML=order.map(([c,k,lab])=>{const m=M(k);const u=m?m.unit:"in";const v=y[c],t=b.v[c],x=byC[c];
    let best=null,bd=1e9;if(v!=null)S.builds.forEach(bb=>{const tt=bb.v[c];if(tt==null)return;const d=Math.abs(tt-v);if(d<bd){bd=d;best=bb}});
    const gap=v==null?'<span class="sub">not logged yet</span>':t==null?"—":x&&x.reached?'<span class="up">✓ reached</span>':'<span class="'+(x&&x.z>=2?"down":"")+'" style="'+(x&&x.z<2?"color:var(--gold)":"")+'">'+esc(fmtD(r2(t-v),u))+"</span>"+(x?' <span class="sub">('+x.z.toFixed(1)+" SD)</span>":"");
    return"<tr><td>"+esc(lab)+"</td><td>"+esc(fmt(v,u))+"</td><td>"+esc(fmt(t,u))+"</td><td>"+gap+"</td><td>"+(best?esc(best.name):"—")+"</td></tr>"}).join("");
}

/* ---------- Progress over time ---------- */
const PERIODS=[["all","Since start"],["90","Last 90 days"],["30","Last 30 days"],["last","Since last check-in"]];
S.per="all";S.psort="gain";
function checkDates(){return[...new Set(S.rows.filter(r=>r.logged).map(r=>+r.date))].sort((a,b)=>a-b).map(t=>new Date(t))}
function periodStart(){if(S.per==="all")return null;if(S.per==="last"){const ds=checkDates();return ds.length>=2?ds[ds.length-2]:null}return new Date(parseDay(localISO(new Date())).getTime()-Number(S.per)*864e5)}
function asOf(pts,t){let p=null;for(const q of pts){if(q.d<=t)p=q;else break}return p}
const GCOL={"Body comp":"#ffc24a","Shoulders & neck":"#a99bff","Torso":"#5fd4ff","Arms":"#ff7ac6","Legs":"#7cf29a","Proportions":"#ff8a5c","Grip & tendons":"#c8d8ea"};
/* One row per measurement: baseline at the start of the period → latest. */
function progRows(){const t0=periodStart();return S.M.map(m=>{const pts=m.series;if(!pts.length)return{m,none:true};
  const base=t0?(asOf(pts,t0)||pts.find(p=>p.d>=t0)):pts[0];const last=pts[pts.length-1];
  if(!base||base===last)return{m,base:base||last,last,ch:null};
  const ch=r2(last.v-base.v);const sd=sdOf(m.k);const flat=sd?Math.abs(ch)<sd*.05:ch===0;
  const win=pts.filter(p=>p.d>=base.d);const sl=slopeDay(win);
  const Lb=level(base.v,m.T),dL=m.L!=null&&Lb!=null?r2(m.L-Lb):null;
  const good=flat?0:(m.lower?ch<0:ch>0)?1:-1;
  return{m,base,last,ch,flat,good,perMo:sl!=null?sl*30.44:null,Lb,dL}})}
function drawProgress(){
  $("pchips").innerHTML=PERIODS.map(([v,l])=>'<button class="fchip" data-p="'+v+'" aria-pressed="'+(S.per===v)+'">'+esc(l)+"</button>").join("");
  const rows=progRows();const moved=rows.filter(r=>r.ch!=null);
  const up=moved.filter(r=>r.good===1),dn=moved.filter(r=>r.good===-1),fl=moved.filter(r=>r.good===0);
  const ds=checkDates();
  if(!moved.length){$("psum").textContent=ds.length?"Your first check-in ("+fmtDate(ds[0])+") is logged. Changes appear once a measurement has been taken twice"+(S.per==="all"?"":" in this period")+".":"No check-ins logged yet.";}
  else{const best=up.slice().sort((a,b)=>(b.dL??0)-(a.dL??0))[0],worst=dn.slice().sort((a,b)=>(a.dL??0)-(b.dL??0))[0];
    $("psum").innerHTML=esc(up.length+" improved, "+dn.length+" went the wrong way, "+fl.length+" flat"+(rows.length-moved.length?", "+(rows.length-moved.length)+" not measured twice yet":"")+".")+
      (best?' Biggest gain: <b class="up">'+esc(best.m.label+" "+fmtD(best.ch,best.m.unit))+"</b>.":"")+(worst?' Watch: <b class="down">'+esc(worst.m.label+" "+fmtD(worst.ch,worst.m.unit))+"</b>.":"")}
  const key={gain:r=>-(r.dL??(r.ch!=null?r.good*1e-3:-99)),loss:r=>r.dL??(r.ch!=null?r.good*1e-3:99),name:r=>r.m.label,grp:r=>GROUPS.indexOf(r.m.grp)};
  const list=rows.slice().sort((a,b)=>{const x=key[S.psort](a),y=key[S.psort](b);return typeof x==="string"?x.localeCompare(y):x-y});
  let lastG=null;
  $("ptab").innerHTML=list.map(r=>{const m=r.m;let h="";
    if(S.psort==="grp"&&m.grp!==lastG){lastG=m.grp;h+='<tr class="grp"><td colspan="7">'+esc(m.grp)+"</td></tr>"}
    if(r.none)return h+'<tr data-k="'+esc(m.k)+'" tabindex="0"><td>'+esc(m.label)+'</td><td colspan="5" class="flat">Not logged yet</td><td class="hide-sm"></td></tr>';
    const cls=r.ch==null?"flat":r.good>0?"up":r.good<0?"down":"flat";
    const tier=r.dL==null||r.ch==null?esc(tierName(m)):(r.Lb!=null&&tierIdx(r.Lb)!==tierIdx(m.L)?esc(tierName({L:r.Lb,names:m.names}))+" → ":"")+esc(tierName(m))+' <small class="'+cls+'">'+(r.dL>0?"+":"")+r.dL.toFixed(2)+" level</small>";
    return h+'<tr data-k="'+esc(m.k)+'" tabindex="0"><td>'+esc(m.label)+"<small>"+esc(m.grp)+"</small></td><td>"+esc(fmt(r.base.v,m.unit))+"<small>"+esc(fmtDate(r.base.d))+"</small></td><td>"+esc(fmt(r.last.v,m.unit))+"<small>"+esc(fmtDate(r.last.d))+'</small></td><td class="'+cls+'">'+(r.ch==null?"—":esc(fmtD(r.ch,m.unit)||"0"))+'</td><td class="'+cls+'">'+(r.perMo==null?"—":esc(fmtD(r2(r.perMo),m.unit)))+"</td><td>"+tier+'</td><td class="hide-sm">'+spark({series:m.series.filter(p=>p.d>=r.base.d)})+"</td></tr>"}).join("");
  drawLvlHist();
}
/* Tier level at each check-in (each measurement carried forward from its latest reading), overall + per region. */
function drawLvlHist(){
  const sv=$("lvlHist");if(!sv)return;const W=sv.clientWidth||600,H=250,pl=34,pr=112,pt=10,pb=24;const SHORT={"Shoulders & neck":"Shoulders","Grip & tendons":"Grip"};
  const t0=periodStart();let ds=checkDates();const allDs=ds;if(t0){const prev=ds.filter(d=>d<=t0).pop();ds=ds.filter(d=>d>t0);if(prev)ds.unshift(prev)}
  if(ds.length<2){sv.innerHTML='<text x="'+W/2+'" y="'+H/2+'" text-anchor="middle" fill="#8aa3bf" font-size="14">'+esc(allDs.length<2?"This chart fills in from your second check-in onward.":"Only one check-in in this period.")+"</text>";$("lvlLg").innerHTML="";return}
  const snaps=ds.map(d=>{const list=S.M.map(m=>{const p=asOf(m.series,d);return{grp:m.grp,aux:m.aux,L:p?level(p.v,m.T):null}});const ov=overall(list);const ph=physAt(d);if(ov)ov.L=ph?ph.L:null;return{d,ov}});
  const X=t=>pl+(t-ds[0].getTime())/Math.max(1,ds[ds.length-1].getTime()-ds[0].getTime())*(W-pl-pr);
  const vals=snaps.flatMap(s=>s.ov?[s.ov.L,...Object.values(s.ov.by)]:[]).filter(v=>v!=null);let lo=Math.max(0,Math.floor(Math.min(...vals))-.5),hi=Math.min(6,Math.ceil(Math.max(...vals))+.5);if(hi-lo<1.5)hi=Math.min(6,lo+1.5);
  const Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
  let h="";const TN=["Below avg","Avg man","Fit","Strong natural","Linebacker","Guts / peak"];
  for(let j=0;j<6;j++){const a=Math.max(lo,j),b=Math.min(hi,j+1);if(b<=a)continue;h+='<rect x="'+pl+'" y="'+Y(b)+'" width="'+(W-pl-pr)+'" height="'+(Y(a)-Y(b))+'" fill="'+lvColor(j+.5)+'" opacity=".1"/>';if(b-a>.35)h+='<text x="'+(pl+4)+'" y="'+(Y(b)+13)+'" font-size="11" fill="#8aa3bf">'+esc(TN[j])+"</text>"}
  for(let v=Math.ceil(lo);v<=hi;v++)h+='<text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+v+"</text>";
  const line=(get,col,w,dash)=>{const ps=snaps.map(s=>{const v=get(s);return v==null?null:[X(s.d.getTime()),Y(v)]}).filter(Boolean);if(!ps.length)return"";return'<path d="'+ps.map((p,i)=>(i?"L":"M")+p.join(" ")).join(" ")+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':"")+"/>"+ps.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(w>2?3.5:2)+'" fill="'+col+'"/>').join("")};
  const groups=GROUPS.slice(1).filter(g=>snaps.some(s=>s.ov&&s.ov.by[g]!=null));
  groups.forEach(g=>{h+=line(s=>s.ov?s.ov.by[g]:null,GCOL[g]||"#8aa3bf",1.5)});
  h+=line(s=>s.ov?s.ov.L:null,"#e6f1ff",3);
  const lastS=snaps[snaps.length-1];if(lastS.ov){const ends=[["Overall",lastS.ov.L,"#e6f1ff"]].concat(groups.map(g=>[g,lastS.ov.by[g],GCOL[g]])).filter(e=>e[1]!=null).sort((a,b)=>b[1]-a[1]);let yPrev=-1e9;ends.forEach(([n,v,c])=>{let yy=Math.max(Y(v)+4,yPrev+12);yPrev=yy;h+='<text x="'+(W-pr+6)+'" y="'+yy+'" font-size="11" fill="'+c+'">'+esc((SHORT[n]||n)+" "+v.toFixed(1))+"</text>"})}
  h+=tlAxis(ds[0].getTime(),Math.max(ds[ds.length-1].getTime(),ds[0].getTime()+1),X,{pl,pr,pt,pb,W,H,id:"lvlHist"});
  sv.innerHTML=h;
  $("lvlLg").innerHTML='<span><i style="background:#e6f1ff;height:3px"></i>Overall</span>'+groups.map(g=>'<span><i style="background:'+(GCOL[g]||"#8aa3bf")+'"></i>'+esc(g)+"</span>").join("");
}

/* ---------- Attraction lens ---------- */
function drawAppeal(){
  const list=S.M.filter(m=>m.A&&!m.aux);const logged=list.filter(m=>m.now!=null);const past=logged.filter(m=>appealIdx(m)>=1);
  $("asum").innerHTML=logged.length?"You're past the invisible line on <b style=\"color:"+ACOL+"\">"+past.length+" of "+logged.length+"</b> traits you've logged"+(list.length>logged.length?" ("+(list.length-logged.length)+" not logged yet)":"")+".":"Log a check-in to see where you sit.";
  $("atab").innerHTML=list.map(m=>{const i=appealIdx(m),nx=appealNext(m);const lo=m.A[2]<m.A[0];const pre=lo?"≤ ":"≥ ";
    const pips='<span class="pips">'+[1,2,3].map(j=>'<i class="'+(j<=i?"on":"")+'"></i>').join("")+"</span>";
    return'<tr data-k="'+esc(m.k)+'" tabindex="0"><td>'+esc(m.label)+"<small>"+esc(APPEAL_WHY[appealKey(m.k)]||"")+"</small></td><td>"+esc(fmt(m.now,m.unit))+"</td><td>"+esc(pre+fmt(m.A[0],m.unit))+"</td><td>"+esc(pre+fmt(m.A[1],m.unit))+"</td><td>"+esc(pre+fmt(m.A[2],m.unit))+'</td><td style="color:'+(i>=1?ACOL:"var(--mut)")+'">'+pips+esc(i<0?"Not logged":APPEAL_NAMES[i])+"</td><td>"+esc(nx?fmtD(nx.gap,m.unit)+" to "+nx.name:i===3?"Top of the ladder":"—")+"</td></tr>"}).join("");
}

/* ---------- FFMI progress ---------- */
/* Casey Butt's natural-potential estimates (WeighTrainer edition) from height, wrist and ankle. */
function potential(){const f=S.frame||{};const W=f.wrist&&f.wrist.v,A=f.ankle&&f.ankle.v,H=HEIGHT_IN;if(!W||!A)return null;
  const lbm=bf=>H**1.5*(Math.sqrt(W)/22.667+Math.sqrt(A)/17.0104)*(1+bf/224);const lean=lbm(10);
  return{W,A,lean:r2(lean),weight:r2(lean/.9),ffmi:r2(lean*.4536/HEIGHT_M**2+6.1*(1.8-HEIGHT_M)),
    max:{"Mid-Chest":1.6817*W+1.3759*A+.3314*H,"Bicep Flexed":1.2033*W+.1236*H,"Forearm Flexed":.9626*W+.0989*H,"Neck":1.1424*W+.1095*H,"Thigh":1.3868*A+.1805*H,"Calf":.9298*A+.121*H}}}
function drawFfmi(){
  const m=M("FFMI"),lm=M("Lean Mass");const pts=m?m.series:[];const pot=potential();
  const span=pts.length>1?(pts[pts.length-1].d-pts[0].d)/864e5:0;const sl=pts.length>1&&span>=14?slopeDay(pts):null;
  const lb=[...S.rows].reverse().find(r=>r.bfB!=null);const method=lb?BF_SRC[lb.bfSrc]:"—";
  const st=[["FFMI now",m&&m.now!=null?m.now.toFixed(1):null,"",m&&m.now!=null?tierName(m)+" · body fat from "+method:"needs weight + body fat"],
    ["Change",m&&m.change!=null?(m.change>=0?"+":"")+m.change.toFixed(2):null,"",pts.length?"since "+fmtDate(pts[0].d):""],
    ["Per month",sl!=null?(sl>=0?"+":"")+r2(sl*30.44):null,"",sl==null?"needs 2+ readings 2+ weeks apart":"natural lifters: ≈ +0.1–0.3/mo in year 1–2"],
    ["Lean mass",lm&&lm.now!=null?fmt(lm.now,"lb"):null,"",lm&&lm.change!=null?fmtD(lm.change,"lb")+" since start":""],
    ["Your natural max",pot?pot.ffmi.toFixed(1):null,"",pot?"Casey Butt, from wrist + ankle · "+fmt(pot.lean,"lb")+" lean":"log wrist + ankle to estimate"],
    ["Of your max",pot&&lm&&lm.now!=null?Math.round(lm.now/pot.lean*100):null,"%",pot?"of your estimated max lean mass":""]];
  $("fstats").innerHTML=st.map(x=>'<div class="panel"><div class="num">'+esc(x[1]==null?"—":x[1]+x[2])+"</div><small>"+esc(x[0])+"</small>"+(x[3]?'<small style="opacity:.8">'+esc(x[3])+"</small>":"")+"</div>").join("");
  const sv=$("ffmiChart");if(!sv)return;const W=sv.clientWidth||600,H=230,pl=40,pr=120,pt=12,pb=24;
  if(!pts.length){sv.innerHTML='<text x="'+W/2+'" y="'+H/2+'" text-anchor="middle" fill="#8aa3bf" font-size="14">FFMI appears once a check-in has weight, navel waist and neck (or calipers).</text>';sv._pts=[];tlUpdate("ffmiChart",null);return}
  const refs=[[19,"Avg man","#8aa3bf"],[25,"Natural ceiling","#ff8a5c"]].concat(pot?[[pot.ffmi,"Your frame max","#7cf29a"]]:[]).concat(m.A?[[m.A[0],"Invisible line",ACOL]]:[]);
  const[t0,t1]=tlRange("ffmiChart","ffmi",pts.map(p=>+p.d),drawFfmi);const vis=pts.filter(p=>+p.d>=t0&&+p.d<=t1);
  const vals=(vis.length?vis:pts).map(p=>p.v).concat(refs.map(r=>r[0]));let lo=Math.floor(Math.min(...vals))-.5,hi=Math.ceil(Math.max(...vals))+.5;
  const g={pl,pr,pt,pb,W,H,id:"ffmiChart"};const X=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
  let h="";for(let v=Math.ceil(lo);v<=hi;v++)h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="rgba(95,212,255,.07)"/><text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+v+"</text>";
  h+=tlAxis(t0,t1,X,g);
  let yPrev=-1e9;refs.slice().sort((a,b)=>b[0]-a[0]).forEach(([v,l,c])=>{h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+c+'" stroke-opacity=".7" stroke-dasharray="6 4"/>';const yy=Math.max(Y(v)+4,yPrev+12);yPrev=yy;h+='<text x="'+(W-pr+6)+'" y="'+yy+'" font-size="11" fill="'+c+'">'+esc(l+" "+v.toFixed(1))+"</text>"});
  h+='<g clip-path="url(#cl-ffmiChart)"><path d="'+pts.map((p,j)=>(j?"L":"M")+X(+p.d)+" "+Y(p.v)).join(" ")+'" fill="none" stroke="#5fd4ff" stroke-width="2.5"/>';
  pts.forEach(p=>{h+='<circle cx="'+X(+p.d)+'" cy="'+Y(p.v)+'" r="4" fill="#04070d" stroke="#5fd4ff" stroke-width="2"/>'});h+="</g>";
  sv.innerHTML=h;
  tlFinish(sv,"ffmiChart",g,t0,t1,vis.map(p=>({x:X(+p.d),y:Y(p.v),lines:[fmtDate(p.d),"FFMI "+p.v.toFixed(2)]})));
}

/* ---------- Frame & natural potential ---------- */
function drawFrame(){const f=S.frame||{};const v=k=>f[k]?f[k].v:null;const pot=potential();
  const w=v("wrist"),a=v("ankle"),b=v("biac"),sp=v("span");const bw=M("Bidelt Width")&&M("Bidelt Width").now;
  const frameSize=w==null?"":w<6.5?"small frame":w<=7.5?"medium frame":"large frame";
  const facts=[["Wrist",w,w!=null?frameSize+" (men over 5'5\": under 6.5\" small, over 7.5\" large)":"smallest point between hand and wrist bone"],
    ["Ankle",a,a!=null?"":"smallest point above the ankle bones, standing"],
    ["Biacromial (bone) width",b,b!=null&&bw?"your shoulder width is "+fmt(r2(bw-b),"in")+" wider than bone: ≈ "+fmt(r2((bw-b)/2),"in")+" of delt per side":b!=null?"":"bony shoulder tip to bony shoulder tip, across the back"],
    ["Arm span",sp,sp!=null?"ape index "+fmtD(r2(sp-HEIGHT_IN),"in")+" ("+(sp/HEIGHT_IN).toFixed(3)+")"+(sp-HEIGHT_IN>=2?": long limbs need more tissue to look thick":""):"fingertip to fingertip against a wall"]];
  $("ffacts").innerHTML=facts.map(([l,x,n])=>'<div class="panel"><div class="num">'+esc(x==null?"—":fmt(x,"in"))+"</div><small>"+esc(l)+"</small>"+(n?'<small style="opacity:.8">'+esc(n)+"</small>":"")+"</div>").join("");
  if(!w||!a){$("ftab").innerHTML='<tr><td colspan="5" class="flat" style="white-space:normal">Log Wrist and Ankle in Body Log to unlock your Grecian-ideal proportions and Casey Butt natural-potential targets.</td></tr>';return}
  const cg=6.5*w;const G={"Mid-Chest":cg,"Bicep Flexed":2.5*w,"Forearm Flexed":.29*cg,"Neck":2.5*w,"Natural Waist":.7*cg,"Hips":.85*cg,"Thigh":.53*cg,"Calf":1.92*a};
  const rows=["Mid-Chest","Bicep Flexed","Forearm Flexed","Neck","Natural Waist","Hips","Thigh","Calf"].map(k=>{const m=M(k);const you=m?m.now:null;const g=G[k],mx=pot.max[k];
    const lower=k==="Natural Waist";const pctMax=you!=null&&mx?Math.round(you/mx*100):null;
    const gGap=you!=null?(lower?(you<=g?'<span class="up">✓</span>':'<span class="down">'+esc(fmtD(r2(you-g),"in"))+" over</span>"):(you>=g?'<span class="up">✓</span>':'<span class="sub">'+esc(fmtD(r2(g-you),"in"))+" to go</span>")):"";
    return'<tr data-k="'+esc(k)+'" tabindex="0"><td>'+esc(RNAME[k]||(m?m.label:k))+"</td><td>"+esc(fmt(you,"in"))+"</td><td>"+esc(fmt(r2(g),"in"))+" "+gGap+"</td><td>"+(mx?esc(fmt(r2(mx),"in")):"—")+"</td><td>"+(pctMax!=null?pctMax+"%":"—")+"</td></tr>"});
  rows.push('<tr data-k="Weight" tabindex="0"><td>Bodyweight at 10% fat</td><td>'+esc(fmt(M("Weight")&&M("Weight").now,"lb"))+"</td><td>—</td><td>"+esc(fmt(pot.weight,"lb"))+"</td><td>"+(M("Weight")&&M("Weight").now?Math.round(M("Weight").now/pot.weight*100)+"%":"—")+"</td></tr>");
  $("ftab").innerHTML=rows.join("");
}

/* ---------- Nutrition ---------- */
function drawNut(){
  const n=S.nut;const last=n.filter(x=>x.d>=new Date(Date.now()-7*864e5));const a=(arr,f)=>{const v=arr.map(f).filter(x=>x!=null);return v.length?Math.round(v.reduce((p,q)=>p+q,0)/v.length):null};
  const w=M("Weight")?.now;const pro=a(last,x=>x.p);
  /* Weight trend + estimated maintenance from the last 28 days (needs 7+ weigh-ins spread over 10+ days). */
  const win=n.filter(x=>x.d>=new Date(Date.now()-28*864e5));const wpts=win.filter(x=>x.w!=null).map(x=>({d:x.d,v:x.w}));
  const span=wpts.length>1?(wpts[wpts.length-1].d-wpts[0].d)/864e5:0;const sl=wpts.length>=7&&span>=10?slopeDay(wpts):null;
  const cals=win.filter(x=>x.cal!=null);const tdee=sl!=null&&cals.length>=10?Math.round((a(cals,x=>x.cal)-sl*3500)/10)*10:null;
  const wkPct=sl!=null&&w?r2(sl*7/w*100):null;
  /* Bulk quality: how much the natural waist moved per lb of bodyweight across check-ins in the last 90 days. */
  const wr=S.rows.filter(r=>r.nat!=null&&r.w!=null&&r.date>=new Date(Date.now()-90*864e5));
  const wpl=wr.length>=2&&Math.abs(wr[wr.length-1].w-wr[0].w)>=2?r2((wr[wr.length-1].nat-wr[0].nat)/(wr[wr.length-1].w-wr[0].w)):null;
  const st=[["7-day calories",a(last,x=>x.cal),"",""],["7-day protein",pro,"g",""],["Protein per lb",pro!=null&&w?(pro/w).toFixed(2):null," g/lb","target ≈ 0.7–1 g/lb"],["7-day avg weight",a(last,x=>x.w)," lb",""],
    ["Weight trend",sl==null?null:(sl>=0?"+":"")+r2(sl*7)," lb/wk",sl==null?"needs 7+ weigh-ins over 10+ days":(wkPct>=0?"+":"")+wkPct+"% of bodyweight/wk · lean bulk ≈ +0.25–0.5%"],
    ["Est. maintenance",tdee==null?null:tdee.toLocaleString()," kcal",tdee==null?"needs 10+ days of calories too":"from intake vs weight trend, 28 days"],
    ["Waist per lb gained",wpl==null?null:(wpl>=0?"+":"")+wpl," in/lb",wpl==null?"needs 2 check-ins with waist + weight, 2+ lb apart (last 90 days)":"natural waist vs bodyweight · rough guide: under ≈ +0.1 in/lb is mostly lean gain"]];
  $("nstats").innerHTML=st.map(s=>'<div class="panel"><div class="num">'+esc(s[1]==null?"—":s[1]+s[2])+"</div><small>"+esc(s[0])+"</small>"+(s[3]?'<small style="opacity:.8">'+esc(s[3])+"</small>":"")+"</div>").join("");
  const sv=$("ncal");const W=sv.clientWidth||600,H=220,pl=40,pr=40,pt=12,pb=24;const d=n.slice(-28);
  if(!d.length){sv.innerHTML='<text x="'+W/2+'" y="'+H/2+'" text-anchor="middle" fill="#8aa3bf" font-size="14">No days logged yet. Add one with the form, or tell Claude your numbers.</text>';return}
  const ws=d.map(x=>x.w).filter(v=>v!=null),wlo=ws.length?Math.min(...ws)-2:0,whi=ws.length?Math.max(...ws)+2:1;const maxC=Math.max(...d.map(x=>x.cal||0),1)*1.1,maxP=Math.max(...d.map(x=>x.p||0),1)*1.15;const bw=(W-pl-pr)/d.length;
  let h="";d.forEach((x,i)=>{const bh=(x.cal||0)/maxC*(H-pt-pb);h+='<rect x="'+(pl+i*bw+bw*.15)+'" y="'+(H-pb-bh)+'" width="'+bw*.7+'" height="'+bh+'" rx="2" fill="#5fd4ff" fill-opacity=".55"><title>'+esc(fmtDate(x.d)+": "+(x.cal??"—")+" kcal, "+(x.p??"—")+" g protein")+"</title></rect>"});
  const pp=d.map((x,i)=>x.p==null?null:[pl+i*bw+bw/2,H-pb-x.p/maxP*(H-pt-pb)]).filter(Boolean);
  if(pp.length>1)h+='<path d="'+pp.map((p,i)=>(i?"L":"M")+p.join(" ")).join(" ")+'" fill="none" stroke="#ffc24a" stroke-width="2"/>';pp.forEach(p=>{h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#ffc24a"/>'});const wp=d.map((x,i)=>x.w==null?null:[pl+i*bw+bw/2,pt+(whi-x.w)/(whi-wlo)*(H-pt-pb)]).filter(Boolean);if(wp.length>1)h+='<path d="'+wp.map((p,i)=>(i?"L":"M")+p.join(" ")).join(" ")+'" fill="none" stroke="#e6f1ff" stroke-width="2" stroke-dasharray="5 4"/>';wp.forEach(p=>{h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#e6f1ff"/>'});
  h+='<text x="'+(pl-6)+'" y="'+(pt+10)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+Math.round(maxC)+'</text><text x="'+(W-pr+6)+'" y="'+(pt+10)+'" font-size="11" fill="#ffc24a">'+Math.round(maxP)+'g</text><text x="'+pl+'" y="'+(H-6)+'" font-size="11" fill="#8aa3bf">'+esc(fmtDate(d[0].d))+'</text><text x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+esc(fmtDate(d[d.length-1].d))+"</text>";
  sv.innerHTML=h;
}

/* ---------- Lifts (Lift Log in Notion, imported from Strong; read-only) ---------- */
const LIFT_HIGHREP=20,LIFT_GAP=60*864e5;
const BWLIFT=new Set(["Pull Up","Chest Dip"]);
const LIFT_SHORT={"Deadlift (Barbell)":"Deadlift","Trap Bar Deadlift":"Trap bar deadlift","Front Squat (Barbell)":"Front squat","Overhead Press (Barbell)":"Overhead press","Shoulder Press (Machine)":"Machine shoulder press","Incline Bench Press (Dumbbell)":"Incline DB press","Chest Fly":"Chest fly","Bent Over Row (Barbell)":"Barbell row","Lat Pulldown (Cable)":"Lat pulldown","Pull Up":"Pull-up","Chest Dip":"Dip","Bicep Curl (Barbell)":"Barbell curl","Pullover (Dumbbell)":"DB pullover","Neck Curls":"Neck curl"};
const liftName=ex=>LIFT_SHORT[ex]||ex;
/* Rough bodyweight-ratio guides (e1RM ÷ bodyweight) in the style of common gym strength standards for men. */
const LIFT_RATIO=[["Deadlift (Barbell)",[1.5,2,2.5]],["Front Squat (Barbell)",[1,1.4,1.8]],["Overhead Press (Barbell)",[.75,1,1.25]]];
const RATIO_NAMES=["Intermediate","Advanced","Elite"];
function liftsOf(){const out={};(S.raw.li||[]).forEach(r=>{if(r["Key Lift"]===false)return;const ex=r.Exercise,d=parseDay(r["date:Date:start"]||r.Date);if(!ex||!d)return;const reps=num(r["Top Reps"]);
  (out[ex]=out[ex]||[]).push({d,ex,w:num(r["Top Weight (lb)"]),reps,e1:num(r["Est 1RM (lb)"]),hi:reps!=null&&reps>LIFT_HIGHREP,bw:num(r["Bodyweight (lb)"]),sets:num(r.Sets),vol:num(r["Volume (lb)"]),note:r.Notes||""})});
  Object.values(out).forEach(a=>a.sort((x,y)=>x.d-y.d));return out}
const okE1=s=>s.e1!=null&&!s.hi;
function liftStats(a){const v=a.filter(okE1);let run=-1,best=null;const prs=[];v.forEach((s,i)=>{if(s.e1>run+1e-9){if(i>0)prs.push({s,prev:run});run=s.e1;best=s}});
  const first=v[0]||null,lastV=v[v.length-1]||null;const bestSet=a.slice().sort((x,y)=>(y.w??-1)-(x.w??-1)||(y.reps??0)-(x.reps??0))[0];
  return{a,v,best,prs,first,lastV,last:a[a.length-1],bestSet,lastPr:prs.length?prs[prs.length-1].s.d:first?first.d:null,hidden:a.filter(s=>s.hi).length}}
function allLifts(){const by=liftsOf();const order=Object.keys(LIFT_SHORT);return Object.keys(by).sort((x,y)=>{const i=order.indexOf(x),j=order.indexOf(y);return(i<0?99:i)-(j<0?99:j)||x.localeCompare(y)}).map(ex=>({ex,...liftStats(by[ex])}))}
/* Nearest logged bodyweight (Daily Log or Body Log) within 10 days of a date. */
function bwAt(d){let b=null,bd=1e18;const t=x=>{if(x.w!=null&&x.d){const g=Math.abs(x.d-d);if(g<bd){bd=g;b=x.w}}};S.nut.forEach(t);S.rows.forEach(r=>t({d:r.date,w:r.w}));return bd<=10*864e5?b:null}
const setTxt=s=>s?(BWLIFT.has(s.ex)?"BW + "+fmt(s.w??0,"lb"):fmt(s.w,"lb"))+" × "+(s.reps??"—"):"—";
const shortDate=d=>d?d.toLocaleDateString(undefined,{month:"short",year:"numeric"}):"—";
function liftPath(pts,X,Y){let d="",prev=null;pts.forEach(p=>{d+=(prev&&p.d-prev.d<=LIFT_GAP?"L":"M")+X(p.d.getTime()).toFixed(1)+" "+Y(p.v).toFixed(1);prev=p});return d}
function liftSpark(L){const s=L.v.map(x=>({d:x.d,v:x.e1}));if(s.length<2)return"";const vs=s.map(p=>p.v),lo=Math.min(...vs),hi=Math.max(...vs),t0=s[0].d.getTime(),t1=t0+(s.length-1)*864e5;
  return'<svg viewBox="0 0 84 22"><path d="'+liftPath(s.map((p,i)=>({...p,d:new Date(t0+i*864e5)})),t=>2+(t-t0)/(t1-t0||1)*80,v=>20-(hi===lo?9:(v-lo)/(hi-lo)*16))+'" fill="none" stroke="#5fd4ff" stroke-width="1.6"/></svg>'}
/* Strength tiers: e1RM ÷ bodyweight, approximate men's standards (dumbbell lifts = one dumbbell; pull-up and dip = bodyweight + added). */
const LIFT_NAMES=["Beginner","Novice","Intermediate","Advanced","Elite"];
const LSTD={"Deadlift (Barbell)":[1,1.5,2,2.5,3],"Trap Bar Deadlift":[1,1.5,2,2.5,3],"Front Squat (Barbell)":[.6,.9,1.25,1.65,2.1],"Overhead Press (Barbell)":[.4,.55,.8,1.05,1.35],
  "Shoulder Press (Machine)":[.3,.5,.75,1.1,1.45],"Incline Bench Press (Dumbbell)":[.15,.25,.4,.55,.7],"Chest Fly":[.3,.55,.9,1.3,1.75],"Bent Over Row (Barbell)":[.5,.75,1,1.35,1.75],
  "Lat Pulldown (Cable)":[.5,.75,1,1.3,1.6],"Pull Up":[1.05,1.17,1.33,1.55,1.8],"Chest Dip":[1.05,1.2,1.4,1.65,1.95],"Bicep Curl (Barbell)":[.2,.4,.6,.85,1.15],"Pullover (Dumbbell)":[.15,.3,.5,.7,.95]};
const curBW=()=>{const w=M("Weight");return w&&w.now!=null?w.now:null};
function liftTier(L){const T=LSTD[L.ex];if(!T||!L.best)return null;const bw=L.best.bw||bwAt(L.best.d)||curBW();if(!bw)return null;const ratio=L.best.e1/bw,Lv=level(ratio,T),i=tierIdx(Lv),cb=curBW()||bw;
  return{T,ratio,L:Lv,i,bw,cb,name:i<1?"Below beginner":LIFT_NAMES[i-1],next:i<5?{name:LIFT_NAMES[i],at:Math.ceil(T[i]*cb),gap:Math.ceil(T[i]*cb-L.best.e1)}:null}}
function drawLifts(){
  const Ls=allLifts();S.lifts=Ls;if(!$("lifts"))return;
  if(!Ls.length){$("lsum").textContent="No sessions in the Lift Log yet. Rows added there show up after Sync Notion.";$("lcards").innerHTML="";$("lprs").innerHTML="";$("liftChart").innerHTML="";$("lsel").innerHTML="";return}
  if(!S.lift||!Ls.some(L=>L.ex===S.lift)){let saved=null;try{saved=localStorage.getItem("pcc-lift")}catch(e){}S.lift=Ls.some(L=>L.ex===saved)?saved:(Ls.find(L=>L.ex==="Deadlift (Barbell)")||Ls[0]).ex}
  const today=Date.now(),all=Ls.flatMap(L=>L.a),d0=new Date(Math.min(...all.map(s=>+s.d))),d1=new Date(Math.max(...all.map(s=>+s.d)));
  const prs=Ls.flatMap(L=>L.prs.map(p=>({...p,ex:L.ex}))).sort((x,y)=>y.s.d-x.s.d);const recent=prs.filter(p=>today-p.s.d<=90*864e5).length;
  $("lsum").textContent=all.length+" sessions across "+Ls.length+" lifts, "+shortDate(d0)+" – "+shortDate(d1)+". "+(recent?recent+" new best"+(recent>1?"s":"")+" in the last 90 days.":"No new bests in the last 90 days.");
  $("lcards").innerHTML=Ls.map(L=>{const stale=today-L.last.d>90*864e5;const ch=L.first&&L.lastV&&L.lastV!==L.first?L.lastV.e1-L.first.e1:null;const t=liftTier(L);const col=t?txtCol(t.L):"#8aa3bf";
    const head=L.best?fmt(L.best.e1,"lb"):"+"+fmt(L.bestSet.w,"lb")+" × "+L.bestSet.reps;
    return'<button class="card lcard'+(stale?" stale":"")+(S.lift===L.ex?" sel":"")+'" data-lift="'+esc(L.ex)+'"><div class="row"><span class="nm">'+esc(liftName(L.ex))+'</span><span class="v" style="color:'+col+'">'+esc(head)+"</span></div>"
      +barHTML(t?t.L:null,true,null)
      +'<div class="row"><span class="t" style="color:'+col+'">'+esc(t?t.name+" · "+t.ratio.toFixed(2)+"× BW":LSTD[L.ex]?"Needs a bodyweight":"No strength standard")+"</span>"+liftSpark(L)+"</div>"
      +'<div class="ft"><span>'+esc(t&&t.next?"Next: "+t.next.name+" at "+fmt(t.next.at,"lb")+" (+"+fmt(t.next.gap,"lb")+")":t?"Top tier":L.best?"Best e1RM · "+fmtDate(L.best.d):"Best set (added weight)")+"</span></div>"
      +'<div class="ft"><span>Last: '+esc(setTxt(L.last)+" · "+fmtDate(L.last.d))+"</span></div>"
      +'<div class="ft"><span>'+esc(ch==null?"Change: needs 2 e1RM sessions":fmtD(ch,"lb")+" e1RM since "+shortDate(L.first.d))+"</span><span>"+L.a.length+" sessions</span></div>"
      +(stale?'<div class="ft"><span>Not trained since '+esc(shortDate(L.last.d))+"</span></div>":L.lastPr&&today-L.lastPr>56*864e5&&L.v.length>2?'<div class="ft"><span style="color:var(--gold)">No new best since '+esc(fmtDate(L.lastPr))+"</span></div>":"")+"</button>"}).join("");
  $("lsel").innerHTML=Ls.map(L=>'<option value="'+esc(L.ex)+'"'+(L.ex===S.lift?" selected":"")+">"+esc(liftName(L.ex))+"</option>").join("");
  $("lmode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===S.lmode)));$("lbw").checked=S.lbw;
  $("lprs").innerHTML=prs.length?prs.slice(0,25).map(p=>'<tr data-lift="'+esc(p.ex)+'" tabindex="0"><td>'+esc(liftName(p.ex))+"<small>"+esc(fmtDate(p.s.d))+"</small></td><td>"+esc(setTxt(p.s))+"</td><td>"+esc(fmt(p.s.e1,"lb"))+'</td><td style="color:#7cf29a">'+esc(fmtD(p.s.e1-p.prev,"lb"))+"<small>+"+Math.round((p.s.e1/p.prev-1)*1000)/10+"%</small></td></tr>").join(""):'<tr><td colspan="4" class="empty">No new bests yet: the first session of each lift is the baseline.</td></tr>';
  drawLiftChart()}
function drawLiftChart(){const sv=$("liftChart");if(!sv||!S.lifts)return;const L=S.lifts.find(x=>x.ex===S.lift);const W=sv.clientWidth||600,H=280,pl=46,pr=S.lbw?46:14,pt=14,pb=24;
  if(!L){sv.innerHTML="";$("lnote").textContent="";return}
  const e1=S.lmode==="e1";const pts=(e1?L.v.map(s=>({d:s.d,v:s.e1,s})):L.a.filter(s=>s.w!=null).map(s=>({d:s.d,v:s.w,s})));const t=e1?liftTier(L):null;
  const notes=[];if(e1&&L.hidden)notes.push(L.hidden+" high-rep session"+(L.hidden>1?"s":"")+" (over "+LIFT_HIGHREP+" reps) left out: the e1RM formula overstates them.");
  if(e1&&BWLIFT.has(L.ex)){const miss=L.a.filter(s=>s.e1==null).length;if(miss)notes.push(miss+" older session"+(miss>1?"s have":" has")+" no bodyweight logged, so no e1RM. Switch to Top set weight to see added weight for every session.")}
  if(!e1&&BWLIFT.has(L.ex))notes.push("Added weight only (bodyweight not included).");
  if(t)notes.push("Tier bands use today's bodyweight ("+fmt(Math.round(t.cb*10)/10,"lb")+").");
  notes.push("Lines break across gaps of more than 60 days.");$("lnote").textContent=notes.join(" ");
  if(!pts.length){sv.innerHTML='<text x="'+W/2+'" y="'+H/2+'" text-anchor="middle" fill="#8aa3bf" font-size="14">No '+(e1?"e1RM":"weight")+" data for this lift.</text>";sv._pts=[];tlUpdate("liftChart",null);return}
  const[t0,t1]=tlRange("liftChart",L.ex,pts.map(p=>+p.d),drawLiftChart);
  const vis=pts.filter(p=>+p.d>=t0&&+p.d<=t1);const vs=(vis.length?vis:pts).map(p=>p.v);let lo=Math.min(...vs),hi=Math.max(...vs);
  const lb=t?t.T.map(r=>r*t.cb):[];if(t&&t.next){hi=Math.max(hi,t.next.at)}
  const padv=Math.max(5,(hi-lo)*.12);lo=Math.max(0,Math.floor((lo-padv)/5)*5);hi=Math.ceil((hi+padv)/5)*5;
  const g={pl,pr,pt,pb,W,H,id:"liftChart"};const X=tt=>pl+(tt-t0)/(t1-t0)*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);const step=[5,10,20,25,50,100].find(s=>(hi-lo)/s<=6)||100;
  const cv=v=>useCm?Math.round(v*.4536):Math.round(v);
  let h="";if(t){const edges=[-1e9].concat(lb).concat([1e9]);for(let j=0;j<6;j++){const a=Math.max(lo,Math.min(hi,edges[j])),b=Math.max(lo,Math.min(hi,edges[j+1]));if(b>a)h+='<rect x="'+pl+'" y="'+Y(b)+'" width="'+(W-pl-pr)+'" height="'+(Y(a)-Y(b))+'" fill="'+lvColor(j+.5)+'" opacity=".13"/>'}
    lb.forEach((v,j)=>{if(v<lo||v>hi)return;h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+lvColor(j+1)+'" stroke-opacity=".55" stroke-dasharray="3 4"/><text x="'+(W-pr-4)+'" y="'+(Y(v)-3)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+esc(LIFT_NAMES[j]+" "+cv(v))+"</text>"})}
  h+=cycBands(t0,t1,X,g);
  for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)h+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="rgba(95,212,255,.07)"/><text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+cv(v)+"</text>";
  h+=tlAxis(t0,t1,X,g);h+='<g clip-path="url(#cl-liftChart)">';
  if(S.lbw){const ws=S.nut.filter(n=>n.w!=null).map(n=>({d:n.d,v:n.w})).concat(S.rows.filter(r=>r.w!=null&&r.date).map(r=>({d:r.date,v:r.w}))).sort((a,b)=>a.d-b.d);const wv=ws.filter(p=>+p.d>=t0&&+p.d<=t1);
    if(wv.length){const wl=Math.floor(Math.min(...wv.map(p=>p.v))-3),wh=Math.ceil(Math.max(...wv.map(p=>p.v))+3);const WY=v=>pt+(wh-v)/(wh-wl)*(H-pt-pb);
      h+='<path d="'+liftPath(ws,X,WY)+'" fill="none" stroke="#e6f1ff" stroke-opacity=".75" stroke-width="1.5" stroke-dasharray="5 4"/></g>';
      [wl,wh].forEach(v=>{h+='<text x="'+(W-pr+6)+'" y="'+(WY(v)+4)+'" font-size="11" fill="#e6f1ff">'+cv(v)+"</text>"});h+='<g clip-path="url(#cl-liftChart)">'}
    else h+='<text x="'+(W-pr)+'" y="'+(pt+24)+'" text-anchor="end" font-size="11" fill="#e6f1ff">No weigh-ins in this range</text>'}
  if(e1){let run=-1,d="";pts.forEach((p,i)=>{const x=X(+p.d);if(p.v>run){d+=i?"L"+x+" "+Y(run)+"L"+x+" "+Y(p.v):"M"+x+" "+Y(p.v);run=p.v}});d+="L"+X(Date.now())+" "+Y(run);h+='<path d="'+d+'" fill="none" stroke="#ffc24a" stroke-width="1.6" stroke-opacity=".9"/>'}
  h+='<path d="'+liftPath(pts,X,Y)+'" fill="none" stroke="#5fd4ff" stroke-width="2.2"/>';
  const prSet=new Set(L.prs.map(p=>p.s));const isPr=p=>e1&&(prSet.has(p.s)||p.s===L.v[0]);
  pts.forEach(p=>{const pr=isPr(p);h+='<circle cx="'+X(+p.d)+'" cy="'+Y(p.v)+'" r="'+(pr?4.5:3.2)+'" fill="'+(pr?"#ffc24a":"#04070d")+'" stroke="'+(pr?"#ffc24a":"#5fd4ff")+'" stroke-width="2"/>'});
  h+="</g>";sv.innerHTML=h;
  tlFinish(sv,"liftChart",g,t0,t1,vis.map(p=>({x:X(+p.d),y:Y(p.v),lines:[fmtDate(p.d)+(isPr(p)?" · new best":""),setTxt(p.s)+(p.s.sets?" · "+p.s.sets+" sets":""),...(p.s.e1!=null?["e1RM "+fmt(p.s.e1,"lb")]:[]),...(p.s.note?[p.s.note.slice(0,48)]:[])]})))}
function liftBrief(){return(S.lifts||allLifts()).map(L=>({lift:L.ex,sessions:L.a.length,first_session:localISO(L.a[0].d),best_e1rm_lb:L.best?L.best.e1:null,best_date:L.best?localISO(L.best.d):null,
  last_session:{date:localISO(L.last.d),top_set:setTxt(L.last),e1rm_lb:L.last.e1},e1rm_change_since_first_lb:L.first&&L.lastV?r2(L.lastV.e1-L.first.e1):null,last_new_best:L.lastPr?localISO(L.lastPr):null,strength_tier:(t=>t?t.name:null)(liftTier(L)),
  e1rm_over_bodyweight:(()=>{const x=L.v.map(s=>({s,b:s.bw||bwAt(s.d)})).filter(y=>y.b).pop();return x?r2(x.s.e1/x.b):null})()}))}

/* ---------- Compounds & cycles (optional Notion table "Compounds & Cycles") ---------- */
const CYC_COL={Testosterone:"#ff6b6b",Anabolic:"#ffa94d",Peptide:"#5fd4ff",SARM:"#b197fc",Ancillary:"#8aa3bf",Other:"#e6f1ff"};
const cycCol=c=>CYC_COL[c.cat]||"#e6f1ff";
const cycShort=c=>c.name.replace(/\s*\(run \d+\)\s*$/i,"");
const cycEnd=c=>c.e||new Date();
function cycles(){return(S.raw.pr||[]).map(r=>{const s=parseDay(r["date:Start:start"]||r.Start);if(!s)return null;const e=parseDay(r["date:End:start"]||r.End);
  const dose=num(r.Dose),unit=String(r.Unit||"mg"),per=String(r.Per||"Week"),ipw=num(r["Injections / Week"]);
  const wk=dose==null?null:per==="Day"?dose*7:per==="Injection"?dose*(ipw||1):dose;
  return{name:String(r.Compound||"Compound").trim(),cat:String(r.Category||"Other"),s,e,dose,unit,per,ipw,wk,wkMg:wk==null?null:unit==="mcg"?wk/1000:unit==="mg"?wk:null,est:r["Dose Confidence"]==="Estimated",notes:String(r.Notes||"")}}).filter(Boolean).sort((a,b)=>a.s-b.s)}
const doseTxt=c=>c.dose==null?"Dose not logged":c.per==="Week"?r2(c.dose)+" "+c.unit+"/week":c.per==="Day"?r2(c.dose)+" "+c.unit+"/day ("+r2(c.wk)+" "+c.unit+"/week)":r2(c.dose)+" "+c.unit+" × "+(c.ipw||1)+"/week ("+r2(c.wk)+" "+c.unit+"/week)";
/* Shaded band for each run on a time chart. */
function cycBands(t0,t1,X,g){let h="";(S.cyc||[]).forEach(c=>{const a=Math.max(+c.s,t0),b=Math.min(+cycEnd(c),t1);if(b<=a)return;const col=cycCol(c),x=X(a),w=X(b)-x;
  h+='<rect x="'+x+'" y="'+g.pt+'" width="'+w+'" height="'+(g.H-g.pt-g.pb)+'" fill="'+col+'" opacity=".06"/><rect x="'+x+'" y="'+g.pt+'" width="'+w+'" height="3" fill="'+col+'" opacity=".85"/>'+(w>60?'<text x="'+(x+4)+'" y="'+(g.pt+14)+'" font-size="10" fill="'+col+'">'+esc(cycShort(c))+"</text>":"")});return h}
/* Least-squares slope, per week. */
function slopePer(pts){if(pts.length<3)return null;const t0=+pts[0].d,xs=pts.map(p=>(p.d-t0)/6048e5),ys=pts.map(p=>p.v);const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;
  const sxx=xs.reduce((a,x)=>a+(x-mx)**2,0);if(xs[n-1]-xs[0]<10/7||!sxx)return null;return xs.reduce((a,x,i)=>a+(x-mx)*(ys[i]-my),0)/sxx}
function allWeights(){const by=new Map();S.rows.forEach(r=>{if(r.w!=null&&r.date)by.set(localISO(r.date),{d:r.date,v:r.w})});S.nut.forEach(n=>{if(n.w!=null)by.set(localISO(n.d),{d:n.d,v:n.w})});return[...by.values()].sort((a,b)=>a.d-b.d)}
const inWin=(d,a,b)=>+d>=+a&&+d<+b;
/* One window's numbers: bodyweight trend, calories, strength trend. */
function winStats(a,b){const W=allWeights().filter(p=>inWin(p.d,a,b));const cal=S.nut.filter(n=>n.cal!=null&&inWin(n.d,a,b));
  const lifts={};(S.lifts||allLifts()).forEach(L=>{const v=L.v.filter(x=>inWin(x.d,a,b)).map(x=>({d:x.d,v:x.e1}));const sl=slopePer(v);if(sl!=null&&v.length>=3){const mean=v.reduce((q,p)=>q+p.v,0)/v.length;lifts[L.ex]=sl/mean*100*4.345}});
  return{wSlope:slopePer(W),wN:W.length,cal:cal.length>=5?Math.round(cal.reduce((q,n)=>q+n.cal,0)/cal.length):null,calN:cal.length,lifts}}
/* What studies predict. Testosterone: Bhasin et al. 2001 dose-response (20 weeks, no training), fat-free mass change by weekly dose. */
const T_FFM=[[0,0],[125,3.4],[300,5.2],[600,7.9]];
function cycTheory(c,weeks){const n=(c.name+" "+c.cat).toLowerCase();
  if(c.cat==="Testosterone"||/testosterone|\btest\b|\btrt\b|enanthate|cypionate|propionate/.test(n)){
    if(c.wkMg==null)return{txt:"Log the weekly dose in mg to see the expected effect."};
    const d=Math.max(0,c.wkMg);let kg;for(let i=1;i<T_FFM.length;i++){const[x0,y0]=T_FFM[i-1],[x1,y1]=T_FFM[i];if(d<=x1||i===T_FFM.length-1){kg=y0+(y1-y0)*(d-x0)/(x1-x0);break}}
    const perWk=kg*2.2046/20,w=Math.min(weeks,20);
    return{lean:[r2(perWk*w*.7),r2(perWk*w*1.3)],
      txt:"In a 20-week study without training (Bhasin et al. 2001), lean mass rose with dose: about +3.4 kg at 125 mg/week and +5.2 kg at 300 mg/week. At "+r2(d)+" mg/week that works out to about "+r2(perWk)+" lb of lean mass a week on average, and training usually adds to it. The first weeks also hold 2–5 lb of extra water. Fat mass barely moved at this dose in that study. Strength rises faster than with training alone. The natural FFMI ceiling (~25) doesn't apply while you're on it."+(weeks>20?" The study stopped at 20 weeks, so the estimate stops there too.":"")}}
  if(/cjc|ipamorelin|\bipa\b|ghrp|sermorelin|tesamorelin|mk-?677|ibutamoren|hgh|somatropin|growth hormone/.test(n))
    return{lean:[0,1],txt:"These raise growth-hormone pulses and IGF-1. In healthy adults, even full growth-hormone injections add lean mass that is mostly water, with no strength gain (Liu et al. 2008 review). At a light secretagogue dose, expect little or no measurable muscle: maybe a pound of water, slightly better sleep and recovery, and a small drop in fat."};
  return{txt:"No study reference is built in for this compound yet."}}
function leanAt(r){return r&&r.w!=null&&r.bfB!=null?r2(r.w*(1-r.bfB/100)):null}
function cycStats(c){const end=cycEnd(c),dur=end-c.s,weeks=dur/6048e5,pre=Math.min(Math.max(dur,14*864e5),84*864e5);
  const before=winStats(new Date(c.s-pre),c.s),during=winStats(c.s,end);
  const common=Object.keys(during.lifts).filter(k=>before.lifts[k]!=null);const avg=a=>a.length?r2(a.reduce((q,x)=>q+x,0)/a.length):null;
  const lr=S.rows.filter(r=>leanAt(r)!=null);const b0=[...lr].reverse().find(r=>r.date<=c.s&&c.s-r.date<=240*864e5),a0=[...lr].reverse().find(r=>r.date>c.s&&+r.date<=+end+30*864e5);
  return{weeks:r2(weeks),preWeeks:r2(pre/6048e5),before,during,strB:avg(common.map(k=>before.lifts[k])),strD:avg(common.map(k=>during.lifts[k])),strDall:avg(Object.values(during.lifts)),strN:common.length,strNall:Object.keys(during.lifts).length,
    lean:b0&&a0?{from:leanAt(b0),to:leanAt(a0),d0:b0.date,d1:a0.date,bf0:b0.bfB,bf1:a0.bfB,src0:b0.bfSrc,src1:a0.bfSrc}:null,theory:cycTheory(c,weeks)}}
function drawCycles(){const sec=$("cycles");if(!sec)return;const C=S.cyc||[];sec.hidden=!C.length;if(!C.length)return;
  const live=C.filter(c=>!c.e);$("cycsum").textContent=C.length+" run"+(C.length>1?"s":"")+" logged"+(live.length?" · running now: "+live.map(c=>cycShort(c)+" "+doseTxt(c)).join(", "):"")+".";
  const f=(v,u,dp)=>v==null?"—":(v>0?"+":"")+(dp?v.toFixed(dp):Math.round(v))+u;
  $("cycCards").innerHTML=[...C].reverse().map(c=>{const st=cycStats(c),col=cycCol(c),th=st.theory;
    const row=(lab,b,d,note)=>"<tr><td>"+esc(lab)+(note?'<small>'+esc(note)+"</small>":"")+"</td><td>"+esc(b)+"</td><td>"+esc(d)+"</td></tr>";
    let t=row("Bodyweight trend",f(st.before.wSlope,"",2)+(st.before.wSlope==null?"":" lb/wk"),f(st.during.wSlope,"",2)+(st.during.wSlope==null?"":" lb/wk"),st.during.wN+" weigh-ins during");
    t+=row("Calories",st.before.cal==null?"—":st.before.cal+"/day",st.during.cal==null?"—":st.during.cal+"/day","diet changes explain a lot of weight change");
    t+=row("Strength (e1RM)",st.strN?f(st.strB,"%",1)+"/mo":"—",st.strN?f(st.strD,"%",1)+"/mo":st.strNall?f(st.strDall,"%",1)+"/mo":"—",st.strN?"avg of "+st.strN+" lift"+(st.strN>1?"s":"")+" trained in both":st.strNall?st.strNall+" lift"+(st.strNall>1?"s":"")+", none trained before":"not enough sessions");
    const L=st.lean;let lean='<p class="sub">No body-fat readings on both sides of this run, so lean mass can\'t be compared yet.</p>';
    if(L){const dl=r2(L.to-L.from);const gap=Math.round((c.s-L.d0)/864e5);lean='<p class="cl"><b>Lean mass</b> '+esc(fmt(L.from,"lb"))+" ("+esc(fmtDate(L.d0))+", "+esc(r2(L.bf0))+"% fat) → "+esc(fmt(L.to,"lb"))+" ("+esc(fmtDate(L.d1))+", "+esc(r2(L.bf1))+'% fat): <b style="color:'+(dl>=0?"#7cf29a":"#ff8080")+'">'+esc(fmtD(dl,"lb"))+"</b>"+(gap>45?' <span class="sub">· the reading before was '+gap+" days before the start, so this includes time off it"+((L.src0==="E"||L.src1==="E")?"; one side is a body-fat estimate":"")+"</span>":(L.src0==="E"||L.src1==="E")?' <span class="sub">· one side is a body-fat estimate</span>':"")+"</p>"}
    const exp=th.lean?'<p class="cl"><b>Expected lean gain so far</b> '+esc(r2(th.lean[0]))+"–"+esc(r2(th.lean[1]))+" lb"+(L&&(c.s-L.d0)<=45*864e5?" · measured "+esc(fmtD(r2(L.to-L.from),"lb")):"")+"</p>":"";
    return'<div class="panel ccard" style="border-color:'+col+'55"><div class="row"><div><span class="cchip" style="color:'+col+";border-color:"+col+'66">'+esc(c.cat)+'</span><h3>'+esc(c.name)+"</h3></div>"+(c.e?"":'<span class="clive">Running</span>')+"</div>"
      +'<p class="sub">'+esc(fmtDate(c.s)+" – "+(c.e?fmtDate(c.e):"now")+" · "+st.weeks.toFixed(1)+" weeks · "+doseTxt(c))+(c.est?' · <span style="color:var(--gold)">estimated</span>':"")+"</p>"
      +'<table class="ptab ctab"><thead><tr><th></th><th>'+esc(Math.round(st.preWeeks))+" wk before</th><th>During</th></tr></thead><tbody>"+t+"</tbody></table>"+lean
      +'<div class="cth"><span class="alab">What studies predict</span><p>'+esc(th.txt)+"</p>"+exp+"</div>"
      +(c.notes?'<p class="sub" style="font-size:12px">'+esc(c.notes)+"</p>":"")+"</div>"}).join("");
  drawCycChart()}
function drawCycChart(){const sv=$("cycChart");if(!sv||!(S.cyc||[]).length)return;const C=S.cyc;const W=sv.clientWidth||800,H=260,pl=44,pr=14,pt=10,pb=24;
  const lanes=[...new Set(C.map(cycShort))],laneH=18,top=pt+lanes.length*(laneH+4)+6;
  const t0=+C[0].s-60*864e5,t1=Date.now()+7*864e5;const X=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr);
  const ws=allWeights().filter(p=>+p.d>=t0);const g={pl,pr,pt,pb,W,H};let h=tlAxis(t0,t1,X,g);
  C.forEach(c=>{const col=cycCol(c),x=X(+c.s),w=Math.max(4,X(+cycEnd(c))-x),y=pt+lanes.indexOf(cycShort(c))*(laneH+4);
    h+='<rect x="'+x+'" y="'+top+'" width="'+w+'" height="'+(H-top-pb)+'" fill="'+col+'" opacity=".06"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+laneH+'" rx="5" fill="'+col+'" fill-opacity="'+(c.est?.25:.45)+'" stroke="'+col+'"'+(c.est?' stroke-dasharray="4 3"':"")+'/>'+(()=>{const d=doseTxt(c).replace(/ \(.*\)$/,"");const lab=[cycShort(c)+" · "+d,d].find(t=>t.length*6.3+12<=w);return lab?'<text x="'+(x+6)+'" y="'+(y+13)+'" font-size="11" fill="#e6f1ff">'+esc(lab)+"</text>":""})()});
  if(ws.length>1){const vs=ws.map(p=>p.v),lo=Math.floor(Math.min(...vs)-2),hi=Math.ceil(Math.max(...vs)+2);const Y=v=>top+(hi-v)/(hi-lo)*(H-top-pb);
    h+='<path d="'+liftPath(ws,X,Y)+'" fill="none" stroke="#e6f1ff" stroke-opacity=".8" stroke-width="1.6"/>';[lo,hi].forEach(v=>{h+='<text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#8aa3bf">'+esc(fmt(v,"lb").replace(/ (lb|kg)$/,""))+"</text>"})}
  else h+='<text x="'+W/2+'" y="'+(H-60)+'" text-anchor="middle" font-size="12" fill="#8aa3bf">No weigh-ins in this period</text>';
  sv.innerHTML=h}
function renderAll(){build();drawTop();drawBody();drawDetail();drawChips();drawGrid();drawProgress();drawAppeal();drawFfmi();drawFrame();drawBuilds();drawLifts();drawNut();drawCycles()}

/* ---------- Events ---------- */
function select(k){S.sel=k;try{localStorage.setItem("pcc-sel",k)}catch(e){}drawBody();drawDetail();drawGrid();if(window.innerWidth<880)$("detail").scrollIntoView({behavior:"smooth",block:"start"})}
$("detail").addEventListener("click",e=>{const b=e.target.closest(".prel");if(b)select(b.dataset.k)});
$("body").addEventListener("click",e=>{const p=e.target.closest(".part");select(p?p.dataset.k:"__overall")});
$("body").addEventListener("keydown",e=>{const p=e.target.closest(".part");if(p&&(e.key==="Enter"||e.key===" ")){e.preventDefault();select(p.dataset.k)}});
$("grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c){select(c.dataset.k);$("detail").scrollIntoView({behavior:"smooth",block:"center"})}});
$("fchips").addEventListener("click",e=>{const c=e.target.closest(".fchip");if(c){S.grp=c.dataset.g;drawChips();drawGrid()}});
$("q").addEventListener("input",e=>{S.q=e.target.value.trim().toLowerCase();drawGrid()});
$("sort").addEventListener("change",e=>{S.sort=e.target.value;drawGrid()});
$("pchips").addEventListener("click",e=>{const c=e.target.closest(".fchip");if(c){S.per=c.dataset.p;drawProgress()}});
$("psort").addEventListener("change",e=>{S.psort=e.target.value;drawProgress()});
const openRow=tr=>{if(tr&&tr.dataset.k){select(tr.dataset.k);$("detail").scrollIntoView({behavior:"smooth",block:"center"})}};
$("ptab").addEventListener("click",e=>openRow(e.target.closest("tr")));
["atab","ftab"].forEach(id=>{$(id).addEventListener("click",e=>openRow(e.target.closest("tr")));$(id).addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openRow(e.target.closest("tr"))}})});
$("ptab").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openRow(e.target.closest("tr"))}});
$("blist").addEventListener("click",e=>{const b=e.target.closest(".brow");if(b){S.build=b.dataset.b;drawBuilds()}});
$("lcards").addEventListener("click",e=>{const c=e.target.closest(".lcard");if(c)pickLift(c.dataset.lift,true)});
const prRow=e=>{const tr=e.target.closest("tr[data-lift]");if(tr)pickLift(tr.dataset.lift,true)};$("lprs").addEventListener("click",prRow);$("lprs").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();prRow(e)}});
$("lsel").addEventListener("change",e=>pickLift(e.target.value,false));
$("lmode").addEventListener("click",e=>{const b=e.target.closest("button");if(b){S.lmode=b.dataset.m;$("lmode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));drawLiftChart()}});
$("lbw").addEventListener("change",e=>{S.lbw=e.target.checked;drawLiftChart()});
function pickLift(ex,scroll){S.lift=ex;try{localStorage.setItem("pcc-lift",ex)}catch(e){}drawLifts();if(scroll)$("liftChart").scrollIntoView({behavior:"smooth",block:"center"})}
function setUnits(cm){useCm=cm;try{localStorage.setItem("pcc-units",cm?"cm":"in")}catch(e){}$("uIn").setAttribute("aria-pressed",String(!cm));$("uCm").setAttribute("aria-pressed",String(cm));renderAll()}
$("uIn").addEventListener("click",()=>setUnits(false));$("uCm").addEventListener("click",()=>setUnits(true));
$("uIn").setAttribute("aria-pressed",String(!useCm));$("uCm").setAttribute("aria-pressed",String(useCm));
const ro=new ResizeObserver(()=>{drawCycChart();drawHist(curM());drawRadar();drawNut();drawLvlHist();drawFfmi();drawLiftChart()});ro.observe($("ffmiChart"));ro.observe($("liftChart"));ro.observe($("cycChart"));ro.observe($("detail"));ro.observe($("histp"));ro.observe($("radar"));ro.observe($("ncal"));ro.observe($("lvlHist"));
$("nDate").value=localISO(new Date());

["ffmiChart","liftChart"].forEach(id=>{const el=$("tl-"+id);if(el)el.outerHTML=tlBar(id)});
renderAll();



/* ---------- Notion (via this app's server: /api/data) ---------- */
function setSync(state,txt){$("syncDot").className="dot"+(state==="live"?" live":state==="err"?" err":"");$("syncTxt").textContent=txt}
const KEYS=["log","sc","bm","nu","li","pr"];
let lastAt=0,syncing=false;
const timeTxt=t=>new Date(t).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
function goLogin(){location.href="/login?next="+encodeURIComponent(location.pathname)}

/* Height, age and header label come from the server's PROFILE_* env vars. */
function setProfile(p){if(!p)return;HEIGHT_IN=p.height_in||70;HEIGHT_M=HEIGHT_IN*.0254;AGE=p.age||30;const ht=Math.floor(HEIGHT_IN/12)+"'"+Math.round(HEIGHT_IN%12)+'"';
  $("plabel").textContent=[p.label,ht].filter(Boolean).join(" · ");document.querySelectorAll(".pht").forEach(e=>e.textContent=ht)}
/* Show the last data this browser saw while the live request runs. */
try{const c=JSON.parse(localStorage.getItem("pcc-data")||"null");if(c&&c.data){setProfile(c.profile);KEYS.forEach(k=>{if(Array.isArray(c.data[k]))S.raw[k]=c.data[k]});lastAt=c.at||0;renderAll();setSync("snap","Last synced "+new Date(lastAt).toLocaleString()+" · syncing…")}else setSync("snap","Syncing with Notion…")}catch(e){}

async function refresh(){if(syncing)return;syncing=true;$("refresh").disabled=true;setSync("snap","Syncing…");
  try{const r=await fetch("/api/data",{cache:"no-store"});
    if(r.status===401){goLogin();return}
    const j=await r.json().catch(()=>null);
    if(!r.ok||!j||!j.data){setSync("err",(j&&j.error)||"Couldn't reach Notion ("+r.status+"). Showing last data.");return}
    setProfile(j.profile);KEYS.forEach(k=>{if(Array.isArray(j.data[k]))S.raw[k]=j.data[k]});
    lastAt=Date.now();renderAll();
    try{localStorage.setItem("pcc-data",JSON.stringify({data:S.raw,at:lastAt,profile:j.profile}))}catch(e){}
    const bad=Object.keys(j.errors||{});
    if(bad.length)setSync("err","Synced "+(KEYS.length-bad.length)+"/"+KEYS.length+" tables · "+j.errors[bad[0]]);
    else setSync("live","Live from Notion · "+KEYS.length+"/"+KEYS.length+" tables · "+timeTxt(lastAt));
  }catch(e){setSync("err","Offline or server unreachable. Showing last data.")}
  finally{syncing=false;$("refresh").disabled=false}}
$("refresh").addEventListener("click",refresh);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&Date.now()-lastAt>60000)refresh()});
refresh();

/* ---------- Save a nutrition day (/api/nutrition) ---------- */
$("nform").addEventListener("submit",async e=>{e.preventDefault();const msg=$("nmsg");
  const g=id=>{const v=$(id).value;return v===""?null:Number(v)};
  const body={date:$("nDate").value,weight:g("nW"),calories:g("nCal"),protein:g("nPro"),carbs:g("nCarb"),fat:g("nFat"),notes:$("nNote").value.trim()};
  if(body.weight==null&&body.calories==null){msg.textContent="Enter at least a weight or calories.";return}
  $("nSave").disabled=true;msg.textContent="Saving…";
  try{const r=await fetch("/api/nutrition",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    if(r.status===401){goLogin();return}
    const j=await r.json().catch(()=>({}));
    if(!r.ok){msg.textContent=j.error||"Couldn't save ("+r.status+").";return}
    msg.textContent="Saved "+fmtDate(parseDay(body.date))+" to Notion.";["nW","nCal","nPro","nCarb","nFat","nNote"].forEach(id=>$(id).value="");
    refresh()}
  catch(err){msg.textContent="No answer from the server. The day may have saved: press Sync Notion and check before saving again."}
  finally{$("nSave").disabled=false}});

/* ---------- AI analysis (/api/analyze → Claude) ---------- */
function brief(){return{today:localISO(new Date()),height_in:HEIGHT_IN,age:AGE,metrics:S.M.map(m=>({key:m.k,label:m.label,unit:m.unit,group:m.grp,now:m.now,start:m.start,readings:m.series.length,tier:tierName(m),level_0_to_6:m.L,next_tier:nextTier(m),top_pct_of_us_men:m.pct!=null?r2(100-m.pct):null,trend_per_week:slopeWk(m)!=null?r2(slopeWk(m)):null,attraction_tier:m.A&&m.now!=null?APPEAL_NAMES[appealIdx(m)]:undefined,attraction_thresholds:m.A||undefined,cadence:m.cad||undefined})),
  frame:Object.fromEntries(Object.entries(S.frame||{}).map(([k,x])=>[k,x?x.v:null])),natural_potential_casey_butt:(p=>p?{max_ffmi:p.ffmi,max_lean_lb:p.lean,max_weight_at_10pct_lb:p.weight,max_circumferences_in:Object.fromEntries(Object.entries(p.max).map(([k,v])=>[k,r2(v)]))}:null)(potential()),largest_asymmetry:S.asymPart||null,
  overall_level_0_to_6:(o=>o?o.L:null)(physNow()),whole_physique_breakdown:(o=>o?o.parts.map(p=>({area:p.name,weight_pct:p.w,level_0_to_6:p.L!=null?r2(p.L):null})):null)(physNow()),
  builds:S.builds.map(b=>{const mm=match(b);return{name:b.name,reached_pct:mm.p,avg_distance_sd:mm.dist,biggest_gaps:mm.g.filter(x=>!x.reached).sort((p,q)=>q.z-p.z).slice(0,4).map(x=>({stat:x.lab,you:x.v,build:x.t,gap:x.gap,gap_in_sd:x.z}))}}),compounds_and_cycles:(S.cyc||[]).map(c=>{const st=cycStats(c);return{compound:c.name,category:c.cat,start:localISO(c.s),end:c.e?localISO(c.e):"ongoing",dose:doseTxt(c),dose_is_estimated:c.est,weeks:st.weeks,bodyweight_lb_per_week_before:st.before.wSlope!=null?r2(st.before.wSlope):null,bodyweight_lb_per_week_during:st.during.wSlope!=null?r2(st.during.wSlope):null,calories_before:st.before.cal,calories_during:st.during.cal,strength_pct_per_month_before:st.strB,strength_pct_per_month_during:st.strD??st.strDall,lean_mass_change_lb:st.lean?r2(st.lean.to-st.lean.from):null,expected_lean_gain_lb:st.theory.lean||null,notes:c.notes||undefined}}),scans:S.rows.filter(r=>r.scanBf!=null).map(r=>({date:localISO(r.date),type:r.scanType,body_fat_pct:r.scanBf,lean_mass_lb:r.scanLean,skeletal_muscle_lb:r.scanSmm,visceral_fat_cm2:r.scanVfa,bmr_kcal:r.scanBmr,phase_angle:r.scanPa,ecw_tbw:r.scanEcw,weight_lb:r.w})),lifts:liftBrief(),nutrition_last_14:S.nut.slice(-14).map(n=>({date:localISO(n.d),weight_lb:n.w,kcal:n.cal,protein:n.p,carbs:n.c,fat:n.f}))}}
function showAI(r,at){if(!r)return;const o=$("aiOut");o.innerHTML="";const hl=document.createElement("div");hl.className="aihl";hl.textContent=r.headline||"";o.appendChild(hl);
  if(r.summary){const p=document.createElement("p");p.className="sub";p.style.fontSize="15px";p.textContent=r.summary;o.appendChild(p)}
  const g=document.createElement("div");g.className="aig";
  (r.cards||[]).slice(0,8).forEach(c=>{const m=M(c.metric);const el=document.createElement("div");el.className="aic";
    const k=document.createElement("span");k.className="k";const col={priority:"#ff5a3c",strength:"#7cf29a",watch:"#ffc24a",nutrition:"#5fd4ff"}[c.kind]||"#5fd4ff";k.style.color=col;k.textContent={priority:"Priority",strength:"Strength",watch:"Watch",nutrition:"Nutrition"}[c.kind]||"Note";
    const h=document.createElement("h4");h.textContent=c.title||"";const p=document.createElement("p");p.textContent=c.body||"";el.append(k,h);
    if(m&&m.L!=null){const w=document.createElement("div");w.innerHTML=barHTML(m.L,true);el.appendChild(w);el.style.cursor="pointer";el.addEventListener("click",()=>select(m.k))}
    el.appendChild(p);if(c.action){const a=document.createElement("p");a.style.color="#e6f1ff";a.textContent="→ "+c.action;el.appendChild(a)}g.appendChild(el)});
  o.appendChild(g);if(at){const t=document.createElement("p");t.className="sub";t.textContent="Generated "+new Date(at).toLocaleString();o.appendChild(t)}}
try{const c=JSON.parse(localStorage.getItem("pcc-ai")||"null");if(c)showAI(c.r,c.at)}catch(e){}
$("aiRun").addEventListener("click",async()=>{const b=$("aiRun");b.disabled=true;b.textContent="Analyzing…";$("aiOut").innerHTML='<p class="empty">Reading your numbers… (this can take up to a minute)</p>';
  const fail=t=>{$("aiOut").innerHTML="";const p=document.createElement("p");p.className="empty";p.textContent=t;$("aiOut").appendChild(p)};
  try{const r=await fetch("/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({brief:brief()})});
    if(r.status===401){goLogin();return}
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.result){fail(j.error||"Analysis failed ("+r.status+"). Try again.");return}
    const at=Date.now();showAI(j.result,at);try{localStorage.setItem("pcc-ai",JSON.stringify({r:j.result,at}))}catch(e){}}
  catch(err){fail("No answer from the server. Try again.")}
  finally{b.disabled=false;b.textContent="Run analysis"}});
}

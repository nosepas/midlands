import * as THREE from './three.module.min.js';
import {DIC} from './idiomes.js';
const $=i=>document.getElementById(i);
// ===== Idioma: els textos del codi són en català i fan de clau; idiomes.js en té la traducció =====
const GK="midlands-idioma",LANGS={ca:"Català",es:"Español",en:"English"};let lang="ca";try{const l=localStorage.getItem(GK);if(LANGS[l])lang=l}catch(e){}
const tr=k=>DIC[lang]?.[k]??k;
const tx=(a,...v)=>{let i=0;return tr(a.join("{}")).replace(/\{(\d?)\}/g,(m,d)=>v[d===""?i++:+d])};
// ===== Mapa: ciutats, mercats, cerveseres i connexions =====
const G5={blue:"#2f56a0",teal:"#1d7d74",maroon:"#96303a",gold:"#9a6a10",purple:"#63408f"};
const C={
 leek:["Leek",800,190,"blue",["cotto/manuf","cotto/carbo"]],belper:["Belper",1080,245,"teal",["cotto/manuf","carbo","ceramica"]],
 stoke:["Stoke-on-Trent",520,330,"blue",["cotto/manuf","ceramica/ferro","manuf"]],uttox:["Uttoxeter",814,460,"blue",["manuf/cervesa","cotto/cervesa"]],
 derby:["Derby",1060,530,"teal",["cotto/cervesa","cotto/manuf","ferro"]],stone:["Stone",520,570,"blue",["cotto/cervesa","manuf/carbo"]],
 burton:["Burton-upon-Trent",985,765,"maroon",["manuf/carbo","cervesa"]],stafford:["Stafford",520,770,"maroon",["manuf/cervesa","ceramica"]],
 cannock:["Cannock",640,950,"maroon",["manuf/carbo","carbo"]],tamworth:["Tamworth",985,955,"maroon",["cotto/carbo","cotto/carbo"]],
 nuneaton:["Nuneaton",1226,1121,"purple",["manuf/cervesa","cotto/carbo"]],coalbrook:["Coalbrookdale",195,1140,"gold",["ferro/cervesa","ferro","carbo"]],
 wolver:["Wolverhampton",452,1130,"gold",["manuf","manuf/carbo"]],walsall:["Walsall",770,1130,"maroon",["ferro/manuf","manuf/cervesa"]],
 dudley:["Dudley",480,1310,"gold",["carbo","ferro"]],birmingham:["Birmingham",820,1360,"purple",["cotto/manuf","manuf","ferro","manuf"]],
 coventry:["Coventry",1160,1351,"purple",["ceramica","manuf/carbo","ferro/manuf"]],kidder:["Kidderminster",400,1500,"gold",["cotto/carbo","cotto"]],
 redditch:["Redditch",840,1590,"purple",["manuf/carbo","ferro"]],worcester:["Worcester",480,1710,"gold",["cotto","cotto"]]};
const P={warrington:["Warrington",130,230,2,"Rebs 5 £","No s'usa amb 2 jugadors"],nottingham:["Nottingham",1300,390,2,"3 PV","No s'usa amb 2 jugadors"],
 shrewsbury:["Shrewsbury",115,850,1,"4 PV"],oxford:["Oxford",1270,1640,2,"Ingressos +2"],gloucester:["Gloucester",725,1870,2,"Desenvolupa gratis"]};
P.nottingham[2]=390;P.nottingham[1]=1282;P.warrington[2]=246;P.gloucester[2]=1862;
const F={farm1:[380,930],farm2:[250,1650]};
const L="warrington stoke b,stoke leek b,leek belper r,belper derby b,derby nottingham b,stoke stone b,stone uttox r,uttox derby r,stone stafford b,stone burton b,derby burton b,stafford cannock b,burton cannock r,burton tamworth b,farm1 cannock b,cannock wolver b,cannock walsall b,wolver walsall b,wolver coalbrook b,shrewsbury coalbrook b,coalbrook kidder b,wolver dudley b,walsall birmingham b,walsall tamworth r,tamworth birmingham b,tamworth nuneaton b,nuneaton coventry r,coventry birmingham b,birmingham dudley b,dudley kidder b,birmingham redditch r,birmingham oxford b,redditch oxford b,redditch gloucester b,gloucester worcester b,worcester kidder b - farm2,birmingham worcester b,birmingham nuneaton r,burton walsall c .36".split(",").map(s=>s.split(" "));
// cada connexió: extrem, extrem, tipus (b canal i via, r només via, c només canal), curvatura i, si en té, tercer extrem
const ends=i=>[L[i][0],L[i][1],...(L[i][4]?[L[i][4]]:[])],bend=(l,i)=>l[3]&&l[3]!="-"?+l[3]:((i%3)-1)*.12;
// connexions que surten d'un punt concret de la ciutat perquè no se'n solapi cap: a i b desplacen els extrems, q és el punt de control
const ATT={"burton-walsall":{a:[-70,60],b:[62,0],q:[825,880]},"burton-cannock":{a:[-70,-26],b:[55,-28]},"birmingham-oxford":{a:[0,55],b:[10,-55]},"redditch-oxford":{a:[0,20],b:[0,32]},"birmingham-worcester":{a:[-62,0]},"birmingham-nuneaton":{a:[0,-48],b:[-40,24]},"tamworth-birmingham":{b:[-20,0]}};
function geo(l,i){const o=ATT[l[0]+"-"+l[1]]||{},[x1,y1]=pos[l[0]].map((v,j)=>v+(o.a?.[j]||0)),[x2,y2]=pos[l[1]].map((v,j)=>v+(o.b?.[j]||0)),k=bend(l,i);return{x1,y1,x2,y2,qx:o.q?o.q[0]:(x1+x2)/2-(y2-y1)*k,qy:o.q?o.q[1]:(y1+y2)/2+(x2-x1)*k}}
const pos={};for(const k in C)pos[k]=C[k].slice(1,3);for(const k in P)pos[k]=P[k].slice(1,3);for(const k in F)pos[k]=F[k];
let sd=11;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
function art(cOn,rOn){sd=11;
 let s=`<rect width="1400" height="2000" fill="#cfdc9f"/>`;
 // camps de conreu, amb tanques vives
 const tones=["#dbe5ae","#c3d38e","#e8e3a6","#b9cd86","#d3dd9c","#efe6b4"];
 for(let y=0;y<13;y++)for(let x=0;x<9;x++){const X=x*165-60+rnd()*50,Y=y*165-60+rnd()*50,w=130+rnd()*70,h=110+rnd()*70,k=rnd()*36-18;
  s+=`<path d="M${X} ${Y+k}L${X+w} ${Y}L${X+w-k} ${Y+h}L${X+k} ${Y+h-k}Z" fill="${tones[rnd()*6|0]}" stroke="#93ab5e" stroke-width="2.5"/>`;
  if(rnd()<.4)for(let i=1;i<6;i++)s+=`<path d="M${X+i*w/6} ${Y+20}l0 ${h-40}" stroke="#a9bb6c" stroke-width="2" opacity=".7"/>`}
 // connexions
 // canal i via corren de costat: cadascun es desplaça en perpendicular al traçat
 let c="",r="";L.forEach((l,i)=>{const t=l[2],{x1,y1,x2,y2,qx,qy}=geo(l,i),z=l[4]&&pos[l[4]],mx=x1/4+qx/2+x2/4,my=y1/4+qy/2+y2/4;
  for(const[d,dx,dy]of[...(z?[[`M${z[0]} ${z[1]}L${mx} ${my}`,mx-z[0],my-z[1]]]:[]),[`M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`,x2-x1,y2-y1]]){let nx=-dy/Math.hypot(dx,dy),ny=dx/Math.hypot(dx,dy);if(nx<-.3||Math.abs(nx)<=.3&&ny>0){nx=-nx;ny=-ny}const g=q=>t=="b"?` transform="translate(${nx*q} ${ny*q})"`:"";
   if(t!="r")c+=`<g${g(-11)}><path d="${d}" stroke="#fbf6e8" stroke-width="28"/><path d="${d}" stroke="#2c6f9e" stroke-width="20"/><path d="${d}" stroke="#7fc0e0" stroke-width="12"/></g>`;
   if(t!="c")r+=`<g${g(12)}><path d="${d}" stroke="#fbf6e8" stroke-width="20"/><path d="${d}" stroke="#6b4425" stroke-width="16" stroke-dasharray="5 9"/><path d="${d}" stroke="#2c241c" stroke-width="8"/><path d="${d}" stroke="#d9cfb8" stroke-width="4"/></g>`}});
 s+=`<g fill="none">${cOn?c:""}${rOn?r:""}</g>`;
 // arbres i turons
 const way=[];L.forEach((l,i)=>{const{x1,y1,x2,y2,qx,qy}=geo(l,i);for(let u=0;u<=1;u+=.05)way.push([(1-u)**2*x1+2*u*(1-u)*qx+u*u*x2,(1-u)**2*y1+2*u*(1-u)*qy+u*u*y2]);if(l[4])for(let u=0;u<1;u+=.1)way.push([pos[l[4]][0]*(1-u)+x1*u/2+x2*u/2,pos[l[4]][1]*(1-u)+(y1+y2)/2*u])});
 const free=(x,y,m)=>!way.some(p=>Math.hypot(p[0]-x,p[1]-y)<58)&&!Object.values(pos).some(p=>Math.abs(p[0]-x)<m&&Math.abs(p[1]-y)<m+10);
 for(let i=0;i<110;i++){const x=40+rnd()*1320,y=130+rnd()*1830;if(!free(x,y,118))continue;
  s+=rnd()<.25?`<path d="M${x-34} ${y+12}Q${x-6} ${y-42} ${x+36} ${y+12}Z" fill="#8fae5a"/><path d="M${x-6} ${y-15}Q${x+16} ${y-12} ${x+36} ${y+12}H${x+4}Z" fill="#6f9145"/>`
   :`<ellipse cx="${x+4}" cy="${y+13}" rx="13" ry="5" fill="#5d7a38" opacity=".5"/><path d="M${x-2} ${y}h4v13h-4z" fill="#6b4425"/><circle cx="${x}" cy="${y-5}" r="12" fill="#4f8040"/><circle cx="${x-4}" cy="${y-9}" r="6" fill="#79a552"/>`}
 s+=`<path d="M150 52H730L710 90 730 128H150L170 90Z" fill="#96303a" stroke="#2c241c" stroke-width="4"/>`;
 // plecs del tauler i marc
 s+=`<g fill="none"><path d="M0 1000H1400M700 0V2000" stroke="#4a3a1a" stroke-width="3" opacity=".45"/><path d="M0 1004H1400M704 0V2000" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="9" y="9" width="1382" height="1982" rx="8" stroke="#2c241c" stroke-width="18"/><rect x="23" y="23" width="1354" height="1954" rx="6" stroke="#2c241c" stroke-width="20"/><rect x="23" y="23" width="1354" height="1954" rx="6" stroke="#f1e6c8" stroke-width="14"/></g>`;
 return s}
// ===== Fitxes: c cost, r recursos, vp punts, inc ingressos, lk enllaços, b cervesa per vendre, p cubs, n còpies =====
const t=(c,r,vp,inc,lk,n,o)=>({c,r,vp,inc,lk,n,...o}),cn={canal:1},rl={rail:1};
const T={
 manuf:{n:"Manufactura",f:"#e6d3ec",lv:[t(8,"C",3,5,2,1,{b:1,canal:1}),t(10,"I",5,1,1,2,{b:1}),t(12,"CC",4,4,0,1),t(8,"I",3,6,1,1,{b:1}),t(16,"C",8,2,2,2,{b:2}),t(20,"",7,6,1,1,{b:1}),t(16,"CI",9,4,0,1),t(20,"II",11,1,1,2,{b:1})]},
 cotto:{n:"Cotó",f:"#cfe6d8",lv:[t(12,"",5,5,1,3,{b:1,canal:1}),t(14,"C",5,4,2,2,{b:1}),t(16,"CI",9,3,1,3,{b:1}),t(18,"CI",12,2,1,3,{b:1})]},
 carbo:{n:"Mina de carbó",f:"#cfcfd3",res:"C",lv:[t(5,"",1,4,2,1,{p:2,canal:1}),t(7,"",2,7,1,2,{p:3}),t(8,"I",3,6,1,2,{p:4}),t(10,"I",4,5,1,2,{p:5})]},
 ferro:{n:"Fosa de ferro",f:"#f6c7ab",res:"I",lv:[t(5,"C",3,3,1,1,{p:4,canal:1}),t(7,"C",5,3,1,1,{p:4}),t(9,"C",7,2,1,1,{p:5}),t(12,"C",9,1,1,1,{p:6})]},
 cervesa:{n:"Cervesera",f:"#f7e08e",res:"B",lv:[t(5,"I",4,4,2,2,{canal:1}),t(7,"I",5,5,2,2),t(9,"I",7,5,2,2),t(9,"I",10,5,2,1,rl)]},
 ceramica:{n:"Ceràmica",f:"#c6dcf3",lv:[t(17,"I",10,5,1,1,{b:1,nodev:1}),t(0,"C",1,1,1,1,{b:1}),t(22,"CC",11,5,1,1,{b:2,nodev:1}),t(0,"C",1,1,1,1,{b:1}),t(24,"CC",20,5,1,1,{b:2,rail:1})]}};
const RM=["I","II","III","IV","V","VI","VII","VIII"],COL=["#6b46a8","#d4660f","#2e7d4f","#2a67a8"],SELL=["","cotto","manuf","ceramica","tot","cap"];
// espais de mercat, fitxes de mercat, cartes i rondes segons si sou 2, 3 o 4 (targeta de resum i fitxes reals)
const SPOTS=n=>["shrewsbury:0","oxford:0","oxford:1","gloucester:0","gloucester:1",...(n>2?["warrington:0","warrington:1"]:[]),...(n>3?["nottingham:0","nottingham:1"]:[])];
const MTILES=n=>[1,2,4,5,5,...(n>2?[3,5]:[]),...(n>3?[2,1]:[])];
const RN=()=>({2:10,3:9,4:8})[S.n],Q=()=>[...Array(S.n).keys()];
const KS=Object.keys(T);
for(const k of KS){const n=T[k].n;Object.defineProperty(T[k],"n",{get:()=>tr(n)})}
for(const k in P){const b=P[k][4];Object.defineProperty(P[k],4,{get:()=>tr(b)})}
let S,hist=[];
// ===== Cartes. "L:ciutat", "I:indústria", "WL" i "WI" són els comodins =====
const DECK=n=>{const x=n-2,o=(e,t)=>Object.entries(e).flatMap(([k,c])=>Array(Array.isArray(c)?c[x]:c).fill(t+k));
 return[...o({belper:[0,0,2],derby:[0,0,3],leek:[0,2,2],stoke:[0,3,3],stone:[0,2,2],uttox:[0,1,2],stafford:2,burton:2,cannock:2,tamworth:1,walsall:1,coalbrook:3,dudley:2,kidder:2,wolver:2,worcester:2,birmingham:3,coventry:3,nuneaton:1,redditch:1},"L:"),...o({ferro:4,carbo:[2,2,3],"manuf/cotto":[0,6,8],ceramica:[2,2,3],cervesa:5},"I:")]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// reparteix les cartes que queden per jugar a l'era: 8 a cada mà i la resta a la pila
function deal(q,left){const N=q.n,d=shuffle(DECK(N));q.disc=d.splice(0,d.length-left);const h=Math.min(8,left/N|0);q.hand=Array.from({length:N},()=>d.splice(0,h));q.deck=d;q.act=0;q.last="";q.devn=0;return q}
// un barril al costat de cada fitxa de mercat que no sigui buida
const beers=port=>Object.fromEntries(Object.keys(port).map(k=>[k,port[k]>0&&port[k]<5?1:0]));
// noms: els que s'han escrit en crear la partida o, si no, "Jugador 1"...
const nom=q=>{const n=S.names?.[q];return !n||DEF.test(n)?tx`Jugador ${q+1}`:n},DEF=/^(Jugador|Player) \d$/,deN=q=>lang=="en"?nom(q):(lang=="ca"&&/^h?[aeiouàèéíòóú]/i.test(nom(q))?"d'":"de ")+nom(q),esc=t=>t.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
function fresh(n=2,names,intro=0){const m=shuffle(MTILES(n)),port=Object.fromEntries(SPOTS(n).map((k,i)=>[k,m[i]])),order=shuffle([...Array(n).keys()]),a=v=>Array(n).fill(v);
 return deal({v:8,n,intro,debt:null,then:"",names:Array.from({length:n},(_,i)=>names?.[i]||tx`Jugador ${i+1}`),mb:beers(port),free:0,inc:a(10),vp:a(0),lk:a(14),ln:{},era:1,cur:order[0],order,pos:0,round:1,spent:a(0),due:0,sel:null,msg:tx`Per sorteig comença: ${names?.[order[0]]||tx`Jugador ${order[0]+1}`}. Prem «Mostra les cartes».`,on:{},port,coal:[1,2,2,2,2,2,2],iron:[0,2,2,2,2],
  pl:a(0).map(()=>({money:17,st:Object.fromEntries(KS.map(k=>[k,T[k].lv.map(l=>l.n)]))}))},DECK(n).length-n)}
// partides desades amb la versió anterior: s'hi afegeixen ingressos i enllaços
function migrate(q){if(q&&q.v==3&&q.on){q.v=4;q.inc=[10,10];q.vp=[0,0];q.lk=[14,14];q.ln={};for(const u of Object.values(q.on))if(u.flip)q.inc[u.p]+=T[u.k].lv[u.i].inc}if(q&&q.v==4&&q.port){q.v=5;q.mb=beers(q.port);q.free=0}
 if(q&&q.v==5&&q.on){q.v=6;q.n=2;deal(q,Math.max(0,4*(11-q.round)-(q.era==1&&q.round==1?2:0)-q.pos*(q.era==1&&q.round==1?1:2)))}
 if(q&&q.v==6&&q.on){q.v=7;q.n=2}
 // les connexions Coventry-Oxford i cervesera-Worcester no existien al tauler real: es tornen a la pila
 if(q&&q.v==7&&q.ln){q.v=8;for(const i of[L.findIndex(l=>l[0]=="birmingham"&&l[1]=="oxford"),L.findIndex(l=>l[0]=="birmingham"&&l[1]=="nuneaton")])if(q.ln[i]!=null){q.lk[q.ln[i]]++;delete q.ln[i]}}return q}
// pista: 0-10 un espai per nivell, 11-30 dos, 31-60 tres, 61-99 quatre
const lvl=p=>p<=10?p-10:p<=30?Math.ceil((p-10)/2):p<=60?10+Math.ceil((p-30)/3):Math.min(30,20+Math.ceil((p-60)/4));
const topOf=L=>L<=0?L+10:L<=10?10+2*L:L<=20?30+3*(L-10):L>=30?99:60+4*(L-20);
const sg=n=>(n<0?"−£":"+£")+Math.abs(n);
// les mines, foses i cerveseres que es giren perquè se'ls acaben els cubs s'anoten a S.news per avisar-ne l'amo
function flip(u){if(!u.flip){u.flip=1;const a=lvl(S.inc[u.p]);S.inc[u.p]=Math.min(99,S.inc[u.p]+T[u.k].lv[u.i].inc);
 if(T[u.k].res)(S.news??=[]).push({p:u.p,by:S.cur,k:u.k,i:u.i,c:city(Object.keys(S.on).find(id=>S.on[id]==u)),a,b:lvl(S.inc[u.p])})}}
// cartell per a l'amo: de seguida si és el seu torn, o quan li torna a tocar
function tell(){if(S.note||S.due||S.cd||pend||drag||S.debt!=null||S.over)return;const v=(S.news||[]).filter(n=>n.p==S.cur);if(!v.length)return;S.news=S.news.filter(n=>n.p!=S.cur);
 S.note={news:v,title:v.length>1?tx`Fitxes esgotades`:tx`Fitxa esgotada`,head:[tx`Ingressos`,tx`Punts`],text:tx`Ara cobres ${sg(lvl(S.inc[S.cur]))} cada ronda. Els punts es compten al final de l'era.`}}
const KEY="midlands-partida-3";
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// tria pendent: quan el reglament deixa escollir d'on surt un recurs, el jugador l'arrossega o el toca
// opts: "T"+casella o "P"+mercat; go rep la llista de tries fetes
let pend=null,picks=[];
const ask=(opts,x,z,m,text,fn,sales)=>{pend={opts,x,z,m,go:fn,picks:[...picks],sales};picks=[];say(text);return 0};
const choose=src=>{const q=pend;pend=null;picks=[...q.picks,src];q.go(picks);picks=[]};
// carta que es gasta: la triada abans o, si no n'hi ha cap de bona, es demana
let shown=false,selc=null,sel3=null,useC=null;
const acts=()=>S.era==1&&S.round==1?1:2;
const card=(valid,x,z,m,fn,more)=>{const h=S.hand[S.cur],i=useC??selc;if(i!=null&&h[i]&&valid(h[i]))return i;
 pend={opts:[],x,z,m,go:fn,picks:[...picks],card:valid,...more};picks=[];selc=null;sel3=null;say(shown?tx`Tria la carta que gastes.`:tx`Destapa les teves cartes i tria la que gastes.`);return -1};
function spend(i,kind){const c=S.hand[S.cur].splice(i,1)[0];if(c[0]!="W")S.disc.push(c);S.act++;S.last=kind;S.devn=kind=="dev"?1:0;selc=null}
const may=()=>S.over?(say(tx`La partida s'ha acabat.`),0):S.round>RN()?(say(tx`L'era s'ha acabat: prem «Puntuar l'era».`),0):S.act>=acts()?(say(acts()==1?tx`A la primera ronda només hi ha una acció. Prem «Acabar torn».`:tx`Ja has fet les dues accions. Prem «Acabar torn».`),0):1;
// una segona fitxa desenvolupada, més vendes o una segona via poden formar part de l'acció ja començada
const goes=k=>k=="link"?S.last=="rail"||may():k=="beer"?S.last=="sell"||may():k=="loan"?may():S.free||S.last=="dev"&&S.devn<2||may();
const cityHas=(q,c)=>{const n=net(q);return !n.size||n.has(c)};
const fits=(c,id,k)=>{const x=city(id);return c=="WL"?!F[x]:c=="WI"?cityHas(S.cur,x):c[0]=="L"?c.slice(2)==x:c.slice(2).split("/").includes(k)&&cityHas(S.cur,x)};
// casella on hi cap la fitxa: buida, o ocupada per una de nivell més baix de la mateixa indústria
function spot(id,k){if(!SL[id].o.split("/").includes(k))return 0;const u=S.on[id];if(!u)return 1;const i=low(S.pl[S.cur],k);if(u.k!=k||i<=u.i)return 0;if(u.p==S.cur)return 1;
 return T[k].res&&k!="cervesa"&&!Object.values(S.on).some(w=>w.k==k&&w.cu>0)&&!(k=="carbo"?S.coal:S.iron).some(n=>n>0)?1:0}
function pass(){if(owes()||!may())return;const h=card(()=>1,0,0,undefined,pass);if(h<0)return;mark();spend(h,"pass");say(tx`Has passat aquesta acció.`)}
function scout(){if(owes()||!may())return;const h=S.hand[S.cur];if(h.some(c=>c[0]=="W"))return say(tx`No pots explorar si ja tens un comodí.`);if(h.length<3)return say(tx`Per explorar calen 3 cartes.`);pend=null;selc=null;sel3=[];say(tx`Tria les 3 cartes que descartes.`)}
function play(i){const h=S.hand[S.cur];
 if(pend?.card){if(!pend.card(h[i]))return say(tx`Aquesta carta no serveix aquí. Tria'n una de les marcades.`);const q=pend;pend=null;picks=q.picks;useC=i;q.go(picks);picks=[];useC=null;return}
 if(sel3){sel3=sel3.includes(i)?sel3.filter(x=>x!=i):[...sel3,i];if(sel3.length==3){const v=[...sel3].sort((a,b)=>b-a);mark();v.forEach(x=>S.disc.push(h.splice(x,1)[0]));h.push("WL","WI");S.act++;S.last="scout";sel3=null;return say(tx`Has explorat: tens un comodí de ciutat i un d'indústria.`)}return sync()}
 selc=selc==i?null:i;sync()}
const askMat=(o,x,z,m,fn)=>ask(o.ask.map(i=>"T"+i),x,z,m,tx`Tria d'on surt ${o.x=="C"?tx`el carbó`:tx`el ferro`}: arrossega un cub de les fitxes marcades en groc.`,fn);
const mark=()=>{pend=null;sel3=null;hist.push(JSON.stringify(S));if(hist.length>80)hist.shift()};
const say=m=>{S.msg=m;sync()};
const low=(p,k)=>p.st[k].findIndex(n=>n>0);
const restr=l=>S.era==2&&l.canal?tx`només es construeix a l'Era dels Canals`:S.era==1&&l.rail?tx`només es construeix a l'Era del Ferrocarril`:"";
const cubes=(k,i)=>{const I=T[k],l=I.lv[i];return !I.res?0:I.res=="B"?(i==0||S.era==1?1:2):l.p};
const pts=q=>Object.values(S.on).filter(t=>t.p==q&&t.flip).reduce((a,t)=>a+T[t.k].lv[t.i].vp,0);
// segona via de la mateixa acció: es pot afegir mentre no s'hagi triat la carta o no s'hagi pagat la primera
const rail2=()=>S.era==2&&S.last=="rail"&&S.debt==null&&!!(S.due||S.cd);
const busy=k=>!(k=="link"&&rail2())&&owes();
// barrils que valen per a la segona via
const railBeer=i=>{const d=dist(...ends(i));return Object.entries(S.on).filter(([x,u])=>u.k=="cervesa"&&u.cu>0&&(u.p==S.cur||d[city(x)]!=null)).map(([x])=>"T"+x)};
const CARD=()=>(shown?tx`Tria la carta que gastes.`:tx`Destapa les teves cartes i tria la que gastes.`)+(rail2()&&L.some((_,i)=>canLink(i))?" "+tx`O posa abans una segona via: £10 més, un carbó i un barril.`:"");
// la via ja és posada però encara falta la carta: S.cd guarda el tram (més 1)
const cardDue=()=>{const e=E[S.cd-1];return{opts:[],x:e.x,z:e.z,picks:[],card:()=>1,cd:1,go(){const h=useC;mark();const c=S.hand[S.cur].splice(h,1)[0];if(c[0]!="W")S.disc.push(c);S.cd=0;selc=null;say(S.due?PAY().trim():tx`Carta gastada.`)}}};
const owes=()=>S.cd?(say(CARD()),1):S.debt!=null?(say(tx`Primer, ${nom(S.debt)} ha de vendre una fitxa per pagar £${-S.pl[S.debt].money}. Toca una de les marcades en groc.`),1):S.due?(say(tx`Primer paga: arrossega les £${S.due} al costat del teu personatge.`),$("paga")?.classList.add("shake"),1):0;
const PAY=()=>S.due?tx` Arrossega les £${S.due} al costat del teu personatge.`:"";
function pay2(){mark();const v=S.due;S.spent[S.cur]+=v;S.due=0;say(tx`Pagat. Aquesta ronda has gastat £${S.spent[S.cur]}.`+(S.cd?" "+CARD():""))}
function endTurn(){if(owes())return;if(S.round>RN())return endEra();const left=acts()-S.act;
 if(left>0&&S.hand[S.cur].length)return say(tx`Encara et ${left>1?tx`queden 2 accions`:tx`queda 1 acció`}. Si no la vols fer, prem Passar, al costat de les cartes.`);
 mark();while(S.hand[S.cur].length<8&&S.deck.length)S.hand[S.cur].push(S.deck.pop());
 S.sel=null;S.free=0;S.act=0;S.last="";S.devn=0;shown=false;selc=null;S.pos++;let m="";
 if(S.pos>=S.n){const g=S.spent,b=S.order,last=S.era==2&&S.round>=RN();S.order=[...b].sort((x,y)=>g[x]-g[y]);m=1;const gain=Q().map(q=>last?"–":income(q));
  // cartell de fi de ronda, amb els jugadors en l'ordre de la ronda següent
  S.note={title:tx`Fi de la ronda ${S.round} de ${RN()}`,head:[tx`Gastat`,tx`Ingressos`],rows:S.order.map(q=>({q,c:["£"+g[q],gain[q]]}))};S.spent=Q().map(()=>0);S.pos=0;S.round++}
 S.cur=S.order[S.pos];S.then=S.round>RN()?(S.era==1?tx`S'ha acabat l'Era dels Canals`:tx`S'ha acabat la partida`)+tx`: prem «Puntuar l'era».`:`${nom(S.cur)}, ${m?tx`comences tu`:tx`és el teu torn`}.`;
 {const x=m?settle():"";if(m)S.note.text=x+(S.debt==null?S.then:"");say(x+(S.debt==null?S.then:""))}if(view=="mat"||view=="all"&&S.n>2)look(view)}
const income=q=>{const L=lvl(S.inc[q]);S.pl[q].money+=L;return sg(L)};
// qui no pot pagar els ingressos negatius ven fitxes seves per la meitat del cost (tria ell) i, si no en té, perd punts
const half=u=>T[u.k].lv[u.i].c>>1,sellable=q=>Object.keys(S.on).filter(id=>S.on[id].p==q&&half(S.on[id])>0);
function settle(){let x="";S.debt=null;
 for(const q of Q())while(S.pl[q].money<0){const p=S.pl[q],own=sellable(q);
  if(!own.length){const f=-p.money,l=Math.min(S.vp[q],f);S.vp[q]-=l;p.money=0;x+=tx`${nom(q)} no pot pagar £${f}: perd ${l} ${l==1?tx`punt`:tx`punts`}. `;break}
  if(own.length==1){x+=cash(own[0]);continue}
  S.debt=q;return x+tx`${nom(q)} ha de pagar £${-p.money}: tria quina fitxa seva ven per la meitat del cost.`}
 return x}
function cash(id){const u=S.on[id],v=half(u);S.pl[u.p].money+=v;delete S.on[id];return tx`${nom(u.p)} ven la fitxa de ${place1(city(id))} per £${v}. `}
function payDebt(id){if(!sellable(S.debt).includes(id))return say(tx`Tria una fitxa ${deN(S.debt)} de les marcades en groc.`);mark();const x=cash(id),y=settle();say(x+y+(S.debt==null?S.then:""))}
const place1=k=>C[k]?.[0]||P[k]?.[0]||tr(tx`la cervesera rural`);
function loan(){if(owes()||!may())return 0;const L=lvl(S.inc[S.cur])-3;if(L<-10)return say(tx`No pots demanar més préstecs: els ingressos baixarien de −10.`),0;
 const h=card(()=>1,PU[S.cur].x+.8,PU[S.cur].z+.75,undefined,loan,{loan:1});if(h<0)return 0;mark();spend(h,"loan");S.sel=null;S.inc[S.cur]=topOf(L);S.pl[S.cur].money+=30;spawn={x:PU[S.cur].x+.8,z:PU[S.cur].z+.75};say(tx`Préstec de £30. Els teus ingressos passen a ${sg(L)} per ronda.`);return 1}
// punts d'un enllaç: els símbols d'enllaç de les fitxes girades dels dos extrems; cada mercat en val 2
const linkPts=i=>ends(i).reduce((a,k)=>a+(P[k]?2:0)+Object.entries(S.on).filter(([id,u])=>city(id)==k&&u.flip).reduce((b,[,u])=>b+T[u.k].lv[u.i].lk,0),0);
function endEra(){if(owes())return;if(S.over)return say(tx`La partida s'ha acabat. Per tornar a jugar: Opcions, Partida nova.`);mark();S.sel=null;const a=Q().map(()=>0),b=Q().map(pts);for(const i in S.ln)a[S.ln[i]]+=linkPts(i);Q().forEach(q=>S.vp[q]+=a[q]+b[q]);
 const best=x=>[...Q()].sort(x),rank=(x,y)=>S.vp[y]-S.vp[x]||S.inc[y]-S.inc[x]||S.pl[y].money-S.pl[x].money;
 const board=(title,ord,text,ex)=>{S.note={title,head:[tx`Enllaços`,tx`Fitxes`,...(ex?[tx`Extra`]:[]),tx`Total`],rows:ord.map(q=>({q,c:[a[q],b[q],...(ex?[ex[q]]:[]),S.vp[q]]})),text};say(text)};
 const win=ex=>{S.over=1;const o=best(rank);board(tx`S'ha acabat la partida`,o,rank(o[0],o[1])?tx`Guanya ${nom(o[0])}!`:tx`Empat!`,ex)};
 S.free=0;
 // introducció: només canals, amb punts extra per diners, ingressos i fitxes girades de nivell II o més
 if(S.intro){const e=Q().map(q=>Math.min(15,Math.max(0,S.pl[q].money)>>2)+lvl(S.inc[q])+Object.values(S.on).filter(u=>u.p==q&&u.flip&&u.i>0).reduce((t,u)=>t+T[u.k].lv[u.i].vp,0));Q().forEach(q=>S.vp[q]+=e[q]);S.ln={};return win(e)}
 if(S.era==1){S.mb=beers(S.port);S.ln={};S.lk=Q().map(()=>14);for(const id in S.on)if(S.on[id].i==0)delete S.on[id];S.era=2;S.round=1;deal(S,DECK(S.n).length);shown=false;board(tx`S'ha acabat l'Era dels Canals`,best((x,y)=>S.vp[y]-S.vp[x]),tx`Comença l'Era del Ferrocarril: es retiren els canals i les fitxes de nivell I.`)}
 else win()}
// ===== Regles =====
const city=id=>id.split(":")[0];
// distància per enllaços construïts, de qualsevol jugador
function dist(...f){const d={},q=[...f],A={};f.forEach(x=>d[x]=0);for(const i in S.ln){const e=ends(i);e.forEach(a=>e.forEach(b=>{if(a!=b)(A[a]??=[]).push(b)}))}while(q.length){const x=q.shift();(A[x]||[]).forEach(y=>{if(d[y]==null){d[y]=d[x]+1;q.push(y)}})}return d}
const toPort=d=>Object.keys(P).some(k=>d[k]!=null);
function plan(r,...at){const take={},o={coal:[...S.coal],iron:[...S.iron],extra:0,take},d=dist(...at);let n=0;
 for(const x of[...r].sort()){const k=x=="C"?"carbo":"ferro",m=x=="C"?"coal":"iron";
  let c=Object.entries(S.on).filter(([id,u])=>u.k==k&&u.cu>(take[id]||0)&&(x=="I"||d[city(id)]!=null)).map(([id])=>id);
  if(x=="C"){const b=Math.min(...c.map(id=>d[city(id)]));c=c.filter(id=>d[city(id)]==b)}
  if(c.length){let id=c[0];if(c.length>1){id=picks[n++]?.slice(1);if(!c.includes(id))return{ask:c,x}}take[id]=(take[id]||0)+1;continue}
  if(x=="C"&&!toPort(d))return null;
  const j=o[m].findIndex(v=>v>0);if(j<0)o.extra+=x=="C"?8:6;else{o.extra+=j+1;o[m][j]--}}
 o.n=n;return o}
const NOCOAL=tx`Falta carbó: cal un camí d'enllaços fins a una mina amb carbó o fins a un mercat (Shrewsbury, Oxford, Gloucester, Warrington o Nottingham).`;
// xarxa pròpia: ciutats amb fitxa teva o tocades per un enllaç teu
const net=q=>{const n=new Set(Object.entries(S.on).filter(([,u])=>u.p==q).map(([id])=>city(id)));for(const i in S.ln)if(S.ln[i]==q)ends(i).forEach(x=>n.add(x));return n};
const linkOk=i=>{if(S.ln[i]!=null||L[i][2]==(S.era==1?"r":"c"))return 0;const n=net(S.cur);return !n.size||ends(i).some(x=>n.has(x))};
function link(i,mode){if(busy("link"))return 0;const r=S.era==2,w=r?tx`via`:tx`canal`,[a,b]=L[i];if(!linkOk(i))return say(S.ln[i]!=null?tx`Aquí ja hi ha un enllaç.`:tx`Aquí no hi pots posar cap ${w}: ha de tocar la teva xarxa.`),0;
 if(!S.lk[S.cur])return say(tx`Ja no et queden enllaços.`),0;
 const mm=lastLink||topLink[S.cur],again=md=>()=>{lastLink=mm;link(i,md)};S.sel=null;
 const two=rail2();if(two)mode="same";if(r&&S.last=="rail"&&!mode){if(S.act>=acts())mode="same";else{pend={opts:[],x:E[i].x,z:E[i].z,m:mm,picks:[],btns:[[tx`Segona via: £10 i un barril`,again("same")],[tx`Acció nova: £5 i una carta`,again("new")]]};say(tx`Com la vols posar?`);return 0}}
 const same=mode=="same";if(!same&&!may())return 0;const p=S.pl[S.cur],o=plan(r?"C":"",...ends(i));if(!o)return say(NOCOAL),0;if(o.ask)return askMat(o,E[i].x,E[i].z,mm,again(mode));
 let bs=null;if(same){const c=railBeer(i);if(!c.length)return say(tx`Per a la segona via cal un barril d'una cervesera teva, o d'una d'un altre jugador que hi estigui connectada.`+(two&&S.act<acts()?" "+tx`Si vols posar-la com a acció nova, primer tria la carta i paga la primera.`:"")),0;
  // el barril sempre el tria el jugador, encara que només n'hi hagi un: així es veu què es gasta
  bs=picks[o.n];if(!c.includes(bs))return ask(c,E[i].x,E[i].z,mm,c.length>1?tx`La segona via gasta un barril: toca la cervesera d'on el treus.`:tx`La segona via gasta un barril: toca el de la cervesera marcada en groc.`,again(mode))}
 const tot=(r?same?10:5:3)+o.extra;if(tot>p.money)return say(tx`No tens prou diners: costa £${tot} i tens £${p.money}.`),0;
 let h=-1;if(!same&&(!r||S.hand[S.cur][selc])){h=card(()=>1,E[i].x,E[i].z,mm,again(mode));if(h<0)return 0}
 lastLink=mm;mark();if(same){S.last="rail2";if(S.cd)S.cd=i+1}else if(h<0){S.act++;S.last="rail";S.devn=0;S.cd=i+1}else spend(h,r?"rail":"canal");p.money-=tot;S.due=(S.due||0)+tot;pay(o);if(bs){const u=S.on[bs.slice(1)];u.cu--;if(!u.cu)flip(u)}S.ln[i]=S.cur;S.lk[S.cur]--;say(tx`${r?tx`Via`:tx`Canal`} entre ${place1(a)} i ${place1(b)}.`+(S.cd?" "+CARD():PAY()+(rail2()&&L.some((_,j)=>canLink(j))?" "+tx`O posa abans una segona via: £10 més, un carbó i un barril.`:"")));return 1}
function pay(o){S.coal=o.coal;S.iron=o.iron;for(const id in o.take){const u=S.on[id];u.cu-=o.take[id];if(!u.cu)flip(u)}}
// per què no es pot construir la indústria k a la casella: [com de prop ha quedat, motiu], o null si es pot
function why(id,k){const c=city(id),n=T[k].n,u=S.on[id],o=SL[id].o.split("/"),p=S.pl[S.cur],i=low(p,k),l=T[k].lv[i];
 if(!o.includes(k))return[0,tx`En aquesta casella no hi va ${n}.`];if(!l)return[0,tx`No et queden fitxes.`];
 if(restr(l))return[9,tx`Aquesta fitxa ${restr(l)}.`];
 if(!spot(id,k))return[1,u.p==S.cur?tx`Aquí ja hi tens una fitxa. Només la pots canviar per una de la mateixa indústria i de nivell més alt.`:tx`Casella ocupada. Una fitxa d'un altre jugador només es pot substituir si és una mina o una fosa i no queda cap cub d'aquell recurs al tauler.`];
 if(!u&&o.length>1&&Object.keys(SL).some(x=>x!=id&&city(x)==c&&SL[x].o==k&&!S.on[x]))return[1,tx`A ${place1(c)} primer s'ha d'omplir la casella que només és de ${n}.`];
 const h=S.hand[S.cur],t=selc!=null&&!pend&&useC==null?[h[selc]]:h;if(!t.some(x=>x&&fits(x,id,k)))return[2,t.length==1&&h.length>1?tx`La carta que has triat no serveix per construir ${n} a ${place1(c)}.`:tx`Cap de les teves cartes no serveix per construir ${n} a ${place1(c)}.`];
 if(S.era==1&&Object.entries(S.on).some(([x,w])=>x!=id&&w.p==S.cur&&city(x)==c))return[3,tx`A l'Era dels Canals només pots tenir una fitxa a cada ciutat.`];
 const q=plan(l.r,c);if(!q)return[4,NOCOAL];const tot=l.c+(q.extra||0);if(tot>p.money)return[5,tx`No tens prou diners: costa £${tot} i tens £${p.money}.`];return null}
const newAct=()=>!S.over&&S.round<=RN()&&S.act<acts();
const canDev=k=>{const i=low(S.pl[S.cur],k);if(i<0||T[k].lv[i].nodev)return false;if(S.free)return true;if(!(S.last=="dev"&&S.devn<2||newAct()))return false;const o=plan("I","birmingham");return !!o.ask||o.extra<=S.pl[S.cur].money};
const canLink=i=>{if(!linkOk(i)||!S.lk[S.cur])return false;const two=S.last=="rail"&&(rail2()||S.act>=acts());if(two&&!railBeer(i).length)return false;const o=plan(S.era==2?"C":"",...ends(i));return !!o&&(S.era==2?two?10:5:3)+(o.extra||0)<=S.pl[S.cur].money};
// on pot anar la fitxa ara mateix; si no pot anar enlloc, explica el motiu que hi ha quedat més a prop
const hint=k=>{const w=newAct()?Object.keys(SL).map(id=>why(id,k)):[[9,tx`Ja no pots construir en aquest torn.`]],d=canDev(k)?tx` La pots desenvolupar.`:"";
 return w.includes(null)?"":tx`Ara no la pots construir enlloc. `+(m=>m[0]==2?tx`Cap de les teves cartes no serveix per a ${T[k].n}.`:m[1])(w.reduce((a,b)=>b[0]>a[0]?b:a))+d};
const topTile=k=>{const p=S.pl[S.cur],i=low(p,k);return pieces.get(`t${S.cur}${k}${i}.${p.st[k][i]-1}`)};
function build(id,k){if(owes()||!may())return 0;const w=why(id,k);if(w)return say(w[1]),0;
 const p=S.pl[S.cur],i=low(p,k),l=T[k].lv[i],cv=c=>fits(c,id,k);
 const o=plan(l.r,city(id));if(!o)return say(NOCOAL),0;if(o.ask)return S.sel=null,askMat(o,SL[id].x,SL[id].z,topTile(k),()=>build(id,k));const tot=l.c+o.extra;
 if(tot>p.money)return say(tx`No tens prou diners: costa £${tot} i tens £${p.money}.`),0;
 S.sel=null;const h=card(cv,SL[id].x,SL[id].z,topTile(k),()=>build(id,k));if(h<0)return 0;
 mark();spend(h,"build");p.money-=tot;S.due=tot;const c=--p.st[k][i];pay(o);const n=S.on[id]={p:S.cur,k,i,c,flip:0,cu:cubes(k,i)};S.sel=null;spawn=SL[id];
 let m=tx`Fitxa construïda: ${T[k].n} ${RM[i]}, per £${l.c}${o.extra?tx` més £${o.extra} de recursos`:""}.`;
 if(T[k].res=="I"||T[k].res=="C"&&toPort(dist(city(id)))){const a=T[k].res=="C"?S.coal:S.iron;let g=0;for(let j=a.length-1;j>=0;j--)while(a[j]<2&&n.cu){a[j]++;n.cu--;g+=j+1}
  if(!n.cu)flip(n);p.money+=g;if(g)m+=tx` Cobres £${g} pels cubs venuts.`}
 say(m+PAY());return 1}
function develop(k){if(owes())return 0;const p=S.pl[S.cur],i=low(p,k),l=T[k].lv[i];if(l.nodev)return say(tx`Aquesta ceràmica no es pot desenvolupar.`),0;
 if(S.free){mark();S.free--;p.st[k][i]--;S.sel=null;say(tx`Fitxa desenvolupada gratis: ${T[k].n} ${RM[i]}.`);return 1}
 const same=S.last=="dev"&&S.devn<2;if(!same&&!may())return 0;const o=plan("I","birmingham");if(o.ask)return S.sel=null,askMat(o,DV[S.cur].x,DV[S.cur].z,topTile(k),()=>develop(k));if(o.extra>p.money)return say(tx`No tens prou diners per al ferro.`),0;
 S.sel=null;let h=-1;if(!same){h=card(()=>1,DV[S.cur].x,DV[S.cur].z,topTile(k),()=>develop(k));if(h<0)return 0}
 mark();if(same)S.devn=2;else spend(h,"dev");p.money-=o.extra;S.due=o.extra;pay(o);p.st[k][i]--;S.sel=null;say(tx`Fitxa desenvolupada: ${T[k].n} ${RM[i]}. Gastes 1 de ferro.${same?"":tx` En pots desenvolupar una altra amb la mateixa carta.`}${PAY()}`);return 1}
function tapBuilt(id){const u=S.on[id],I=T[u.k],l=I.lv[u.i];
 if(I.res)return say(u.flip?tx`Aquesta fitxa ja està girada.`:I.res=="B"?tx`Arrossega un barril fins a la fitxa que vulguis vendre.`:tx`${u.cu} de ${I.res=="C"?tx`carbó`:tx`ferro`}: es gasta sol quan algú en necessita.`);
 if(u.flip)return say(tx`Aquesta fitxa ja està venuda.`);if(u.p!=S.cur)return say(tx`Aquesta fitxa és ${deN(u.p)}.`);
 if(!markets(id).length)return say(NOMK(u));
 if(l.b)return say(tx`Per vendre-la ${l.b>1?tx`calen ${l.b} barrils`:tx`cal un barril`}: arrossega'n un fins a la fitxa.`);
 if(!owes())sell(id,[])}
// ===== Vendes: mercats connectats que compren la fitxa, i d'on surt la cervesa =====
const NOMK=u=>tx`Cap mercat connectat no compra ${T[u.k].n.toLowerCase()}.`;
const buys=(m,k)=>{const v=SELL[S.port[m]||0];return v==k||v=="tot"};
const markets=id=>{const d=dist(city(id));return Object.keys(S.port).filter(m=>d[city(m)]!=null&&buys(m,S.on[id].k))};
// src: "P"+mercat o "T"+cervesera. Torna la llista de barrils, o un text que diu per què no es pot
function beerFor(id,src){const u=S.on[id];if(!u)return tx`Deixa el barril a sobre d'una fitxa per vendre-la.`;const l=T[u.k].lv[u.i],d=dist(city(id)),M=markets(id),a=src.slice(1);
 if(T[u.k].res||u.flip)return tx`Aquesta fitxa no es ven.`;if(u.p!=S.cur)return tx`Només pots vendre fitxes teves.`;if(!M.length)return NOMK(u);if(!l.b)return tx`Aquesta fitxa es ven sense cervesa: només cal tocar-la.`;
 if(src[0]=="P"&&(!S.mb[a]||held(src)))return tx`Aquest comerciant ja no té cervesa.`;
 if(src[0]=="P"&&!M.includes(a))return tx`${P[city(a)][0]} no hi està connectat o no la compra.`;
 if(pend?.sales?.some(v=>v.id==id))return tx`Aquesta fitxa ja està a punt per vendre's.`;
 const bre=Object.entries(S.on).filter(([x,b])=>b.k=="cervesa"&&b.cu>held("T"+x)&&(b.p==S.cur||d[city(x)]!=null)).sort((x,y)=>(x[1].p!=S.cur)-(y[1].p!=S.cur));
 if(src[0]=="T"&&!bre.some(([x])=>x==a))return tx`Aquesta cervesera és d'un altre jugador i no hi està connectada.`;
 const pool=bre.flatMap(([x,b])=>Array(b.cu-held("T"+x)).fill("T"+x));if(src[0]=="T")pool.splice(pool.indexOf(src),1);if(src[0]=="T")pool.push(...M.filter(m=>S.mb[m]&&!held("P"+m)).map(m=>"P"+m));
 const all=[src,...pool.slice(0,l.b-1)];if(all.length<l.b)return tx`Calen ${l.b} barrils i no n'hi ha prou.`;all.opts=l.b>1?[...new Set(pool)]:[];return all}
// barrils que ja estan posats en vendes que esperen la carta
const held=b=>pend?.sales?pend.sales.reduce((n,v)=>n+v.list.filter(x=>x==b).length,0):0;
const sell=(id,list,before=[])=>sellAll([...before,{id,list}]);
function sellAll(sales){const same=S.last=="sell",l=SL[sales.at(-1).id];let h=-1;
 if(!same){if(!may())return 0;h=card(()=>1,l.x,l.z,undefined,()=>sellAll(sales),{sales});if(h<0){say(tx`${sales.length>1?tx`Tens ${sales.length} vendes a punt. `:""}${shown?tx`Tria`:tx`Destapa les teves cartes i tria`} la carta que gastes, o posa un barril a una altra fitxa per vendre-la també.`);return 0}}
 mark();if(!same)spend(h,"sell");S.sel=null;let m="";const names=[];
 for(const{id,list}of sales){const u=S.on[id];names.push(T[u.k].n.toLowerCase());
  for(const b of list){const a=b.slice(1);if(b[0]=="T"){const w=S.on[a];w.cu--;if(!w.cu)flip(w)}
   else{S.mb[a]=0;const c=city(a);if(c=="shrewsbury"){S.vp[S.cur]+=4;m+=tx` Shrewsbury et dona 4 punts.`}else if(c=="oxford"){S.inc[S.cur]=Math.min(99,S.inc[S.cur]+2);m+=tx` Oxford et fa avançar 2 caselles d'ingressos.`}else if(c=="warrington"){S.pl[S.cur].money+=5;m+=tx` Warrington et dona £5.`}else if(c=="nottingham"){S.vp[S.cur]+=3;m+=tx` Nottingham et dona 3 punts.`}else if(c=="gloucester"){S.free++;m+=tx` Gloucester et deixa desenvolupar una fitxa gratis: arrossega-la al requadre.`}}}
  flip(u)}
 say(tx`${names.length>1?tx`${names.length} fitxes venudes: ${names.join(", ")}`:tx`Fitxa de ${names[0]} venuda`}. Ingressos: ${sg(lvl(S.inc[S.cur]))} per ronda.${m}${same?"":tx` Pots vendre més fitxes amb la mateixa carta.`}`);return 1}

// ===== Dibuix de les superfícies impreses =====
const INK="#2c241c",TS=.86,TH=.11; // costat i gruix de les fitxes (1 unitat = 100 punts del mapa)
const IC={};
const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(src)});
const canvas=(w,h,s)=>{const c=document.createElement("canvas");c.width=w*s;c.height=h*s;const g=c.getContext("2d");g.scale(s,s);return[c,g]};
const rr=(g,x,y,w,h,r,f,st,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
const txt=(g,s,x,y,font,f=INK,al="center",mw)=>{g.font=font;g.fillStyle=f;g.textAlign=al;g.textBaseline="middle";g.fillText(s,x,y,mw)};
const B=n=>`${n}px Bevan`,Z=(n,w=700)=>`${w} ${n}px Zilla`;
// número centrat per la tinta de les xifres, no per la caixa de la lletra
const numC=(g,s,x,y,font,f=INK)=>{g.font=font;g.fillStyle=f;g.textAlign="left";g.textBaseline="alphabetic";const m=g.measureText(s=""+s);g.fillText(s,x-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)};
const hex=(g,x,y,r,s,f=INK,c="#fff")=>{g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)*1.05)}g.fillStyle=f;g.fill();numC(g,s,x,y,B(r*1.02),c)};
const recess=(g,x,y,w,h,r,f)=>{rr(g,x,y,w,h,r,f);g.save();g.clip();g.shadowColor="rgba(50,30,5,.65)";g.shadowBlur=9;g.shadowOffsetY=4;g.lineWidth=6;g.strokeStyle="#8f7a50";g.beginPath();g.roundRect(x-3,y-3,w+6,h+6,r);g.stroke();g.restore();rr(g,x,y,w,h,r,0,"#8f7a50",1.5)};
const CUB={C:"#25252a",I:"#e8762a",B:"#b97a34"};
const sq=(g,x,y,s,k)=>k=="B"?g.drawImage(IC.cervesa,x-s*.15,y-s*.15,s*1.3,s*1.3):rr(g,x,y,s,s,s*.12,CUB[k],"rgba(0,0,0,.6)",s*.09);
const SL={},PT={},BT={},CT={},PH=200;
function drawMap(g){
 rr(g,150,52,0,0,0);txt(g,tx`Les Midlands`,440,92,B(44),"#fff");
 for(const k in C){const[n,x,y,cl,s]=C[k],rows=Math.ceil(s.length/2),h=36+rows*98+4,x0=x-102,y0=y-h/2;CT[k]=[x/100,y/100,1.02,h/200];
  g.save();g.shadowColor="rgba(40,50,10,.5)";g.shadowBlur=8;g.shadowOffsetY=3;rr(g,x0,y0,204,h,7,"#fbf6e8");g.restore();
  g.save();g.beginPath();g.roundRect(x0,y0,204,h,7);g.clip();g.fillStyle=G5[cl];g.fillRect(x0,y0,204,33);g.restore();rr(g,x0,y0,204,h,7,0,INK,4);
  txt(g,n,x,y0+18,B(20),"#fff","center",192);
  s.forEach((v,i)=>{const X=x0+8+i%2*98,Y=y0+38+(i>>1)*98;slotAt(g,k+":"+i,v,X,Y)})}
 for(const k in F){const[x,y]=F[k];rr(g,x-56,y-56,112,112,12,"#e9d9a4",INK,4);slotAt(g,k+":0","cervesa",x-45,y-45)}
 // comerciants: a dalt la fitxa del que compra, a sota el lloc del seu barril i al peu el premi per gastar-lo
 for(const k in P){const[n,x,y,m,b]=P[k],h=PH,y0=y-h/2;
  g.save();g.shadowColor="rgba(40,50,10,.5)";g.shadowBlur=8;g.shadowOffsetY=3;rr(g,x-80,y0,160,h,9,"#efe2bd");g.restore();
  g.save();g.beginPath();g.roundRect(x-80,y0,160,h,9);g.clip();g.fillStyle="#4c4a48";g.fillRect(x-80,y0,160,32);g.fillStyle="#f3cf6a";g.fillRect(x-80,y0+h-32,160,32);g.fillStyle=INK;g.fillRect(x-80,y0+h-34,160,2.5);g.restore();rr(g,x-80,y0,160,h,9,0,INK,4);
  txt(g,n,x,y0+17,B(18),"#fff","center",148);
  for(let i=0;i<m;i++){const X=x+(m==1?0:i*75-37.5),Y=y0+72,Z1=y0+134;
   rr(g,X-35,y0+37,70,122,30,"#dccda3","#a68f5f",1.5);
   g.beginPath();g.arc(X,Y,33,0,7);g.fillStyle="#c9b88c";g.fill();if(k=="warrington"||k=="nottingham"){txt(g,k=="warrington"?tx`3 o 4`:"4",X,Y-8,Z(16),"#6d5a35");txt(g,tx`jugadors`,X,Y+9,Z(13,500),"#6d5a35")}
   recess(g,X-25,Z1-18,50,36,8,"#c9b88c");g.globalAlpha=.3;g.save();g.translate(X,Z1);g.rotate(Math.PI/2);g.drawImage(IC.cervesa,-14,-14,28,28);g.restore();g.globalAlpha=1;
   PT[k+":"+i]={x:X/100,z:Y/100};BT[k+":"+i]={x:X/100,z:Z1/100}}
  g.drawImage(IC.cervesa,x-75,y0+h-28,23,23);txt(g,"→",x-43,y0+h-16,Z(18));txt(g,b,x+15,y0+h-15,Z(15),INK,"center",92)}}
function slotAt(g,id,o,X,Y){SL[id]={x:(X+45)/100,z:(Y+45)/100,o};recess(g,X,Y,90,90,6,"#e3d8bb");const v=o.split("/");g.globalAlpha=.78;
 if(v.length==1)g.drawImage(IC[v[0]],X+15,Y+15,60,60);else{g.drawImage(IC[v[0]],X+7,Y+8,40,40);g.drawImage(IC[v[1]],X+43,Y+42,40,40);g.strokeStyle="#8f7a50";g.lineWidth=2;g.beginPath();g.moveTo(X+24,Y+76);g.lineTo(X+72,Y+14);g.stroke()}g.globalAlpha=1}
// taulers personals: posicions de les piles
const COL2=["#d9cdea","#f8d8ad","#cde5d2","#cfe0f3"],MXQ=[17.6,17.6,-11.5,-11.5],MW=1090,MH=836,MZ=[1.1,12.45,1.1,12.45],ST=[{},{},{},{}],DV=[],PU=[];
const ROWS=[["manuf"],["cotto","carbo"],["ferro","cervesa"],["ceramica"]];
function drawMat(g,q){rr(g,0,0,MW,MH,10,COL2[q],INK,10);
 ROWS.forEach((r,j)=>r.forEach((k,m)=>{const x=16+m*532,y=80+j*167,n=T[k].lv.length;rr(g,x,y,92+n*107,156,9,"rgba(255,255,255,.45)");
  g.drawImage(IC[k],x+17,y+22,58,58);const w=T[k].n.split(/ (?=de )/);w.forEach((s,z)=>txt(g,s,x+46,y+98+z*18,Z(16),INK,"center",88));
  ST[q][k]=T[k].lv.map((l,i)=>{const X=x+94+i*107,Y=y+32;recess(g,X,Y,92,92,6,"rgba(120,95,60,.28)");return{x:MXQ[q]+(X+46)/100,z:MZ[q]+(Y+46)/100}})}));
 const y=80+3*167;recess(g,930,y+12,136,132,9,"rgba(120,95,60,.22)");g.setLineDash([9,7]);rr(g,940,y+22,116,112,6,0,INK,2.5);g.setLineDash([]);txt(g,tx`Deixa-la aquí`,998,y+52,Z(16));txt(g,tx`per`,998,y+72,Z(16));txt(g,tx`desenvolupar`,998,y+92,Z(16));sq(g,988,y+106,19,"I");
 recess(g,18,y+162,92,80,6,"rgba(120,95,60,.28)");DV[q]={x:MXQ[q]+9.98,z:MZ[q]+(y+78)/100};PU[q]={x:MXQ[q]+7,z:MZ[q]+(y+116)/100};rr(g,655,y,266,240,9,"rgba(255,255,255,.6)",INK,2.5);txt(g,tx`Diners`,670,y+27,Z(23),INK,"left");txt(g,tx`Ingressos`,670,y+61,Z(19),INK,"left");
 // què costa cada connexió
 [[tx`1 canal`,3,"",120,115],[tx`1 via`,5,"C",243,150],[tx`2 vies`,15,"CCB",401,242]].forEach(([t,c,r,x,w])=>{rr(g,x,y+164,w,76,9,"rgba(255,255,255,.6)",INK,2);txt(g,t,x+w/2,y+181,Z(18));const n=r.length,W=54+n*36,X=x+(w-W)/2;numC(g,"£"+c,X+27,y+213,B(27));[...r].forEach((k,i)=>{numC(g,"+",X+68+i*36-7,y+213,B(15));sq(g,X+68+i*36+2,y+202,21,k)})})}
const MK={C:[],I:[]};
// un lloc per jugador a l'ordre de joc; amb 3 o 4, més compactes
let OR=[];const layOR=n=>{const h=n==2?388:(812-10*(n-1))/n;OR=[...Array(n).keys()].map(i=>{const y=1168+i*(h+10);return{y,h,x:14.79,z:(y+107)/100,mx:16.2,mz:(y+32+(h-42)/2)/100,mh:(h-42)/100,lx:n==2?14.79:16.05,lz:n==2?(y+275)/100:(y+17)/100,ls:n==2?1:.62}})};layOR(2);
function drawMk(g){g.fillStyle=INK;g.fillRect(1384,0,316,2000);rr(g,1391,9,300,1982,8,"#d8e3e6",INK,18);rr(g,1405,23,272,1954,2,0,"#7f9aa3",4);
 [["C","carbo",tx`Carbó`,8,34,7],["I","ferro",tx`Ferro`,6,662,5]].forEach(([x,k,n,e,Y,c])=>{g.drawImage(IC[k],1416,Y,42,42);txt(g,n,1466,Y+24,B(25),INK,"left");txt(g,tx`Buit: £`+e,1668,Y+25,Z(18),INK,"right");
  for(let r=0;r<c;r++){const j=c-1-r,y=Y+50+r*79;rr(g,1416,y,250,74,6,"#fbfdfd",INK,3);txt(g,"£"+(j+1),1452,y+39,B(27));[0,1].forEach(z=>{const X=1498+(1-z)*82;recess(g,X,y+6,74,62,5,"#cfd6d6");MK[x].push({x:(X+37)/100,z:(y+37)/100,j,z1:z})})}});
 txt(g,tx`Ordre de joc`,1541,1142,B(27));
 OR.forEach(({y,h},i)=>{const two=OR.length==2;rr(g,1416,y,250,h,8,"#fbfdfd",INK,3);recess(g,1423,y+32,112,150,6,"#cfd6d6");txt(g,["1r","2n","3r","4t"][i],1479,y+107,B(32),"#8b989b");
  recess(g,1545,y+32,114,h-42,6,"#f4e7bf");txt(g,two?tx`Diners gastats`:tx`Gastat`,two?1541:1460,y+17,Z(16));if(two)txt(g,tx`Total`,1479,y+246,Z(17))})}
const spc=p=>({x:.42+(p%50)*.3264,z:p<50?20.62:21.6});
function drawInc(g){g.fillStyle=INK;g.fillRect(0,1984,1700,256);rr(g,14,1996,1672,228,8,"#fbf6e8");txt(g,tx`Ingressos per ronda`,30,2010,Z(17),INK,"left");
 for(const pass of[0,1])for(let p=0;p<100;p++){const o=spc(p),x=o.x*100-16.3,y=o.z*100-34,L=lvl(p),f=L<0?["#eab5a4","#f3cdbf"]:L==0?["#fff","#fff"]:["#cfe0a5","#e6efc9"];if(!pass){g.fillStyle=f[Math.abs(L)%2];g.fillRect(x,y,32.7,68);g.strokeStyle="#8f7a50";g.lineWidth=1;g.strokeRect(x,y,32.7,68);txt(g,p,o.x*100,y+58,Z(13,500),"#6b5a3e");continue}
  if(p==0||lvl(p-1)!=L||p==50){let e=p;while(e<99&&lvl(e+1)==L&&e!=49)e++;txt(g,(L>0?"+":L<0?"−":"")+Math.abs(L),(o.x+spc(e).x)*50,y+11,B(15));if(p&&p!=50){g.fillStyle=INK;g.fillRect(x-1,y,2.5,68)}}}}
// lloc de cada enllaç: el tram de la connexió que queda lliure entre les dues ciutats
const E=[];
function layLinks(){const bx=[...Object.values(C).map(c=>[c[1],c[2],102,(40+Math.ceil(c[4].length/2)*98)/2]),...Object.values(P).map(c=>[c[1],c[2],80,100]),...Object.values(F).map(c=>[c[0],c[1],56,56])];
 L.forEach((l,i)=>{const{x1,y1,x2,y2,qx,qy}=geo(l,i),at=u=>[(1-u)**2*x1+2*u*(1-u)*qx+u*u*x2+0,(1-u)**2*y1+2*u*(1-u)*qy+u*u*y2-0];
  let best=[.5,.5],run=null;for(let u=0;u<=1.001;u+=.01){const[x,y]=at(u),fr=!bx.some(q=>Math.abs(x-q[0])<q[2]&&Math.abs(y-q[1])<q[3]);if(fr){run??=u;if(u-run>best[1]-best[0])best=[run,u]}else run=null}
  const m=(best[0]+best[1])/2,[x,y]=at(m),[p,q]=at(m-.01),[v,w]=at(m+.01);let g=-Math.atan2(w-q,v-p);if(g>Math.PI/2)g-=Math.PI;if(g<=-Math.PI/2)g+=Math.PI;E[i]={x:x/100,z:y/100,a:g}})}
const CREAM="#fbf6e8";
// pintura gastada: degradat, taques, gra, ratllades i vores fregades (sempre igual per a la mateixa fitxa)
function paint(g,x,y,w,h,col,n){let a=n*7919+13;const R=()=>(a=(a*16807+11)%2147483647)/2147483647,m=Math.max(w,h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 g.fillStyle=col;g.fillRect(x,y,w,h);
 const L=g.createLinearGradient(x,y,x+w*.35,y+h);L.addColorStop(0,"rgba(255,240,205,.3)");L.addColorStop(.45,"rgba(255,240,205,0)");L.addColorStop(1,"rgba(15,6,0,.42)");g.fillStyle=L;g.fillRect(x,y,w,h);
 for(let i=0;i<16;i++){const u=x+R()*w,v=y+R()*h,r=m*(.1+R()*.22),d=R()<.5,G=g.createRadialGradient(u,v,0,u,v,r);G.addColorStop(0,d?"rgba(15,6,0,.17)":"rgba(255,238,200,.15)");G.addColorStop(1,d?"rgba(15,6,0,0)":"rgba(255,238,200,0)");g.fillStyle=G;g.fillRect(x,y,w,h)}
 for(let i=0;i<w*h/22;i++){g.fillStyle=R()<.55?`rgba(15,6,0,${.06+R()*.16})`:`rgba(255,240,210,${.05+R()*.17})`;const r=.4+R()*1.1;g.fillRect(x+R()*w,y+R()*h,r,r)}
 g.lineCap="round";for(let i=0;i<7;i++){const u=x+R()*w,v=y+R()*h,t=-.5+R()*.5,l=m*(.06+R()*.2);g.strokeStyle=`rgba(255,240,210,${.1+R()*.16})`;g.lineWidth=.4+R()*.5;g.beginPath();g.moveTo(u,v);g.lineTo(u+Math.cos(t)*l,v+Math.sin(t)*l);g.stroke()}
 // vores fregades
 for(let i=0;i<(w+h)*.8;i++){const e=R()*4|0,k=R(),o=R()*R()*3.4;g.fillStyle=`rgba(255,238,205,${.12+R()*.33})`;g.beginPath();g.arc(e<2?x+k*w:e<3?x+o:x+w-o,e<1?y+o:e<2?y+h-o:y+k*h,.4+R()*1.1,0,7);g.fill()}
 g.restore()}
// enllaços: fons del color del jugador i el vehicle en color crema
function linkFace(q,rail){const[c,g]=canvas(120,66,2);paint(g,0,0,120,66,COL[q],q*2+rail+1);
 if(rail){g.fillStyle="rgba(20,14,8,.55)";for(let x=8;x<112;x+=13)g.fillRect(x,49,6,11);g.fillStyle=CREAM;g.fillRect(6,51,108,2.6);g.fillRect(6,56.500,108,2.6);rr(g,26,20,50,20,5,CREAM,INK,3);rr(g,71,9,25,31,2,CREAM,INK,3);g.fillStyle="#5b5148";g.fillRect(77,15,13,10);g.fillStyle=CREAM;g.strokeStyle=INK;g.lineWidth=2.500;g.fillRect(33,8,9,13);g.strokeRect(33,8,9,13);[38,58,83].forEach(x=>{g.beginPath();g.arc(x,43,7.5,0,7);g.fillStyle=INK;g.fill();g.beginPath();g.arc(x,43,3,0,7);g.fillStyle=CREAM;g.fill()})}
 else{g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=3;[53,60].forEach((y,j)=>{g.beginPath();for(let x=6;x<=114;x+=4)g.lineTo(x,y+Math.sin(x/6+j*2)*1.8);g.stroke()});g.beginPath();g.moveTo(12,30);g.lineTo(108,30);g.lineTo(97,48);g.lineTo(22,48);g.closePath();g.fillStyle=CREAM;g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();rr(g,56,12,36,18,2,CREAM,INK,3);g.fillStyle="#5b5148";g.fillRect(63,17,8,8);g.fillRect(77,17,8,8);g.fillStyle=INK;g.beginPath();g.moveTo(22,29);g.quadraticCurveTo(36,10,52,29);g.fill()}
 return c}
const BKS=[23.05,-6.05].map(x=>({x,z:11.13})),BK=()=>BKS[S.cur>>1],LS=[0,1,2,3].map(q=>({x:MXQ[q]+.64,z:MZ[q]+7.83})),onLinks=(p,q)=>Math.abs(p.x-LS[q].x)<.5&&Math.abs(p.z-LS[q].z)<.75;
function drawBank(g,left){rr(g,0,0,MW,170,10,"#c9dccb",INK,8);txt(g,tx`Banc`,36,46,B(32),INK,"left");txt(g,tx`Préstec: arrossega les £30 al teu tauler`,36,94,Z(20),INK,"left");txt(g,tx`Els ingressos baixen 3 nivells`,36,124,Z(20,500),INK,"left");recess(g,450,28,190,114,8,"rgba(60,90,70,.25)");txt(g,"£30",672,86,B(34),INK,"left");if(!left)[[tx`Pila`,840],[tx`Descart`,985]].forEach(([n,x])=>{recess(g,x-39,16,78,112,6,"rgba(60,90,70,.25)");txt(g,n,x,146,Z(18))})}
const back=g=>{g.fillStyle="#2f6f5e";g.fillRect(0,0,70,104);g.strokeStyle="#f3cf6a";g.lineWidth=3;g.strokeRect(6,6,58,92);g.drawImage(IC.ferro,13,30,44,44)};
let pile=[],cnt=[];const plate=[];
// personatges propis, un per jugador
function hero(q){const[c,g]=canvas(110,140,3),E=(x,y,a,b,f)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=f;g.fill()};g.fillStyle=COL2[q];g.fillRect(0,0,110,140);
 g.fillStyle=COL[q];g.beginPath();g.moveTo(12,140);g.quadraticCurveTo(16,98,55,96);g.quadraticCurveTo(94,98,98,140);g.fill();
 const hair=["#3b2a20","#7a3f1d","#c9c2b6","#231d1b"][q],skin=["#eab88f","#f0c39c","#e3a77c","#c98d63"][q],hat=["#2b2b31","#2f6f5e","#6b4a2c","#96303a"][q];
 if(q%2){E(55,60,33,35,hair);E(55,66,22,26,skin);g.fillStyle=hair;g.beginPath();g.moveTo(32,62);g.quadraticCurveTo(50,54,57,40);g.quadraticCurveTo(66,56,78,62);g.quadraticCurveTo(76,34,55,34);g.quadraticCurveTo(34,34,32,62);g.fill();E(55,29,37,9,hat);g.beginPath();g.ellipse(55,27,22,16,0,Math.PI,0);g.fillStyle=hat;g.fill();g.fillStyle="#f3cf6a";g.fillRect(33,22,44,5);E(74,17,7,7,"#e58a7a");g.fillStyle="#fff";g.beginPath();g.moveTo(41,97);g.lineTo(55,112);g.lineTo(69,97);g.fill()}
 else{E(55,66,23,27,skin);g.fillStyle=hair;g.beginPath();g.ellipse(55,77,24,18,0,0,Math.PI);g.fill();g.fillRect(31,58,5,20);g.fillRect(74,58,5,20);E(55,76,14,6,skin);g.fillStyle=hat;if(q)E(55,40,23,24,hat);else g.fillRect(34,10,42,38);E(55,48,34,6,hat);g.fillStyle=COL[q];g.fillRect(34,37,42,7);g.fillStyle=hair;g.beginPath();g.ellipse(55,74,14,5,0,Math.PI,0);g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(43,98);g.lineTo(55,122);g.lineTo(67,98);g.fill();g.fillStyle="#b3261e";g.fillRect(49,99,12,7)}
 E(46,64,2.6,3,INK);E(64,64,2.6,3,INK);g.strokeStyle="#9d4d34";g.lineWidth=2;g.beginPath();g.arc(55,q%2?74:75,5,.3,2.8);g.stroke();
 g.strokeStyle=COL[q];g.lineWidth=9;g.strokeRect(0,0,110,140);hex(g,91,119,14,q+1);return c}
// fitxes: columna esquerra, el que costa; columna dreta, el que es rep
const gold=(g,x,y,r,n)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle="#f2c84f";g.fill();g.strokeStyle="#8a5f10";g.lineWidth=r*.16;g.stroke();numC(g,"+"+n,x,y,B(r*.98))};
const lkIcon=(g,x,y,w)=>{g.strokeStyle=INK;g.lineWidth=w*.17;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x+w/2,y);g.stroke();[-1,1].forEach(z=>{g.beginPath();g.arc(x+z*w/2,y,w*.24,0,7);g.fillStyle="#fff";g.fill();g.stroke()})};
// fons del color del jugador; un cop girada, la meitat de dalt és negra
function face(k,i,q,back){const l=T[k].lv[i],[c,g]=canvas(100,100,3.4),pill=(x,y,w,h)=>rr(g,x-w/2,y-h/2,w,h,h/2,CREAM,INK,1.4),disc=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=CREAM;g.fill();g.strokeStyle=INK;g.lineWidth=1.8;g.stroke()};
 const sd=Object.keys(T).indexOf(k)*40+i*4+q+20;paint(g,0,back?50:0,100,back?50:100,COL[q],sd);
 if(back){paint(g,0,0,100,50,"#1d1814",sd+500);g.fillStyle="rgba(251,246,232,.8)";g.fillRect(0,49.300,100,1.4);disc(50,26,21);g.drawImage(IC[k],34,10,32,32);
  hex(g,l.lk?21:31,75,17,l.vp);gold(g,l.lk?55:69,75,16,l.inc);if(l.lk){pill(84,75,23,l.lk>1?32:18);for(let j=0;j<l.lk;j++)lkIcon(g,84,l.lk>1?68+j*14:75,11)}}
 else{
  disc(50,41,19.5);g.drawImage(IC[k],35,26,30,30);
  // costa: diners i cubs
  g.beginPath();g.arc(16.5,17.5,12.5,0,7);g.fillStyle="#f1f1ee";g.fill();g.strokeStyle=INK;g.lineWidth=1.8;g.stroke();numC(g,l.c,16.5,17.5,B(13.5));
  [...l.r].forEach((x,j)=>{rr(g,9,33+j*16.5,15,15,3,CREAM);sq(g,10.7,34.7+j*16.5,11.6,x)});
  // cervesa que cal per vendre
  for(let j=0;j<(l.b||0);j++)sq(g,58-j*11,7,10.5,"B");
  // es rep: punts, ingressos i enllaços
  hex(g,83.5,18,12.5,l.vp);gold(g,83.5,45,12,l.inc);if(l.lk){pill(83.5,l.lk>1?75:71,25,l.lk>1?28:15);for(let j=0;j<l.lk;j++)lkIcon(g,83.5,(l.lk>1?69:71)+j*12,11)}
  // produeix: cubs o barrils
  if(l.p){const n=Math.min(3,l.p),f=Math.ceil(l.p/3);rr(g,50-n*5.4-1.6,63,n*10.8+3.2,f*10.8+3.2,3,CREAM);for(let j=0;j<l.p;j++)sq(g,50-n*5.4+.7+j%3*10.8,65.3+(j/3|0)*10.8,9.4,I2(k))}
  else if(k=="cervesa"){rr(g,32,63,36,17,5,CREAM);if(!i)sq(g,44,65.5,12,"B");else{sq(g,34,66.5,10,"B");txt(g,"/",47.5,72,Z(13));sq(g,50,67,8.6,"B");sq(g,58,67,8.6,"B")}}
  else if(l.nodev){disc(50,73,11);g.beginPath();g.arc(50,71.5,4.6,0,7);g.fillStyle="#ffd23c";g.fill();g.fillStyle="#6d6e69";g.fillRect(48,75.5,4,3.6);g.strokeStyle="#c0221a";g.lineWidth=2.4;g.beginPath();g.arc(50,73,9,0,7);g.moveTo(43.7,66.7);g.lineTo(56.3,79.3);g.stroke()}
  const w=l.canal?tx`Canals`:l.rail?tx`Tren`:"";if(w)txt(g,w,50,l.p>3?93.5:91,Z(l.p>3?10:11),"#fff","center",38)}
 g.strokeStyle="rgba(20,14,8,.55)";g.lineWidth=3;g.strokeRect(0,0,100,100);txt(g,RM[i],back?7:32,13,B(back?13:11.5),"#fff","left",back?22:l.b>1?13:l.b?22:26);
 return c}
const I2=k=>T[k].res;

// ===== Escena =====
const cv=$("cv"),stage=$("stage"),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.5,200);sc.background=new THREE.Color("#7a4d2b");
const sky=new THREE.HemisphereLight("#fffaf0","#c9a27a",1.75);sc.add(sky);
const sun=new THREE.DirectionalLight("#fff1d8",2);sun.position.set(6,22,-4);sun.target.position.set(14.3,0,10);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-18,right:18,top:16,bottom:-17,near:1,far:50});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0003;sun.shadow.normalBias=.02;sc.add(sun,sun.target);
// llum de garatge: una bombeta càlida penjada sobre la taula i la resta en penombra
const bulb=new THREE.SpotLight("#ffcd94",0,0,.76,1,0);bulb.position.set(13,23,8);bulb.target.position.set(14.3,0,11);bulb.castShadow=true;bulb.visible=false;bulb.shadow.mapSize.set(2048,2048);bulb.shadow.bias=-.00012;bulb.shadow.normalBias=.02;bulb.shadow.radius=3;Object.assign(bulb.shadow.camera,{near:12,far:50});sc.add(bulb,bulb.target);
let garage=false;const LK="midlands-llum";
function mood(on){garage=on;sky.intensity=on?.62:1.75;sky.color.set(on?"#8fa0bd":"#fffaf0");sky.groundColor.set(on?"#3a2a20":"#c9a27a");sun.visible=!on;bulb.visible=on;bulb.intensity=on?3:0;sc.background.set(on?"#1a110b":"#7a4d2b");
 metals.forEach(m=>m.envMapIntensity=on?.42:1.05);document.body.classList.toggle("garatge",on);$("llum").classList.toggle("on",on);$("llum").setAttribute("aria-pressed",on);try{localStorage.setItem(LK,on?1:0)}catch(e){}wake()}
const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t};
const mat=(o,r=.85)=>new THREE.MeshStandardMaterial({roughness:r,shadowSide:THREE.FrontSide,...o});
const mesh=(g,m,cast=1)=>{const e=new THREE.Mesh(g,m);e.castShadow=!!cast;e.receiveShadow=true;return e};
function rounded(w,h,r){const s=new THREE.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s}
// peça de cartró amb cara i dors; queda ajaguda amb la base a y=0
function slab(w,h,d,r){const g=new THREE.ExtrudeGeometry(rounded(w,h,r),{depth:d,bevelEnabled:false,curveSegments:5}),p=g.attributes.position,u=g.attributes.uv,caps=g.groups[0].count,all=p.count;
 for(let i=0;i<caps;i++){const back=i<caps/2;u.setXY(i,(back?-1:1)*p.getX(i)/w+.5,p.getY(i)/h+.5)}
 g.clearGroups();g.addGroup(0,caps/2,0);g.addGroup(caps/2,caps/2,1);g.addGroup(caps,all-caps,2);g.rotateX(-Math.PI/2);g.translate(0,-d/2,0);return g}
// ===== Materials: cartró folrat amb acabat de lli, cantell de cartró gris, fusta tenyida i metall =====
const noise=(g,w,h,n,f)=>{for(let i=0;i<n;i++)f(g,rnd()*w,rnd()*h)},grey=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t};
// lli: fils encreuats amb gruixos una mica irregulars
const linenT=(()=>{const[c,g]=canvas(256,256,1);sd=17;g.fillStyle="#808080";g.fillRect(0,0,256,256);for(let j=0;j<32;j++)for(let i=0;i<32;i++){const x=i*8,y=j*8,up=(i+j)%2,v=(up?205:150)+rnd()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;if(up)g.fillRect(x-1,y+1.5,10,5);else g.fillRect(x+1.5,y-1,5,10)}return grey(c)})();
// w i h, mida de la peça; un quadre de 256 px (32 fils) fa 1,3 unitats
const linen=(w,h,k=1.1)=>{const t=linenT.clone();t.repeat.set(w/1.3,h/1.3);return{bumpMap:t,bumpScale:k}};
const cartro=(t,w,h,rough=.62)=>mat({map:t,...linen(w,h)},rough);
const rimC=(()=>{const[c,g]=canvas(512,64,1);sd=23;g.fillStyle="#b3a58d";g.fillRect(0,0,512,64);for(let y=4;y<60;y+=7){g.fillStyle=rnd()<.5?"rgba(84,72,56,.28)":"rgba(255,248,230,.25)";g.fillRect(0,y,512,2+rnd()*3)}
 noise(g,512,64,900,(g,x,y)=>{g.fillStyle=rnd()<.5?"rgba(70,58,44,.35)":"rgba(255,250,236,.4)";g.fillRect(x,y,3+rnd()*9,1)});g.fillStyle="#f7f1e2";g.fillRect(0,0,512,5);g.fillRect(0,59,512,5);return c})();
const rims={},rim=d=>rims[d]??=(()=>{const t=tex(rimC);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.6,1/d);return mat({map:t},.95)})();
const edge=mat({color:"#b3a58d"},.95),gTile=slab(TS,TS,TH,.05),fc={};
// fusta: veta al llarg de la peça i anells als dos caps
function wood1(base,dark,light,rough){const[c,g]=canvas(128,128,2),[e,h]=canvas(128,128,2);sd=31;for(const q of[g,h]){q.fillStyle=base;q.fillRect(0,0,128,128)}
 for(let i=0;i<58;i++){const x=rnd()*128,a=1+rnd()*3,f=rnd()*6;g.strokeStyle=rnd()<.62?dark:light;g.lineWidth=.5+rnd()*1.8;g.beginPath();for(let y=0;y<=128;y+=8)g.lineTo(x+Math.sin(y/128*Math.PI*2+f)*a,y);g.stroke()}
 for(let i=3;i<120;i+=5+rnd()*4){h.strokeStyle=rnd()<.7?dark:light;h.lineWidth=1+rnd()*1.8;h.beginPath();h.ellipse(24,140,i*1.25,i,0,0,7);h.stroke()}
 return[e,c].map(k=>{const t=tex(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;const b=grey(k);return mat({map:t,bumpMap:b,bumpScale:.9},rough)})}
// metall: reflecteix una habitació clara amb dues finestres; es refà si l'iPad descarta la memòria gràfica
let room=null;const metals=[];
function light(){const q=new THREE.Scene(),b=(c,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.1),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(z==0?1:1)}));m.position.set(x,y,z);m.lookAt(0,0,0);q.add(m)};
 q.background=new THREE.Color("#8d7a66");b("#ffffff",9,5,-4,9,-5);b("#fff3da",6,5,7,8,3);b("#5b4430",30,12,0,-9,0);b("#3a2c20",9,3,0,7,9);b("#d9c7ab",4,9,-9,3,5);
 const p=new THREE.PMREMGenerator(R);room=p.fromScene(q,.035).texture;p.dispose();metals.forEach(m=>{m.envMap=room;m.needsUpdate=true})}
const metal=(o,rough)=>{const m=mat({metalness:.88,envMap:room,envMapIntensity:1.5,...o},rough);metals.push(m);return m};
const faceMat=(k,i,q,b)=>fc[[k,i,q,b]]??=cartro(tex(face(k,i,q,b)),TS,TS,.58);
function board(w,h,x,z,draw,s,d=.2){const[c,g]=canvas(w,h,s);draw(g);const t=tex(c),m=mesh(slab(w/100,h/100,d,.1),[edge,cartro(t,w/100,h/100),rim(d)]);m.position.set(x+w/200,-d/2,z+h/200);sc.add(m);return m}
const pieces=new Map(),anim=new Set();let dirty=true,drag=null,spawn=null;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function go(m,x,y,z,ry=0,rz=0,arc=0){const u=m.userData,k=[x,y,z,ry,rz].map(v=>v.toFixed(3)).join();if(u.k==k&&!u.free)return;u.k=k;u.free=0;
 if(u.new||calm){u.new=0;m.position.set(x,y,z);m.rotation.set(0,ry,rz);dirty=true;return}
 const far=Math.hypot(x-m.position.x,z-m.position.z);u.tw={a:m.position.clone(),b:new THREE.Vector3(x,y,z),r:[m.rotation.y,m.rotation.z,ry,rz],t:performance.now(),d:180+Math.min(420,far*45)+(rz!=m.rotation.z?180:0),h:arc+Math.min(1.6,far*.16)+(rz!=m.rotation.z?.7:0)};anim.add(m)}
const cube=()=>{const g=new THREE.ExtrudeGeometry(rounded(.88,.88,.05),{depth:.88,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:2});g.translate(0,0,-.44);return g};
const G={C:cube(),coin:new THREE.CylinderGeometry(.36,.36,.075,28),mer:new THREE.CylinderGeometry(.32,.32,.09,32),bar:new THREE.LatheGeometry([[0,-.15],[.1,-.15],[.127,-.07],[.137,0],[.127,.07],[.1,.15],[0,.151]].map(p=>new THREE.Vector2(...p)),28).rotateZ(Math.PI/2)};
for(const k of["coin","mer"])G[k].rotateY(Math.PI/2);
const cm={C:wood1("#34333a","rgba(8,8,12,.75)","rgba(140,138,150,.42)",.55),I:wood1("#e8742a","rgba(140,52,8,.55)","rgba(255,190,120,.55)",.6)};let bm;
const coinM={};
function coinMat(v){if(coinM[v])return coinM[v];if(!room)light();const[f,e,k]={15:["#e6b647","#bd8c2c","#4a3005"],5:["#d0814e","#a56038","#3e1907"],1:["#cbcfd0","#989b9f","#262a2f"]}[v];
 // metall gastat: taques suaus de pàtina, vora fosca amb el cantell polit, alguna osca i la xifra centrada segons la tinta
 const[c,g]=canvas(100,100,3),[b,h]=canvas(100,100,3);sd=60+v*7;g.fillStyle=f;g.fillRect(0,0,100,100);h.fillStyle="#9a9a9a";h.fillRect(0,0,100,100);
 const blot=(q,x,y,r,a,z)=>{const d=q.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,a);d.addColorStop(1,z);q.fillStyle=d;q.fillRect(0,0,100,100)};
 for(let n=0;n<16;n++){const x=rnd()*100,y=rnd()*100,r=9+rnd()*20,dk=n%5<3;blot(g,x,y,r,dk?k+"4a":"rgba(255,255,255,.26)",dk?k+"00":"rgba(255,255,255,0)");blot(h,x,y,r,dk?"rgba(255,255,255,.4)":"rgba(0,0,0,.3)",dk?"rgba(255,255,255,0)":"rgba(0,0,0,0)")}
 {const d=g.createRadialGradient(50,50,30,50,50,50);d.addColorStop(0,k+"00");d.addColorStop(.8,k+"66");d.addColorStop(.88,k+"30");d.addColorStop(1,"rgba(255,255,255,.35)");g.fillStyle=d;g.fillRect(0,0,100,100)}
 // brutícia: grumolls foscos de contorn irregular i restes a tocar del cercle, on no arriben els dits
 const dirt={15:["52,34,8","70,58,20"],5:["44,24,12","62,110,88"],1:["38,36,34","74,66,50"]}[v];
 for(let n=0;n<7;n++){const a=rnd()*6.3,R1=33+rnd()*14,x=50+R1*Math.cos(a),y=50+R1*Math.sin(a),q=dirt[rnd()<.62?0:1],w=3+rnd()*5;for(let i=0;i<9;i++){const X=x+(rnd()-.5)*w*3,Y=y+(rnd()-.5)*w*2.4,r=w*(.5+rnd()*.8),z=.1;blot(g,X,Y,r,`rgba(${q},${z})`,`rgba(${q},0)`);blot(h,X,Y,r,"rgba(255,255,255,.35)","rgba(255,255,255,0)")}}
 noise(g,100,100,22,(g,x,y)=>{g.fillStyle=`rgba(${dirt[0]},${.1+rnd()*.18})`;g.beginPath();g.arc(x,y,.3+rnd()*.8,0,7);g.fill()});
 for(let a=0;a<6.3;a+=.09){const z=.07+.2*Math.max(0,Math.sin(a*2.3+v)*.6+Math.sin(a*5.1)*.4);g.strokeStyle=`rgba(${dirt[0]},${z})`;for(const[R1,w]of[[39,5],[48.5,3.5]]){g.lineWidth=w;g.beginPath();g.arc(50,50,R1,a,a+.1);g.stroke()}}
 g.lineCap="round";for(let n=0;n<4;n++){const x=14+rnd()*72,y=14+rnd()*72,a=rnd()*6.3,l=5+rnd()*13;for(const[o,st]of[[0,k+"70"],[.9,"rgba(255,255,255,.22)"]]){g.strokeStyle=st;g.lineWidth=.9;g.beginPath();g.moveTo(x,y+o);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l+o);g.stroke()}}
 g.beginPath();g.arc(50,50,39,0,7);g.strokeStyle=k+"a0";g.lineWidth=2.4;g.stroke();
 g.font=B(42);g.textAlign="left";g.textBaseline="alphabetic";const m=g.measureText(v),X=50-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,Y=50+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
 g.shadowColor=`rgba(${dirt[0]},.4)`;g.shadowBlur=9;g.fillStyle=k;g.fillText(v,X,Y);g.shadowColor="transparent";g.fillStyle="rgba(255,255,255,.38)";g.fillText(v,X+.9,Y+1.1);g.fillStyle=k;g.fillText(v,X,Y);
 const o={metalness:.6,envMapIntensity:garage?.42:1.05},t=metal({map:tex(c),roughnessMap:grey(b),...o},.85);return coinM[v]=[metal({color:e,...o},.55),t,t]}
const gL=slab(.53,.3,.07,.04),lm=[];let discs=[];
const merM={};
function merMat(i){if(merM[i])return merM[i];const v=SELL[i],[c,g]=canvas(100,100,2);g.fillStyle="#f1e5c3";g.fillRect(0,0,100,100);g.beginPath();g.arc(50,50,45,0,7);g.strokeStyle="#6d5530";g.lineWidth=7;g.stroke();
 if(v=="tot"){g.drawImage(IC.cotto,28,7,44,44);g.drawImage(IC.manuf,9,43,43,43);g.drawImage(IC.ceramica,49,43,42,42)}else if(v=="cap"||!v)txt(g,tx`Res`,50,52,B(26));else g.drawImage(IC[v],15,14,70,70);
 const s=rim(1),t=cartro(tex(c),.6,.6);return merM[i]=[s,t,t]}
let turnL=null;const gQ=[];const TURN=["#7a52bd","#e0721a","#35915b","#3276bb"],hi={},labP=[],labO=[],heroes=[];let pawn,gD,gS,gB,gP,gV;
function sync(){if(S.cd&&!pend)pend=cardDue();tell(); // porta cada peça al lloc que diu la partida
 const used=new Set();
 if(S.n!=seated)seats(S.n);
 Q().forEach(q=>KS.forEach(k=>T[k].lv.forEach((l,i)=>{for(let c=0;c<l.n;c++){const key=`t${q}${k}${i}.${c}`;let m=pieces.get(key);
  if(!m){m=mesh(gTile,[faceMat(k,i,q,1),faceMat(k,i,q,0),rim(TH)]);m.userData.new=1;pieces.set(key,m);sc.add(m)}
  const n=S.pl[q].st[k][i],at=ST[q][k][i];
  if(drag?.m==m)continue;if(pend?.m==m){m.visible=true;go(m,pend.x,TH/2+(Object.keys(S.on).some(id=>SL[id].x==pend.x&&SL[id].z==pend.z)?TH:0),pend.z);continue}
  if(c<n){const up=q==S.cur&&S.sel==k&&i==low(S.pl[q],k)&&c==n-1;m.visible=true;go(m,at.x,TH/2+c*TH+(up?.5:0),at.z,((c*37+i*11)%5-2)*.012)}
  else{const e=Object.entries(S.on).find(([,u])=>u.p==q&&u.k==k&&u.i==i&&u.c==c);
   if(e){const s=SL[e[0]],h=(e[0].length*7+e[0].charCodeAt(1)+ +e[0].slice(-1)*3)%5-2;m.visible=true;go(m,s.x,TH/2,s.z,h*.02,e[1].flip?Math.PI:0)}
   else if(m.visible){if(m.userData.new){m.visible=false;m.userData.new=0;m.position.set(DV[q].x,TH/2,DV[q].z)}else{go(m,DV[q].x,TH/2,DV[q].z);m.userData.hide=1}}}}})));
 Q().forEach(q=>{const used=Object.keys(S.ln).filter(i=>S.ln[i]==q);for(let c=0;c<14;c++){const key=`l${q}.${c}`;let m=pieces.get(key);if(!m){m=mesh(gL,[lm[q][1],lm[q][0],rim(.07)]);m.userData.new=1;pieces.set(key,m);sc.add(m)}}
  // cada enllaç posat conserva la seva peça
  const free=[];for(let c=0;c<14;c++){const m=pieces.get(`l${q}.${c}`),i=m.userData.e;if(i!=null&&!used.includes(i))m.userData.e=null;if(m.userData.e==null)free.push(m)}
  used.filter(i=>![...Array(14).keys()].some(c=>pieces.get(`l${q}.${c}`).userData.e==i)).forEach(i=>{const m=lastLink&&free.includes(lastLink)?lastLink:free[free.length-1];free.splice(free.indexOf(m),1);m.userData.e=i});lastLink=null;
  for(let c=0;c<14;c++){const m=pieces.get(`l${q}.${c}`),i=m.userData.e;if(drag?.m==m)continue;if(i!=null)go(m,E[i].x,.035,E[i].z,E[i].a,S.era==2?Math.PI:0)}
  topLink[q]=free[free.length-1];free.forEach((m,n)=>{if(pend?.m==m)go(m,pend.x,.035,pend.z,E.find(e=>e.x==pend.x&&e.z==pend.z)?.a||0,S.era==2?Math.PI:0);else if(drag?.m!=m)go(m,LS[q].x,.035+(n>>1)*.07+(S.sel=="link"&&q==S.cur&&m==topLink[q]?.5:0),LS[q].z+(n%2?.19:-.19),0,S.era==2?Math.PI:0)});
  const o=spc(S.inc[q]);go(discs[q],o.x,.04+S.inc.slice(0,q).filter(x=>x==S.inc[q]).length*.085,o.z+.02-S.inc.slice(0,q).filter(x=>x==S.inc[q]).length*.11)});
 // cubs, barrils i monedes: es reaprofiten les peces que sobren perquè es vegin moure
 const want={C:[],I:[],B:[],15:[],5:[],1:[]};
 for(const x of["C","I"])MK[x].forEach((h,n)=>{if(S[x=="C"?"coal":"iron"][h.j]>h.z1)want[x].push(["m"+n,h.x,.19,h.z,.38])});
 for(const id in S.on){const u=S.on[id],x=T[u.k].res;for(let j=0;j<u.cu&&x;j++){const w=Math.min(3,u.cu);want[x].push([id+j,SL[id].x+(j%3-(w-1)/2)*(x=="B"?.36:.25),TH+(x=="B"?.138:.1),SL[id].z+(u.cu>3?(j<3?-.05:.22):.2),x=="B"?1:.2])}}
 const heap=(id,n,f,s=1)=>[[15,n/15|0],[5,(n%15)/5|0],[1,n%5]].forEach(([v,c],i)=>{for(let j=0;j<c;j++){const[x,z]=f(i);want[v].push([id+j,x+(j%3-1)*.012,(.0375+j*.078)*s,z,s])}});
 for(const m in S.mb)if(S.mb[m])want.B.push(["P"+m,BT[m].x,.14,BT[m].z,1.12]);
 S.pl.forEach((p,q)=>{heap(q+"$",p.money,i=>[PU[q].x+i*.8,PU[q].z]);const o=OR[S.order.indexOf(q)];if(S.n==2)heap("s"+q,S.spent[q],i=>[o.mx-.18,o.mz-.95+i*1.02]);else heap("s"+q,S.spent[q],i=>[o.mx-.18+[-.26,.26,0][i],o.mz+[-.28,-.28,.3][i]],.66)});
 if(!drag?.loan)BKS.slice(0,S.n>2?2:1).forEach((b,z)=>[0,1].forEach(j=>want[15].push([`b${z}${j}`,b.x-.46+j*.92,.04,b.z-.25,1.05])));
 if(S.due)heap("d",S.due,i=>[PU[S.cur].x+i*.8,PU[S.cur].z+.75]);
 if(drag?.pay)return;
 // peces que esperen al destí mentre es tria la carta
 const wait={};if(pend?.loan)[0,1].forEach(j=>wait[`15b${S.cur>>1}${j}`]=[pend.x-.38+j*.76,.04,pend.z]);
 if(pend?.sales){const c={};for(const{id,list}of pend.sales)list.forEach((b,i)=>{const a=b.slice(1);c[b]=(c[b]||0)+1;wait["B"+(b[0]=="P"?b:a+(S.on[a].cu-c[b]))]=[SL[id].x+(i-(list.length-1)/2)*.36,TH+.138,SL[id].z+.2]})}
 for(const x in want){const have=[...pieces].filter(([k])=>k.startsWith("x"+x+"|")),names=new Set(want[x].map(w=>"x"+x+"|"+w[0])),spare=have.filter(([k])=>!names.has(k));
  for(const[n,px,py,pz,s]of want[x]){const key="x"+x+"|"+n;let m=pieces.get(key);
   if(!m){const o=spare.shift();if(o){m=o[1];pieces.delete(o[0])}
    else{m=x=="C"||x=="I"?mesh(G.C,cm[x]):x=="B"?mesh(G.bar,bm):mesh(G.coin,coinMat(+x));sc.add(m);if(spawn)m.position.set(spawn.x,.4,spawn.z);else m.userData.new=1}
    pieces.set(key,m)}
   m.scale.setScalar(s);const w=wait[x+n];if(pend?.m==m)go(m,pend.x-(pend.opts.length?.18:0),TH+.138,pend.z+.2);else if(w)go(m,...w);else go(m,px,py,pz,(n.length*3+n.charCodeAt(n.length-1))%5*.05-.1)}
  spare.forEach(([k,m])=>{pieces.delete(k);anim.delete(m);sc.remove(m)})}
 spawn=null;
 for(const id in PT){const i=S.port[id]||0,key="p"+id;let m=pieces.get(key);if(!m){m=mesh(G.mer,merMat(i));m.userData.new=1;pieces.set(key,m);sc.add(m)}m.visible=!!i;if(i)m.material=merMat(i);go(m,PT[id].x,.045,PT[id].z)}
 Q().forEach(q=>{const o=OR[S.order.indexOf(q)];go(heroes[q],o.x,.06,o.z)});
 cnt.slice(0,S.n).forEach((o,q)=>{const key=JSON.stringify([S.pl[q],S.inc[q],nom(q)]);if(o.k==key)return;o.k=key;const g=o.g;g.clearRect(0,0,MW,MH);g.font=B(29);const nw=Math.max(150,Math.min(400,g.measureText(nom(q)).width+44));plate[q]=nw/100;rr(g,18,16,nw,48,6,COL[q]);txt(g,nom(q),18+nw/2,41,B(29),"#fff","center",nw-24);txt(g,"£"+S.pl[q].money,907,610,B(37),INK,"right");txt(g,sg(lvl(S.inc[q])),907,643,B(23),lvl(S.inc[q])<0?"#9d1b14":INK,"right");KS.forEach(k=>T[k].lv.forEach((l,i)=>{const n=S.pl[q].st[k][i],a=ST[q][k][i],x=(a.x-MXQ[q])*100,y=(a.z-MZ[q])*100+62;if(!n)return;rr(g,x-23,y-13,46,26,13,"#fff",INK,2.5);txt(g,"×"+n,x,y+1,B(19))}));o.t.needsUpdate=true});
 pile.forEach((o,i)=>{const n=(i?S.disc:S.deck).length,h=Math.max(.02,n*.014);o.m.visible=n>0;o.m.scale.y=h;o.m.position.y=h/2;if(i&&n&&S.era==1&&n<=S.n)back(o.g),o.t.needsUpdate=true;else if(i&&n){const c=S.disc[n-1],k=c.slice(2),g=o.g;rr(g,0,0,70,104,0,"#fbf6e8");if(c[0]=="L"){g.fillStyle=G5[C[k][3]];g.fillRect(0,0,70,30);txt(g,C[k][0],35,16,B(11),"#fff","center",64);[...new Set(C[k][4].join("/").split("/"))].slice(0,4).forEach((x,j)=>g.drawImage(IC[x],8+j%2*28,38+(j>>1)*30,26,26))}else{const a=k.split("/");a.forEach((x,j)=>g.drawImage(IC[x],a.length>1?4+j*32:10,a.length>1?28:18,a.length>1?30:50,a.length>1?30:50));txt(g,a.map(x=>T[x].n).join(" / "),35,84,Z(12),INK,"center",64)}o.t.needsUpdate=true}});
 go(pawn,MXQ[S.cur]+.55+(plate[S.cur]||2.3),0,MZ[S.cur]+.42);
 OR.forEach((_,i)=>{const o=labO[i],g=o.g,p=S.order[i];g.clearRect(0,0,110,60);txt(g,"£"+S.spent[p],55,32,B(34));o.t.needsUpdate=true});
 labP.slice(0,S.n).forEach((o,q)=>{const g=o.g;g.clearRect(0,0,560,60);txt(g,tx`Punts`,475,32,Z(22),INK,"right");hex(g,520,31,25,S.vp[q]+(S.over?0:pts(q)));
  // accions del torn: moneda daurada, per fer; amb una marca, feta. Si falta pagar, es diu aquí mateix
  if(q==S.cur&&!S.over&&S.round<=RN()&&S.debt==null){if(S.due){const s=tx`Falta pagar £${S.due}`;g.font=Z(23);const W=g.measureText(s).width+34;rr(g,392-W,9,W,44,22,"#b3261e",INK,3);txt(g,s,392-W/2,32,Z(23),"#fff")}
   else{const N=acts();for(let i=0;i<N;i++){const X=372-(N-1-i)*44,ok=i<S.act;g.beginPath();g.arc(X,31,17,0,7);g.fillStyle=ok?"rgba(44,36,28,.14)":"#ffd23c";g.fill();g.strokeStyle=ok?"rgba(44,36,28,.5)":INK;g.lineWidth=3;g.stroke();
     if(ok){g.beginPath();g.moveTo(X-8,31);g.lineTo(X-2,38);g.lineTo(X+9,24);g.strokeStyle="#2f7d4f";g.lineWidth=5;g.lineCap="round";g.stroke()}else txt(g,i+1,X,33,B(19))}
    txt(g,tx`Accions`,372-(N-1)*44-28,32,Z(22),INK,"right")}}
  o.t.needsUpdate=true});
 if(turnL){turnL.material.color.set(TURN[S.debt??S.cur])}
 glow();$("msg").textContent=S.msg;$("undo").disabled=!hist.length&&(!pend||pend.cd)&&!sel3;hand();drawNote();keep();wake();if(ret&&!drag&&!pend)look("all")}
function glow(near){const k=drag?.k||S.sel,tk=T[k]?k:null,b=tk&&newAct();for(const id in hi){hi[id].visible=!!b&&!why(id,k);hi[id].material=near==id?hm[1]:hm[0]}
 if(S.debt!=null)for(const id of sellable(S.debt))hi[id].visible=true;
 gV.visible=!!tk&&canDev(k);if(gV.visible){gV.position.set(DV[S.cur].x,.013,DV[S.cur].z);gV.material=near=="dev"?hm[1]:hm[0]}
 if(drag?.k=="beer")for(const id in hi)if(S.on[id])hi[id].visible=Array.isArray(beerFor(id,drag.src));
 if(pend&&!drag)for(const q of pend.opts)if(q[0]=="T")hi[q.slice(1)].visible=true;
 if(drag?.k=="src"&&hi[drag.home])hi[drag.home].visible=true;
 const e=pend?.card&&E.find(e=>e.x==pend.x&&e.z==pend.z);gP.visible=!!(pend?.card&&pend.x);if(gP.visible){gP.position.set(pend.x,.016,pend.z);gP.rotation.y=e?e.a:0;gP.scale.set(...(pend.loan?[2.5,1.5,1]:e?[1.25,.95,1]:[1.6,1.6,1]))}
 {const v=pend?.card&&pend.sales?pend.sales.slice(0,-1):[];while(gQ.length<v.length){const m=new THREE.Mesh(gP.geometry,gP.material);m.rotation.copy(gP.rotation);m.scale.set(1.6,1.6,1);sc.add(m);gQ.push(m)}gQ.forEach((m,i)=>{m.visible=i<v.length;if(m.visible)m.position.set(SL[v[i].id].x,.016,SL[v[i].id].z)})}
 const kl=drag?.k=="link"||!drag&&S.sel=="link";eh.forEach((m,i)=>{m.visible=!!(kl&&canLink(i));m.material=near===i?hm[1]:hm[0]});gB.visible=!!drag?.loan;gB.position.set(PU[S.cur].x+.8,.013,PU[S.cur].z+.38);gB.material=near=="loan"?hm[1]:hm[0];
 $("act").hidden=!!drag;gD.visible=gS.visible=!!S.due&&!k;if(S.due){const o=OR[S.order.indexOf(S.cur)];gS.position.set(o.mx-.18,.013,o.mz);gS.scale.y=(o.mh+.14)/3.6;gS.material=near=="pay"?hm[1]:hm[0];gD.visible=!drag&&!k;gD.position.set(PU[S.cur].x+.8,.013,PU[S.cur].z+.75)}dirty=true}
let hm,lastLink=null;const topLink=[],eh=[];

// ===== Seients: 1 i 2 a la dreta del mapa; 3 i 4 a l'esquerra, amb un banc propi =====
let seated=0,bank2=null;const seat=[];
function seats(n){
 for(let q=seat.length;q<n;q++){const x=MXQ[q],z=MZ[q],flat=(w,h,s,ww,hh,px,py,pz,o)=>{const[c,g]=canvas(w,h,s),t=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(ww,hh),mat({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,...o}));m.receiveShadow=true;m.rotation.x=-Math.PI/2;m.position.set(px,py,pz);sc.add(m);return{g,t,m}};
  const a=board(MW,MH,x,z,g=>drawMat(g,q),1.8),b=labP[q]=flat(560,60,2,5.6,.6,x+7.9,.006,z+.42),d=cnt[q]=flat(MW,MH,1.6,MW/100,MH/100,x+MW/200,.004,z+MH/200,{depthWrite:false});
  const f=cartro(tex(hero(q)),1.02,1.3),h=heroes[q]=mesh(slab(1.02,1.3,.12,.06),[edge,f,rim(.12)]);h.userData.new=1;sc.add(h);
  lm[q]=[0,1].map(b=>cartro(tex(linkFace(q,b)),.53,.3,.58));const[c,g]=canvas(60,60,2);g.fillStyle=COL[q];g.fillRect(0,0,60,60);txt(g,"£",30,32,B(34),"#fff");const e=mat({color:COL[q]}),k=mat({map:tex(c)}),i=discs[q]=mesh(new THREE.CylinderGeometry(.155,.155,.08,24).rotateY(Math.PI/2),[e,k,k]);i.userData.new=1;sc.add(i);
  seat[q]=[a,b.m,d.m,h,i]}
 seat.forEach((l,q)=>l.forEach(m=>m.visible=q<n));if(n>2&&!bank2)bank2=board(MW,170,-11.5,10.28,g=>drawBank(g,1),1.6);if(bank2)bank2.visible=n>2;
 for(const[k,m]of pieces)if(/^[tl]\d/.test(k))m.visible=+k[1]<n;
 seated=n;layOR(n);MK.C=[];MK.I=[];drawMk(mg);drawInc(mg);mp.t.needsUpdate=true;
 labO.forEach((o,i)=>{o.m.visible=i<n;if(i<n){const p=OR[i];o.m.position.set(p.lx,.006,p.lz);o.m.scale.setScalar(p.ls)}});
 const x=n>2?8.5:14.3;sun.position.x=x-8.3;sun.target.position.x=x;sun.target.updateMatrixWorld();
 // la zona de les ombres s'ajusta a tota la taula vista des del sol: si queda curta, l'ombra d'una cantonada surt tallada
 {const c=sun.shadow.camera,k=new THREE.OrthographicCamera(),v=new THREE.Vector3(),b=new THREE.Box3();k.position.copy(sun.position);k.lookAt(sun.target.position);k.updateMatrixWorld();
  for(const X of[n>2?-12.4:-.8,29.8])for(const Y of[-.3,2])for(const Z of[-1,24])b.expandByPoint(v.set(X,Y,Z).applyMatrix4(k.matrixWorldInverse));
  Object.assign(c,{left:b.min.x,right:b.max.x,bottom:b.min.y,top:b.max.y,near:Math.max(.5,-b.max.z-1),far:1-b.min.z});c.updateProjectionMatrix()}
 bulb.position.x=x-1.3;bulb.target.position.x=x;bulb.angle=n>2?.92:.76}
// ===== Escrit amb retolador a sobre de la fusta: a dalt els gestos, a baix les accions del torn =====
const INKW=2860,wr=[];
function scrawl(h,z,fn){const[c,g]=canvas(INKW,h,1.4),t=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(INKW/100,h/100),mat({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2},.8));
 g.globalAlpha=.9;const F=n=>`${n}px Retol`,w=(s,x,y,n,al="left",a=0,f="#1d120b",mw)=>{g.save();g.translate(x,y);g.rotate(a);txt(g,s,0,0,F(n),f,al,mw);g.restore()},
  under=(x,y,l,f="#1d120b")=>{g.strokeStyle=f;g.lineWidth=6;g.lineCap="round";g.beginPath();g.moveTo(x,y+3);g.quadraticCurveTo(x+l*.4,y-6,x+l,y+1);g.stroke()};
 fn(w,under,g);m.receiveShadow=true;m.rotation.x=-Math.PI/2;m.position.set(INKW/200,-.19,z+h/200);m.userData.x=INKW/200;sc.add(m);wr.push(m)}
function writeTable(){const RED="#8f1410";
 scrawl(130,-1.5,(w,u,g)=>[[tx`1 dit`,tx`arrossega les peces`],[tx`2 dits`,tx`mouen i acosten la vista`],[tx`3 dits`,tx`inclinen la taula`]].forEach(([a,b],i)=>{const x=[50,930,2010][i];g.font="62px Retol";const W=g.measureText(a).width;w(a,x,64,62,"left",-.012,RED);u(x,104,W-6,RED);w(b,x+W+36,66,48,"left",-.004)}));
 scrawl(200,22.75,(w,u)=>{w(tx`El teu torn:`,30,56,54,"left",-.012,RED);u(30,94,330,RED);w(tx`2 accions, 1 carta cadascuna`,30,134,40,"left",0,undefined,372);
  [[tx`Construir`,tx`fitxa a casella groga`],[tx`Enllaçar`,tx`canal £3 · via £5`],[tx`Vendre`,tx`cal cervesa`],[tx`Desenvolupar`,tx`1 ferro per fitxa`],[tx`Préstec`,tx`£30, −3 nivells`],[tx`Explorar`,tx`3 cartes, 2 comodins`],[tx`Passar`,tx`gasta 1 carta`]].forEach(([a,b],i)=>{const x=606+i*350;w(a,x,56+(i%2?4:0),48,"center",[-.02,.012,-.008][i%3],undefined,330);w(b,x,130+(i%2?-3:3),34,"center",0,undefined,326)})})}
// ===== Càmera =====
const V={x:14.3,z:10,d:30,t:22,r:0};let view="all",vt=null;
const rects=()=>({all:S.n>2&&S.cur>1?[-11.7,-1.3,29,25.9]:[-.15,-1.3,28.8,25.9],map:[-.1,-.1,17.2,19.65],joc:[-.1,-.1,14.2,20.2],pag:[10.2,10.6,7,11.4],mat:[MXQ[S.cur]-.1,MZ[S.cur]-.1,11.1,8.65]});
function place(v=V){const t=v.t*Math.PI/180,r=v.r*Math.PI/180;cam.position.set(v.x+v.d*Math.sin(r)*Math.sin(t),v.d*Math.cos(t),v.z+v.d*Math.cos(r)*Math.sin(t));cam.up.set(-Math.sin(r),t<.1?0:1,-Math.cos(r));cam.lookAt(v.x,0,v.z);cam.updateMatrixWorld();dirty=true}
const ray=new THREE.Raycaster(),tmp=new THREE.Vector3(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function ground(nx,ny,h=0){ray.setFromCamera({x:nx,y:ny},cam);pl.constant=-h;return ray.ray.intersectPlane(pl,new THREE.Vector3())}
function fit(b){const v={...V,x:b[0]+b[2]/2,z:b[1]+b[3]/2,d:30};for(let i=0;i<9;i++){place(v);let q=[9,9,-9,-9];for(const a of[0,1])for(const c of[0,1]){tmp.set(b[0]+a*b[2],0,b[1]+c*b[3]).project(cam);q=[Math.min(q[0],tmp.x),Math.min(q[1],tmp.y),Math.max(q[2],tmp.x),Math.max(q[3],tmp.y)]}
  const g=ground((q[0]+q[2])/2,(q[1]+q[3])/2);if(g){v.x=g.x;v.z=g.z}v.d*=Math.max(q[2]-q[0],q[3]-q[1])/1.95}place();return v}
function look(n,quick){view=n;wr.forEach(m=>m.position.x=m.userData.x-(S.n>2&&S.cur>1?11.55:0));if(!quick)ret=0;const to=fit(rects()[n]);if(quick||calm){Object.assign(V,to);place()}else{vt={a:{...V},b:to,t:performance.now()};wake()}
 document.querySelectorAll("[data-v]").forEach(e=>e.classList.toggle("on",e.dataset.v==(n=="joc"||n=="pag"?"map":n)))}
// mentre s'arrossega una fitxa o un enllaç, la càmera segueix el dit: a sobre del mapa s'hi acosta
// i, si es torna al tauler propi o a les cartes, s'acosta al tauler propi per deixar-hi la peça
let ret=0;
function follow(x,y,t){const goal=drag.pay?"pag":"joc";const r=cv.getBoundingClientRect(),low=y>r.bottom-6||x>r.right+4,q=S.cur,X=t.x-MXQ[q],Y=t.z-MZ[q],own=X>0&&X<10.9&&Y>0&&Y<8.4,near=X>-.35&&X<11.25&&Y>-.35&&Y<9.6&&x>r.left+20&&x<r.right-20;
 if(!vt&&(!drag.zp||Math.hypot(x-drag.zp[0],y-drag.zp[1])>45)){let to=null;
  if(view!="mat"&&drag.seen&&(low||own))to="mat";else if(view=="mat"&&!low&&!near)to="all";else if(view!=goal&&view!="mat"&&!low&&(drag.pay?t.x>13.9&&t.x<17.1&&t.z>11.4&&t.z<20.2:t.x>0&&t.x<13.9&&t.z>0&&t.z<20))to=goal;
  if(to){if(to==goal)drag.seen=1;drag.zp=[x,y];look(to)}}
 return low}
const free=()=>{ret=0;vt=null;if(view){view="";document.querySelectorAll("[data-v]").forEach(e=>e.classList.remove("on"))}};

// ===== Bucle: només dibuixa quan alguna cosa canvia =====
let on=false;const wake=()=>{dirty=true;if(!on){on=true;requestAnimationFrame(loop)}};
const ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
function loop(now){
 if(vt){const t=Math.min(1,Math.max(0,(now-vt.t)/550)),e=ease(t);for(const k in vt.a)V[k]=vt.a[k]+(vt.b[k]-vt.a[k])*e;place();if(t==1)vt=null;if(drag?.at)moveDrag(...drag.at,1)}
 let mv=anim.size>0;
 for(const m of anim){const w=m.userData.tw,t=Math.min(1,Math.max(0,(now-w.t)/w.d)),e=ease(t);m.position.lerpVectors(w.a,w.b,e);m.position.y+=Math.sin(Math.PI*t)*w.h;m.rotation.set(0,w.r[0]+(w.r[2]-w.r[0])*e,w.r[1]+(w.r[3]-w.r[1])*e);if(t==1){anim.delete(m);if(m.userData.hide){m.userData.hide=0;m.visible=false}}dirty=true}
 if(drag?.pay){for(const{m,o}of drag.ms){const p=m.position;p.x+=(drag.to.x+o.x-p.x)*.38;p.y+=(drag.to.y+o.y-p.y)*.38;p.z+=(drag.to.z+o.z-p.z)*.38}mv=true;dirty=true}
 else if(drag&&drag.m){const p=drag.m.position,o=drag.to,k=.38;p.x+=(o.x-p.x)*k;p.y+=(o.y-p.y)*k;p.z+=(o.z-p.z)*k;const dx=o.x-p.x,dz=o.z-p.z;drag.m.rotation.set(Math.max(-.35,Math.min(.35,dz*.35)),drag.ry||0,Math.max(-.35,Math.min(.35,-dx*.35))+(drag.rz||0));mv=true;dirty=true}
 const owe=!!S?.due&&!drag&&!pend,beat=(gP?.visible||owe)&&!calm;if(beat)gP.material.opacity=.68+.32*Math.sin(now/230);if(hm)hm[0].opacity=owe&&!calm?.7+.3*Math.sin(now/230):1;
 if(dirty){dirty=false;R.shadowMap.needsUpdate=true;R.render(sc,cam)}else if(beat)R.render(sc,cam);
 if(mv||vt||anim.size||drag||beat)requestAnimationFrame(loop);else on=false}

// ===== Dits =====
const ps=new Map();let stop=0,mv=0,st0=null,G0=null,G3=0,pd=0;
function tilt(t){V.t=Math.min(62,Math.max(1,t));$("tilt").value=V.t;if(view)look(view,1);else place();wake()}
const ndc=(x,y)=>{const r=cv.getBoundingClientRect();return[(x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2]};
const mid=()=>{const a=[...ps.values()],n=a.length;return[a.reduce((s,p)=>s+p.x,0)/n,a.reduce((s,p)=>s+p.y,0)/n,n>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0]};
const within=(p,o,r)=>Math.abs(p.x-o.x)<r&&Math.abs(p.z-o.z)<r;
function pick(p){if(pend)for(const q of pend.opts){const a=q.slice(1);if(q[0]=="T"?within(p,SL[a],.45):Math.abs(p.x-BT[a].x)<.36&&Math.abs(p.z-BT[a].z)<.3)return"src:"+q}
 if(onLinks(p,S.cur)&&S.lk[S.cur])return"link";if(Math.abs(p.x-BK().x)<1&&Math.abs(p.z-BK().z)<.65)return"loan";
 for(const m in S.mb)if(S.mb[m]&&!held("P"+m)&&Math.abs(p.x-BT[m].x)<.36&&Math.abs(p.z-BT[m].z)<.3)return"beer:P"+m;
 for(const id in S.on)if(S.on[id].k=="cervesa"&&S.on[id].cu>held("T"+id)&&within(p,SL[id],.45))return"beer:T"+id;
for(const k of KS){const i=low(S.pl[S.cur],k);if(i>=0&&within(p,ST[S.cur][k][i],.52))return k}}
const slotNear=(p,r)=>{let b=null,bd=r;for(const id in SL){const d=Math.hypot(p.x-SL[id].x,p.z-SL[id].z);if(d<bd){bd=d;b=id}}return b};
const duePile=p=>S.due&&Math.abs(p.x-PU[S.cur].x-.8)<1.25&&Math.abs(p.z-PU[S.cur].z-.75)<.5;
function grab(k){if(k.startsWith("src:")){const src=k.slice(4),a=src.slice(1),used=pend.picks.filter(q=>q==src).length+held(src),u=S.on[a],m=pieces.get(src[0]=="P"?"xB|"+src:`x${T[u.k].res}|${a}${u.cu-1-used}`);if(!m){stop=1;return}
  anim.delete(m);m.userData.free=1;drag={k:"src",src,m,to:m.position.clone(),home:Object.keys(SL).find(i=>SL[i].x==pend.x&&SL[i].z==pend.z)};glow();wake();return}
 if(pend&&k.startsWith("beer:")&&pend.sales?.length){if(pend.opts.length)sellAll(pend.sales)}else if(pend){pend=null;sync()}
 if(k=="pay"){const b=new THREE.Vector3(PU[S.cur].x+.8,0,PU[S.cur].z+.75),ms=[...pieces].filter(([n])=>/^x\d+\|d/.test(n)).map(([,m])=>{anim.delete(m);m.userData.free=1;return{m,o:m.position.clone().sub(b)}});
  drag={pay:1,ms,to:b.clone()};$("msg").textContent=tx`£${S.due}: deixa-les al costat del teu personatge.`;glow();if(view!="all")look("all");wake();return}
 if(busy(k)||!goes(k.split(":")[0]))return;
 if(k=="loan"){const b=new THREE.Vector3(BK().x,0,BK().z),ms=[...pieces].filter(([n])=>n.startsWith("x15|b"+(S.cur>>1))).map(([,m])=>{anim.delete(m);m.userData.free=1;return{m,o:m.position.clone().sub(b)}});drag={pay:1,loan:1,k:"loan",ms,to:b.clone()};$("msg").textContent=tx`Préstec de £30: ingressos de ${sg(lvl(S.inc[S.cur]))} a ${sg(lvl(S.inc[S.cur])-3)}. Deixa'l al teu tauler.`;glow();if(view!="all")look("all");wake();return}
 if(k.startsWith("beer:")){const src=k.slice(5),a=src.slice(1),m=pieces.get("xB|"+(src[0]=="P"?src:a+(S.on[a].cu-1-held(src))));if(!m){stop=1;return}anim.delete(m);S.sel=null;m.userData.free=1;drag={k:"beer",src,m,to:m.position.clone()};
  $("msg").textContent=[...Object.keys(S.on)].some(id=>Array.isArray(beerFor(id,src)))?tx`Deixa el barril a sobre d'una fitxa marcada en groc per vendre-la.`:tx`Ara mateix no pots vendre cap fitxa amb aquest barril.`;glow();wake();return}
 if(k=="link"){const m=topLink[S.cur];anim.delete(m);S.sel=null;m.userData.free=1;drag={k,m,rz:S.era==2?Math.PI:0,to:m.position.clone()};$("msg").textContent=S.era==1?tx`Canal: £3. Deixa'l en un tram groc.`:tx`Via: £5 i un carbó. Deixa-la en un tram groc.`;glow();if(view!="all")look("all");wake();return}
 const p=S.pl[S.cur],i=low(p,k),m=pieces.get(`t${S.cur}${k}${i}.${p.st[k][i]-1}`);anim.delete(m);S.sel=null;m.userData.free=1;drag={k,m,to:m.position.clone()};
 const l=T[k].lv[i];$("msg").textContent=hint(k)||tx`${T[k].n} ${RM[i]}: £${l.c}. Deixa-la en una casella groga${canDev(k)?tx` o al requadre de desenvolupar`:""}.`;glow();if(view!="all")look("all");wake()}
function moveDrag(x,y,touch,cam1){const set=drag.near!=null&&drag.near!==false||drag.dev||drag.pay&&drag.ok;if(cam1&&set){drag.held=1;return}if(drag.held&&set&&Math.hypot(x-drag.nat[0],y-drag.nat[1])<20)return;
 drag.held=0;drag.at=[x,y,touch];drag.nat=[x,y];const[a,b]=ndc(x,y-(touch?46:0)),g=ground(a,b,.9);if(!g)return;const t=ground(a,b,.1);
 if(drag.loan){const ok=t.x>MXQ[S.cur]&&t.x<MXQ[S.cur]+10.9&&t.z>MZ[S.cur]-.2&&t.z<MZ[S.cur]+8.5;drag.to.copy(g);if(ok!=drag.ok){drag.ok=ok;glow(ok?"loan":0)}wake();return}
 if(drag.k=="src"){const ok=Math.hypot(t.x-pend.x,t.z-pend.z)<1;if(ok)drag.to.set(pend.x,.75,pend.z);else drag.to.copy(g);if(ok!=drag.near){drag.near=ok;glow(ok?drag.home:0)}wake();return}
 if(drag.k=="beer"){let n=slotNear(t,.75);if(n&&!Array.isArray(beerFor(n,drag.src)))n=null;drag.near=n;drag.t=t;if(n)drag.to.set(SL[n].x,.5,SL[n].z);else drag.to.copy(g);if(drag.last!=n){drag.last=n;glow(n)}wake();return}
 const low=!drag.loan&&drag.k!="src"&&drag.k!="beer"&&follow(x,y,t);
 if(low){drag.near=null;drag.dev=false;drag.ok=false;drag.t=null;drag.to.copy(g);if(drag.last!=null){drag.last=null;glow()}wake();return}
 if(drag.k=="link"){let b=null,d=1;E.forEach((e,i)=>{const h=Math.hypot(t.x-e.x,t.z-e.z);if(h<d&&canLink(i)){d=h;b=i}});drag.near=b;drag.t=t;drag.ry=b!=null?E[b].a:0;if(b!=null)drag.to.set(E[b].x,.4,E[b].z);else drag.to.copy(g);if(drag.last!==b){drag.last=b;glow(b)}wake();return}
 if(drag.pay){const o=OR[S.order.indexOf(S.cur)],ok=Math.abs(t.x-o.mx+.6)<1.6&&Math.abs(t.z-o.mz)<o.mh/2+.12;drag.to.copy(g);if(ok!=drag.ok){drag.ok=ok;glow(ok?"pay":0)}wake();return}
 drag.near=slotNear(t,.75);if(drag.near&&(!newAct()||why(drag.near,drag.k)))drag.near=null;drag.dev=within(t,DV[S.cur],.9)&&canDev(drag.k);drag.t=t;
 if(drag.near){const s=SL[drag.near];drag.to.set(s.x,.45,s.z)}else if(drag.dev)drag.to.set(DV[S.cur].x,.45,DV[S.cur].z);else drag.to.copy(g);
 {const n=drag.near||(drag.dev?"dev":null);if(drag.last!=n){drag.last=n;glow(n)}}wake()}
function drop(cancel){const z=view=="pag"||view=="joc"&&(drag.k=="link"||drag.k in T);if(z)ret=1;if(drag.loan){const ok=drag.ok&&!cancel;drag=null;if(!ok||!loan())sync();return}
 if(drag.k=="src"){const{near:n,src,m}=drag;drag=null;m.rotation.x=0;if(n&&!cancel)choose(src);else sync();return}
 if(drag.k=="beer"){const{near:n,src,t,m}=drag;drag=null;m.rotation.x=0;if(cancel)return sync();if(n){const l=beerFor(n,src),old=pend?.sales||[];if(l.opts.length>1){picks=[src];return ask(l.opts,SL[n].x,SL[n].z,m,tx`Falta un altre barril: arrossega'l d'on vulguis.`,q=>sell(n,q,old),old)}sell(n,l,old);return}const id=t&&slotNear(t,.6);say(id&&S.on[id]&&"T"+id!=src?beerFor(id,src):tx`El barril torna al seu lloc.`);return}
 if(drag.k=="link"){const{near:n,m,t:drag0}=drag;drag=null;m.rotation.x=0;if(n!=null&&!cancel){lastLink=m;if(!link(n)){lastLink=null;sync()}}else{const t=drag0;let b=null,d=.8;if(t&&!cancel)E.forEach((e,i)=>{const h=Math.hypot(t.x-e.x,t.z-e.z);if(h<d){d=h;b=i}});if(b!=null)link(b);else say(tx`L'enllaç torna a la pila.`)}return}
 if(drag.pay){const ok=drag.ok&&!cancel;drag=null;if(ok)pay2();else say(tx`Encara has de pagar £${S.due}.`);return}
 const{k,near,dev,t,m}=drag;drag=null;m.rotation.x=0;
 if(cancel)return sync();if(near)build(near,k);else if(dev)develop(k);else if(t&&within(t,DV[S.cur],.9))develop(k);else if(t){const id=slotNear(t,.6);if(!id)say(tx`La fitxa torna al teu tauler.`);else if(!build(id,k)&&!pend)sync()}else sync()}
cv.addEventListener("pointerdown",e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}ps.set(e.pointerId,{x:e.clientX,y:e.clientY});$("pop").hidden=true;if(ps.size==1)stop=0;
 // si el segon dit arriba just després del primer, es volia moure la càmera i no la peça
 if(drag){if(performance.now()-drag.t0<220&&e.pointerType!="mouse"){drop(true)}else return}
 const[x,y,d]=mid();pd=d;G3=y;G0=ground(...ndc(x,y));if(ps.size==1){mv=0;st0={x,y,g:ground(...ndc(x,y),.15)};st0.k=st0.g&&(duePile(st0.g)?"pay":pick(st0.g))}else{mv=99;st0=null}});
cv.addEventListener("pointermove",e=>{const p=ps.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;
 if(drag){if(drag.id==e.pointerId)moveDrag(p.x,p.y,e.pointerType!="mouse");return}
 if(stop)return;const[x,y,d]=mid();if(st0&&mv<8){mv=Math.max(mv,Math.hypot(x-st0.x,y-st0.y));if(mv<8)return;if(st0.k){const[X,Y]=[x,y];grab(st0.k);if(!drag){st0=null;stop=1;return}drag.id=e.pointerId;drag.t0=performance.now();moveDrag(x,y,e.pointerType!="mouse");return}}
 if(ps.size==1&&e.pointerType!="mouse"){$("msg").textContent=tx`Amb un dit s'arrosseguen les peces. Per moure la vista, fes servir dos dits.`;return}
 if(ps.size>2){tilt(V.t+(G3-y)*.12);G3=y;return}
 free();if(d&&pd)V.d=Math.min(70,Math.max(5,V.d*pd/d));pd=d;place();const g=ground(...ndc(x,y));if(g&&G0){V.x=Math.min(31,Math.max(-14,V.x+G0.x-g.x));V.z=Math.min(26,Math.max(-3,V.z+G0.z-g.z));place()}wake()});
function up(e){if(!ps.delete(e.pointerId))return;if(drag){if(drag.id==e.pointerId)drop(e.type=="pointercancel");return}
 if(ps.size){const[x,y,d]=mid();pd=d;G3=y;G0=ground(...ndc(x,y));return}
 if(e.type=="pointerup"&&st0&&mv<8&&st0.g)tap(st0.g,st0.k)}
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("wheel",e=>{e.preventDefault();const n=ndc(e.clientX,e.clientY),a=ground(...n);free();V.d=Math.min(70,Math.max(5,V.d*Math.exp(e.deltaY*.0015)));place();const b=ground(...n);if(a&&b){V.x+=a.x-b.x;V.z+=a.z-b.z;place()}wake()},{passive:false});
function tap(g,k){if(S.debt!=null){const id=slotNear(g,.5);return id&&S.on[id]?payDebt(id):void owes()}
 if(pend&&!(pend.cd&&(k=="link"||k=="pay"||S.sel=="link"))){if(pend.cd)return say(CARD());if(k?.startsWith("src:"))return choose(k.slice(4));if(pend.sales?.length&&!pend.opts.length){const id=slotNear(g,.5),u=S.on[id];if(u&&u.p==S.cur&&!T[u.k].res&&!u.flip&&!T[u.k].lv[u.i].b&&!pend.sales.some(v=>v.id==id)&&markets(id).length)return void sell(id,[],pend.sales)}pend=null;return say(tx`Has cancel·lat l'acció.`)}
 if(k&&k.startsWith("beer"))k=null;
 if(k=="pay")return pay2(); if(k&&(busy(k)||!goes(k)))return;if(k=="loan")return say(tx`Per demanar un préstec, arrossega les £30 fins al teu tauler.`);
 if(k=="link"){S.sel=S.sel=="link"?null:"link";return say(S.sel?tx`Tens un enllaç a la mà. Arrossega'l o toca un tram groc.`:tx`L'enllaç torna a la pila.`)}
 if(S.sel=="link"){let b=null,d=.6;E.forEach((e,i)=>{const h=Math.hypot(g.x-e.x,g.z-e.z);if(h<d){d=h;b=i}});if(b!=null)return link(b);S.sel=null;sync()}
 if(k){const l=T[k].lv[low(S.pl[S.cur],k)];S.sel=S.sel==k?null:k;return say(!S.sel?tx`Has tornat la fitxa al seu lloc.`:hint(k)||tx`Tens ${T[k].n} a la mà. Arrossega-la o toca una casella groga.`)}
 const id=slotNear(g,.5);if(id){if(S.on[id])return tapBuilt(id);if(S.sel)return build(id,S.sel)}
 if(S.sel&&within(g,DV[S.cur],.7))return develop(S.sel);
 for(const p in PT)if(p in S.port&&within(g,PT[p],.33)){if(!Object.keys(S.on).length&&!Object.keys(S.ln).length){mark();S.port[p]=((S.port[p]||0)+1)%6;S.mb=beers(S.port);return say(tx`Has canviat la fitxa del mercat.`)}
  const v=SELL[S.port[p]||0],c=city(p);return say(v&&v!="cap"?tx`${P[c][0]} compra ${v=="tot"?tx`cotó, manufactura i ceràmica`:T[v].n.toLowerCase()}.${S.mb[p]?tx` Si fas servir el seu barril: `+P[c][4].toLowerCase()+".":""}`:tx`Aquest espai de ${P[c][0]} no compra res.`)}
 for(const c in CT){const[x,z,w,h]=CT[c];if(Math.abs(g.x-x)<w&&Math.abs(g.z-z)<h)return say(`${C[c][0]}: ${C[c][4].map(v=>v.split("/").map(q=>T[q].n).join(tx` o `)).join(", ")}.`)}}

// ===== Cartell amb el resum de la ronda o de l'era =====
function drawNote(){const n=S.note,e=$("cartell");if(e.hidden!=!n)e.hidden=!n;if(!n||e.dataset.k==JSON.stringify(n))return;e.dataset.k=JSON.stringify(n);
 e.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="ct"><h1 id="ct"><span>${n.title}</span></h1><table><thead><tr><th></th>${n.head.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${(n.news?n.news.map(v=>`<tr class="nw" style="--c:${COL[v.p]};--d:${COL2[v.p]}"><th scope="row"><div><img alt="" src="${face(v.k,v.i,v.p,1).toDataURL()}"><span>${T[v.k].n} ${RM[v.i]}<small>${esc(place1(v.c).replace(/^./,x=>x.toUpperCase()))}${v.by==v.p?"":"<br>"+esc(tx`Ho ha gastat ${nom(v.by)}`)}</small></span></div></th><td>${v.a==v.b?sg(v.b):sg(v.a)+" → "+sg(v.b)}</td><td>${T[v.k].lv[v.i].vp}</td></tr>`):n.rows.map((r,i)=>`<tr style="--c:${COL[r.q]};--d:${COL2[r.q]}"><th scope="row"><i>${i+1}</i>${esc(nom(r.q))}</th>${r.c.map(x=>`<td>${x}</td>`).join("")}</tr>`)).join("")}</tbody></table><p>${esc(n.text||"")}</p><button id="ok">OK</button></div>`}
$("cartell").onclick=e=>{if(e.target.closest("#ok")){S.note=null;sync()}};
// ===== Mà de cartes =====
const icon=k=>`<svg viewBox="0 0 24 24"><use href="#ic-${k}"/></svg>`;
function hand(){const h=S.hand[S.cur],w=$("hand"),open=true;{const t=shown?tx`Tapa les cartes`:tx`Mostra les cartes`;$("cards").lastElementChild.textContent=t;$("cards").setAttribute("aria-label",t)}w.hidden=false;
 $("act").innerHTML=S.due&&!pend?`<button id="paga"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="17" rx="9" ry="4.500" fill="#c98f22" stroke="#2c241c" stroke-width="1.500"/><ellipse cx="12" cy="12.500" rx="9" ry="4.500" fill="#e6b647" stroke="#2c241c" stroke-width="1.500"/><ellipse cx="12" cy="8" rx="9" ry="4.500" fill="#f2c84f" stroke="#2c241c" stroke-width="1.500"/></svg>${tx`Paga £${S.due}`}</button>`:(pend?.btns||[]).map((b,i)=>`<button data-b="${i}">${b[0]}</button>`).join("")||fi();
 if(!open){w.innerHTML="";return}
 if(!shown){w.innerHTML=`<div class="cs" aria-hidden="true">${h.map(()=>`<i class="cd bk"><svg viewBox="0 0 24 24"><use href="#ic-ferro"/></svg></i>`).join("")}</div><div class="si" style="visibility:hidden"></div><button id="see">${tx`${esc(nom(S.cur))}: destapa les teves cartes`}</button>`;return}
 const left=S.round>RN()||S.over?0:acts()-S.act;
 w.innerHTML=`<div class="cs">${h.map((c,i)=>{const k=c.slice(2),no=pend?.card&&!pend.card(c),on=selc==i||sel3?.includes(i),W=c[0]=="W",L1=c[0]=="L";
  const nm=W?(c=="WL"?tx`Qualsevol ciutat`:tx`Qualsevol indústria`):L1?C[k][0]:k.split("/").map((x,j)=>j?T[x].n.toLowerCase():T[x].n).join(tx` o `),col=W?"#b3261e":L1?G5[C[k][3]]:"#4c4a48";
  const ics=W?(c=="WL"?"":KS.map(icon).join("")):L1?[...new Set(C[k][4].join("/").split("/"))].map(icon).join(""):k.split("/").map(icon).join("");
  return `<button class="cd${on?" on":""}${no?" no":""}${!W&&!L1&&!k.includes("/")?" big":""}" data-i="${i}" style="--g:${col}"><b style="--l:${Math.max(7,...nm.split(" ").map(x=>x.includes("-")?Math.ceil(x.length*.64):x.length))}">${nm}</b><span>${ics||tx`Comodí`}</span></button>`}).join("")||"<p>"+tx`No et queden cartes.`+"</p>"}</div><div class="si"><span>${left?tx`Accions: ${left}`:tx`Cap acció pendent`}<u> · </u><br>${tx`Ronda ${Math.min(RN(),S.round)} de ${RN()}`}</span><button id="pas" ${left?"":"disabled"}>${tx`Passar`}</button><button id="sco" ${left?"":"disabled"}>${tx`Explorar`}</button></div>`}
$("hand").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id=="see"){shown=true;return say(pend?.card?tx`Tria la carta que gastes.`:S.msg)}if(b.id=="pas")return pass();if(b.id=="sco")return scout();if(b.dataset.i)play(+b.dataset.i)};
// botó de tancar el torn: només surt quan ja no queda res per fer ni per pagar
let fiT=0;
function fi(){const ok=!pend&&!sel3&&!S.due&&S.debt==null&&(S.over||S.round>RN()||S.act>=acts()||!S.hand[S.cur].length);if(!ok){fiT=0;return ""}
 fiT||=performance.now();return `<button id="end">${S.over?tx`Partida nova`:S.round>RN()?tx`Puntuar l'era`:tx`Acabar torn`}</button>`}
$("act").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id=="paga")return pay2();
 // acaba de sortir on hi havia el de pagar: un segon toc involuntari no ha de tancar el torn
 if(b.id=="end")return performance.now()-fiT<800?0:S.over?setup():endTurn();const f=pend.btns[+b.dataset.b][1];pend=null;f()};
$("cards").onclick=()=>{shown=!shown;selc=null;sel3=null;sync()};
// ===== Botons =====
// Idioma: els textos de la pàgina es canvien a l'instant; els impresos al tauler, en tornar a obrir la taula
const fitMsg=()=>{const m=$("msg"),big=()=>m.scrollHeight>m.clientHeight+1||m.scrollWidth>m.clientWidth+1;let f=innerWidth<1100?16:17;m.classList.remove("long");m.style.fontSize=f+"px";while(f>13&&m.firstChild&&big())m.style.fontSize=(f-=.5)+"px";if(m.firstChild&&big()){m.style.fontSize="";m.classList.add("long")}};
new MutationObserver(fitMsg).observe($("msg"),{childList:true,characterData:true,subtree:true});addEventListener("resize",fitMsg);document.fonts.ready.then(fitMsg);
const painted=lang,orig=new WeakMap();
const FLAG={ca:'<rect width="36" height="24" fill="#f6c933"/><path d="M0 4h36M0 9.300h36M0 14.700h36M0 20h36" stroke="#c8202c" stroke-width="2.700"/>',es:'<rect width="36" height="24" fill="#b9202a"/><rect y="6" width="36" height="12" fill="#f4c12f"/><path d="M9 9h5v4.500a2.500 2.500 0 01-5 0z" fill="#b9202a" stroke="#7a4a12" stroke-width=".8"/>',en:'<rect width="36" height="24" fill="#24407f"/><path d="M0 0l36 24M36 0L0 24" stroke="#fff" stroke-width="5"/><path d="M0 0l36 24M36 0L0 24" stroke="#c8202c" stroke-width="2"/><path d="M18 0v24M0 12h36" stroke="#fff" stroke-width="8"/><path d="M18 0v24M0 12h36" stroke="#c8202c" stroke-width="4.600"/>'};
function page(){document.documentElement.lang=lang;const f=(o,k,v)=>{let m=orig.get(o);if(!m)orig.set(o,m={});return tr(m[k]??=v)};
 for(const id of["bar","pop","setup","ajuda"]){const w=document.createTreeWalker($(id),NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const t=n.data.trim();if(t&&!n.parentElement.closest("svg,#msg,#act,#cards,#end,#off,.flags"))n.data=f(n,"t",t)}
  for(const e of $(id).querySelectorAll("[placeholder],[aria-label]"))for(const a of["placeholder","aria-label","title"]){const v=e.getAttribute(a);if(v&&!e.closest(".flags button")){const d=v.match(/^Jugador (\d)$/)||orig.get(e)?.n;if(d){(orig.get(e)||orig.set(e,{}).get(e)).n=d;e.setAttribute(a,tx`Jugador ${d[1]}`)}else e.setAttribute(a,f(e,a,v))}}}
 cv.setAttribute("aria-label",tx`Taula de joc`);
 for(const e of document.querySelectorAll(".flags"))e.innerHTML=Object.keys(LANGS).map(l=>`<button type="button" data-l="${l}" lang="${l}" aria-pressed="${l==lang}"${l==lang?' class="on"':""}><svg viewBox="0 0 36 24" aria-hidden="true">${FLAG[l]}</svg><span>${LANGS[l]}</span></button>`).join("")}
const stored=()=>{try{return localStorage.getItem(GK)==lang&&!!localStorage.getItem(KEY)}catch(e){return false}};
const repaint=()=>{if(lang!=painted&&stored())location.reload()};
for(const e of document.querySelectorAll(".flags"))e.onclick=v=>{const b=v.target.closest("button");if(!b||b.dataset.l==lang)return;if(S)S.note=null;lang=b.dataset.l;try{localStorage.setItem(GK,lang)}catch(_){}
 page();if(!S)return;if(S.debt==null&&!S.over)S.msg=`${nom(S.cur)}, ${tx`és el teu torn`}.`;pend=null;sync();if($("setup").hidden)repaint()};
// Safari de l'iPad pot perdre el clic del primer toc que ve després d'arrossegar una peça. A la barra i a les cartes,
// el botó respon en aixecar el dit i, si el clic arriba igualment, no es compta dues vegades.
let tapB=null,tapT=-1e4;const keyB=b=>b&&(b.id||"i"+(b.dataset.i??"")+"b"+(b.dataset.b??"")+(b.dataset.v??""));
for(const z of["hand","bar","act","cartell"]){const e=$(z);
 e.addEventListener("pointerdown",v=>{const b=v.target.closest?.("button");tapB=v.pointerType!="mouse"&&b?{k:keyB(b),x:v.clientX,y:v.clientY,id:v.pointerId}:null});}
// el clic pot caure a sobre del que s'acaba d'obrir (l'ajuda, el menú…): s'atura a tota la pàgina
// però només el clic d'aquell mateix toc: si el dit torna a tocar, el toc nou compta
addEventListener("pointerdown",()=>{tapT=-1e4},true);
addEventListener("click",v=>{if(v.isTrusted&&performance.now()-tapT<600){v.stopImmediatePropagation();v.preventDefault()}},true);
addEventListener("pointercancel",()=>{tapB=null});
addEventListener("pointerup",v=>{const t=tapB;tapB=null;if(!t||t.id!=v.pointerId||Math.hypot(v.clientX-t.x,v.clientY-t.y)>14)return;
 const b=document.elementFromPoint(v.clientX,v.clientY)?.closest("#hand button,#bar button,#act button,#cartell button");if(b&&!b.disabled&&keyB(b)==t.k){tapT=performance.now();b.click()}});
$("undo").onclick=()=>{if(pend&&!pend.cd||sel3){pend=null;sel3=null;return say(tx`Has cancel·lat l'acció.`)}if(hist.length){const c=S.cur;S=JSON.parse(hist.pop());selc=null;sel3=null;if(S.cur!=c)shown=false;sync()}};
let setN=2;const NK="midlands-noms",setNames=()=>{try{return JSON.parse(localStorage.getItem(NK))||[]}catch(e){return[]}};
function setup(first){let old=[];try{old=S.names.some(n=>!DEF.test(n))?S.names:[]}catch(e){}const last=setNames();setN=first?2:S.n;
 [0,1,2,3].forEach(i=>{const v=old[i]||last[i]||"";$("nom"+i).value=DEF.test(v)?"":v});$("cancel").hidden=!!first;$("pop").hidden=true;drawSetup();$("setup").hidden=false}
function drawSetup(){document.querySelectorAll("[data-n]").forEach(b=>{const on=+b.dataset.n==setN;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});[0,1,2,3].forEach(i=>$("fila"+i).hidden=i>=setN)}
document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{setN=+b.dataset.n;drawSetup()});
$("new").onclick=()=>setup();$("cancel").onclick=()=>{$("setup").hidden=true;repaint()};
$("form").onsubmit=e=>{e.preventDefault();const v=[0,1,2,3].map(i=>$("nom"+i).value.trim().slice(0,14));try{localStorage.setItem(NK,JSON.stringify(v))}catch(_){}
 document.activeElement?.blur?.();mark();shown=false;selc=null;S=fresh(setN,v,$("intro").checked?1:0);$("setup").hidden=true;sync();look("all");repaint()};
$("opt").onclick=()=>{$("pop").hidden=!$("pop").hidden};
document.querySelectorAll("[data-v]").forEach(e=>e.onclick=()=>look(e.dataset.v));
[["zi",.77],["zo",1.3]].forEach(([b,k])=>$(b).onclick=()=>{free();vt={a:{...V},b:{...V,d:Math.min(70,Math.max(5,V.d*k))},t:performance.now()};wake()});
$("tilt").oninput=e=>tilt(+e.target.value);
$("llum").onclick=()=>mood(!garage);
$("help").onclick=()=>{$("pop").hidden=true;$("ajuda").hidden=false;$("ajuda").firstElementChild.scrollTop=0};$("hok").onclick=()=>{$("ajuda").hidden=true};$("ajuda").onclick=e=>{if(e.target==$("ajuda"))$("ajuda").hidden=true};
["lc","lr"].forEach(b=>$(b).onclick=async()=>{$(b).classList.toggle("on");await paintMap();mp.t.needsUpdate=true;wake()});
$("copy").onclick=async()=>{const s=JSON.stringify(S);$("code").value=s;try{await navigator.clipboard.writeText(s);$("msg").textContent=tx`Partida copiada. Enganxa-la a Notes per guardar-la.`}catch(e){$("code").select();$("msg").textContent=tx`Copia el text de la casella i guarda'l a Notes.`}};
const clean=q=>{if(q&&typeof q=="object"&&q.n)q.names=Array.from({length:q.n},(_,i)=>String(q.names?.[i]||tx`Jugador ${i+1}`).slice(0,14));return q};
const valid=q=>q&&q.v==8&&[2,3,4].includes(q.n)&&Array.isArray(q.deck)&&Array.isArray(q.disc)&&q.hand?.length==q.n&&q.mb&&q.inc?.length==q.n&&q.vp?.length==q.n&&q.lk?.length==q.n&&q.ln&&Array.isArray(q.pl)&&q.pl.length==q.n&&q.on&&q.port&&q.order?.length==q.n&&q.spent?.length==q.n&&Number.isFinite(q.due)&&q.coal?.length==7&&q.iron?.length==5&&q.pl.every(p=>Number.isFinite(p.money)&&KS.every(k=>p.st?.[k]?.length==T[k].lv.length))&&Object.entries(q.on).every(([id,u])=>SL[id]&&T[u.k]?.lv[u.i]);
$("load2").onclick=()=>{let q;try{q=migrate(JSON.parse($("code").value))}catch(e){}if(!valid(q)){$("msg").textContent=tx`Aquest text no és una partida vàlida.`;return}mark();S=clean(q);shown=false;selc=null;$("pop").hidden=true;say(tx`Partida recuperada.`)};

// ===== Preparació =====
let mp;const [mc,mg]=canvas(1700,2240,2);
async function paintMap(){const on=b=>$(b).classList.contains("on"),i=await img(`<svg xmlns="http://www.w3.org/2000/svg" width="2800" height="4000" viewBox="0 0 1400 2000">${art(on("lc"),on("lr"))}</svg>`);mg.drawImage(i,0,0,1400,2000);MK.C=[];MK.I=[];drawMap(mg);drawMk(mg);drawInc(mg)}
function wood(){const[c,g]=canvas(1024,1024,1),P2=Math.PI*2/1024;sd=5;["#b57f4f","#a97345","#bd8857","#ae784a"].forEach((f,n)=>{g.fillStyle=f;g.fillRect(0,n*256,1024,256);
  for(let i=0;i<46;i++){const y=n*256+rnd()*256,a=2+rnd()*7,h=rnd()*6;g.strokeStyle=rnd()<.6?"rgba(95,52,20,.22)":"rgba(255,220,170,.16)";g.lineWidth=1+rnd()*2.5;g.beginPath();for(let x=0;x<=1024;x+=16)g.lineTo(x,Math.min(n*256+253,Math.max(n*256+3,y+Math.sin(x*P2+h)*a+Math.sin(x*P2*3+h)*a*.4)));g.stroke()}
  g.fillStyle="rgba(50,22,5,.75)";g.fillRect(0,n*256,1024,4)});const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,9);return t}
async function start(d){
 $("load").textContent=tx`S'està parant la taula…`;page();
 await Promise.all([B(20),Z(20),Z(20,500),"20px Retol"].map(f=>document.fonts.load(f,"Àé£·ñ"))).catch(()=>{});
 await Promise.all(KS.map(async k=>{IC[k]=await img(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 24 24">${$("ic-"+k).innerHTML}</svg>`)}));
 layLinks();await paintMap();
 const table=mesh(new THREE.PlaneGeometry(110,110),mat({map:wood()},.75),0);table.rotation.x=-Math.PI/2;table.position.set(12,-.2,10);sc.add(table);
 { // vora del mapa amb la tinta del jugador que té el torn: mateixa trama de lli que el tauler, i contínua amb la seva
  const o=rounded(13.68,19.68,.1),q=rounded(13.4,19.4,.05);o.holes.push(q);const L2=linen(1,1);L2.bumpMap.repeat.set(1/1.3,1/1.3);L2.bumpMap.offset.set(7/1.3,12.4/1.3);
  turnL=new THREE.Mesh(new THREE.ShapeGeometry(o,4),mat({...L2,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1},.62));turnL.rotation.x=-Math.PI/2;turnL.position.set(7,.001,10);turnL.receiveShadow=true;sc.add(turnL)}
 writeTable();mp={t:tex(mc)};const mb=mesh(slab(17,22.4,.2,.1),[edge,cartro(mp.t,17,22.4),rim(.2)]);mb.position.set(8.5,-.1,11.2);sc.add(mb);
 board(MW,170,17.6,10.28,drawBank,1.6);
 // barril: dogues de roure amb la veta al llarg, cèrcols de ferro i tapes; b és el relleu
 {const[c,g]=canvas(256,256,2),[b,h]=canvas(256,256,2),N=14,W=256/N;sd=53;h.fillStyle="#909090";h.fillRect(0,0,256,256);
  const tones=["#c98a42","#bd7c36","#d39a52","#c4843c","#b87632"];
  for(let i=0;i<N;i++){const x=i*W;g.save();g.beginPath();g.rect(x,0,W,256);g.clip();g.fillStyle=tones[rnd()*5|0];g.fillRect(x,0,W,256);
   for(let k=0;k<11;k++){const X=x+rnd()*W,a=rnd()*2.4,f=rnd()*6,d=rnd()<.68;for(const[q,st]of[[g,d?"rgba(84,42,10,.5)":"rgba(255,216,150,.45)"],[h,d?"rgba(40,40,40,.4)":"rgba(230,230,230,.3)"]]){q.strokeStyle=st;q.lineWidth=.6+k%3*.5;q.beginPath();for(let y=0;y<=256;y+=16)q.lineTo(X+Math.sin(y/50+f)*a,y);q.stroke()}}
   g.restore();for(const[q,st]of[[g,"#4f290b"],[h,"#000"]]){q.fillStyle=st;q.fillRect(x-1,0,2.2,256)}}
  // tapes
  for(const y of[0,216]){g.fillStyle="#dcae6c";g.fillRect(0,y,256,40);for(let k=0;k<9;k++){g.fillStyle=k%2?"rgba(110,62,20,.35)":"rgba(255,235,190,.35)";g.fillRect(0,y+rnd()*38,256,1.5)}g.fillStyle="#6b3d16";g.fillRect(0,y?216:36,256,4);h.fillStyle="#909090";h.fillRect(0,y,256,40)}
  // cèrcols
  for(const y of[50,88,152,190]){g.fillStyle="#37353a";g.fillRect(0,y,256,16);g.fillStyle="#86848c";g.fillRect(0,y+3,256,3);g.fillStyle="#1b1a1d";g.fillRect(0,y+14,256,2);h.fillStyle="#fff";h.fillRect(0,y,256,16)}
  bm=mat({map:tex(c),bumpMap:grey(b),bumpScale:1.6},.6)}
 [0,1,2,3].forEach(i=>{const[c,g]=canvas(110,60,2),t=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.6),mat({map:t,transparent:true}));m.receiveShadow=true;m.rotation.x=-Math.PI/2;sc.add(m);labO.push({g,t,m})});
 [0,1].forEach(i=>{const[c,g]=canvas(70,104,3);if(!i)back(g);const t=tex(c),e=mat({color:"#efe9dc"}),m=mesh(slab(.7,1.04,1,.05),[e,mat({map:t,...linen(.7,1.04,.7)},.5),e]);m.position.set(17.6+(i?9.85:8.4),0,11);sc.add(m);pile.push({m,g,t})});
 pawn=mesh(new THREE.LatheGeometry([[0,0],[.2,0],[.2,.07],[.1,.15],[.07,.34],[.13,.37],[.07,.4],[.13,.47],[.14,.55],[.09,.64],[0,.67]].map(p=>new THREE.Vector2(...p)),24),mat({color:"#b3261e"},.4));pawn.userData.new=1;sc.add(pawn);
 hm=["#ffd23c","#5fd35a"].map(f=>{const[c,g]=canvas(110,110,1);rr(g,7,7,96,96,9,f+"66",f,10);return new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false})});
 for(const id in SL){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),hm[0]);m.rotation.x=-Math.PI/2;m.position.set(SL[id].x,.012,SL[id].z);m.visible=false;sc.add(m);hi[id]=m}
 [gD,gS]=[[2.6,.9],[1.3,3.6]].map(([w,h])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),hm[0]);m.rotation.x=-Math.PI/2;m.visible=false;sc.add(m);return m});
 {const h=(w,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,z),hm[0]);m.rotation.order="YXZ";m.rotation.x=-Math.PI/2;m.visible=false;sc.add(m);return m};gB=h(3,1.75);gV=h(1.62,1.6);{const[c,g]=canvas(160,160,1);g.shadowColor="#ff1a0a";g.shadowBlur=26;for(let i=0;i<4;i++)rr(g,30,30,100,100,14,"#ff2a18");gP=h(1,1);gP.material=new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false})}E.forEach((e,i)=>{const m=eh[i]=h(.82,.5);m.rotation.y=e.a;m.position.set(e.x,.014,e.z)})}
 let q=valid(d)?d:null;if(!q)try{q=migrate(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
 const had=valid(q);S=had?clean(q):fresh();const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(view)look(view,1);else place();dirty=false;R.shadowMap.needsUpdate=true;R.render(sc,cam)};
 if(stage.clientWidth<700)view="map";sync();{let l;try{l=localStorage.getItem(LK)}catch(e){}if(l=="1")mood(true)}const ro=new ResizeObserver(size);ro.observe(stage);size();$("load").remove();wake();if(!had)setup(1);
 cv.addEventListener("webglcontextrestored",()=>{if(room)light();wake()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)wake()})}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
const fail=e=>{console.error(e);const l=$("load");if(l)l.textContent=tx`No s'ha pogut obrir la taula 3D en aquest navegador.`};
if(hot?.ready)hot.ready(d=>start(d).catch(fail));else start(hot?.data).catch(fail);
// utilitat per fer proves: posició a la pantalla d'un punt de la taula
window.tauler={nova:(n,v)=>{mark();shown=false;selc=null;S=fresh(n,v);$("setup").hidden=true;sync();look("all",1)},llums:()=>[...Object.keys(hi).filter(i=>hi[i].visible),...(gV.visible?["desenvolupar"]:[]),...eh.flatMap((m,i)=>m.visible?[L[i][0]+"-"+L[i][1]]:[])].join(" "),enllacos:E,estat:()=>S,on:n=>n in SL?SL[n]:n=="link"?LS[S.cur]:n=="loan"?BK():n[0]=="~"?BT[n.slice(1)]:n[0]=="#"?E[L.findIndex(l=>l[0]+"-"+l[1]==n.slice(1))]:n=="due"?{x:PU[S.cur].x+.8,z:PU[S.cur].z+.75}:n=="pay"?{x:OR[S.order.indexOf(S.cur)].mx,z:OR[S.order.indexOf(S.cur)].mz}:n=="dev"?DV[S.cur]:ST[S.cur][n][low(S.pl[S.cur],n)],px(n){const o=this.on(n);tmp.set(o.x,.1,o.z).project(cam);const r=cv.getBoundingClientRect();return[r.left+(tmp.x+1)/2*r.width,r.top+(1-tmp.y)/2*r.height]},info:()=>R.info.render};
// ===== Sense connexió =====
if("serviceWorker"in navigator&&isSecureContext&&!window.claude){if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:true});navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{$("off").textContent=tx`A punt per jugar sense connexió.`;navigator.storage?.persist?.()}).catch(()=>{})}
else $("off").textContent=tx`Aquesta còpia necessita connexió.`;

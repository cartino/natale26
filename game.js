"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const levels=[
 {id:"cave",era:"Preistoria",title:"Il mistero delle pitture rupestri",object:"Pietra incisa",emoji:"🪨",icon:"🦣",accent:"#a8663b",dark:"#543126",intro:"La caverna custodisce una pietra misteriosa. Trova i cinque disegni insoliti sulla parete."},
 {id:"oracle",era:"Antichità",title:"Il messaggio dell’oracolo",object:"Maschera teatrale",emoji:"🎭",icon:"🏛️",accent:"#bb9962",dark:"#53462e",intro:"L’oracolo ha lasciato un messaggio cifrato: indica dove cercare la maschera teatrale."},
 {id:"castle",era:"Medioevo",title:"Il guardiano bugiardo",object:"Pergamena",emoji:"📜",icon:"🏰",accent:"#6c7895",dark:"#384459",intro:"Quattro porte. Quattro guardiani. Soltanto uno sta mentendo: dietro una porta si nasconde la pergamena."},
 {id:"shadow",era:"Rinascimento",title:"L’ombra dell’inventore",object:"Lente ottica",emoji:"🔍",icon:"📐",accent:"#bb8864",dark:"#513c40",intro:"Nella bottega di un inventore, la lente è custodita da un meccanismo che riconosce le ombre."},
 {id:"runner",era:"Anni ’80",title:"Kawaii World",object:"Videocassetta",emoji:"📼",icon:"🎮",accent:"#d98ac4",dark:"#684577",intro:"Il portale ti ha risucchiato in un vecchio videogioco! Salta, raccogli stelline e raggiungi il tesoro."},
 {id:"future",era:"Futuro",title:"Il codice di sicurezza",object:"Cubo olografico",emoji:"🔮",icon:"🚀",accent:"#3d9bb8",dark:"#1c435b",intro:"La capsula del cubo olografico è bloccata. Ricava il codice dai tre indizi del terminale."},
 {id:"final",era:"Ritorno al presente",title:"Il paradosso temporale",object:"Il regalo",emoji:"🎁",icon:"⏳",accent:"#cfaa65",dark:"#554236",intro:"I sei reperti sono tornati insieme, ma la macchina non li riconosce. Ricostruisci il loro significato per tornare al presente."}
];
const KEY="cronoregalo_final_v1"; let saved={game:[],started:false};try{saved={...saved,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
const mode="game"; let current=null, cleanup=()=>{}, hintStep=0;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{}}
function progress(){return saved[mode]||[]}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const header=()=>'<div class="top"><div class="wordmark">CRONOPORTALE</div><div class="nav-actions">'+(current?'<button class="ghost small" id="back">Livelli</button><button class="ghost small" id="replay">Ricomincia prova</button>':'<button class="ghost small" id="reset">Azzera progressi</button>')+'</div></div>';
function wireTop(){if($("#back"))$("#back").onclick=home;if($("#replay"))$("#replay").onclick=()=>openLevel(current.id);if($("#reset"))$("#reset").onclick=()=>{if(confirm("Azzerare tutti i progressi dell’avventura?")){saved={game:[],started:false};persist();story()}}}
function home(){cleanup();cleanup=()=>{};current=null;const p=progress();const unlocked=levels.slice(0,6).every(l=>p.includes(l.id));$("#app").innerHTML='<div class="wrap">'+header()+
 '<div class="hero"><div><div class="kicker">Sei epoche, un solo regalo</div><h1>Il regalo perduto nel tempo</h1><p>La macchina del tempo è impazzita. Recupera i sei reperti dispersi nelle epoche e ricostruisci il regalo.</p><button class="primary" id="story">Leggi la missione</button></div><div class="hero-art"><img src="hero.png" alt="Portale del tempo con un regalo di Natale" /></div></div>'+
 '<div class="section-head"><h2>Destinazioni</h2><span class="progress">'+levels.slice(0,6).filter(l=>p.includes(l.id)).length+'/6 reperti recuperati</span></div><div class="cards">'+levels.slice(0,6).map(l=>'<button class="card '+(p.includes(l.id)?"done":"")+'" data-level="'+l.id+'" style="--accent:'+l.accent+';--dark:'+l.dark+'"><div class="art"><span>'+l.icon+'</span></div><div class="card-info"><div><strong>'+l.era+'</strong><small>'+l.title+'</small></div><span class="status">'+(p.includes(l.id)?"✓":"")+'</span></div></button>').join("")+'</div><button class="final-card" data-level="final" '+(unlocked?"":"disabled")+'><div><strong>⏳ Il paradosso temporale</strong><small>'+(unlocked?"Livello finale"+(p.includes("final")?" · Completato":""):"Recupera tutti i sei reperti per sbloccarlo")+'</small></div><span>'+(unlocked?"Apri":"🔒")+'</span></button><div class="footer">I progressi vengono salvati su questo dispositivo.</div></div>';
 wireTop();$$("[data-level]").forEach(b=>b.onclick=()=>openLevel(b.dataset.level));if($("#story"))$("#story").onclick=story;window.scrollTo(0,0);
}
function story(){cleanup();current=null;$("#app").innerHTML='<div class="wrap">'+header()+'<div class="screen"><div class="level-body"><div class="story"><div class="kicker">Sei epoche, un solo regalo</div><h1>Il regalo perduto nel tempo</h1><p><strong>Cari Simone, Sofia, Andrea, Giulia, Giorgia e Beatrice,</strong></p><p>Trovare un regalo di Natale che andasse bene per tutti voi non è stata esattamente una passeggiata.</p><p>Età diverse, interessi diversi, gusti diversi...</p><p>Dopo giorni di ricerche, ho finalmente trovato il regalo perfetto. Ma, per verificare che fosse adatto a tutte le età, ho avuto la brillante idea di utilizzare una macchina del tempo.</p><p><strong>Pessima idea.</strong></p><p>La macchina è impazzita e il regalo è andato in mille pezzi. Anzi, in sei, per la precisione, dispersi in altrettante epoche.</p><p>Per recuperarlo dovrete viaggiare nel tempo, superare diverse prove e scoprire come ricomporlo.</p><p>Conto su di voi. Anche perché non ho un piano B.</p><p>Buona fortuna!</p><button class="primary" id="startStory">Avvia la macchina del tempo</button></div></div></div></div>';wireTop();$("#startStory").onclick=()=>{saved.started=true;persist();home()};window.scrollTo(0,0)}
function openLevel(id){cleanup();cleanup=()=>{};current=levels.find(l=>l.id===id);if(!current)return home();if(id==="final"&&!levels.slice(0,6).every(l=>progress().includes(l.id)))return home();hintStep=0;
 $("#app").innerHTML='<div class="wrap">'+header()+'<section class="screen" style="--accent:'+current.accent+';--dark:'+current.dark+'"><div class="level-head"><div><div class="kicker">'+current.era+'</div><h1>'+current.title+'</h1><p>'+current.intro+'</p></div><div class="level-icon" aria-hidden="true">'+current.icon+'</div></div><div class="level-body"><div id="puzzle"></div><div id="feedback" class="feedback" role="status" aria-live="polite"></div><div class="actions" id="helpActions"><button class="ghost small" id="hintBtn">💡 Indizio</button></div><div id="hintText" class="hint hidden"></div><div id="win"></div></div></section></div>';
 wireTop();const render={cave:caveGame,oracle:oracleGame,castle:castleGame,shadow:shadowGame,runner:runnerGame,future:futureGame,final:finalGame}[id];render();$("#hintBtn").onclick=showHint; window.scrollTo(0,0)
}
const hints={
 cave:["Osserva con attenzione le differenze tra figure simili.","Confronta i mammut e le mani. Il piccolo cacciatore è vicino alla parte bassa della parete."],
 oracle:["Sostituisci ciascun simbolo usando la tabella, da sinistra a destra.","Le prime sei lettere formano DIETRO. Le ultime sette indicano un elemento del tempio."],
 castle:["Verifica una porta alla volta: tre affermazioni devono essere vere, una falsa.","La porta rossa ad arco con la luna rende vere le prime tre testimonianze."],
 shadow:["Guarda l’oggetto come se fossi nella posizione della freccia. I cubi sulla stessa linea si sovrappongono.","Conta l’altezza massima dei cubi in ogni colonna, da sinistra a destra."],
 runner:["Le stelline più alte si raccolgono saltando. Raccogline almeno due in volo; le altre possono essere basse.","Salta poco prima di un funghetto o di una stella alta. Raccogli almeno 2 stelle in alto: puoi riprovare quante volte vuoi."],
 future:["Prima cifra = doppio della seconda; l’ultima è una in più della prima.","Se provi 2 come seconda cifra ottieni 425, la somma è 11. Prova la cifra successiva."],
 final:["Ogni frase descrive un reperto. Dopo, ordina gli oggetti per epoca.","Comincia dalla pietra incisa: è il reperto più antico."]
};
function showHint(){const hs=hints[current.id];$("#hintText").classList.remove("hidden");$("#hintText").textContent=hs[Math.min(hintStep++,hs.length-1)]}
function say(t,type=""){const el=$("#feedback");if(!el)return;el.className="feedback "+type;el.textContent=t}
function won(){if(!progress().includes(current.id)){saved[mode].push(current.id);persist()}if(current.id==="final"){celebrate();return}if($("#win").innerHTML)return;$("#win").innerHTML='<div class="success"><span class="reward">'+current.emoji+'</span><div><strong>Reperto recuperato!</strong><p>'+current.object+'</p></div><button class="primary" id="next">Torna alle epoche</button></div>';$("#next").onclick=home;say("Prova completata!","good")}
function celebrate(){if($("#win").innerHTML)return;$("#win").innerHTML='<div class="curtain"><div style="font-size:48px">🍿🎬</div><h2>Buon Natale!</h2><p><strong>Simone, Sofia, Andrea, Giulia, Giorgia e Beatrice!</strong></p><p>Ho pensato a lungo a cosa potesse mettere d’accordo sei persone di età così diverse. Poi mi sono ricordato che, per quanto cambino i tempi, ci sarà sempre una cosa che ci accomuna: il piacere di una bella storia.</p><p><strong>Questa volta, sul grande schermo.</strong></p><div class="ticket">BUONI PER IL CINEMA<em>Un regalo per voi!</em></div><button class="primary" id="sendGift">Invia codici via mail</button></div>';$("#sendGift").onclick=()=>{$("#win").innerHTML='<div class="curtain"><div style="font-size:52px">✉️🎁</div><h2>Il vostro regalo è pronto!</h2><p>I codici delle vostre gift card da 30 € per famiglia arriveranno via email ai vostri genitori.</p><p><strong>Buon Natale e buona visione!</strong></p><div style="margin-top:22px"><button class="primary" id="end">Torna alla macchina del tempo</button></div></div>';$("#end").onclick=home;$("#win").scrollIntoView({behavior:"smooth",block:"start"});say("Missione completata!","good")};$("#win").scrollIntoView({behavior:"smooth",block:"start"});say("Regalo ricostruito!","good")}
function html(s){$("#puzzle").innerHTML=s}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function line(ctx,pts,width=4,color="#4b2d26"){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
function ellipse(ctx,x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
function caveGame(){
 const targets=[["m1","Mammut senza zanne"],["h1","Mano con quattro dita"],["a4","Animale rivolto a sinistra"],["s1","Sole con un raggio mancante"],["p1","Piccolo cacciatore"]];
 const items=[
 {id:"m1",type:"mammoth",x:95,y:88,variant:0},{id:"m2",type:"mammoth",x:245,y:79,variant:1},{id:"h1",type:"hand",x:401,y:80,variant:4},{id:"h2",type:"hand",x:550,y:87,variant:5},{id:"s2",type:"sun",x:696,y:85,variant:8},
 {id:"a1",type:"animal",x:95,y:248,variant:1},{id:"a2",type:"animal",x:245,y:245,variant:1},{id:"m3",type:"mammoth",x:400,y:241,variant:1},{id:"a3",type:"animal",x:550,y:250,variant:1},{id:"a4",type:"animal",x:696,y:250,variant:-1},
 {id:"s1",type:"sun",x:95,y:408,variant:7},{id:"h3",type:"hand",x:245,y:407,variant:5},{id:"a5",type:"animal",x:400,y:408,variant:1},{id:"m4",type:"mammoth",x:550,y:407,variant:1},{id:"p1",type:"hunter",x:696,y:408,variant:1}
 ];
 let found=new Set();
 html('<p class="instruction">Tocca le cinque figure richieste nella pittura. Gli oggetti trovati rimarranno evidenziati.</p><div class="cave-wrap"><canvas id="caveArt" width="800" height="500" aria-label="Pitture rupestri di animali, mani, soli e un cacciatore"></canvas>'+items.map(o=>'<button class="hotspot" data-object="'+o.id+'" style="left:'+((o.x-62)/8)+'%;top:'+((o.y-65)/5)+'%;width:15.5%;height:26%" aria-label="Figura '+(items.indexOf(o)+1)+'"></button>').join("")+'</div><div class="targetlist">'+targets.map(([id,n])=>'<div class="target" id="target-'+id+'"><span>○</span> '+n+'</div>').join("")+'</div>');
 const c=$("#caveArt").getContext("2d");const g=c.createLinearGradient(0,0,800,500);g.addColorStop(0,"#d1a569");g.addColorStop(.5,"#b77f44");g.addColorStop(1,"#e1b870");c.fillStyle=g;c.fillRect(0,0,800,500);
 let seed=73;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 for(let i=0;i<1000;i++){const x=rnd()*800,y=rnd()*500,s=rnd()*5+1;c.globalAlpha=.08+rnd()*.16;ellipse(c,x,y,s,rnd()*3+1,i%3===0?"#744425":"#f0d195")}c.globalAlpha=1;
 for(let i=0;i<20;i++){let x=rnd()*800,y=rnd()*500;line(c,[[x,y],[x+10+rnd()*40,y+12],[x+22+rnd()*40,y+30]],1.5,"#9c7047")}
 items.forEach((o,i)=>{c.save();c.translate(o.x,o.y);c.rotate((i%3-1)*.025);const col=i%3===0?"#743526":i%3===1?"#5c3229":"#9d442a";if(o.type==="mammoth"){ellipse(c,-5,-9,39,29,col);ellipse(c,30,-12,16,19,col);for(let dx of [-28,-12,12,23])line(c,[[dx,8],[dx-1,39]],10,col);line(c,[[39,-5],[44,12],[41,31],[51,37]],10,col);line(c,[[-39,-13],[-50,6]],4,col);if(o.variant){line(c,[[34,2],[49,8],[58,0]],4,"#fff0c1");line(c,[[31,4],[45,13],[56,7]],3,"#fff0c1")}for(let j=0;j<5;j++)line(c,[[-34+j*9,-34],[-31+j*9,-26]],3,"#5a2a27");ellipse(c,34,-18,2,2,"#f9d99b")}
 else if(o.type==="hand"){ellipse(c,0,12,23,26,col);const fingerx=o.variant===5?[-22,-11,0,11,22]:[-16,-5,6,17];fingerx.forEach((x,j)=>line(c,[[x,0],[x*(1.17),-22-(j%3)*8]],9,col));line(c,[[7,29],[7,44]],14,col)}
 else if(o.type==="animal"){c.scale(o.variant,1);ellipse(c,-5,0,34,14,col);line(c,[[18,-5],[31,-29],[45,-31]],8,col);line(c,[[34,-26],[38,-42]],3,col);line(c,[[44,-29],[48,-42]],3,col);for(let d of [-22,-10,12,22])line(c,[[d,10],[d-4,38]],5,col);line(c,[[-35,-2],[-46,-15]],4,col)}
 else if(o.type==="sun"){c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.arc(0,0,20,0,2*Math.PI);c.stroke();for(let j=0;j<8;j++){if(o.variant===7&&j===2)continue;const a=j*Math.PI/4;line(c,[[Math.cos(a)*29,Math.sin(a)*29],[Math.cos(a)*49,Math.sin(a)*49]],5,col)}}
 else {ellipse(c,0,-13,8,8,col);line(c,[[0,-4],[0,16],[-13,36]],5,col);line(c,[[0,16],[13,36]],5,col);line(c,[[-14,6],[0,1],[19,4],[30,-15]],4,col);line(c,[[21,-19],[37,32]],3,col)}
 c.restore()});
 $$("[data-object]").forEach(b=>b.onclick=()=>{const id=b.dataset.object;if(!targets.some(t=>t[0]===id)){say("Questa figura non è nell’elenco. Continua a cercare!","error");return}if(found.has(id))return;found.add(id);b.classList.add("found");b.disabled=true;const t=$("#target-"+id);t.classList.add("ok");t.firstElementChild.textContent="✓";say(found.size+"/5 figure trovate","good");if(found.size===5)won()})
}
function oracleGame(){
 const mapping=[["Ω","A"],["Ψ","C"],["Θ","D"],["Γ","E"],["Ξ","I"],["Φ","L"],["Π","N"],["Β","O"],["Σ","R"],["Λ","T"]];
 html('<p class="instruction">Usa la legenda per tradurre ciascun simbolo. Il codice non è una frase in greco: è un messaggio segreto dell’oracolo.</p><div class="cipher"><div class="kicker" style="color:#5d4434">Iscrizione del tempio</div><div class="cipher-code">ΘΞΓΛΣΒ<br>ΦΩ ΨΒΦΒΠΠΩ</div></div><div class="decoder" aria-label="Legenda">'+mapping.map(([a,b])=>'<div><b>'+a+'</b><span>= '+b+'</span></div>').join("")+'</div><form id="oracleForm"><label for="oracleInput" class="helptext">Scrivi il messaggio decifrato:</label><input id="oracleInput" class="field" placeholder="La soluzione…" autocomplete="off" autocapitalize="characters"><div class="actions"><button class="primary" type="submit">Verifica messaggio</button></div></form>');
 $("#oracleForm").onsubmit=e=>{e.preventDefault();const s=$("#oracleInput").value.toUpperCase().replace(/[^A-Z]/g,"");if(s==="DIETROLACOLONNA"){won();$("#oracleInput").disabled=true}else say("Non è ancora il messaggio dell’oracolo. Controlla la legenda.","error")}
}
function castleGame(){
 const doors=[["I","#9a4149","☀",false,false,"Rossa · rettangolare"],["II","#9a4149","☾",true,true,"Rossa · ad arco"],["III","#386f9b","☀",true,false,"Blu · ad arco"],["IV","#386f9b","☾",false,false,"Blu · rettangolare"]];
 const guards=["La pergamena è dietro una porta rossa.","La porta ha la forma di un arco.","Sulla porta è raffigurata una luna.","La maniglia della porta è di ferro."];
 let door=0,guard=0;
 html('<p class="instruction">Tre guardiani dicono la verità e uno mente. Seleziona la porta e il guardiano bugiardo, poi verifica.</p><div class="doors">'+doors.map((d,i)=>'<button class="door-btn" data-door="'+(i+1)+'" aria-label="Porta '+d[0]+' '+d[5]+' '+(d[4]?"maniglia d’oro":"maniglia di ferro")+'"><div class="door-arch"><div class="door-wood '+(d[3]?"arch":"")+'" style="--door:'+d[1]+'">'+d[2]+'<span class="knob '+(d[4]?"gold":"")+'"></span></div></div><strong>Porta '+d[0]+'</strong><small>'+d[5]+'<br>Maniglia '+(d[4]?"d’oro":"di ferro")+'</small></button>').join("")+'</div><h2>Testimonianze</h2><div class="guards">'+guards.map((g,i)=>'<button class="guard" data-guard="'+(i+1)+'"><span class="guard-icon">'+["🧔🏻","👨🏼","🧔🏽","👨🏻"][i]+'</span><span><b>Guardiano '+(i+1)+'</b>'+g+'</span></button>').join("")+'</div><div class="actions"><button class="primary" id="castleCheck" disabled>Verifica</button></div>');
 const update=()=>{$("#castleCheck").disabled=!(door&&guard);$$("[data-door]").forEach(b=>b.classList.toggle("select",+b.dataset.door===door));$$("[data-guard]").forEach(b=>b.classList.toggle("select",+b.dataset.guard===guard))};
 $$("[data-door]").forEach(b=>b.onclick=()=>{door=+b.dataset.door;update();say("")});$$("[data-guard]").forEach(b=>b.onclick=()=>{guard=+b.dataset.guard;update();say("")});$("#castleCheck").onclick=()=>{if(door===2&&guard===4)won();else say("Qualcosa non torna: deve mentire soltanto un guardiano.","error")}
}
function polygon(ctx,pts,fill,stroke="#65472d",width=1.5){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
const shadowRounds=[
 {heights:[[1,2,1],[0,1,1]],options:[[1,1,2],[1,2,1],[2,1,1],[1,2,2]],correct:1},
 {heights:[[2,1,0,1],[1,3,2,0],[0,1,1,2]],options:[[3,2,2,2],[2,3,1,2],[2,2,3,2],[2,3,2,2]],correct:3},
 {heights:[[1,0,2,1],[2,1,0,3],[1,2,1,0]],options:[[2,2,2,3],[2,1,3,2],[3,2,2,2],[2,2,3,1]],correct:0}
];
// heights[y][x], silhouette is max along y (front-to-back).
function drawIso(canvas,heights){
 const c=canvas.getContext("2d");const W=canvas.width,H=canvas.height;c.clearRect(0,0,W,H);const unit=43,half=unit*.50, rise=43;const rows=heights.length,cols=heights[0].length;const ox=W*.48-(cols-rows)*unit/2,oy=H*.65-(cols+rows-2)*half*.5;
 const pt=(x,y,z)=>[ox+(x-y)*unit,oy+(x+y)*half-z*rise];
 // Ground pad: one extra step toward viewer.
 polygon(c,[pt(-.1,-.1,0),pt(cols+.1,-.1,0),pt(cols+.1,rows+.1,0),pt(-.1,rows+.1,0)],"#b79d75","#8c714e");
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)polygon(c,[pt(x,y,0),pt(x+1,y,0),pt(x+1,y+1,0),pt(x,y+1,0)],"#d8c29a","#aa916d",1);
 const cubes=[];heights.forEach((row,y)=>row.forEach((n,x)=>{for(let z=0;z<n;z++)cubes.push({x,y,z})}));
 cubes.sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z)||a.z-b.z);
 for(const {x,y,z} of cubes){
  // top, left/front (y+), right (x+) faces
  polygon(c,[pt(x,y+1,z),pt(x+1,y+1,z),pt(x+1,y+1,z+1),pt(x,y+1,z+1)],"#b78047");
  polygon(c,[pt(x+1,y,z),pt(x+1,y+1,z),pt(x+1,y+1,z+1),pt(x+1,y,z+1)],"#8d5b39");
  polygon(c,[pt(x,y,z+1),pt(x+1,y,z+1),pt(x+1,y+1,z+1),pt(x,y+1,z+1)],"#e5b977");
 }
 // Arrow from front (positive y) toward decreasing y.
 const a=pt(.5,rows+1.05,0),b=pt(.5,rows+.15,0);
 line(c,[a,b],5,"#246d83");const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
 polygon(c,[b,[b[0]-ux*14-uy*8,b[1]-uy*14+ux*8],[b[0]-ux*14+uy*8,b[1]-uy*14-ux*8]],"#246d83",null);
 c.font="bold 14px system-ui";c.fillStyle="#23596b";c.textAlign="center";c.fillText("GUARDA DA QUI",Math.max(72,a[0]+22),Math.min(H-12,a[1]+24));
}
function drawShadow(canvas,heights){const c=canvas.getContext("2d"),W=canvas.width,H=canvas.height;c.clearRect(0,0,W,H);const cell=Math.min(25,Math.floor((W-14)/heights.length));const base=H-15,x0=(W-cell*heights.length)/2;const max=3;
 c.strokeStyle="#baa992";c.lineWidth=1;for(let x=0;x<=heights.length;x++){c.beginPath();c.moveTo(x0+x*cell,base-cell*max);c.lineTo(x0+x*cell,base);c.stroke()}for(let z=0;z<=max;z++){c.beginPath();c.moveTo(x0,base-cell*z);c.lineTo(x0+heights.length*cell,base-cell*z);c.stroke()}
 c.fillStyle="#3c3540";heights.forEach((h,x)=>c.fillRect(x0+x*cell,base-h*cell,cell,h*cell));line(c,[[x0-4,base],[x0+heights.length*cell+4,base]],2,"#5a5145")
}
function shadowGame(){let round=0;
 function render(){const q=shadowRounds[round];html('<p class="instruction">Osserva la costruzione di cubetti dalla direzione della freccia azzurra. Quale ombra vedresti sulla parete? I cubi dietro si sovrappongono a quelli davanti.</p><div class="roundmark">Prova '+(round+1)+' di '+shadowRounds.length+'</div><div class="shadow-layout"><div class="iso-stage"><canvas id="iso" width="510" height="320" aria-label="Costruzione tridimensionale di cubi con freccia che indica la direzione"></canvas></div><div class="shadow-choices">'+q.options.map((o,i)=>'<button class="shadow-choice" data-shadow="'+i+'"><canvas width="130" height="104" aria-label="Sagoma '+("ABCD"[i])+'"></canvas><strong>'+("ABCD"[i])+'</strong></button>').join("")+'</div></div>');drawIso($("#iso"),q.heights);$$("[data-shadow]").forEach(b=>{drawShadow(b.querySelector("canvas"),q.options[+b.dataset.shadow]);b.onclick=()=>{if(+b.dataset.shadow===q.correct){b.classList.add("done");$$("[data-shadow]").forEach(v=>v.disabled=true);say("Ombra corretta!","good");if(round===shadowRounds.length-1)won();else{const next=document.createElement("button");next.className="primary";next.textContent="Prossima costruzione";next.style.marginTop="14px";next.onclick=()=>{round++;render();say("")};$("#puzzle").append(next)}}else{b.classList.add("bad");say("Questa sagoma non corrisponde. Guarda la costruzione dalla freccia.","error")}}})}
 render()
}
function setupRunnerArt(ctx,w,h){
 function rr(x,y,ww,hh,r,c){roundRect(ctx,x,y,ww,hh,r);ctx.fillStyle=c;ctx.fill()}
 function blush(x,y){ellipse(ctx,x,y,5,3,"#f393b2")}
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,"#bfaeff");sky.addColorStop(.58,"#ffd1e7");sky.addColorStop(1,"#fff1c8");ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 // dreamy pastel mountains
 ctx.fillStyle="#c8bbed";ctx.beginPath();ctx.moveTo(0,230);ctx.quadraticCurveTo(100,111,205,232);ctx.quadraticCurveTo(350,92,510,232);ctx.quadraticCurveTo(660,119,810,232);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
 ctx.fillStyle="#a9dbc9";ctx.beginPath();ctx.moveTo(0,268);ctx.quadraticCurveTo(120,169,244,268);ctx.quadraticCurveTo(430,164,580,268);ctx.quadraticCurveTo(710,195,800,255);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
 // smiling clouds with soft outline
 for(const [x,y,s] of [[100,61,1],[386,40,.84],[650,75,1.04]]){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(ctx,-26,1,25,15,"#fff9fb");ellipse(ctx,0,-13,28,25,"#fff9fb");ellipse(ctx,29,2,24,17,"#fff9fb");rr(-51,0,104,28,14,"#fff9fb");ellipse(ctx,-12,6,2.4,3.8,"#5a4164");ellipse(ctx,12,6,2.4,3.8,"#5a4164");blush(-21,12);blush(21,12);line(ctx,[[-5,12],[0,15],[5,12]],2,"#5a4164");ctx.restore()}
 // starry dots
 for(let i=0;i<24;i++){let x=(i*93+20)%w,y=14+(i*43)%137;ellipse(ctx,x,y,2,2,"#fff7dd")}
 // rounded candy trees
 for(const [x,y,s] of [[18,258,.76],[267,255,.9],[575,260,.8],[777,258,1]]){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-7,-57,14,66,6,"#b7818c");ellipse(ctx,-20,-64,28,27,"#f7a9ce");ellipse(ctx,14,-72,30,31,"#f6afd1");ellipse(ctx,1,-96,30,27,"#ffc5dd");ellipse(ctx,-11,-64,2.7,3.3,"#7f5a78");ellipse(ctx,10,-64,2.7,3.3,"#7f5a78");line(ctx,[[-5,-58],[0,-55],[5,-58]],2,"#7f5a78");ctx.restore()}
}
function drawStar(ctx,x,y,size,color="#ffd866"){ctx.save();ctx.translate(x,y);const pts=[];for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?size*.45:size;pts.push([Math.cos(a)*r,Math.sin(a)*r])}polygon(ctx,pts,color,"#e49765",1.5);ellipse(ctx,-3,-1,1.4,2,"#826279");ellipse(ctx,3,-1,1.4,2,"#826279");ctx.restore()}
function drawGirl(ctx,x,y,t,air){
 ctx.save();ctx.translate(Math.round(x),Math.round(y));const walk=air?0:Math.sin(t*13)*4;
 // chibi little girl with soft light-brown hair, round face and overalls
 ellipse(ctx,0,3,24,5,"#ad8cb65f");
 // hair and pigtails
 ellipse(ctx,-20,-43,11,15,"#c28b61");ellipse(ctx,20,-42,10,14,"#c28b61");
 ellipse(ctx,0,-49,23,27,"#a76d4b");ellipse(ctx,0,-49,21,24,"#d4a47b");
 // legs and shoes
 line(ctx,[[-9,-12],[-10+walk,-2]],7,"#ffdfc8");line(ctx,[[8,-12],[10-walk,-2]],7,"#ffdfc8");
 roundRect(ctx,-16+walk,-5,13,7,3);ctx.fillStyle="#795eaa";ctx.fill();
 roundRect(ctx,5-walk,-5,13,7,3);ctx.fillStyle="#795eaa";ctx.fill();
 // dress and t-shirt
 roundRect(ctx,-14,-32,28,22,6);ctx.fillStyle="#fff6d8";ctx.fill();
 line(ctx,[[-12,-27],[-19,-18]],6,"#ffdfc8");line(ctx,[[13,-27],[19,-22+walk]],6,"#ffdfc8");
 roundRect(ctx,-12,-29,24,20,5);ctx.fillStyle="#8acdcc";ctx.fill();line(ctx,[[-8,-35],[-8,-24]],4,"#8acdcc");line(ctx,[[8,-35],[8,-24]],4,"#8acdcc");ellipse(ctx,0,-19,5,3,"#d6f0dc");
 // face
 ellipse(ctx,0,-45,17,17,"#ffe2c8");
 // bangs
 polygon(ctx,[[-19,-58],[-15,-68],[9,-68],[18,-58],[13,-50],[6,-57],[-2,-50],[-6,-58],[-15,-51]],"#d0a071","#b87f58",1);
 // hair clip
 roundRect(ctx,12,-58,10,5,2);ctx.fillStyle="#f698b9";ctx.fill();
 ellipse(ctx,-6,-45,2.6,4,"#553f61");ellipse(ctx,6,-45,2.6,4,"#553f61");ellipse(ctx,-6.8,-46,1,1,"#fff");ellipse(ctx,5.2,-46,1,1,"#fff");ellipse(ctx,-11,-39,4,2.2,"#f5a6ad");ellipse(ctx,11,-39,4,2.2,"#f5a6ad");line(ctx,[[-3,-39],[0,-36],[3,-39]],1.8,"#875266");
 ctx.restore()
}
function drawObstacle(ctx,o,ground){const x=o.x,y=ground;ctx.save();ctx.translate(x,y);ellipse(ctx,0,-2,18,4,"#b48bb14d");roundRect(ctx,-7,-26,14,27,6);ctx.fillStyle="#fff4dd";ctx.fill();ellipse(ctx,0,-28,21,14,"#e9a1bf");ellipse(ctx,-8,-32,5,3,"#fff4e6");ellipse(ctx,7,-34,4,3,"#fff4e6");ellipse(ctx,-4,-14,2,3,"#79516e");ellipse(ctx,4,-14,2,3,"#79516e");line(ctx,[[-3,-9],[0,-7],[3,-9]],1.5,"#79516e");ctx.restore()}
function runnerGame(){
 let raf=0,playing=false,disposed=false,last=0,elapsed=0,score=0,highScore=0,hitUntil=0,penaltyText="",objects=[],starClock=0,obsClock=1.6,jumpY=0,vy=0,end=false;
 const duration=40,goal=12,highGoal=2,speed=300,W=800,H=360,ground=302;let nextStar=0;
 html('<div id="runnerCover" style="text-align:center;max-width:760px;margin:0 auto 16px"><img src="kawaii-world.png" alt="Kawaii World: una bambina dai capelli castano chiaro in un mondo di stelline, nuvole e funghetti" style="display:block;width:100%;height:auto;max-height:48vh;object-fit:contain;border-radius:20px;margin:0 auto 14px"><p class="instruction" style="text-align:center">Raccogli almeno <strong>12 stelline</strong> in 40 secondi, di cui almeno 2 in alto. Salta i funghetti: ogni urto ti fa perdere una stellina!</p><button class="primary" id="runnerEnter" style="background:#ec9cca;color:#412645;border-color:#ffc8e6;font-size:1.08rem">🎮 Inizia partita</button></div><div id="runnerPlay" style="display:none"><div class="runner-box"><div class="runner-hud"><span id="runnerScore">⭐ 0 / 12 · Alte 0 / 2</span><span id="runnerTime">⏱ 40 s</span></div><canvas id="runner" width="800" height="360" tabindex="0" aria-label="Gioco Kawaii World; premi spazio o tocca per saltare"></canvas></div><div class="runner-actions"><button class="primary" id="runnerStart">Rigioca</button><button class="jump" id="runnerJump" disabled>Salta</button></div><p id="runnerPenalty" role="status" aria-live="polite" style="text-align:center;color:#ffafbe;min-height:1.4em;font-weight:800;margin:4px 0"></p><p class="helptext" style="text-align:center">Tocca SALTA (o premi Spazio) per raccogliere le stelline alte e saltare i funghetti.</p></div>');
 const canvas=$("#runner"),ctx=canvas.getContext("2d");
 function jump(){if(playing&&jumpY<=.01){vy=560;jumpY=.1}}
 function draw(){
  setupRunnerArt(ctx,W,H);
  ctx.fillStyle="#accd9f";ctx.fillRect(0,ground,800,H-ground);ctx.fillStyle="#f3c6c5";ctx.fillRect(0,ground+12,800,H-ground-12);
  for(let i=0;i<20;i++){const x=((i*52-elapsed*95)%W+W)%W;ellipse(ctx,x,ground+25+(i%2)*14,6,3,"#e6aaa8");if(i%3===0){ellipse(ctx,x,ground-4,5,4,"#fbf2ad");ellipse(ctx,x-4,ground-7,4,4,"#fff9d1");ellipse(ctx,x+3,ground-8,4,4,"#fff9d1")}}
  objects.forEach(o=>{if(o.kind==="star")drawStar(ctx,o.x,o.y,15);else drawObstacle(ctx,o,ground)});
  ctx.save();if(elapsed<hitUntil&&Math.floor(elapsed*13)%2===0)ctx.globalAlpha=.48;drawGirl(ctx,118,ground-jumpY,elapsed,jumpY>0);ctx.restore();
  if(playing&&elapsed<hitUntil){ctx.save();ctx.font="bold 23px system-ui";ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle="#fff6f9";ctx.fillStyle="#b51d50";const y=Math.max(32,ground-jumpY-92);ctx.strokeText(penaltyText,118,y);ctx.fillText(penaltyText,118,y);ctx.restore()}
  if(!playing){ctx.fillStyle="#5c456a9c";roundRect(ctx,205,115,390,110,15);ctx.fill();ctx.fillStyle="#fff7ec";ctx.textAlign="center";ctx.font="bold 25px system-ui";ctx.fillText(end?(score>=goal&&highScore>=highGoal?"Videocassetta recuperata!":"Riprova l’avventura"):"Kawaii World",400,156);ctx.font="bold 16px system-ui";ctx.fillText(end?"Stelline: "+score:"Premi Inizia per entrare nel gioco",400,187)}
 }
 function update(now){if(disposed||!playing)return;let remaining=Math.min(.30,Math.max(0,(now-last)/1000));last=now;while(remaining>0 && elapsed<duration){const dt=Math.min(.022,remaining);remaining-=dt;elapsed+=dt;
  if(jumpY>0){jumpY+=vy*dt;vy-=1450*dt;if(jumpY<=0){jumpY=0;vy=0}}
  starClock-=dt;obsClock-=dt;
  if(starClock<=0){starClock=1.10;const high=(nextStar++%3===2);objects.push({kind:"star",x:825,y:ground-(high?142:45),high})}
  if(obsClock<=0){obsClock=3.40;objects.push({kind:"obstacle",x:825,y:ground})}
  objects.forEach(o=>o.x-=speed*dt);
  for(const o of objects){
   if(o.hit)continue;
   if(o.kind==="star"&&Math.abs(o.x-118)<27&&Math.abs(o.y-(ground-jumpY-38))<42){o.hit=true;score++;if(o.high)highScore++}
   if(o.kind==="obstacle"&&Math.abs(o.x-118)<39&&jumpY<42){o.hit=true;const lost=score>0;score=Math.max(0,score-1);penaltyText=lost?"−1 ⭐":"Attenzione!";hitUntil=elapsed+1.1}
  }
  objects=objects.filter(o=>!o.hit&&o.x>-40);}$("#runnerScore").textContent="⭐ "+score+" / "+goal+" · Alte "+highScore+" / "+highGoal;$("#runnerTime").textContent="⏱ "+Math.max(0,Math.ceil(duration-elapsed))+" s";const penalty=elapsed<hitUntil?penaltyText:"";if($("#runnerPenalty").textContent!==penalty)$("#runnerPenalty").textContent=penalty;
  if(elapsed>=duration){playing=false;end=true;$("#runnerStart").disabled=false;$("#runnerStart").textContent="Rigioca";$("#runnerJump").disabled=true;draw();if(score>=goal&&highScore>=highGoal)won();else say("Hai raccolto "+score+" stelline, "+highScore+" in alto. Ne servono 12, di cui 2 alte: riprova!","error");return}
  draw();raf=requestAnimationFrame(update)
 }
 function start(){if(playing)return;cancelAnimationFrame(raf);playing=true;end=false;score=0;highScore=0;elapsed=0;hitUntil=0;penaltyText="";objects=[];starClock=0;obsClock=1.6;nextStar=0;jumpY=0;vy=0;last=performance.now();$("#runnerStart").disabled=true;$("#runnerJump").disabled=false;$("#runnerScore").textContent="⭐ 0 / 12 · Alte 0 / 2";$("#runnerTime").textContent="⏱ 40 s";$("#runnerPenalty").textContent="";$("#win").innerHTML="";say("");raf=requestAnimationFrame(update)}
 $("#runnerEnter").onclick=()=>{$("#runnerCover").style.display="none";$("#runnerPlay").style.display="block";$("#runnerPlay").scrollIntoView({block:"start"});start()};$("#runnerStart").onclick=start;$("#runnerJump").addEventListener("pointerdown",e=>{e.preventDefault();jump()});$("#runnerJump").addEventListener("click",jump);canvas.addEventListener("pointerdown",e=>{e.preventDefault();jump()});
 function key(e){if((e.code==="Space"||e.code==="ArrowUp")&&playing){e.preventDefault();jump()}}
 document.addEventListener("keydown",key);cleanup=()=>{disposed=true;playing=false;cancelAnimationFrame(raf);document.removeEventListener("keydown",key)};draw()
}
function futureGame(){let code="";
 html('<div class="code-panel"><p class="instruction">Il codice è composto da tre cifre diverse. Usa questi tre indizi e il tastierino.</p><ol class="code-clues"><li>1. La prima cifra è il doppio della seconda.</li><li>2. L’ultima cifra è maggiore della prima di una unità.</li><li>3. La somma delle tre cifre è 16.</li></ol><div class="code-display" id="codeDisplay"><span>–</span><span>–</span><span>–</span></div><div class="keypad">'+["1","2","3","4","5","6","7","8","9","⌫","0","OK"].map(k=>'<button data-key="'+k+'" '+(k==="OK"?'class="primary"':'')+'>'+k+'</button>').join("")+'</div></div>');
 function digit(k){if(k==="OK"){if(code==="637")won();else say("Codice errato. Rileggi tutti e tre gli indizi.","error");return}if(k==="⌫")code=code.slice(0,-1);else if(code.length<3)code+=k;$("#codeDisplay").innerHTML=[0,1,2].map(i=>'<span>'+(code[i]||"–")+'</span>').join("");say("")}
 $$("[data-key]").forEach(b=>b.onclick=()=>digit(b.dataset.key));function key(e){if(/^[0-9]$/.test(e.key))digit(e.key);if(e.key==="Backspace"){e.preventDefault();digit("⌫")}if(e.key==="Enter")digit("OK")}document.addEventListener("keydown",key);cleanup=()=>document.removeEventListener("keydown",key)
}
function finalGame(){let phase=0,ind=0,order=[],matched=new Set();const objects=levels.slice(0,6);const questions=[
 [2,"Custodisco parole e storie attraverso i secoli."],[5,"Mostro immagini che sembrano sospese nell’aria."],[0,"Racconto senza conoscere la scrittura."],[3,"Attraverso di me la luce cambia direzione."],[1,"Mi indossi per diventare qualcun altro."],[4,"Conservo immagini in movimento."]
 ];
 const letters="CINEMA";const shuffled=[3,0,5,2,4,1];
 function render(){if(phase===0){
 html('<p class="instruction">Associa ciascun indovinello al reperto che descrive. Ogni risposta rivela una lettera.</p><div class="roundmark">Reperti riconosciuti: '+matched.size+'/6</div><div class="question">'+questions[ind][1]+'</div><div class="objects">'+shuffled.map(i=>'<button class="object '+(matched.has(i)?"done":"")+'" data-relic="'+i+'" '+(matched.has(i)?"disabled":"")+'><span class="emoji">'+objects[i].emoji+'</span><strong>'+objects[i].object+'</strong>'+(matched.has(i)?'<small>Lettera '+letters[i]+'</small>':'')+'</button>').join("")+'</div>');
 $$("[data-relic]").forEach(b=>b.onclick=()=>{const i=+b.dataset.relic;if(i!==questions[ind][0]){say("Questo oggetto non corrisponde all’indovinello.","error");return}matched.add(i);ind++;if(ind===questions.length){phase=1;render();say("Tutti i reperti sono stati riconosciuti!","good")}else{render();say("Reperto riconosciuto!","good")}})
 }else{
 html('<p class="instruction">Ora tocca i reperti dal più antico al più moderno. Le lettere appariranno nell’ordine corretto.</p><div class="letters">'+Array.from({length:6},(_,i)=>'<span class="letter">'+(order[i]===undefined?"?":letters[order[i]])+'</span>').join("")+'</div><div class="objects">'+shuffled.map(i=>'<button class="object '+(order.includes(i)?"done":"")+'" data-order="'+i+'" '+(order.includes(i)?"disabled":"")+'><span class="emoji">'+objects[i].emoji+'</span><strong>'+objects[i].object+'</strong><small>Lettera '+letters[i]+'</small></button>').join("")+'</div><div class="actions"><button id="orderReset" class="ghost">Ricomincia l’ordine</button></div>');
 $$("[data-order]").forEach(b=>b.onclick=()=>{const i=+b.dataset.order;if(i!==order.length){say("Questo reperto appartiene a un’epoca successiva. Cerca il più antico rimasto.","error");return}order.push(i);render();say("Ordine corretto!","good");if(order.length===6)won()});$("#orderReset").onclick=()=>{order=[];$("#win").innerHTML="";render();say("")}
 }}
 render()
}
if(saved.started || saved.game.length)home();else story();

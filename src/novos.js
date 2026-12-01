/* ================= ABAS NOVAS (escavação, malha, laje pré, escada, impermeabilização, azulejo, forro, elétrica, hidráulica) ================= */

/* ---------- cadastro de materiais e embalagens (banco: materiais) ---------- */
const MATREF=[
 {id:'manta3',g:'Impermeabilização',nome:'Manta asfáltica 3 mm',un:'m²',cons:1.1,base:'m² de manta por m² (com sobreposição)',emb:10,embn:'rolo 10 m²'},
 {id:'manta4',g:'Impermeabilização',nome:'Manta asfáltica 4 mm',un:'m²',cons:1.1,base:'m² de manta por m² (com sobreposição)',emb:10,embn:'rolo 10 m²'},
 {id:'primer',g:'Impermeabilização',nome:'Primer asfáltico (base da manta)',un:'L',cons:0.4,base:'L por m²',emb:18,embn:'lata 18 L'},
 {id:'polim',g:'Impermeabilização',nome:'Argamassa polimérica',un:'kg',cons:1.3,dem:3,base:'kg por m² por demão',emb:18,embn:'caixa 18 kg'},
 {id:'emul',g:'Impermeabilização',nome:'Emulsão asfáltica',un:'L',cons:1,dem:3,base:'L por m² por demão',emb:18,embn:'balde 18 L'},
 {id:'membr',g:'Impermeabilização',nome:'Membrana acrílica',un:'kg',cons:0.5,dem:4,base:'kg por m² por demão',emb:15,embn:'balde 15 kg'},
 {id:'fd_placa',g:'Forro de drywall',nome:'Placa de drywall 1,20×2,40',un:'m²',cons:1.1,base:'m² de placa por m² de forro',emb:2.88,embn:'placa'},
 {id:'fd_f530',g:'Forro de drywall',nome:'Perfil F530 (canaleta)',un:'m',cons:2.2,base:'m por m² de forro',emb:3,embn:'barra 3 m'},
 {id:'fd_tab',g:'Forro de drywall',nome:'Cantoneira de borda',un:'m',cons:1.05,base:'m por m de perímetro',emb:3,embn:'barra 3 m'},
 {id:'fd_pend',g:'Forro de drywall',nome:'Regulador com pendural (tirante)',un:'un',cons:1.2,base:'un por m² de forro',emb:1,embn:'un'},
 {id:'fd_fix',g:'Forro de drywall',nome:'Bucha e parafuso de fixação na laje',un:'un',cons:1.2,base:'un por m² de forro',emb:100,embn:'caixa 100'},
 {id:'fd_paraf',g:'Forro de drywall',nome:'Parafuso para placa (TA 25)',un:'un',cons:17,base:'un por m² de forro',emb:1000,embn:'caixa 1000'},
 {id:'fd_fita',g:'Forro de drywall',nome:'Fita de papel para juntas',un:'m',cons:1.5,base:'m por m² de forro',emb:150,embn:'rolo 150 m'},
 {id:'fd_massa',g:'Forro de drywall',nome:'Massa para juntas',un:'kg',cons:0.5,base:'kg por m² de forro',emb:15,embn:'balde 15 kg'},
 {id:'fio',g:'Elétrica',nome:'Fio / cabo flexível',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:100,embn:'rolo 100 m'},
 {id:'elet34',g:'Elétrica',nome:'Eletroduto corrugado 3/4"',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:50,embn:'rolo 50 m'},
 {id:'elet1',g:'Elétrica',nome:'Eletroduto corrugado 1"',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:50,embn:'rolo 50 m'},
 {id:'tb_fria',g:'Hidráulica',nome:'Tubo PVC soldável (água fria)',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:6,embn:'barra 6 m'},
 {id:'tb_quente',g:'Hidráulica',nome:'Tubo água quente (CPVC / PPR)',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:3,embn:'barra 3 m'},
 {id:'tb_esg',g:'Hidráulica',nome:'Tubo PVC esgoto',un:'m',cons:1.1,base:'fator de perda sobre os metros',emb:6,embn:'barra 6 m'}
];
let MATDB={};
const MM=id=>({...(MATREF.find(x=>x.id===id)||{}),...(MATDB[id]||{})});
/* quantidade -> embalagem de compra, sempre arredondando para cima */
function packN(q,id){const m=MM(id),e=num(m.emb);return e>0?ceil(q/e-1e-9):0}
function packT(q,id){const m=MM(id),e=num(m.emb);if(!(q>0))return '0';if(!(e>0)||(e===1&&m.embn==='un'))return f(ceil(q),0)+' un';const n=ceil(q/e);return n+' '+(n>1?plur(m.embn):m.embn)}
const plur=s=>String(s).replace(/^(rolo|balde|caixa|lata|barra|placa|galão|saco|pacote)(?=\b)/,w=>({rolo:'rolos',balde:'baldes',caixa:'caixas',lata:'latas',barra:'barras',placa:'placas','galão':'galões',saco:'sacos',pacote:'pacotes'})[w]||w);
const lin=(x,d=2)=>String(x??'').replace('.',',');

/* ---------- seletor de tipo (pílulas) para listas com tipos ---------- */
function renderTS(key){const el=$('#ts-'+key);if(!el)return;const P=PF[key],t=P.type();el.innerHTML=P.types.map(([k,n])=>`<button data-pft="${key}:${k}" class="${k===t?'on':''}" aria-pressed="${k===t}">${n}</button>`).join('')}
const tOf=(key,list,def)=>list.some(x=>x[0]===V('t_'+key))?V('t_'+key):def;

/* ---------- linhas novas ---------- */
const NROWS=['esc','tela','malb','lpre','imp','azu','forro','ele','hid','hcon'];
NROWS.forEach(k=>{ROWS[k]={cols:[],def:null,val:r=>PF[k].val(r),u:''};if(!Array.isArray(S.rows[k]))S.rows[k]=[]});

/* ================= ESCAVAÇÃO E ATERRO ================= */
const ESCT=[['vala','Vala'],['cava','Cava'],['broca','Broca'],['corte','Corte de terreno'],['aterro','Aterro']];
const ESCN={vala:'Vala',cava:'Cava',broca:'Broca',corte:'Corte',aterro:'Aterro'};
const QF=['q','Quantidade','un'];
const ESCF={vala:[['c','Comprimento','m'],['l','Largura','m'],['p','Profundidade','m'],QF],cava:[['c','Comprimento','m'],['l','Largura','m'],['p','Profundidade','m'],QF],broca:[['d','Diâmetro','m'],['p','Profundidade','m'],QF],corte:[['a','Área','m²'],['p','Altura média','m'],QF],aterro:[['a','Área','m²'],['p','Espessura','m'],QF]};
const ESCD={vala:{c:'',l:'0,40',p:'0,50',q:'1'},cava:{c:'',l:'',p:'',q:'1'},broca:{d:'0,25',p:'',q:'1'},corte:{a:'',p:'',q:'1'},aterro:{a:'',p:'0,20',q:'1'}};
const escVol=r=>{const q=num(r.q);if(r.t==='broca')return Math.PI*(num(r.d)/2)**2*num(r.p)*q;if(r.t==='corte'||r.t==='aterro')return num(r.a)*num(r.p)*q;return num(r.c)*num(r.l)*num(r.p)*q};
PF.esc={type:()=>tOf('esc',ESCT,'vala'),types:ESCT,setT:t=>{S.v.t_esc=t;renderTS('esc')},F:t=>ESCF[t],name:t=>ESCN[t],def:t=>ESCD[t],val:escVol,fmt:v=>f(v,2)+' m³',lab:'Volume',
 ex:t=>({vala:'Vala baldrame',cava:'S1',broca:'E1',corte:'Platô',aterro:'Garagem'})[t],gen:t=>({corte:'m',aterro:'m'})[t]||'f',
 tot:L=>{let e=0,a=0;L.forEach(r=>r.t==='aterro'?a+=escVol(r):e+=escVol(r));return (e?f(e,2)+' m³ escavados':'')+(e&&a?' · ':'')+(a?f(a,2)+' m³ de aterro':'')||'0 m³'}};
let ESCB=0;
function cEscav(){
 const L=S.rows.esc;let ve=0,va=0;const G={};L.forEach(r=>{const v=escVol(r);if(!(v>0))return;if(r.t==='aterro')va+=v;else ve+=v;(G[r.t]||(G[r.t]={v:0,n:0})).v+=v;G[r.t].n++});
 const emp=N('escEmp')/100,ctr=Math.min(0.9,N('escComp')/100),cac=N('escCac')||5,reap=!!V('escReap');
 const solto=ve*(1+emp),prec=va/(1-ctr),usa=reap?Math.min(solto,prec):0,bota=solto-usa,comp=prec-usa;
 const items=ESCT.filter(([k])=>G[k]).map(([k,n])=>[n+' · '+G[k].n+' item'+(G[k].n>1?'s':''),f(G[k].v,2)+' m³']);
 if(ve>0)items.push(['Terra solta (empolamento '+f(emp*100,0)+'%)',f(solto,2)+' m³',1]);
 if(va>0)items.push(['Terra solta para o aterro (contração '+f(ctr*100,0)+'%)',f(prec,2)+' m³',1]);
 if(usa>0)items.push(['Reaproveitada no aterro',f(usa,2)+' m³']);
 if(bota>0.001)items.push(['Bota-fora: caçambas de '+f(cac,1)+' m³',ceil(bota/cac)+' caçamba'+(ceil(bota/cac)>1?'s':'')+' ('+f(bota,2)+' m³)',1]);
 if(comp>0.001)items.push(['Terra a comprar: cargas de '+f(cac,1)+' m³',ceil(comp/cac)+' carga'+(ceil(comp/cac)>1?'s':'')+' ('+f(comp,2)+' m³)',1]);
 ESCB=ceil(bota/cac);
 out('escavacao',{title:'Escavação e aterro',cap:'Escavação (volume no terreno)',big:f(ve,2),unit:'m³',chip:va>0?`<div class="chip">Aterro compactado: <b>${f(va,2)} m³</b></div>`:'',items,bar:bota>0?ESCB+' caçamba(s) de bota-fora':'',
  note:(ve||va)?'Empolamento: a terra escavada aumenta de volume ao ser solta. Contração: o aterro diminui ao ser compactado. Ajuste para o tipo de solo.':'Lance valas, cavas, brocas, cortes ou aterros. Também dá para puxar do Concreto.'});
}
function escImport(){const fo=N('escFolga')/100,add=[];S.rows.esc=S.rows.esc.filter(r=>r.src!=='conc');
 S.rows.conc.forEach(r=>{const q=r.q||'1',nm=(r.desc?' '+r.desc:'');
  if(r.t==='baldrame')add.push({t:'vala',desc:'Baldrame'+nm,c:r.c,l:String(+(num(r.b)+2*fo).toFixed(3)),p:r.h,q,src:'conc'});
  else if(r.t==='sapata')add.push({t:'cava',desc:'Sapata'+nm,c:String(+(num(r.l)+2*fo).toFixed(3)),l:String(+(num(r.b)+2*fo).toFixed(3)),p:String(+(num(r.h)+num(r.hp)).toFixed(3)),q,src:'conc'});
  else if(r.t==='broca')add.push({t:'broca',desc:'Broca'+nm,d:r.d,p:r.p,q,src:'conc'})});
 S.rows.esc.push(...add.filter(r=>escVol(r)>0));renderList('esc');save();calc();
 const m=$('#escImpMsg');if(m)m.textContent=add.length?'✓ '+add.length+' item(ns) do Concreto lançados (folga de '+f(fo*100,0)+' cm de cada lado). Lançar de novo substitui.':'Nenhum baldrame, sapata ou broca lançado no Concreto.'}

/* ================= MALHA: TELA SOLDADA (LAJE) E BARRAS (FUNDAÇÃO) ================= */
const TELAS={Q61:0.97,Q75:1.21,Q92:1.48,Q113:1.8,Q138:2.2,Q159:2.52,Q196:3.11,Q246:3.91};
function paineis(c,l){const PC=N('telaPC')||6,PL=N('telaPL')||2.45,tr=N('telaTr')/100;const nd=(x,P)=>x<=0?0:x<=P+1e-9?1:ceil((x-P)/Math.max(0.1,P-tr))+1;
 return Math.min(nd(c,PC)*nd(l,PL),nd(c,PL)*nd(l,PC))}
PF.tela={type:()=>'tela',F:()=>[['c','Comprimento','m'],['l','Largura','m'],['tp','Tela','',Object.keys(TELAS)],QF],name:()=>'Laje',def:()=>({c:'',l:'',tp:'Q92',q:'1'}),val:r=>paineis(num(r.c),num(r.l))*num(r.q),
 fmt:v=>f(v,0)+(v===1?' painel':' painéis'),ex:()=>'L1',gen:()=>'f',lab:'Esta laje',dims:r=>`${lin(r.c)} × ${lin(r.l)} m · ${esc(r.tp)}${num(r.q)>1?' · '+f(num(r.q),0)+'×':''}`,
 tot:L=>f(L.reduce((a,r)=>a+PF.tela.val(r),0),0)+' painéis'};
const PHI_M=['6.3','8.0','10.0','12.5','16.0','20.0'];
function malbCalc(r){const A=num(r.a)*100,B=num(r.b)*100,cob=num(r.cob),g=num(r.g),s=num(r.s),s2=num(r.s2)||s,Q=Math.max(0,Math.round(num(r.q))),phi=num(r.phi);
 const nA=s>0&&B>2*cob&&A>2*cob?Math.floor((B-2*cob)/s+1e-9)+1:0,LA=A-2*cob+2*g,nB=s2>0&&A>2*cob&&B>2*cob?Math.floor((A-2*cob)/s2+1e-9)+1:0,LB=B-2*cob+2*g;
 const m=(nA*LA+nB*LB)/100*Q;return {nA,LA,nB,LB,Q,phi,m,kg:m*kgm(phi)}}
PF.malb={type:()=>'malb',F:()=>[['a','Lado A','m'],['b','Lado B','m'],['phi','Bitola','mm',PHI_M],['s','Espaçamento','cm'],QF,['s2','Espaçamento no lado B (se diferente)','cm',null,1],['cob','Cobrimento','cm',null,1],['g','Dobra em cada ponta','cm',null,1]],
 name:()=>'Peça',def:()=>({a:'',b:'',phi:'10.0',s:'15',q:'1',s2:'',cob:'5',g:'20'}),val:r=>malbCalc(r).kg,fmt:v=>f(v,1)+' kg',ex:()=>'S1',gen:()=>'f',
 info:r=>{const e=malbCalc(r);return e.m>0?`${e.nA}+${e.nB} barras φ${f(e.phi,1)} por peça (${f(e.LA,0)} e ${f(e.LB,0)} cm) · ${f(e.kg,1)} kg`:''},
 dims:r=>`${lin(r.a)} × ${lin(r.b)} m · φ${esc(f(num(r.phi),1))} c/${esc(r.s)}${num(r.s2)?'/'+esc(r.s2):''} cm${num(r.q)>1?' · '+f(num(r.q),0)+'×':''}`,
 tot:L=>f(L.reduce((a,r)=>a+malbCalc(r).kg,0),1)+' kg'};
function cMalha(){
 const items=[],T={};let kgT=0,pT=0;
 S.rows.tela.forEach(r=>{const n=PF.tela.val(r);if(!(n>0))return;const k=TELAS[r.tp]?r.tp:'Q92';(T[k]||(T[k]={n:0,a:0}));T[k].n+=n;T[k].a+=num(r.c)*num(r.l)*num(r.q);pT+=n});
 const PC=N('telaPC')||6,PL=N('telaPL')||2.45;let html='';
 if(pT){html+='<h4>Laje · tela soldada</h4>'+Object.entries(T).map(([k,t])=>{const kg=t.n*PC*PL*TELAS[k];kgT+=kg;return `<div class="it s"><span>${k} · ${f(t.a,1)} m² de laje</span><b>${t.n} painéis · ${f(kg,0)} kg</b></div>`}).join('')+`<p class="note">Painel ${f(PL,2)} × ${f(PC,2)} m, transpasse de ${f(N('telaTr'),0)} cm. Peso pela tabela do fabricante (aprox.).</p>`}
 const B={};S.rows.malb.forEach(r=>{const e=malbCalc(r);if(!(e.m>0))return;const k=f(e.phi,1);(B[k]||(B[k]={m:0,kg:0,n:0}));B[k].m+=e.m;B[k].kg+=e.kg;B[k].n+=(e.nA+e.nB)*e.Q;kgT+=e.kg});
 const bar=N('cBar')||12;
 if(Object.keys(B).length)html+='<h4>Fundação · barras</h4>'+Object.entries(B).map(([k,t])=>`<div class="it s"><span>φ${k} · ${t.n} barras cortadas · ${f(t.m,1)} m</span><b>≈ ${ceil(t.m/bar)} barras de ${f(bar,0)} m · ${f(t.kg,1)} kg</b></div>`).join('')+'<p class="note">Mande para o Corte para o plano exato de aproveitamento.</p>';
 out('malha',{title:'Malha e armadura',cap:'Aço total da malha',big:f(kgT,1),unit:'kg',chip:pT?`<div class="chip">Tela soldada: <b>${pT} painéis</b></div>`:'',items,html:html||'<p>Lance as lajes (tela) ou as peças de fundação (barras).</p>',
  txt:[...Object.entries(T).map(([k,t])=>'Tela '+k+': '+t.n+' painéis'),...Object.entries(B).map(([k,t])=>'Barras φ'+k+': '+f(t.m,1)+' m, '+f(t.kg,1)+' kg')],note:'Armadura conforme o projeto estrutural: o app só quantifica.'});
}
function corteAdd(src,rows){S.rows.corte=S.rows.corte.filter(r=>r.src!==src);S.rows.corte.push(...rows.filter(r=>num(r.comp)>0&&num(r.q)>0).map(r=>({...r,src})));renderRows('corte');save();calc();go('corte')}

/* ================= LAJE PRÉ-MOLDADA ================= */
const LPH={H8:{h:8,capa:4,nerv:0.010},H12:{h:12,capa:4,nerv:0.018},H16:{h:16,capa:4,nerv:0.026},H20:{h:20,capa:5,nerv:0.033},H25:{h:25,capa:5,nerv:0.042}};
function lpPar(){const H=LPH[V('lpH')]?V('lpH'):'H12',P=LPH[H],eps=V('lpEnch')==='eps',o=k=>V(k)!==''&&V(k)!=null&&num(V(k))>0;
 const ie=o('lpIe')?N('lpIe'):(eps?50:42),capa=o('lpCapa')?N('lpCapa'):P.capa,enL=o('lpEnL')?N('lpEnL'):(eps?100:20),cons=o('lpCons')?N('lpCons'):capa/100+P.nerv;
 return {H,h:P.h,eps,ie,capa,enL,cons,ap:N('lpApoio'),pe:N('lpPerda')/100}}
function lpRow(r,p){p=p||lpPar();const v=num(r.v),l=num(r.l),q=Math.max(0,Math.round(num(r.q)));if(!(v>0&&l>0&&q))return null;
 const nv=ceil(l*100/p.ie),comp=Math.ceil((v+2*p.ap/100)*20-1e-9)/20,ench=nv*ceil(v*100/p.enL);return {nv:nv*q,comp,ench:ench*q,area:v*l*q}}
PF.lpre={type:()=>'lpre',F:()=>[['v','Vão (no sentido da vigota)','m'],['l','Largura','m'],QF],name:()=>'Laje',def:()=>({v:'',l:'',q:'1'}),val:r=>num(r.v)*num(r.l)*num(r.q),fmt:v=>f(v,2)+' m²',ex:()=>'L1',gen:()=>'f',lab:'Esta laje',
 info:r=>{const e=lpRow(r);return e?`${f(e.area,2)} m² · ${e.nv} vigotas de ${f(e.comp,2)} m`:''},tot:L=>f(L.reduce((a,r)=>a+PF.lpre.val(r),0),2)+' m²'};
let LPV=0;
function cLpre(){const p=lpPar(),G={};let A=0,nv=0,en=0,ml=0;
 S.rows.lpre.forEach(r=>{const e=lpRow(r,p);if(!e)return;A+=e.area;nv+=e.nv;en+=e.ench;ml+=e.nv*e.comp;const k=e.comp.toFixed(2);G[k]=(G[k]||0)+e.nv});
 const vol=A*p.cons*(1+p.pe);LPV=vol;const enC=ceil(en*(1+p.pe)),tp=TELAS[V('lpTela')]?V('lpTela'):'Q75',PC=N('telaPC')||6,PL=N('telaPL')||2.45,tr=N('telaTr')/100,pn=A>0?ceil(A/Math.max(0.5,(PC-tr)*(PL-tr))):0;
 const items=[['Altura',p.H+' + capa '+f(p.capa,0)+' cm = '+f(p.h+p.capa,0)+' cm'],['Intereixo',f(p.ie,0)+' cm'],['Área de laje',f(A,2)+' m²'],
  ['Vigotas treliçadas',nv+' un · '+f(ml,1)+' m',1],...Object.keys(G).sort((a,b)=>b-a).map(k=>['  · comprimento '+f(+k,2)+' m',G[k]+' un']),
  [p.eps?'EPS '+p.H+' ('+f(p.enL,0)+' cm)':'Lajotas cerâmicas '+p.H,enC+' un',1],['Concreto ('+f(p.cons,3)+' m³/m², '+f(p.pe*100,0)+'% de perda)',f(vol,2)+' m³',1],['Tela da capa '+tp,pn+(pn===1?' painel':' painéis'),1]];
 out('lpre',{title:'Laje pré-moldada '+p.H,cap:'Laje treliçada '+p.H+' com '+(p.eps?'EPS':'lajota'),big:f(A,2),unit:'m² de laje',chip:A>0?`<div class="chip">Vigotas: <b>${nv} un</b> · Concreto: <b>${f(vol,2)} m³</b></div>`:'',items:A>0?items:[],bar:A>0?nv+' vigotas · '+f(vol,2)+' m³':'',
  note:A>0?'Vigota = vão + apoio de '+f(p.ap,0)+' cm em cada lado. Valores de referência: confira intereixo, capa e consumo com o fabricante da laje.':'Lance as lajes com o vão no sentido das vigotas.'});
}

/* ================= ESCADA DE CONCRETO ARMADO ================= */
let ESCAV=0,ESCAF=[];
function cEscada(){
 const H=N('esH'),lg=N('esLarg'),eA=N('esE')||17.5,p=N('esP')||28,t=N('esT')/100,fmt=V('esFmt')||'reta',Q=Math.max(1,Math.round(N('esQ')||1)),pe=N('esPerda')/100;
 if(!(H>0&&lg>0)){ESCAV=0;ESCAF=[];out('escada',{title:'Escada',cap:'Informe a altura a vencer e a largura',big:'0',unit:'m³',note:'Escada de concreto armado: reta, em L ou em U.'});return}
 const n=Math.max(2,Math.round(H*100/eA)),e=H*100/n,bl=2*e+p,pat=fmt!=='reta',k1=pat?Math.ceil(n/2):n,lances=pat?[k1,n-k1]:[n];
 const pd=N('esPat')||lg,pw=fmt==='U'?2*lg:lg,apat=pat?pd*pw:0;
 let vol=0,form=0,proj=0;const L=[];
 lances.forEach(k=>{const pis=k-1,pr=pis*p/100,ri=k*e/100,Li=Math.hypot(pr,ri),tri=pis*(e*p/2)/1e4;proj+=pr;L.push({k,pis,Li});
  vol+=Li*lg*t+tri*lg;form+=Li*lg+2*(Li*t+tri)+k*e/100*lg});
 vol+=apat*t;form+=apat+(2*pd+pw)*t;
 const npis=lances.reduce((a,k)=>a+k-1,0),rpiso=npis*p/100*lg+apat,resp=n*e/100*lg;
 const vT=vol*Q*(1+pe);ESCAV=vT;
 /* armadura do projeto */
 const cob=N('esCob'),anc=N('esAnc'),s=N('esS'),sd=N('esSd'),phi=V('esPhi')||'10.0',phd=V('esPhiD')||'6.3',bars=[];
 if(s>0&&sd>0){L.forEach((l,i)=>{const nm='Escada lance '+(i+1);bars.push({desc:nm+' principal',phi,comp:(l.Li*100+2*anc).toFixed(0),q:String((Math.floor((lg*100-2*cob)/s+1e-9)+1)*Q)});
   bars.push({desc:nm+' distribuição',phi:phd,comp:(lg*100-2*cob).toFixed(0),q:String((Math.floor(l.Li*100/sd+1e-9)+1)*Q)})});
  if(pat){bars.push({desc:'Escada patamar (sentido 1)',phi,comp:(pd*100-2*cob+2*anc).toFixed(0),q:String((Math.floor((pw*100-2*cob)/s+1e-9)+1)*Q)});
   bars.push({desc:'Escada patamar (sentido 2)',phi,comp:(pw*100-2*cob+2*anc).toFixed(0),q:String((Math.floor((pd*100-2*cob)/s+1e-9)+1)*Q)})}}
 ESCAF=bars;const kg=bars.reduce((a,b)=>a+num(b.comp)/100*num(b.q)*kgm(num(b.phi)),0);
 const W=[];if(bl<60||bl>65)W.push('Fórmula de Blondel (2 espelhos + 1 piso) deu '+f(bl,1)+' cm: o confortável é entre 60 e 65 cm. Ajuste o piso ou o espelho.');
 if(e>19)W.push('Espelho de '+f(e,1)+' cm é alto: o usual é até 18–19 cm.');if(p<25)W.push('Piso de '+f(p,0)+' cm é curto: o usual é a partir de 25–28 cm.');
 const FN={reta:'Escada reta',L:'Escada em L',U:'Escada em U'}[fmt];
 const items=[['Espelhos (degraus)',n+' de '+f(e,1)+' cm',1],['Pisos',npis+' de '+f(p,0)+' cm'+(pat?' + patamar':''),1],['Blondel 2e + p',f(bl,1)+' cm'],
  ['Lances',L.map(l=>l.k+' espelhos').join(' + ')],['Projeção horizontal dos lances',f(proj,2)+' m'],...(pat?[['Patamar',f(pw,2)+' × '+f(pd,2)+' m']]:[]),
  ['Concreto ('+f(pe*100,0)+'% de perda)',f(vT,2)+' m³',1],['Fôrma',f(form*Q,1)+' m²'],['Revestimento: pisos e patamar',f(rpiso*Q,2)+' m²'],['Revestimento: espelhos',f(resp*Q,2)+' m²']];
 let html='';if(bars.length)html='<h4>Armadura do projeto</h4>'+bars.map(b=>`<div class="it"><span>${esc(b.desc)} · φ${f(num(b.phi),1)}</span><b>${b.q} × ${f(num(b.comp),0)} cm</b></div>`).join('')+`<div class="it s"><span>Aço total</span><b>${f(kg,1)} kg</b></div>`;
 out('escada',{title:FN,cap:FN+(Q>1?' · '+Q+' escadas':''),big:f(vT,2),unit:'m³ de concreto',chip:`<div class="chip">${n} degraus de <b>${f(e,1)} cm</b></div>`,items,html,bar:n+' degraus · '+f(kg,0)+' kg de aço',
  note:(W.length?'<span class="warn">⚠ '+W.join(' ')+'</span> ':'')+'Espessura da laje, bitolas e espaçamentos: use os do projeto estrutural.',txt:bars.map(b=>b.desc+': '+b.q+' × '+f(num(b.comp),0)+' cm φ'+f(num(b.phi),1))});
}

/* ================= IMPERMEABILIZAÇÃO ================= */
const IMPS=[['Manta asfáltica 3 mm','manta3'],['Manta asfáltica 4 mm','manta4'],['Argamassa polimérica','polim'],['Emulsão asfáltica','emul'],['Membrana acrílica','membr']];
const IMPL=['Laje','Baldrame','Box / banheiro','Reservatório','Outro'];
const impA=r=>{const c=num(r.c),l=num(r.l),s=num(r.sub),q=num(r.q);return (r.loc==='Baldrame'?c*(l+2*s):c*l+2*(c+l)*s)*q};
PF.imp={type:()=>'imp',F:()=>[['sis','Sistema','',IMPS.map(x=>x[0])],['loc','Local','',IMPL],['c','Comprimento','m'],['l','Largura','m'],['sub','Subida na parede / lateral','m'],QF],name:()=>'Área',
 def:()=>({sis:IMPS[2][0],loc:'Box / banheiro',c:'',l:'',sub:'0,30',q:'1'}),val:impA,fmt:v=>f(v,2)+' m²',ex:()=>'Banheiro 1',gen:()=>'f',lab:'Esta área',
 dims:r=>`${esc(r.sis)} · ${esc(r.loc)} · ${lin(r.c)} × ${lin(r.l)} m${num(r.sub)?' + '+lin(r.sub)+' m':''}${num(r.q)>1?' · '+f(num(r.q),0)+'×':''}`,
 tot:L=>f(L.reduce((a,r)=>a+impA(r),0),2)+' m²'};
function cImp(){const G={},pe=N('impPerda')/100;let A=0;S.rows.imp.forEach(r=>{const a=impA(r);if(!(a>0))return;A+=a;const id=(IMPS.find(x=>x[0]===r.sis)||IMPS[2])[1];G[id]=(G[id]||0)+a});
 const items=[],txt=[];let prim=0;
 IMPS.forEach(([n,id])=>{const a=G[id];if(!a)return;const m=MM(id);items.push([n+' · área',f(a,2)+' m²']);
  if(id.startsWith('manta')){const q=a*num(m.cons)*(1+pe);prim+=a;items.push([m.nome+' ('+f(q,1)+' m²)',packT(q,id),1]);txt.push(m.nome+': '+packT(q,id))}
  else{const d=num(m.dem)||1,q=a*num(m.cons)*d*(1+pe);items.push([m.nome+' · '+f(d,0)+' demãos ('+f(q,1)+' '+m.un+')',packT(q,id),1]);txt.push(m.nome+': '+packT(q,id))}});
 if(prim>0){const q=prim*num(MM('primer').cons)*(1+pe);items.push([MM('primer').nome+' ('+f(q,1)+' L)',packT(q,'primer'),1]);txt.push(MM('primer').nome+': '+packT(q,'primer'))}
 out('imper',{title:'Impermeabilização',cap:'Área a impermeabilizar',big:f(A,2),unit:'m²',items,txt,bar:A>0?Object.keys(G).length+' sistema(s)':'',
  note:A>0?'Consumos e embalagens do cadastro de Materiais, com '+f(pe*100,0)+'% de perda. Confira a ficha técnica do produto usado.':'Lance as áreas. No baldrame: largura = topo e subida = altura de cada lateral.'});
}

/* ================= AZULEJO E PORCELANATO DE PAREDE ================= */
const azA=r=>Math.max(0,num(r.per)*num(r.h)-num(r.vaos))*num(r.q);
PF.azu={type:()=>'azu',F:()=>[['per','Perímetro das paredes','m'],['h','Altura do revestimento','m'],['vaos','Vãos a descontar','m²'],QF],name:()=>'Ambiente',def:()=>({per:'',h:'2,60',vaos:'0',q:'1'}),val:azA,fmt:v=>f(v,2)+' m²',ex:()=>'Banheiro',gen:()=>'m',lab:'Este ambiente',
 dims:r=>`${lin(r.per)} m × ${lin(r.h)} m${num(r.vaos)>0?' − vãos '+lin(r.vaos)+' m²':''}${num(r.q)>1?' · '+f(num(r.q),0)+'×':''}`,tot:L=>f(L.reduce((a,r)=>a+azA(r),0),2)+' m²'};
function cAzu(){
 const a=S.rows.azu.reduce((s,r)=>s+azA(r),0),C=N('azC'),L=N('azL'),pe=N('azPerda'),ap=a*(1+pe/100),cx=N('azCx'),areaP=C*L/10000;
 const pcs=areaP>0?ceil(ap/areaP):0,cxs=cx>0?ceil(ap/cx):0,pcx=areaP>0&&cx>0?Math.round(cx/areaP):0,mx=Math.max(C,L);
 const cons=V('azCons')!==''&&V('azCons')!=null&&num(V('azCons'))>0?N('azCons'):(mx<=30?5:mx<=60?7.5:10),tipoA=mx<=30?'AC-II, colagem simples':mx<=60?'AC-III, dupla colagem':'AC-III, dupla colagem (porcelanato grande)';
 const ag=a*cons*1.05,sac=N('azSaco')>0?ceil(ag/N('azSaco')):0,Cm=C*10,Lm=L*10,rj=Cm>0&&Lm>0?(Cm+Lm)/(Cm*Lm)*N('azE')*N('azJ')*1.58:0,rjT=rj*a*1.1,rjE=N('azRej')>0?ceil(rjT/N('azRej')):0,es=ceil(pcs*1.1);
 out('azulejo',{title:'Revestimento de parede',cap:'Caixas de '+f(C,0)+'×'+f(L,0)+' cm',big:f(cxs,0),unit:'caixas',bar:f(a,1)+' m² de parede',
  items:[['Área de parede',f(a,2)+' m²'],['Área com '+f(pe,0)+'% de perda',f(ap,2)+' m²'],['Caixas',f(cxs,0)+' cx ('+pcx+' peças/cx)',1],['Peças',f(pcs,0)+' un'],['Argamassa '+f(cons,1)+' kg/m²',f(ag,0)+' kg = '+sac+' sacos',1],['Tipo indicado',tipoA],['Rejunte '+f(rj,3)+' kg/m²',f(rjT,1)+' kg = '+rjE+' emb.',1],['Espaçador '+f(N('azJ'),1)+' mm',f(es,0)+' un ≈ '+ceil(es/100)+' pct de 100']],
  note:a>0?'Perda: 10% reto, 15% com muitos recortes ou paginação. Consumo de argamassa automático pelo tamanho da peça.':'Lance os ambientes: perímetro das paredes revestidas × altura.'});
}

/* ================= FORRO DE DRYWALL ================= */
PF.forro={type:()=>'forro',F:()=>[['c','Comprimento','m'],['l','Largura','m'],QF],name:()=>'Ambiente',def:()=>({c:'',l:'',q:'1'}),val:r=>num(r.c)*num(r.l)*num(r.q),fmt:v=>f(v,2)+' m²',ex:()=>'Sala',gen:()=>'m',lab:'Este ambiente',
 tot:L=>f(L.reduce((a,r)=>a+PF.forro.val(r),0),2)+' m²'};
function cForro(){let A=0,P=0;S.rows.forro.forEach(r=>{const a=PF.forro.val(r);if(!(a>0))return;A+=a;P+=2*(num(r.c)+num(r.l))*num(r.q)});
 const pl=V('forroPlaca')||'Standard (ST)',items=[['Área de forro',f(A,2)+' m²'],['Perímetro (borda)',f(P,2)+' m']],txt=[];
 const L=[['fd_placa',A],['fd_f530',A],['fd_tab',P],['fd_pend',A],['fd_fix',A],['fd_paraf',A],['fd_fita',A],['fd_massa',A]];
 L.forEach(([id,b])=>{const m=MM(id),q=b*num(m.cons);if(!(q>0))return;const nm=id==='fd_placa'?'Placa '+pl:m.nome;items.push([nm+' ('+f(q,1)+' '+m.un+')',packT(q,id),1]);txt.push(nm+': '+packT(q,id))});
 out('forro',{title:'Forro de drywall',cap:'Forro de drywall · '+pl,big:f(packN(A*num(MM('fd_placa').cons),'fd_placa'),0),unit:'placas',chip:A>0?`<div class="chip">Área: <b>${f(A,2)} m²</b></div>`:'',items:A>0?items:[],txt,
  note:A>0?'Consumos por m² do cadastro de Materiais (referência de fabricantes). Placa RU em áreas úmidas.':'Lance os ambientes com comprimento e largura.'});
}

/* ================= ELÉTRICA (POR PONTOS) ================= */
const eleN=r=>(num(r.luz)+num(r.int)+num(r.tug)+num(r.tue))*num(r.q);
PF.ele={type:()=>'ele',F:()=>[['luz','Pontos de luz','un'],['int','Interruptores','un'],['tug','Tomadas comuns (TUG)','un'],['tue','Tomadas de equipamento (TUE)','un'],['dist','Fio por ponto (distância média até o quadro)','m'],QF,['btue','Bitola da TUE','mm²',['4,0','6,0'],1]],
 name:()=>'Ambiente',def:()=>({luz:'1',int:'1',tug:'',tue:'0',dist:'8',q:'1',btue:'4,0'}),val:eleN,fmt:v=>f(v,0)+' pontos',ex:()=>'Cozinha',gen:()=>'m',lab:'Este ambiente',
 dims:r=>[['luz','luz'],['int','interr.'],['tug','TUG'],['tue','TUE']].filter(([k])=>num(r[k])>0).map(([k,n])=>f(num(r[k]),0)+' '+n).join(' · ')+' · '+lin(r.dist)+' m/ponto'+(num(r.q)>1?' · '+f(num(r.q),0)+'×':''),
 tot:L=>f(L.reduce((a,r)=>a+eleN(r),0),0)+' pontos'};
function cEle(){const W={},add=(b,cor,m)=>{if(m>0){const k=b+'|'+cor;W[k]=(W[k]||0)+m}};let luz=0,int=0,tug=0,tue=0,e34=0,e1=0;
 S.rows.ele.forEach(r=>{const q=num(r.q),d=num(r.dist),L=num(r.luz)*q,I=num(r.int)*q,T=num(r.tug)*q,E=num(r.tue)*q,bt=r.btue||'4,0';luz+=L;int+=I;tug+=T;tue+=E;
  add('1,5','azul (neutro)',L*d);add('1,5','branco (retorno)',L*d);add('1,5','verde (terra)',L*d);add('1,5','preto (fase)',I*d);add('1,5','branco (retorno)',I*d);
  ['preto (fase)','azul (neutro)','verde (terra)'].forEach(c=>{add('2,5',c,T*d);add(bt,c,E*d)});e34+=(L+I+T)*d;e1+=E*d});
 const fc=num(MM('fio').cons)||1,items=[],txt=[];let tot=0;
 Object.keys(W).sort((a,b)=>num(a)-num(b)||a.localeCompare(b)).forEach(k=>{const [b,c]=k.split('|'),m=W[k]*fc;tot+=m;const t=packT(m,'fio');items.push(['Fio '+b+' mm² '+c+' ('+f(m,0)+' m)',t,1]);txt.push('Fio '+b+' mm² '+c+': '+t)});
 if(e34)items.push([MM('elet34').nome+' ('+f(e34*num(MM('elet34').cons),0)+' m)',packT(e34*num(MM('elet34').cons),'elet34'),1]);
 if(e1)items.push([MM('elet1').nome+' ('+f(e1*num(MM('elet1').cons),0)+' m)',packT(e1*num(MM('elet1').cons),'elet1'),1]);
 if(int+tug+tue)items.push(['Caixas 4×2 (interruptores e tomadas)',f(int+tug+tue,0)+' un']);if(luz)items.push(['Caixas octogonais 4×4 (pontos de luz na laje)',f(luz,0)+' un']);
 if(int)items.push(['Interruptores',f(int,0)+' un']);if(tug+tue)items.push(['Tomadas (TUG + TUE)',f(tug+tue,0)+' un']);
 const np=luz+int+tug+tue;
 out('eletrica',{title:'Elétrica',cap:'Pontos lançados',big:f(np,0),unit:'pontos',chip:np?`<div class="chip">Fio total: <b>${f(tot,0)} m</b></div>`:'',items,txt,bar:np?f(tot,0)+' m de fio':'',
  note:np?'Estimativa por pontos: luz com neutro, retorno e terra; interruptor com fase e retorno; tomadas com fase, neutro e terra. Circuitos e disjuntores conforme o projeto elétrico.':'Lance os ambientes com a quantidade de cada tipo de ponto.'});
}

/* ================= HIDRÁULICA (POR TRECHOS) ================= */
const HIDT=[['fria','Água fria'],['quente','Água quente'],['esgoto','Esgoto']];
const HIDD={fria:['20','25','32','40','50','60'],quente:['22','28','35','42'],esgoto:['40','50','75','100','150']},HIDM={fria:'tb_fria',quente:'tb_quente',esgoto:'tb_esg'};
PF.hid={type:()=>tOf('hid',HIDT,'fria'),types:HIDT,setT:t=>{S.v.t_hid=t;renderTS('hid')},F:t=>[['d','Diâmetro','mm',HIDD[t]],['c','Comprimento','m'],QF],name:()=>'Trecho',
 def:t=>({d:HIDD[t][1]||HIDD[t][0],c:'',q:'1'}),val:r=>num(r.c)*num(r.q),fmt:v=>f(v,2)+' m',ex:()=>'Cozinha',gen:()=>'m',lab:'Este trecho',
 dims:r=>`${(HIDT.find(x=>x[0]===r.t)||HIDT[0])[1]} · ${esc(r.d)} mm · ${lin(r.c)} m${num(r.q)>1?' · '+f(num(r.q),0)+'×':''}`,tot:L=>f(L.reduce((a,r)=>a+num(r.c)*num(r.q),0),1)+' m'};
const HCT=['Joelho 90°','Joelho 45°','Tê','Luva','Curva 90°','Adaptador / conector','Registro','Caixa sifonada / ralo','Redução','Cap / plug','Outro'];
PF.hcon={type:()=>'hcon',F:()=>[['sis','Sistema','',HIDT.map(x=>x[1])],['tp','Conexão','',HCT],['d','Diâmetro','mm'],QF],name:()=>'Conexão',def:()=>({sis:'Água fria',tp:'Joelho 90°',d:'25',q:'1'}),val:r=>num(r.q),fmt:v=>f(v,0)+' un',ex:()=>'Banheiro',gen:()=>'f',lab:'Esta conexão',
 dims:r=>`${esc(r.sis)} · ${esc(r.tp)} ${esc(r.d)} mm`,tot:L=>f(L.reduce((a,r)=>a+num(r.q),0),0)+' conexões'};
function cHid(){const G={};let m=0;S.rows.hid.forEach(r=>{const v=num(r.c)*num(r.q);if(!(v>0))return;const t=HIDD[r.t]?r.t:'fria',k=t+'|'+r.d;G[k]=(G[k]||0)+v;m+=v});
 const items=[],txt=[];let bars=0;
 HIDT.forEach(([t,n])=>Object.keys(G).filter(k=>k.startsWith(t+'|')).sort((a,b)=>num(a.split('|')[1])-num(b.split('|')[1])).forEach(k=>{const d=k.split('|')[1],id=HIDM[t],q=G[k]*num(MM(id).cons);bars+=packN(q,id);
  items.push([n+' '+d+' mm ('+f(G[k],1)+' m)',packT(q,id),1]);txt.push(n+' '+d+' mm: '+packT(q,id))}));
 const C={};S.rows.hcon.forEach(r=>{const q=num(r.q);if(!(q>0))return;const k=r.sis+' · '+r.tp+' '+r.d+' mm';C[k]=(C[k]||0)+q});
 let html='';if(Object.keys(C).length){html='<h4>Conexões</h4>'+Object.keys(C).sort().map(k=>`<div class="it"><span>${esc(k)}</span><b>${f(C[k],0)} un</b></div>`).join('');Object.keys(C).sort().forEach(k=>txt.push(k+': '+f(C[k],0)+' un'))}
 out('hidraulica',{title:'Hidráulica',cap:'Tubulação lançada',big:f(m,1),unit:'m de tubo',chip:bars?`<div class="chip">Barras: <b>${bars}</b></div>`:'',items,html,txt,bar:bars?bars+' barras':'',
  note:m>0?'Barras com a perda do cadastro de Materiais. Conexões só as lançadas à mão; adesivo, lixa e veda-rosca conforme a quantidade de juntas.':'Lance os trechos de cada sistema com diâmetro e comprimento.'});
}

/* ================= CADASTRO DE MATERIAIS (tela) ================= */
let matId=null;
function renderMat(){const el=$('#matList');if(!el)return;const G={};MATREF.forEach(x=>(G[x.g]||(G[x.g]=[])).push(x.id));
 el.innerHTML=Object.entries(G).map(([g,ids])=>`<h3 class="sec">${esc(g)}</h3><div class="tr-list">${ids.map(id=>{const m=MM(id),own=!!MATDB[id];return `<div class="tr"><h4>${esc(m.nome)}${own?'<span class="tag">da Luparo</span>':''}</h4><p class="m">${f(num(m.cons),3)} ${esc(m.base)}${m.dem?' · '+f(num(m.dem),0)+' demãos':''} · embalagem: ${esc(m.embn)}${num(m.emb)!==1?' ('+f(num(m.emb),2)+' '+esc(m.un)+')':''}</p><div class="b"><button data-me="${id}">Editar</button>${own?`<button data-mr="${id}">Voltar ao padrão</button>`:''}</div></div>`}).join('')}</div>`).join('');
 const st=$('#matSt');if(st)st.textContent=DB?'Valores salvos no banco valem para toda a equipe.':'Banco indisponível: mostrando os valores de referência (só leitura).'}
function matLoad(id){matId=id;const m=MM(id),box=$('#matForm');box.hidden=false;$('#mfT').textContent=m.nome;['nome','cons','dem','emb','embn'].forEach(k=>{$('#mf-'+k).value=String(m[k]??'').replace('.',',')});$('#mf-dem').closest('label').hidden=m.dem==null;$('#mf-base').textContent=m.base+' ('+m.un+')';$('#mf-err').textContent='';box.scrollIntoView({behavior:'smooth',block:'start'})}
async function matSave(){if(!matId)return;const g=k=>$('#mf-'+k).value,m=MM(matId),d={nome:g('nome').trim()||m.nome,cons:num(g('cons')),emb:num(g('emb')),embn:g('embn').trim()||m.embn};if(m.dem!=null)d.dem=num(g('dem'))||1;
 if(!(d.cons>0)||!(d.emb>0)){$('#mf-err').textContent='Informe consumo e tamanho da embalagem.';return}if(!DB){$('#mf-err').textContent='Banco indisponível.';return}
 try{d.atualizado=new Date().toISOString();await DB.collection('materiais').doc(matId).set(d);MATDB[matId]=d;renderMat();calc();$('#matForm').hidden=true}catch(err){$('#mf-err').textContent=err&&err.code==='invalid_argument'?'Código da equipe incorreto: nada foi salvo.':'Não foi possível salvar agora.'}}
function subMat(){if(!DB){renderMat();return}DB.collection('materiais').onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{o[d.id]=d.data()});MATDB=o;renderMat();calc()},()=>renderMat())}

/* ---------- desenhos das abas novas ---------- */
ARTF.escav=L=>{const g=ISO();g.box(0,0,-10,44,12,10,g.G);g.poly([g.P(0,12,-10),g.P(44,12,-10),g.P(44,22,-10),g.P(0,22,-10)],'var(--gr)');g.box(0,22,-10,44,10,10,g.G);
 g.poly([g.P(8,-8,0),g.P(30,-8,0),g.P(19,-4,9)],'var(--gt)');return g.svg(4)};
ARTF.malha=L=>{const g=ISO();g.box(0,0,0,40,30,3);for(let x=4;x<40;x+=4)g.line(g.P(x,1,3.4),g.P(x,29,3.4),OR,1.4);for(let y=3;y<30;y+=4)g.line(g.P(1,y,3.4),g.P(39,y,3.4),OR,1.4);return g.svg(4)};
ARTF.lpre=L=>{const g=ISO();for(let y=0;y<30;y+=8){g.box(0,y,0,46,2,3,['#ffb067',OR,'#c96a12']);if(y<24)g.box(0,y+2,0.5,46,6,5,['#e3a07a','#c97b52','#b06640'])}return g.svg(4)};
ARTF.escada=L=>{const g=ISO();for(let i=0;i<6;i++)g.box(i*6,0,0,6,18,(6-i)*4);return g.svg(4)};
ARTF.imper=L=>{const g=ISO();g.box(0,0,0,40,30,4);g.box(0,0,4,40,30,1.2,['#7fb6ff','#3f7fd6','#2f6bbd']);g.box(0,0,5.2,40,1.2,6,['#7fb6ff','#3f7fd6','#2f6bbd']);return g.svg(4)};
ARTF.azulejo=L=>{const g=ISO();g.box(0,0,0,40,3,30);for(let x=8;x<40;x+=8)g.line(g.P(x,3,0),g.P(x,3,30),'var(--sk)',.9);for(let z=7.5;z<30;z+=7.5)g.line(g.P(0,3,z),g.P(40,3,z),'var(--sk)',.9);return g.svg(4)};
ARTF.forro=L=>{const g=ISO();g.box(0,0,26,40,30,2,g.G);[8,20,32].forEach(x=>[6,24].forEach(y=>g.line(g.P(x,y,26),g.P(x,y,14),'var(--sk)',1.2)));
 for(let x=2;x<40;x+=6)g.line(g.P(x,0,13.2),g.P(x,30,13.2),OR,1.6);g.box(0,0,12,40,30,1);return g.svg(4)};
ART2.eletrica=`<svg viewBox="0 0 120 84" aria-hidden="true" stroke="var(--sk)" stroke-width="1.6" stroke-linejoin="round"><rect x="28" y="10" width="64" height="64" rx="10" fill="var(--it)"/><circle cx="60" cy="42" r="20" fill="var(--il)"/><circle cx="52" cy="42" r="3.5" fill="var(--sk)"/><circle cx="68" cy="42" r="3.5" fill="var(--sk)"/><circle cx="60" cy="52" r="3" fill="var(--sk)"/><path d="M96 6l-12 20h9l-8 18 18-24h-9l8-14z" fill="#f58a1f"/></svg>`;
ART2.hidraulica=`<svg viewBox="0 0 120 84" aria-hidden="true" stroke-linejoin="round" fill="none"><path d="M10 26h50a14 14 0 0 1 14 14v36" stroke="#1f56b8" stroke-width="12"/><path d="M10 26h50a14 14 0 0 1 14 14v36" stroke="#7fb6ff" stroke-width="4"/><rect x="34" y="14" width="12" height="24" rx="2" fill="#f58a1f" stroke="var(--sk)" stroke-width="1.4"/><path d="M40 14V6h14" stroke="var(--sk)" stroke-width="3"/><path d="M98 50c0 8-5 12-8 12s-8-4-8-12c0-6 8-16 8-16s8 10 8 16z" fill="#7fb6ff" stroke="#1f56b8" stroke-width="1.4"/></svg>`;
ART2.materiais=`<svg viewBox="0 0 120 84" aria-hidden="true" stroke="var(--sk)" stroke-width="1.6" stroke-linejoin="round"><rect x="32" y="8" width="56" height="72" rx="6" fill="var(--it)"/><rect x="48" y="4" width="24" height="10" rx="3" fill="var(--navy)"/>${[24,38,52,66].map(y=>`<path d="M42 ${y}h6" stroke="#f58a1f" stroke-width="3"/><path d="M54 ${y}h24" stroke="var(--ir)" stroke-width="3"/>`).join('')}</svg>`;

/* ---------- tela inicial: saudação, continuar, etapas, busca e mais usados ---------- */
const HOMEG=[
 ['fund','Fundação e estrutura','Fundação',[['concreto','Concreto','Volume e materiais'],['escavacao','Escavação e aterro','Terra e caçambas'],['malha','Malha e armadura','Tela e barras'],['lpre','Laje pré-moldada','Vigotas e lajotas'],['escada','Escada','Degraus e ferragem'],['estribos','Estribos','Quantidade e corte'],['corte','Corte de ferragem','Plano nas barras']]],
 ['alv','Alvenaria e revestimento','Alvenaria',[['blocos','Alvenaria','Blocos e argamassa'],['reboco','Reboco','Chapisco e emboço'],['imper','Impermea­bilização','Manta e polimérica'],['azulejo','Azulejo de parede','Caixas e rejunte'],['piso','Pisos cerâmicos','Piso e nivelador'],['pintura','Pintura','Tinta e massa']]],
 ['cob','Cobertura e forro','Cobertura',[['telhado','Telhado','Telhas e madeira'],['forro','Forro de drywall','Placas e perfis']]],
 ['inst','Instalações','Instalações',[['eletrica','Elétrica','Fios por ponto'],['hidraulica','Hidráulica','Tubos e conexões']]],
 ['fer','Ferramentas e cadastros','Ferramentas',[['betoneira','Betoneira','Betonadas pelo traço'],['calculadora','Calculadora','Contas rápidas'],['tracos','Traços','Padrão Luparo'],['materiais','Materiais','Consumos e embalagens']]]];
const HALL=HOMEG.flatMap(([g,,,L])=>L.map(x=>[...x,g]));
const SV=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HIC={concreto:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',escavacao:'<path d="M12 3v9M9 3h6M8.5 12h7l-1 5.5a2.5 2.5 0 0 1-5 0z"/><path d="M3 21h18"/>',malha:'<path d="M4 9h16M4 15h16M9 4v16M15 4v16"/>',lpre:'<path d="M3 9l9-5 9 5-9 5z"/><path d="M3 14l9 5 9-5"/>',escada:'<path d="M4 20h4v-4h4v-4h4V8h4"/>',estribos:'<rect x="5" y="6" width="14" height="12" rx="1.5"/><path d="M5 10l4-4"/>',corte:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5L20 18M8.5 15.5L20 6"/>',
 blocos:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>',reboco:'<path d="M3 18l8-8 6 6H3z"/><path d="M14 13l3-3 4-4"/>',imper:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',azulejo:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',piso:'<path d="M12 3l9 9-9 9-9-9z"/><path d="M7.5 7.5l9 9M16.5 7.5l-9 9"/>',pintura:'<rect x="4" y="3" width="13" height="6" rx="2"/><path d="M17 6h3v5h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
 telhado:'<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',forro:'<path d="M3 5h18M3 9h18M7 5v4M12 5v4M17 5v4"/><path d="M12 9v4"/><path d="M9.5 16a2.5 2.5 0 0 1 5 0z"/>',eletrica:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',hidraulica:'<path d="M4 9h9a4 4 0 0 1 4 4v1"/><path d="M4 6v7M8 9V6h4"/><path d="M17 18s-1.6 1.7-1.6 2.5a1.6 1.6 0 0 0 3.2 0c0-.8-1.6-2.5-1.6-2.5z"/>',
 betoneira:'<path d="M5 8l10-4 4 9-10 4z"/><path d="M8 16l-2 5M16 14l2 7M3 21h18"/>',calculadora:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',tracos:'<path d="M5 8h14l-2 12H7z"/><path d="M8 8a4 4 0 0 1 8 0"/>',materiais:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>'};
const usoGet=()=>{try{return JSON.parse(localStorage.getItem('luparo-uso')||'{}')||{}}catch(e){return {}}};
function usoAdd(k){if(!HALL.some(x=>x[0]===k))return;const u=usoGet();u[k]=(u[k]||0)+1;try{localStorage.setItem('luparo-uso',JSON.stringify(u))}catch(e){}
 if(!['calculadora','tracos','materiais'].includes(k))try{localStorage.setItem('luparo-ultimo',JSON.stringify({k,t:Date.now()}))}catch(e){}}
function maisUsados(){const u=usoGet(),top=Object.keys(u).filter(k=>u[k]>0&&HALL.some(x=>x[0]===k)).sort((a,b)=>u[b]-u[a]).slice(0,4);['concreto','betoneira','blocos','reboco'].forEach(k=>{if(top.length<4&&!top.includes(k))top.push(k)});return top.map(k=>HALL.find(x=>x[0]===k))}
const tileH=([go,n,d,g])=>`<a class="tile2 g-${g}" href="#${go}"><span class="tic">${SV(HIC[go]||'')}</span><b>${n}</b><small>${d}</small></a>`;
const normz=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/­/g,'');
const KW={blocos:'tijolo bloco parede',escavacao:'terra vala cacamba buraco',eletrica:'fio cabo tomada luz interruptor',hidraulica:'cano tubo agua esgoto registro',malha:'ferro vergalhao tela',corte:'ferro vergalhao',estribos:'ferro vergalhao',imper:'manta vedacit infiltracao',forro:'gesso teto placa',azulejo:'ceramica porcelanato revestimento',piso:'ceramica porcelanato revestimento',reboco:'massa argamassa',betoneira:'cimento areia brita massada',tracos:'cimento areia brita',concreto:'cimento volume cubicagem',telhado:'telha cobertura',pintura:'tinta',lpre:'laje vigota lajota eps isopor',escada:'degrau',materiais:'embalagem consumo cadastro'};
let HF='todos';
const tempo=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'agora':m<60?'há '+m+' min':m<1440?'há '+Math.round(m/60)+' h':'há '+Math.round(m/1440)+' dia'+(m>=2880?'s':'')};
function renderHome(){const q=normz(($('#homeQ')||{}).value||'').trim(),box=$('#homeT');if(!box)return;
 const h=new Date().getHours(),gr=$('#hGreet');if(gr)gr.textContent=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 let ul=null;try{ul=JSON.parse(localStorage.getItem('luparo-ultimo')||'null')}catch(e){}
 const it=ul&&HALL.find(x=>x[0]===ul.k),L=it&&LAST[ul.k],cont=$('#hCont');
 if(cont)cont.innerHTML=it&&!q?`<a class="hcont" href="#${it[0]}"><span class="tic g-${it[3]}">${SV(HIC[it[0]])}</span><span><small>Continuar de onde parou</small><b>${it[1].replace('­','')}${L&&L.big&&L.big!=='0'?' · '+esc(L.big)+' '+esc(L.unit):''}</b><small>${tempo(ul.t)}</small></span>${IC.chev}</a>`:'';
 const ch=$('#hChips');if(ch){ch.hidden=!!q;ch.innerHTML=[['todos','Todos'],...HOMEG.map(g=>[g[0],g[2]])].map(([k,n])=>`<button data-hf="${k}" class="${HF===k?'on':''}" aria-pressed="${HF===k}">${n}</button>`).join('')}
 if(q){const R=HALL.filter(x=>normz(x[1]+' '+x[2]+' '+(KW[x[0]]||'')).includes(q));box.innerHTML=R.length?`<div class="tiles2">${R.map(tileH).join('')}</div>`:'<p class="empty">Nada encontrado. Tente outra palavra, como "tijolo", "fio" ou "terra".</p>';return}
 if(HF!=='todos'){const g=HOMEG.find(x=>x[0]===HF);box.innerHTML=`<h3 class="sec">${g[1]}</h3><div class="tiles2">${HALL.filter(x=>x[3]===HF).map(tileH).join('')}</div>`;return}
 box.innerHTML=`<h3 class="sec">Mais usados</h3><div class="tiles2">${maisUsados().map(tileH).join('')}</div>`+HOMEG.map(([g,n])=>`<h3 class="sec">${n}</h3><div class="tiles2">${HALL.filter(x=>x[3]===g).map(tileH).join('')}</div>`).join('')}
(function(){const box=$('#home');if(!box)return;box.innerHTML='<div id="hCont"></div><div class="hchips" id="hChips"></div><div id="homeT"></div>';
 $('#homeQ').addEventListener('input',renderHome)})();

/* ---------- resultado em gaveta ---------- */
function openSheet(){const k=location.hash.slice(1),r=$('#r-'+k),sh=$('#sheet');if(!r||!sh)return;$('#shBody').innerHTML=r.innerHTML;sh.dataset.k=k;sh.hidden=false;document.body.classList.add('noscroll');requestAnimationFrame(()=>sh.classList.add('on'))}
function closeSheet(){const sh=$('#sheet');if(!sh||sh.hidden)return;sh.classList.remove('on');document.body.classList.remove('noscroll');setTimeout(()=>{sh.hidden=true},200)}
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

/* ---------- número do resultado "contando" ---------- */
const PREVB={},RM=matchMedia('(prefers-reduced-motion: reduce)');
function animBig(id,big){const el=$('#r-'+id+' .big');if(!el||!el.firstChild||el.firstChild.nodeType!==3)return;const t=strip(big),m=t.replace(/\./g,'').replace(',','.');
 if(!/^-?\d+(\.\d+)?$/.test(m)){PREVB[id]=null;return}const v=+m,dec=(t.split(',')[1]||'').length,pv=PREVB[id];PREVB[id]=v;
 if(pv==null||pv===v||RM.matches||!el.closest('.pane.on'))return;const node=el.firstChild,t0=performance.now();
 (function st(now){const p=Math.min(1,(now-t0)/380),e=1-Math.pow(1-p,3);if(node.parentNode!==el)return;node.nodeValue=p<1?(pv+(v-pv)*e).toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec}):t;if(p<1)requestAnimationFrame(st)})(t0)}

/* ---------- eventos das abas novas ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.pft){const [k,t]=d.pft.split(':');S.v['t_'+k]=t;EDIT[k]=null;renderTS(k);renderPF(k);save()}
 else if(d.hf){HF=d.hf;renderHome()}
 else if(d.shx)closeSheet();
 else if(b.id==='shFull'){closeSheet();const r=$('.pane.on .res');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(b.id==='shShare'){const k=$('#sheet').dataset.k,o=document.querySelector(`[data-share="${k}"]`);closeSheet();if(o)o.click()}
 else if(b.id==='escImp')escImport();
 else if(d.me)matLoad(d.me);
 else if(d.mr){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar';setTimeout(()=>{b.dataset.arm='';b.textContent='Voltar ao padrão'},3000);return}
  if(DB)Promise.resolve(DB.collection('materiais').doc(d.mr).delete()).then(()=>{delete MATDB[d.mr];renderMat();calc()}).catch(()=>{})}
 else if(b.id==='mf-save')matSave();
 else if(b.id==='mf-x')$('#matForm').hidden=true;
 else if(d.send==='lpre'||d.send==='escada'){setS('betVol',(d.send==='lpre'?LPV:ESCAV).toFixed(3));const c=TR.find(t=>t.tipo==='Concreto'&&/estrutur/i.test(t.nome))||TR.find(t=>t.tipo==='Concreto');if(c)setS('betTraco',c.id);save();calc();go('betoneira')}
 else if(d.send==='escadaf')corteAdd('escada',ESCAF);
 else if(d.send==='malha'){const R=[];S.rows.malb.forEach((r,i)=>{const e=malbCalc(r),nm=r.desc||('Peça '+(i+1));if(e.nA)R.push({desc:'Malha '+nm+' (lado A)',phi:r.phi,comp:e.LA.toFixed(0),q:String(e.nA*e.Q)});if(e.nB)R.push({desc:'Malha '+nm+' (lado B)',phi:r.phi,comp:e.LB.toFixed(0),q:String(e.nB*e.Q)})});corteAdd('malha',R)}
});
const CALCT=['concreto','escavacao','malha','lpre','escada','estribos','corte','blocos','reboco','imper','azulejo','piso','pintura','telhado','forro','eletrica','hidraulica','betoneira','tracos','calculadora','materiais'];
addEventListener('hashchange',()=>{closeSheet();const k=location.hash.slice(1);if(CALCT.includes(k))usoAdd(k);if(k==='inicio'||!k){const q=$('#homeQ');if(q)q.value='';HF='todos';renderHome()}renderTS('esc');renderTS('hid')});
renderTS('esc');renderTS('hid');renderMat();setTimeout(renderHome,0);

/* ================= LANÇAR POR VOZ (vários itens numa frase) ================= */
const VZ_NUM={zero:0,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezasseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,duzentas:200,trezentos:300,quatrocentos:400,quinhentos:500,seiscentos:600,setecentos:700,oitocentos:800,novecentos:900,mil:1000};
const VZ_UNIT={cm:'cm',centimetro:'cm',centimetros:'cm',mm:'mm',milimetro:'mm',milimetros:'mm',m:'m',metro:'m',metros:'m',m2:'m2'};
const VZ_LAB={comprimento:'comp',largura:'larg',altura:'alt',espessura:'esp',profundidade:'prof',diametro:'diam',perimetro:'per',pedireito:'alt',area:'area'};
const VZ_QTY_AFTER=['vezes','unidades','unidade','pecas','peca','iguais'];
const VZ_ROOMS={sala:'Sala',quarto:'Quarto',quartos:'Quartos',cozinha:'Cozinha',banheiro:'Banheiro',banheiros:'Banheiros',varanda:'Varanda',garagem:'Garagem',lavanderia:'Lavanderia',corredor:'Corredor',suite:'Suíte',escritorio:'Escritório',ambiente:'',comodo:'',hall:'Hall',copa:'Copa',lavabo:'Lavabo'};
/* campos por tipo: [campo, tipo de medida]; len = metros, sec = seção (sem unidade e >= 2 vira cm), auto = sem unidade e >= 10 vira cm */
const VZ_SPEC={
 conc:{laje:{f:[['c','len'],['l','len'],['e','sec']],lab:{comp:'c',larg:'l',esp:'e'}},viga:{f:[['c','len'],['b','sec'],['h','sec']],lab:{comp:'c',larg:'b',alt:'h'}},
  pilar:{f:[['b','sec'],['h','sec'],['alt','len']],lab:{larg:'b',alt:'alt',comp:'alt'}},sapata:{f:[['l','auto'],['b','auto'],['h','sec']],lab:{comp:'l',larg:'b',alt:'h',esp:'h'}},
  baldrame:{f:[['c','len'],['b','sec'],['h','sec']],lab:{comp:'c',larg:'b',alt:'h'}},piso:{f:[['c','len'],['l','len'],['e','sec']],lab:{comp:'c',larg:'l',esp:'e'}},
  broca:{f:[['d','sec'],['p','len']],lab:{diam:'d',prof:'p',comp:'p'}}},
 parede:{parede:{f:[['c','len'],['h','auto']],lab:{comp:'c',alt:'h'}}},vao:{vao:{f:[['l','auto'],['h','auto']],lab:{larg:'l',alt:'h'}}},
 reb:{reb:{f:[['c','len'],['h','auto']],lab:{comp:'c',alt:'h'}}},amb:{amb:{f:[['c','len'],['l','len']],lab:{comp:'c',larg:'l'}}},
 forro:{forro:{f:[['c','len'],['l','len']],lab:{comp:'c',larg:'l'}}},azu:{azu:{f:[['per','len'],['h','auto']],lab:{per:'per',alt:'h',comp:'per'}}},
 tela:{tela:{f:[['c','len'],['l','len']],lab:{comp:'c',larg:'l'}}},lpre:{lpre:{f:[['v','len'],['l','len']],lab:{vao:'v',comp:'v',larg:'l'}}},
 esc:{vala:{f:[['c','len'],['l','sec'],['p','sec']],lab:{comp:'c',larg:'l',prof:'p'}},cava:{f:[['c','auto'],['l','auto'],['p','auto']],lab:{comp:'c',larg:'l',prof:'p'}},
  aterro:{f:[['a','area'],['p','sec']],lab:{area:'a',esp:'p',alt:'p'}},corte:{f:[['a','area'],['p','len']],lab:{area:'a',alt:'p',prof:'p'}}}};
const VZ_CTX={concreto:'conc',blocos:'parede',reboco:'reb',piso:'amb',escavacao:'esc',forro:'forro',azulejo:'azu',lpre:'lpre',malha:'tela'};
const VZ_PANE={conc:'concreto',parede:'blocos',vao:'blocos',reb:'reboco',amb:'piso',esc:'escavacao',forro:'forro',azu:'azulejo',tela:'malha',lpre:'lpre'};
const VZ_PN={conc:'Concreto',parede:'Alvenaria',vao:'Alvenaria',reb:'Reboco',amb:'Pisos',esc:'Escavação',forro:'Forro',azu:'Azulejo',tela:'Malha',lpre:'Laje pré'};
function vzKw(w,ctx){const s=w.replace(/(es|s)$/,''),b=w.replace(/s$/,'');
 if(w==='lajepre')return {k:'lpre',t:'lpre'};
 if(b==='laje')return ctx==='lpre'?{k:'lpre',t:'lpre'}:ctx==='tela'?{k:'tela',t:'tela'}:{k:'conc',t:'laje'};
 if(b==='viga')return {k:'conc',t:'viga'};if(s==='pilar'||b==='pilar')return {k:'conc',t:'pilar'};if(b==='sapata')return {k:'conc',t:'sapata'};
 if(b==='baldrame')return ctx==='esc'?{k:'esc',t:'vala',d:'Baldrame'}:{k:'conc',t:'baldrame'};if(b==='contrapiso')return {k:'conc',t:'piso'};if(b==='broca'||b==='estaca')return {k:'conc',t:'broca'};
 if(['parede','muro','alvenaria','bloco','tijolo'].includes(b)||w==='paredes')return ctx==='reb'?{k:'reb',t:'reb'}:ctx==='azu'?{k:'azu',t:'azu'}:{k:'parede',t:'parede'};
 if(ctx!=='lpre'&&(w==='vao'||w==='vaos'||b==='porta'||b==='janela'))return {k:'vao',t:'vao',d:b==='porta'?'Porta':b==='janela'?'Janela':''};
 if(['reboco','emboco','chapisco','revestimento'].includes(b))return {k:'reb',t:'reb'};
 if(['piso','ceramica','porcelanato'].includes(b))return ctx==='azu'?{k:'azu',t:'azu'}:{k:'amb',t:'amb'};
 if(b==='gesso')return {k:'forro',t:'forro'};
 if(b==='escavacao')return {k:'esc',t:'vala'};if(w==='forro')return {k:'forro',t:'forro'};if(b==='azulejo')return {k:'azu',t:'azu'};
 if(b==='vala')return {k:'esc',t:'vala'};if(b==='cava')return {k:'esc',t:'cava'};if(w==='aterro')return {k:'esc',t:'aterro'};if(w==='corte'&&ctx==='esc')return {k:'esc',t:'corte'};
 if(b==='tela')return {k:'tela',t:'tela'};
 if(w in VZ_ROOMS){const k=ctx==='forro'?'forro':ctx==='azu'?'azu':'amb';return {k,t:k,room:VZ_ROOMS[w]}}
 return null}
function vzNorm(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
 .replace(/pe[\s-]?direito/g,' pedireito ').replace(/metros? quadrados?|m²/g,' m2 ').replace(/laje (pre[\s-]?moldada|trelicada|pre)/g,' lajepre ').replace(/revestimento de parede/g,' azulejo ').replace(/area de servico/g,' lavanderia ')
 .replace(/(\d)\s*[x×]\s*(\d)/g,'$1 por $2').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)(cm|mm|m2|m)\b/g,'$1 $2').replace(/[;,!?:()]/g,' ').replace(/\.(?!\d)/g,' ').replace(/\s+/g,' ').trim()}
/* texto -> lista de fichas: {n:número} ou palavra */
function vzTok(s){const w=vzNorm(s).split(' ').filter(Boolean),out=[];const isN=t=>t!=null&&(t in VZ_NUM||/^\d+(\.\d+)?$/.test(t));const val=t=>t in VZ_NUM?VZ_NUM[t]:parseFloat(t);
 for(let i=0;i<w.length;i++){let t=w[i];
  if(t==='meio'||t==='meia'){out.push({n:0.5,w:t});continue}
  if(!isN(t)){out.push(t);continue}
  let v=val(t),j=i+1;
  if(t in VZ_NUM){while(w[j]==='e'&&w[j+1] in VZ_NUM){const b=VZ_NUM[w[j+1]];if((v>=20&&v<100&&v%10===0&&b<10)||(v>=100&&v%100===0&&b<100)||(v>=1000&&v%1000===0&&b<1000)){v+=b;j+=2}else break}}
  if(v===1000&&out.length&&typeof out[out.length-1]==='object'&&out[out.length-1].n<1000){out[out.length-1].n*=1000;i=j-1;continue}
  out.push({n:v,w:t});i=j-1}
 /* "dois e oitenta" = 2,80 · "dois vírgula oito" = 2,8 · "dois metros e oitenta" = 2,80 · "e meio" = ,5 */
 const r=[];for(let i=0;i<out.length;i++){const a=out[i];
  if(typeof a==='object'&&Number.isInteger(a.n)){let k=i+1,mu=null;if(out[k]==='metros'||out[k]==='metro'||out[k]==='m'){mu=out[k];k++}
   if((out[k]==='e'||out[k]==='virgula')&&typeof out[k+1]==='object'&&!['cm','centimetros','centimetro','mm','milimetros'].includes(out[k+2])&&!(out[k+2]==='e'&&typeof out[k+3]==='object')&&!(mu&&out[k+1].n<10)){const b=out[k+1];
    if(b.w==='meio'||b.w==='meia'){r.push({n:a.n+0.5,w:a.w});if(mu)r.push(mu);i=k+1;continue}
    if(Number.isInteger(b.n)&&b.n<1000){const d=b.w&&/^\d+$/.test(b.w)?b.w.length:String(b.n).length;r.push({n:a.n+b.n/Math.pow(10,d),w:a.w});if(mu)r.push(mu);i=k+1;continue}}}
  r.push(a)}
 return r}
function vzParse(text,ctx,ctxT){const T=vzTok(text),segs=[];let cur=null,pend=null;
 const hasN=sg=>sg&&sg.toks.some(x=>typeof x==='object');
 for(const t of T){const kw=typeof t==='string'?vzKw(t,ctx):null;
  if(kw){let lead=null;const last=cur?cur.toks[cur.toks.length-1]:pend;
   if(last&&typeof last==='object'&&Number.isInteger(last.n)&&last.n>0&&last.n<=500&&(/s$/.test(t)||['um','uma'].includes(last.w))){if(cur)cur.toks.pop();lead=last.n}
   pend=null;
   if(cur&&!hasN(cur)){ /* item ainda sem medidas: junta (ex.: "parede da sala ...", "piso da cozinha ...") */
    if(kw.room&&!cur.kw.room)cur.room2=kw.room;else if(cur.kw.room&&!kw.room)cur.kw={...kw,room:cur.kw.room};else cur.kw=kw;if(lead)cur.lead=lead}
   else{cur={kw,toks:[],lead};segs.push(cur)}continue}
  if(!cur){if(!ctx){if(typeof t==='object')pend=t;continue}cur={kw:ctx==='conc'?{k:'conc',t:ctxT||'laje'}:ctx==='esc'?{k:'esc',t:ctxT||'vala'}:{k:ctx,t:ctx},toks:[],lead:null};segs.push(cur)}
  cur.toks.push(t)}
 return segs.filter(hasN).map(vzItem)}
function vzItem(sg){const {k,t}=sg.kw,sp=(VZ_SPEC[k]||{})[t];const it={k,t,v:{},q:sg.lead||1,desc:sg.kw.d||sg.kw.room||sg.room2||'',miss:[]};if(!sp){it.miss.push('tipo');return it}
 const M=[],X=sg.toks;
 for(let i=0;i<X.length;i++){const a=X[i];if(typeof a!=='object')continue;let u=null,lab=null,j=i+1;
  if(typeof X[j]==='string'&&VZ_UNIT[X[j]]){u=VZ_UNIT[X[j]];j++}
  if(X[j]==='de'&&VZ_LAB[X[j+1]]){lab=VZ_LAB[X[j+1]];j+=2}
  const pv=X[i-1],pv2=X[i-2];if(!lab&&typeof pv==='string'&&VZ_LAB[pv])lab=VZ_LAB[pv];if(!lab&&pv==='de'&&typeof pv2==='string'&&VZ_LAB[pv2])lab=VZ_LAB[pv2];if(!lab&&k==='lpre'&&pv==='vao')lab='vao';
  if(VZ_QTY_AFTER.includes(X[j])||pv==='quantidade'||pv==='qtd'){it.q=a.n;i=j-1;continue}
  if(u==='m2')lab='area';M.push({n:a.n,u,lab});i=j-1}
 const used={};M.filter(m=>m.lab&&sp.lab[m.lab]&&!used[sp.lab[m.lab]]).forEach(m=>{used[sp.lab[m.lab]]=m;m.done=1});
 if(M.some(m=>m.lab==='area')&&sp.f.some(x=>x[1]==='area')){const m=M.find(x=>x.lab==='area');used.a=m;m.done=1}
 const free=sp.f.filter(([f])=>!used[f]);M.filter(m=>!m.done).forEach(m=>{const f=free.shift();if(f)used[f[0]]=m});
 it.dflt=[];const df=PF[k]?PF[k].def(t):{};
 sp.f.forEach(([f,kind])=>{const m=used[f];if(!m){if(df[f]!=null&&String(df[f])!==''&&num(df[f])>0){it.v[f]=String(df[f]);it.dflt.push(f)}else it.miss.push(f);return}let v=m.n;
  if(m.u==='cm')v/=100;else if(m.u==='mm')v/=1000;else if(!m.u){if(kind==='sec'&&v>=2)v/=100;else if(kind==='auto'&&v>=10)v/=100}
  it.v[f]=String(Math.round(v*1000)/1000).replace('.',',')});
 it.q=Math.max(1,Math.round(it.q));return it}

/* ---------- tela de voz ---------- */
const VZ_SR=window.SpeechRecognition||window.webkitSpeechRecognition;let vzRec=null,vzCtx=null,vzCtxT=null,vzItems=[];
const MICI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const micBtn=key=>VZ_SPEC[key]?`<button class="mic" data-mic="${key}" aria-label="Lançar por voz">${MICI}</button>`:'';
function vzLabel(it){const P=PF[it.k];if(!P)return it.k;const nm=P.name(it.t)+(it.desc?' '+it.desc:'');const F=P.F(it.t),sp=VZ_SPEC[it.k][it.t];
 return `<b>${esc(nm)}</b><small>${sp.f.map(([f,kind])=>{const fl=F.find(x=>x[0]===f)||[f,f];const u=kind==='area'?'m²':'m';
  return it.v[f]!=null?`${esc(fl[1])} ${esc(it.v[f])} ${u}${it.dflt.includes(f)?' (padrão)':''}`:`<span class="warn">${esc(fl[1])} ?</span>`}).join(' · ')}${it.q>1?' · '+it.q+'×':''}</small>`}
function vzShow(html){const sh=$('#voz');$('#vzBody').innerHTML=html;if(sh.hidden){sh.hidden=false;document.body.classList.add('noscroll');requestAnimationFrame(()=>sh.classList.add('on'))}}
function vzClose(){clearTimeout(vzTimer);vzOn=false;const r=vzRec;vzRec=null;try{r&&r.abort()}catch(e){}const sh=$('#voz');if(!sh||sh.hidden)return;sh.classList.remove('on');document.body.classList.remove('noscroll');setTimeout(()=>{sh.hidden=true},200)}
const VZ_EX={conc:'"laje cinco por quatro, dez centímetros e duas vigas de seis metros, quatorze por quarenta"',parede:'"parede doze por dois e oitenta, duas portas oitenta por dois e dez"',reb:'"parede oito por dois e setenta e parede cinco por dois e setenta"',amb:'"sala cinco por quatro, cozinha três por três e meio"',esc:'"vala vinte metros, quarenta por cinquenta e aterro trinta metros quadrados, vinte centímetros"',forro:'"sala cinco por quatro e quarto três por três"',azu:'"banheiro perímetro oito, altura dois e sessenta"',tela:'"laje dez por quatro"',lpre:'"laje vão quatro, largura três"',home:'"laje cinco por quatro dez centímetros, parede doze por dois e oitenta e piso da sala cinco por quatro"'};
const VZ_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const VZ_APP=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const VZ_KB='Toque no campo abaixo e depois no <b>microfone do teclado</b> para ditar. Fale do jeito do canteiro e toque em Entender.';
let vzTimer=null;
function vzStart(ctx){vzCtx=ctx;vzCtxT=ctx==='conc'?cTipo():ctx==='esc'?PF.esc.type():null;const ex=VZ_EX[ctx||'home'];clearTimeout(vzTimer);
 /* sem reconhecimento no navegador, ou iPhone com app instalado (onde ele não funciona): usa o ditado do teclado */
 if(!VZ_SR){vzEdit('',VZ_KB,ex);return}
 vzShow(`<div class="vzl"><div class="vzmic on">${MICI}</div><p class="vzst" id="vzSt">Ouvindo… fale as medidas e toque em Pronto</p><p class="vztx" id="vzTx"></p></div><textarea id="vzIn" class="vzin" rows="2" placeholder="ou toque aqui e use o microfone do teclado"></textarea><p class="hint">Exemplo: ${ex}</p><div class="acts"><button class="pri full" id="vzStop">Pronto</button><button class="full" data-vzx="1">Cancelar</button></div>`);
 vzBuf='';vzLive='';vzOn=true;vzListen();
 vzTimer=setTimeout(()=>{if(vzOn&&!vzText()&&!(($('#vzIn')||{}).value||'').trim()){vzOn=false;const r=vzRec;vzRec=null;try{r&&r.abort()}catch(e){}const st=$('#vzSt'),m=$('.vzmic');if(m)m.classList.remove('on');if(st)st.innerHTML='Não consegui ouvir pelo app neste celular. '+VZ_KB}},9000)}
let vzBuf='',vzLive='',vzOn=false;
const vzText=()=>(vzBuf+' '+vzLive).replace(/\s+/g,' ').trim();
/* ouve em trechos curtos e reinicia sozinho até tocar em Pronto: funciona igual no Android e no iPhone */
function vzListen(){if(!vzOn)return;let r;try{r=new VZ_SR();r.lang='pt-BR';r.interimResults=true;r.continuous=false;r.maxAlternatives=1}catch(e){vzOn=false;vzEdit(vzText(),VZ_KB);return}
 vzRec=r;
 r.onresult=e=>{if(vzRec!==r)return;let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){vzBuf+=' '+x[0].transcript;vzLive=''}else tmp+=x[0].transcript}if(tmp)vzLive=tmp;const el=$('#vzTx');if(el)el.textContent=vzText()};
 r.onerror=e=>{if(vzRec!==r)return;if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){vzOn=false;vzRec=null;vzEdit(vzText(),e.error==='audio-capture'?'O microfone não está disponível pelo app. '+VZ_KB:'O microfone não foi liberado para o app. '+VZ_KB)}
  else if(e.error==='network'){vzOn=false;vzRec=null;vzEdit(vzText(),'Sem internet o app não ouve. '+VZ_KB)}};
 r.onend=()=>{if(vzRec!==r)return;if(vzLive){vzBuf+=' '+vzLive;vzLive=''}if(vzOn)setTimeout(vzListen,120)};
 try{r.start()}catch(e){setTimeout(()=>{if(vzOn&&vzRec===r)vzListen()},400)}}
function vzStopNow(){clearTimeout(vzTimer);vzOn=false;const r=vzRec;vzRec=null;try{r&&r.abort()}catch(e){}const typed=(($('#vzIn')||{}).value||'').trim(),t=[vzText(),typed].filter(Boolean).join(' ');t?vzDone(t):vzEdit('','Não ouvi nada. '+VZ_KB)}
function vzEdit(t,msg,ex){clearTimeout(vzTimer);vzShow(`<p class="vzst">${msg}</p>${ex?`<p class="hint">Exemplo: ${ex}</p>`:''}<textarea id="vzIn" class="vzin" rows="3" placeholder="laje cinco por quatro, dez centímetros">${esc(t)}</textarea><div class="acts"><button class="pri full" id="vzGo">Entender</button><button data-vzx="1" class="full">Cancelar</button></div>`);setTimeout(()=>{const i=$('#vzIn');if(i)i.focus()},250)}
let vzHeard='',VZ_UNDO=[];
function vzDone(t){vzHeard=t;vzItems=vzParse(t,vzCtx,vzCtxT);const ok=vzItems.filter(i=>!i.miss.length);
 if(ok.length&&!S.v.vzConf){vzApply(ok);return}
 vzShow(`<p class="vzst">Entendi assim. Confira antes de lançar:</p><textarea id="vzIn" class="vzin" rows="2" aria-label="Frase reconhecida">${esc(t)}</textarea><button class="add" id="vzGo">Corrigi a frase: entender de novo</button>
 <div class="vzlst">${vzItems.length?vzItems.map((it,i)=>`<label class="vzit${it.miss.length?' bad':''}"><input type="checkbox" data-vzi="${i}" ${it.miss.length?'disabled':'checked'}><span>${vzLabel(it)}${it.miss.length?'<small class="warn">Faltou medida: corrija a frase ou lance digitando.</small>':''}</span><i>${VZ_PN[it.k]||''}</i></label>`).join(''):'<p class="empty">Não entendi qual peça é. Comece pelo nome: laje, viga, pilar, parede ou alvenaria, reboco, piso, sala, forro, vala… e depois as medidas.</p>'}</div>
 <div class="acts">${ok.length?`<button class="pri full" id="vzOk">✓ Lançar ${ok.length} ${ok.length>1?'itens':'item'}</button>`:''}<button id="vzAgain">${MICI}Falar de novo</button><button data-vzx="1">Cancelar</button></div>${vzConfBox()}`)}
const vzConfBox=()=>`<label class="ck vzcf"><input type="checkbox" id="vzConf" ${S.v.vzConf?'checked':''}> Conferir a lista antes de lançar</label>`;
function vzApply(list){const sel=list||$$('[data-vzi]').filter(c=>c.checked).map(c=>vzItems[+c.dataset.vzi]).filter(it=>it&&!it.miss.length);if(!sel.length)return;const C={};VZ_UNDO=[];
 sel.forEach(it=>{const P=PF[it.k],row={desc:it.desc,...P.def(it.t),...it.v,q:String(it.q),t:it.t};if(it.desc)row.desc=it.desc;S.rows[it.k].push(row);VZ_UNDO.push([it.k,row]);C[it.k]=(C[it.k]||0)+1});
 Object.keys(C).forEach(k=>{FLASH[k]=S.rows[k].length-1;renderList(k)});if(C.conc)renderSeg();save();calc();try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}
 const panes=[...new Set(Object.keys(C).map(k=>VZ_PANE[k]))],bad=vzItems.filter(i=>i.miss.length);
 vzShow(`<p class="vzst">✓ ${sel.length} ${sel.length>1?'itens lançados':'item lançado'}</p><p class="vzheard">“${esc(vzHeard)}”</p>
 <div class="vzlst">${sel.map(it=>`<div class="vzit vzr"><span>${vzLabel(it)}</span><i>${VZ_PN[it.k]||''}</i></div>`).join('')}</div>
 ${bad.length?`<p class="warn">Não entendi ${bad.length} ${bad.length>1?'trechos':'trecho'}: faltou medida. Use Desfazer e fale de novo, ou lance digitando.</p>`:''}
 ${panes.map(pn=>{const r=$('#r-'+pn);return r?`<div class="vzres"><h4>${esc((HALL.find(x=>x[0]===pn)||[pn,pn])[1].replace('­',''))}</h4><div class="rb">${r.innerHTML}</div><button class="vzgo" data-vzgo="${pn}"><span>Abrir o cálculo completo</span><b>›</b></button></div>`:''}).join('')}
 <div class="acts"><button class="pri full" data-vzx="1">Fechar</button><button id="vzAgain">${MICI}Falar mais</button><button id="vzUndo">Desfazer</button></div>${vzConfBox()}`)}
function vzUndo(){const K=new Set();VZ_UNDO.forEach(([k,row])=>{S.rows[k]=S.rows[k].filter(r=>r!==row);K.add(k)});VZ_UNDO=[];K.forEach(k=>renderList(k));if(K.has('conc'))renderSeg();save();calc();
 vzEdit(vzHeard,'Desfeito. Corrija a frase abaixo e toque em Entender, ou fale de novo.')}
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-vzx]');if(!b)return;const d=b.dataset;
 if(d.mic){vzStart(d.mic==='home'?null:(d.mic==='conc'||d.mic==='esc'?d.mic:VZ_CTX[location.hash.slice(1)]||d.mic))}
 else if(d.vzx)vzClose();
 else if(b.id==='vzStop')vzStopNow();
 else if(b.id==='vzGo'){const t=($('#vzIn')||{}).value||'';if(t.trim())vzDone(t.trim())}
 else if(b.id==='vzAgain')vzStart(vzCtx);
 else if(b.id==='vzOk')vzApply();
 else if(b.id==='vzUndo')vzUndo();
 else if(d.vzgo){vzClose();go(d.vzgo)}});
addEventListener('hashchange',vzClose);

document.addEventListener('change',e=>{if(e.target&&e.target.id==='vzConf'){S.v.vzConf=e.target.checked;save()}});

/* ================= TELAS ENXUTAS: resultado no topo, só o essencial, ajustes recolhidos ================= */
(function(){
 /* quantos cartões do começo ficam à mostra quando não há formulário de lançamento */
 const KEEP={betoneira:99,telhado:2,escada:1};
 const ADV={telhado:['tPm2','tPerda','tRec','tUtil','tModo','tArea','tCum'],escada:['esE','esP','esQ'],lpre:['lpTela']};
 const NAMES={vao:'Portas e janelas a descontar',hcon:'Conexões (opcional)'};
 $$('.pane').forEach(p=>{const k=p.id.slice(2);if(['inicio','calculadora','historico','tracos','materiais'].includes(k))return;
  const col=p.querySelector('.grid>div:first-child');if(!col)return;
  if(k==='blocos'){const l=p.querySelector('[data-s="bTipo"]');if(l){const c=document.createElement('div');c.className='card';c.innerHTML='<div class="fields"></div>';const lb=l.closest('label');lb.style.gridColumn='1/-1';lb.firstChild.textContent='Tipo de bloco';c.firstChild.append(lb);col.prepend(c)}}
  /* blocos secundários (vãos, conexões) num item recolhido próprio */
  Object.keys(NAMES).forEach(key=>{const pf=col.querySelector('#pf-'+key);if(!pf)return;const lst=col.querySelector('#pl-'+key);const lc=lst&&lst.closest('.card');
   const d=document.createElement('details');d.className='card sub';d.innerHTML=`<summary>${NAMES[key]}<span class="sbn" id="sbn-${key}"></span></summary>`;pf.before(d);
   const sec=d.previousElementSibling;if(sec&&sec.tagName==='H3'&&sec.classList.contains('sec'))sec.remove();
   d.append(pf);if(lc)d.append(lc)});
  /* cartões de ajuste: os que vêm depois do formulário, ou além dos primeiros quando não há formulário */
  const kids=[...col.children],firstPf=kids.findIndex(e=>/^pf-/.test(e.id));let keepN=KEEP[k]!=null?KEEP[k]:0,seen=0;const move=[];
  kids.forEach((e,i)=>{if(e.matches('details.sub'))return;if(/^pf-/.test(e.id)||e.querySelector('[id^="pl-"]')||e.matches('.tsel,h3.sec')||e.id==='concArt')return;
   const isCard=e.classList.contains('card'),isLoose=e.matches('p.hint,div.unit');
   if(!isCard&&!isLoose)return;
   if(firstPf>=0&&i<firstPf&&isCard&&k!=='forro')return; /* tipo de serviço/laje antes do formulário: fica */
   if(firstPf<0&&isCard&&seen++<keepN)return;
   move.push(e)});
  if(p.id==='p-concreto'){const u=p.querySelector('.body>.unit');if(u)move.unshift(u);const sg=p.querySelector('.body>.seg');if(sg)col.prepend(sg)}
  /* campos pouco usados dentro dos cartões que ficam à mostra */
  const adv=(ADV[k]||[]).map(f=>p.querySelector(`[data-s="${f}"]`)).filter(Boolean).map(el=>el.closest('label')).filter(Boolean);
  const hints=[...col.querySelectorAll('.card p.hint')].filter(h=>!move.some(m=>m.contains(h))&&!h.closest('details.sub'));
  const inner=[...col.querySelectorAll('.card details')].filter(d=>!move.some(m=>m.contains(d))&&!d.closest('details.sub')&&!d.closest('#pList'));
  inner.forEach(d=>{const f=d.querySelector('.fields');if(f){f.querySelectorAll('label').forEach(l=>adv.push(l))}d.remove()});
  if(adv.length||hints.length){const box=document.createElement('div');box.className='card flat';box.innerHTML='<div class="fields"></div>';adv.forEach(l=>{l.style.gridColumn='';box.firstChild.append(l)});hints.forEach(h=>box.append(h));move.unshift(box)}
  if(!move.length)return;
  const tit=move.map(e=>{const h=e.querySelector('h3');return h?h.firstChild.textContent.trim():''}).filter(Boolean);
  const lab=move.flatMap(e=>[...e.querySelectorAll('label')].map(l=>l.firstChild&&l.firstChild.textContent.trim().replace(/\s*\(.*\)/,'').toLowerCase())).filter(Boolean);
  const sum=(tit.length?tit:lab).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3).join(', ');
  const d=document.createElement('details');d.className='card aj';d.innerHTML=`<summary><span>Ajustes${sum?': '+esc(sum.charAt(0).toUpperCase()+sum.slice(1)):''}</span><b>Ajustar</b></summary><div class="ajb"></div>`;
  col.append(d);const box=d.querySelector('.ajb');move.forEach(e=>{if(e.classList.contains('card'))e.classList.add('flat');box.append(e)})});
 /* contagem nos itens recolhidos */
 const upd=()=>Object.keys(NAMES).forEach(k=>{const el=$('#sbn-'+k);if(el){const n=(S.rows[k]||[]).length;el.textContent=n?' · '+n:''}});
 document.addEventListener('click',()=>setTimeout(upd,0));upd();
})();

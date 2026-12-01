# Monta o app a partir dos arquivos de src/.
# Uso: python3 src/build.py  ->  gera index.html (site na Vercel) e src/out/claude.html (versão do Claude)
import json,base64,os,hashlib,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from novos_panes import NOVOS,MATERIAIS
D=os.path.dirname(os.path.abspath(__file__))
def rd(f):return open(os.path.join(D,f),encoding='utf-8').read()
P=json.loads(rd('panes.json'))
A=rd('base.js');F=rd('motor.js');I=rd('forms.js');init=rd('init.js')
iso=rd('iso.js');a1=rd('app1.js');a2=rd('app2.js');Dm=rd('mods.js')
js=A+iso+a1+Dm+rd('pf.js')+rd('novos.js')+rd('voz.js')+F+a2+rd('calc.js')+I+rd('enxuto.js')+init
logo=base64.b64encode(open(os.path.join(D,'logo.png'),'rb').read()).decode()
logosvg=rd('logo.svg').replace('<svg ','<svg class="hlogo" role="img" aria-label="Luparo Engenharia e Construção" ',1)
def res(k,extra=''):
    return f'''<aside class="res" id="res-{k}"><div class="rh"><span data-ic="ok"></span>Resultado</div><div class="rb"><div id="r-{k}"></div>
<div class="acts">{extra}<button class="ol" data-save="{k}"><span data-ic="save"></span>Salvar cálculo</button><button class="nv" data-share="{k}"><span data-ic="share"></span>Compartilhar</button></div><div class="savebox" id="sv-{k}"></div><div id="cb-{k}"></div></div></aside>'''
def head(t,p):
    return f'''<header class="mh"><div class="in"><button class="ib" data-back aria-label="Voltar"><span data-ic="back"></span></button><div><h2>{t}</h2><p>{p}</p></div><button class="ib" data-go="inicio" aria-label="Início"><span data-ic="home"></span></button></div>__CURVE__</header>'''
CURVE='<svg class="curve" viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30Q200 -6 400 22V46H0Z" fill="var(--bg)"/><path d="M0 30Q120 8 230 10" stroke="#f58a1f" stroke-width="4" fill="none"/></svg>'
TIT={'estribos':('Estribos','Quantidade, corte e peso da armadura'),'corte':('Corte de ferragem','Plano de corte nas barras de 12 m'),'blocos':('Alvenaria','Blocos por m², canaletas e argamassa'),'betoneira':('Betoneira','Betonadas pelo traço, em baldes de 18 L'),'tracos':('Traços','Padrão Luparo por saco e balde'),'pintura':('Pintura','Tinta, seladora, massa corrida e grafiato'),'piso':('Pisos cerâmicos','Caixas, argamassa, rejunte e nivelador'),'telhado':('Telhado','Telhas por m² e tamanhos padrão')}
EXTRA={'estribos':'<button class="pri full" data-send="estribos">Mandar para o corte</button>','blocos':'<button class="pri full" data-send="blocos">Argamassa na betoneira</button>','betoneira':'<button class="full" data-go="tracos">Ver traços</button>'}
AM={'estribos':'estribos','corte':'corte','blocos':'blocos','betoneira':'betoneira','pintura':'pintura','piso':'cer','telhado':'telhado'}
panes=[]
panes.append(f'''<section class="pane" id="p-inicio"><header class="hh2"><div class="in"><div class="hrow">{logosvg}<div><small id="hGreet">Olá</small><h1>O que vamos calcular?</h1></div></div>
<label class="hsearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="homeQ" placeholder="Buscar: tijolo, fio, manta, escada…" aria-label="Buscar cálculo" autocomplete="off"><button class="mic hm" data-mic="home" aria-label="Lançar por voz" type="button"><span data-ic="mic"></span></button></label><button class="inst" id="instBtn" hidden>Instalar no computador</button></div></header>
<div class="wrap"><div id="home"></div></div></section>''')
panes.append(f'''<section class="pane" id="p-concreto">{head('Concreto','Calcule o volume e os materiais necessários')}<div class="body">
<nav class="seg" id="seg" aria-label="Tipo de peça"></nav><div class="unit"></div>
<div class="grid"><div>
 <div class="artbox" id="concArt"></div>
 <div id="pf-conc"></div>
 <div class="card"><h3 class="hh">Peças lançadas<button class="sm" data-clear="conc">Limpar</button></h3><div id="pl-conc"></div></div>
 <div class="card"><div class="fields"><label>Perda de concreto (%)<input data-s="perdaC" value="10" inputmode="decimal"></label><label style="grid-column:span 2">Traço para os materiais<select data-s="concTraco" id="concTraco"></select></label></div></div>
</div>{res('concreto','<button class="pri full" data-send="concreto">Calcular betoneiras</button>')}</div></div></section>''')
for k in ['estribos','corte','blocos','betoneira','pintura','piso','telhado']:
    t,p=TIT[k]
    panes.append(f'''<section class="pane" id="p-{k}">{head(t,p)}<div class="body"><div class="grid"><div>{P[k]['left']}</div>{res(k,EXTRA.get(k,''))}</div></div></section>''')
t,p=TIT['tracos']
panes.append(f'''<section class="pane" id="p-tracos">{head(t,p)}<div class="body"><div class="grid">{P['tracos']['left']}</div></div></section>''')
panes.append(f'''<section class="pane" id="p-reboco">{head('Reboco','Chapisco, emboço e reboco: argamassa e materiais')}<div class="body"><div class="grid"><div>
 <div class="card"><h3>Serviço</h3><div class="fields">
  <label style="grid-column:1/-1">Tipo<select data-s="rbTipo" id="rbTipo"><option value="chapisco">Chapisco</option><option value="emboco">Emboço</option><option value="reboco" selected>Reboco / massa fina</option><option value="unica">Massa única (interna)</option><option value="externo">Reboco externo</option></select></label>
  <label>Espessura (cm)<input data-s="rbEsp" value="0,5" inputmode="decimal"></label>
  <label>Perda (%)<input data-s="rbPerda" value="15" inputmode="decimal"></label>
  <label style="grid-column:1/-1">Traço<select data-s="rbTraco" id="rbTraco"></select></label>
 </div><p class="hint">Espessuras usuais: chapisco 0,5 cm · emboço 2 cm · reboco fino 0,5 cm · massa única 2 cm · externo 2,5 cm. Trocar o tipo preenche a espessura e o traço.</p></div>
 <div id="pf-reb"></div>
 <div class="card"><h3 class="hh">Paredes lançadas<button class="sm" data-clear="reb">Limpar</button></h3><div id="pl-reb"></div></div>
</div>{res('reboco','<button class="pri full" data-send="reboco">Calcular betonadas</button>')}</div></div></section>''')
panes.append(f'''<section class="pane" id="p-calculadora"><div class="body cxbody"><div class="cxwrap"><div class="cxtop"><div class="cxsel"><button id="cxSelBtn" aria-haspopup="true" aria-expanded="false" aria-controls="cxPanel"><span><b id="cxSelTxt">Calculadora comum</b><small id="cxSelSub"></small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="cxpanel" id="cxPanel" hidden><div class="cxopts" id="cxModes"></div><div class="cxunit"><p class="cxoh">Unidade da seção e espessura</p><div class="unit"></div></div></div></div><div class="cxd"><svg class="cxwm" viewBox="0 0 120 80" aria-hidden="true"><path d="M8 56L52 18l44 38" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 36V14h10v30" fill="#fff"/><rect x="38" y="52" width="9" height="9" rx="2" fill="#fff"/><rect x="50" y="52" width="9" height="9" rx="2" fill="#fff"/><rect x="38" y="64" width="9" height="9" rx="2" fill="#fff"/><rect x="50" y="64" width="9" height="9" rx="2" fill="#fff"/></svg><div class="cxchips" id="cxChips" hidden></div><div class="cxe" id="cxE"></div><div class="cxv" id="cxV" aria-live="polite">0</div><button class="cxc" id="cxCopy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg><span>Copiar</span></button><button class="cxc cxl" id="cxClr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg><span>Limpar tudo</span></button><div class="cxfoot" id="cxFoot" hidden></div></div><div class="keys" id="keys"></div></div><div class="cxrec"><h3 class="sec">Contas recentes</h3><div class="cxh" id="cxH"></div></div></div></div></section>''')
for k,t,p,left,extra in NOVOS:
    panes.append(f'''<section class="pane" id="p-{k}">{head(t,p)}<div class="body"><div class="grid"><div>{left}</div>{res(k,extra)}</div></div></section>''')
k,t,p,left=MATERIAIS
panes.append(f'''<section class="pane" id="p-{k}">{head(t,p)}<div class="body">{left}</div></section>''')
panes.append(f'''<section class="pane" id="p-historico">{head('Histórico','Cálculos salvos da equipe')}<div class="body"><p class="status" id="histSt"></p><div class="tr-list" id="histList"></div></div></section>''')
html=f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover">
<title>Calculadora de Obra Luparo</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{rd('style.css')}
</style>
__FALLBACK__
</head><body>
{''.join(panes).replace('__CURVE__',CURVE)}
<div class="sbar" aria-hidden="true"></div>
<div class="sumbar" id="sumbar" hidden><span id="sbT"></span><button id="sbGo">Ver resultado</button></div>
<nav class="nav" aria-label="Navegação"><a href="#inicio"><span data-ic="home"></span>Início</a><a href="#historico"><span data-ic="hist"></span>Histórico</a><a href="#calculadora" class="fab" aria-label="Calculadora"><span data-ic="calc"></span><i>Calcular</i></a><a href="#tracos"><span data-ic="traco"></span>Traços</a><a href="#materiais"><span data-ic="list"></span>Materiais</a></nav>
<div class="sheet" id="voz" hidden><div class="shbg" data-vzx="1"></div><div class="shp" role="dialog" aria-modal="true" aria-label="Lançar por voz"><div class="shh"><span></span></div><div id="vzBody"></div></div></div>
<div class="sheet" id="sheet" hidden><div class="shbg" data-shx="1"></div><div class="shp" role="dialog" aria-modal="true" aria-label="Resultado"><div class="shh"><span></span></div><div id="shBody" class="rb"></div><div class="acts"><button class="nv" id="shShare"><span data-ic="share"></span>Compartilhar</button><button id="shFull">Ver tela completa</button><button class="full" data-shx="1">Fechar</button></div></div></div>
<script>
{js.replace("const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];","const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];")}
</script>
</body></html>'''
# icon fill
html=html.replace('__FALLBACK__','<script>'+rd('fallback.js')+'</script>')
html=html.replace("/* ---------- capa ---------- */","/* ---------- capa ---------- */\n$$('[data-art]').forEach(el=>el.innerHTML=art(el.dataset.art));$$('[data-ic]').forEach(el=>{el.outerHTML=IC[el.dataset.ic]||''});")
os.makedirs(os.path.join(D,'out'),exist_ok=True)
open(os.path.join(D,'out','claude.html'),'w',encoding='utf-8').write(html)

# ---------- versão online (Vercel + Supabase) ----------
s=html
def R(a,b):
    global s
    assert a in s,a[:60];s=s.replace(a,b,1)
R('<title>','<link rel="manifest" href="/manifest.webmanifest">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="icon" href="/icon-192.png">\n<meta name="theme-color" content="#0e2147">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Luparo Calc">\n<title>')
R('/* ---------- banco ---------- */',rd('sb.js')+'\n/* ---------- banco ---------- */')
R("try{DB=window.claude&&window.claude.use?await window.claude.use('db'):null}catch(e){DB=null}","DB=SB;")
R("'Sem permissão para salvar (peça acesso de Colaborador).'","'Código da equipe incorreto: nada foi salvo.'")
R("'Sem permissão para alterar o banco (peça acesso de Colaborador ao Marcos).'","'Código da equipe incorreto: nada foi salvo.'")
R("status(arr.length+' traço(s) no banco da Luparo · atualiza ao vivo')","status(arr.length+' traço(s) no banco da Luparo')")
R("status('O banco ainda não respondeu: mostrando a última versão disponível.',1)","status(SB.offline()?'Sem internet: usando a cópia de traços salva no aparelho.':'O banco ainda não respondeu: mostrando a cópia salva no aparelho.',1)")
R("status(arr.length+' traço(s) no banco da Luparo')","status(arr.length+' traço(s) no banco da Luparo'+(cache?' · cópia salva no aparelho':''))")
R("msg.textContent='Cálculo salvo no histórico.'","msg.textContent=SB.pendentes()?'Salvo no aparelho: vai para o histórico quando a internet voltar.':'Cálculo salvo no histórico.'")
R("</body></html>","<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))</script>\n</body></html>")
R2=os.path.join(D,'..')
open(os.path.join(R2,'index.html'),'w',encoding='utf-8').write(s)
open(os.path.join(R2,'sw.js'),'w',encoding='utf-8').write(rd('sw.js').replace('__V__',hashlib.sha1(s.encode()).hexdigest()[:10]))
print('ok',len(html),len(s))

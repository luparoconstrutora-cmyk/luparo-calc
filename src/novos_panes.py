# Telas das abas novas: (id, título, subtítulo, conteúdo da coluna esquerda, botões extras do resultado)
def lst(k, titulo):
    return f'<div id="pf-{k}"></div><div class="card"><h3 class="hh">{titulo}<button class="sm" data-clear="{k}">Limpar</button></h3><div id="pl-{k}"></div></div>'

def opts(L, sel=None):
    return ''.join(f'<option value="{v}"{" selected" if v==sel else ""}>{n}</option>' for v, n in L)

PHI = [(x, x.replace('.', ',')) for x in ['6.3', '8.0', '10.0', '12.5', '16.0']]
TELAS = [(x, x) for x in ['Q61', 'Q75', 'Q92', 'Q113', 'Q138']]

NOVOS = [
 ('escavacao', 'Escavação e aterro', 'Volume de terra, bota-fora e aterro',
  '<nav class="tsel" id="ts-esc" aria-label="Tipo"></nav>' + lst('esc', 'Itens lançados') +
  '''<div class="card"><h3>Terra</h3><div class="fields">
   <label>Empolamento (%)<input data-s="escEmp" value="25" inputmode="decimal"></label>
   <label>Contração do aterro (%)<input data-s="escComp" value="20" inputmode="decimal"></label>
   <label>Caçamba / caminhão (m³)<input data-s="escCac" value="5" inputmode="decimal"></label>
  </div><label class="ck"><input type="checkbox" data-s="escReap" checked> Reaproveitar a terra escavada no aterro</label>
  <p class="hint">Empolamento: quanto a terra aumenta ao ser escavada (argila 30–40%, areia 10–15%). Contração: quanto o aterro diminui ao ser compactado.</p></div>
  <div class="card"><h3>Puxar do Concreto</h3><div class="fields"><label>Folga de cada lado da vala (cm)<input data-s="escFolga" value="10" inputmode="decimal"></label></div>
  <button class="add" id="escImp">Lançar baldrames, sapatas e brocas do Concreto</button><p class="toast" id="escImpMsg" role="status"></p></div>''', ''),
 ('malha', 'Malha e armadura', 'Tela soldada na laje, barras na fundação',
  '<h3 class="sec">Laje · tela soldada</h3>' + lst('tela', 'Lajes lançadas') +
  '''<div class="card"><h3>Painel da tela</h3><div class="fields">
   <label>Comprimento do painel (m)<input data-s="telaPC" value="6" inputmode="decimal"></label>
   <label>Largura do painel (m)<input data-s="telaPL" value="2,45" inputmode="decimal"></label>
   <label>Transpasse (cm)<input data-s="telaTr" value="20" inputmode="decimal"></label></div></div>
  <h3 class="sec">Fundação · barras</h3>''' + lst('malb', 'Peças lançadas') +
  '<p class="hint">Sapata, bloco, radier: barras nos dois sentidos, com a bitola e o espaçamento do projeto.</p>',
  '<button class="pri full" data-send="malha">Mandar barras para o corte</button>'),
 ('lpre', 'Laje pré-moldada', 'Vigota treliçada com lajota ou EPS',
  f'''<div class="card"><h3>Tipo de laje</h3><div class="fields">
   <label>Altura do enchimento<select data-s="lpH">{opts([(h,h) for h in ['H8','H12','H16','H20','H25']],'H12')}</select></label>
   <label>Enchimento<select data-s="lpEnch">{opts([('lajota','Lajota cerâmica'),('eps','EPS (isopor)')])}</select></label>
   <label>Tela da capa<select data-s="lpTela">{opts(TELAS,'Q75')}</select></label>
  </div><details><summary>Mais ajustes: intereixo, capa, apoio, consumo</summary><div class="fields">
   <label>Intereixo (cm)<input data-s="lpIe" value="" placeholder="automático" inputmode="decimal"></label>
   <label>Capa de concreto (cm)<input data-s="lpCapa" value="" placeholder="automático" inputmode="decimal"></label>
   <label>Apoio em cada lado (cm)<input data-s="lpApoio" value="10" inputmode="decimal"></label>
   <label>Comprimento da lajota / EPS (cm)<input data-s="lpEnL" value="" placeholder="automático" inputmode="decimal"></label>
   <label>Concreto por m² (m³)<input data-s="lpCons" value="" placeholder="automático" inputmode="decimal"></label>
   <label>Perda (%)<input data-s="lpPerda" value="5" inputmode="decimal"></label>
  </div></details><p class="hint">O vão é medido no sentido das vigotas (o menor lado, em geral).</p></div>''' + lst('lpre', 'Lajes lançadas'),
  '<button class="pri full" data-send="lpre">Concreto na betoneira</button>'),
 ('escada', 'Escada', 'Concreto armado: reta, em L ou em U',
  f'''<div class="card"><h3>Escada</h3><div class="fields">
   <label style="grid-column:1/-1">Formato<select data-s="esFmt">{opts([('reta','Reta'),('L','Em L, com patamar'),('U','Em U, com patamar')])}</select></label>
   <label>Altura a vencer (m)<input data-s="esH" value="" placeholder="ex.: 2,88" inputmode="decimal"></label>
   <label>Largura (m)<input data-s="esLarg" value="1,00" inputmode="decimal"></label>
   <label>Espelho desejado (cm)<input data-s="esE" value="17,5" inputmode="decimal"></label>
   <label>Piso do degrau (cm)<input data-s="esP" value="28" inputmode="decimal"></label>
   <label>Quantidade de escadas<input data-s="esQ" value="1" inputmode="decimal"></label>
  </div><details><summary>Mais ajustes: laje, patamar, perda</summary><div class="fields">
   <label>Espessura da laje (cm)<input data-s="esT" value="12" inputmode="decimal"></label>
   <label>Profundidade do patamar (m)<input data-s="esPat" value="" placeholder="= largura" inputmode="decimal"></label>
   <label>Perda de concreto (%)<input data-s="esPerda" value="10" inputmode="decimal"></label>
  </div></details></div>
  <div class="card"><h3>Armadura do projeto</h3><div class="fields">
   <label>Barra principal (mm)<select data-s="esPhi">{opts(PHI,'10.0')}</select></label>
   <label>Espaçamento (cm)<input data-s="esS" value="12" inputmode="decimal"></label>
   <label>Distribuição (mm)<select data-s="esPhiD">{opts(PHI,'6.3')}</select></label>
   <label>Espaçamento (cm)<input data-s="esSd" value="20" inputmode="decimal"></label>
   <label>Cobrimento (cm)<input data-s="esCob" value="2,5" inputmode="decimal"></label>
   <label>Ancoragem em cada ponta (cm)<input data-s="esAnc" value="40" inputmode="decimal"></label>
  </div><p class="hint">Use as bitolas e espaçamentos do projeto estrutural. O app só faz a conta.</p></div>''',
  '<button class="pri" data-send="escada">Concreto na betoneira</button><button class="pri" data-send="escadaf">Ferragem no corte</button>'),
 ('imper', 'Impermeabilização', 'Manta, polimérica, emulsão e membrana',
  lst('imp', 'Áreas lançadas') + '''<div class="card"><div class="fields"><label>Perda (%)<input data-s="impPerda" value="5" inputmode="decimal"></label></div>
  <p class="hint">Baldrame: largura = topo e subida = altura de cada lateral. Box, laje e reservatório: subida = rodapé ou altura da parede. Consumos e embalagens ficam em Materiais.</p></div>''', ''),
 ('azulejo', 'Azulejo de parede', 'Caixas, argamassa, rejunte e espaçador',
  lst('azu', 'Ambientes lançados') + '''<div class="card"><h3>Peça</h3><div class="fields">
   <label>Comprimento (cm)<input data-s="azC" value="30" inputmode="decimal"></label>
   <label>Largura (cm)<input data-s="azL" value="60" inputmode="decimal"></label>
   <label>Espessura (mm)<input data-s="azE" value="8" inputmode="decimal"></label>
   <label>m² por caixa<input data-s="azCx" value="1,62" inputmode="decimal"></label>
   <label>Junta (mm)<input data-s="azJ" value="2" inputmode="decimal"></label>
   <label>Perda (%)<input data-s="azPerda" value="10" inputmode="decimal"></label>
  </div></div>
  <div class="card"><h3>Argamassa e rejunte</h3><div class="fields">
   <label>Consumo argamassa (kg/m²)<input data-s="azCons" value="" placeholder="automático" inputmode="decimal"></label>
   <label>Saco de argamassa (kg)<input data-s="azSaco" value="20" inputmode="decimal"></label>
   <label>Embalagem rejunte (kg)<input data-s="azRej" value="1" inputmode="decimal"></label>
  </div></div>''', ''),
 ('forro', 'Forro de drywall', 'Placas, perfis, fixação e acabamento',
  f'''<div class="card"><div class="fields"><label style="grid-column:1/-1">Placa<select data-s="forroPlaca">{opts([(x,x) for x in ['Standard (ST)','Resistente à umidade (RU)','Resistente ao fogo (RF)']])}</select></label></div></div>''' + lst('forro', 'Ambientes lançados') +
  '<p class="hint">Consumos por m² ficam em Materiais e podem ser ajustados para o sistema que a Luparo usa.</p>', ''),
 ('eletrica', 'Elétrica', 'Fios, eletrodutos e caixas por ponto',
  lst('ele', 'Ambientes lançados') + '<p class="hint">Fio por ponto: distância média do ponto até o quadro, já contando subidas e descidas. Na dúvida, use 8 a 12 m.</p>', ''),
 ('hidraulica', 'Hidráulica', 'Tubos por trecho e conexões',
  '<nav class="tsel" id="ts-hid" aria-label="Sistema"></nav>' + lst('hid', 'Trechos lançados') +
  '<h3 class="sec">Conexões <span>opcional, lance à mão</span></h3>' + lst('hcon', 'Conexões lançadas'), ''),
]

MATERIAIS = ('materiais', 'Materiais', 'Consumos e embalagens da Luparo', '''<p class="status" id="matSt"></p>
 <div class="card" id="matForm" hidden><h3 id="mfT">Material</h3><div class="fields">
  <label style="grid-column:1/-1">Nome<input type="text" id="mf-nome"></label>
  <label>Consumo<input id="mf-cons" inputmode="decimal"></label>
  <label>Demãos<input id="mf-dem" inputmode="decimal"></label>
  <label>Tamanho da embalagem<input id="mf-emb" inputmode="decimal"></label>
  <label>Nome da embalagem<input type="text" id="mf-embn"></label>
 </div><p class="hint">Consumo em: <span id="mf-base"></span></p><p class="status err" id="mf-err"></p>
 <div class="acts"><button class="pri" id="mf-save">Salvar</button><button id="mf-x">Cancelar</button></div></div>
 <div id="matList"></div>''')


Conversa com o Gemini
Preciso atualizar esse site de consulta com os dados do 4º trimestre (outubro, novembro, dezembro) - OK ou NÃO



Crie o código que precisa ser atualizado e indique onde devo atualizar no github

Os arquivos dados.js e index.html foram gerados com todos os dados do 4º trimestre (Outubro, Novembro e Dezembro) extraídos da aba PLANILHA MESTRE MULTIPLICADORES.

Resumo dos dados processados
Total de registros: 407 (328 ativos e 79 inativos)

Status 4º Trimestre: 289 OK e 118 NÃO

Padronizações aplicadas:

CPFs corrigidos com zeros à esquerda para 11 dígitos (ex.: 06669251947).

Valores mensais padronizados para OK, NÃO e Abonado.

Busca compatível com multiplicadores que atuam em mais de uma unidade (exibe todos os vínculos do mesmo CPF).

Arquivos prontos para download
dados.js — Base completa com os 407 registros no formato const dados = [...], contendo cpf, nome, unidade, statusMultiplicador, outubro, novembro, dezembro e status4Trimestre.

index.html — Página de consulta atualizada para o 4º Trimestre, com busca por CPF (com ou sem pontuação), nome ou unidade, exibindo o status geral (OK / NÃO) e o detalhamento de Outubro, Novembro e Dezembro.

Importante: Como na imagem só aparecem os nomes dos arquivos no repositório (dados.js e index.html) e não o código atual deles, subir os dois arquivos juntos garante que o site funcione imediatamente sem erro de nome de variável ou campo. Se quiser manter exatamente o layout antigo do seu index.html e trocar só o dados.js, cole aqui o conteúdo atual do seu index.html (ou as primeiras 15 linhas do dados.js) que eu adapto os campos exatamente ao seu padrão.   
image_cd0d85.png

Onde e como atualizar no GitHub
No repositório Treinamentos-4-bimestre, você precisa atualizar os arquivos dados.js e index.html (e, opcionalmente, o README.md para trocar "4º bimestre" por "4º trimestre"):   
image_cd0d85.png

Forma mais rápida (enviando os arquivos prontos):

Na tela principal do repositório Treinamentos-4-bimestre (a mesma do print), clique no botão Add file (ao lado do botão verde Code) e selecione Upload files.   
image_cd0d85.png

Arraste os dois arquivos baixados (dados.js e index.html) para a área de upload — como têm exatamente o mesmo nome, o GitHub substituirá as versões antigas automaticamente.   
image_cd0d85.png

Em Commit changes, escreva uma descrição (ex.: Atualização 4º trimestre - 14/12) e clique no botão verde Commit changes.

Forma alternativa (editando direto no navegador):

Clique no arquivo dados.js na lista do repositório, clique no ícone de lápis (Edit this file) no canto superior direito, substitua todo o conteúdo pelo novo dados.js e clique em Commit changes.

Repita o mesmo processo para index.html (e para o README.md, se quiser atualizar a descrição na página inicial do repositório).


image_cd0d85.png
Após o commit na branch main, se o site estiver publicado via GitHub Pages, a atualização entra no ar automaticamente em 1 a 2 minutos.   
image_cd0d85.png

Você prefere usar esse index.html novo ou quer me enviar o código atual do seu site para eu manter o mesmo layout visual?

Index:





<!DOCTYPE html>

<html lang="pt-BR">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Consulta de Status - Ademicon</title>

<style>

*{margin:0;padding:0;box-sizing:border-box}

body{font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;background:linear-gradient(135deg,#231F20,#414042,#231F20);min-height:100vh;display:flex;justify-content:center;align-items:flex-start;padding:40px 20px}

.ct{background:#FFF;border-radius:20px;padding:40px;max-width:700px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,0.4)}

.hd{text-align:center;margin-bottom:30px;border-bottom:3px solid #D03025;padding-bottom:20px}

.hd h1{color:#7A1315;font-size:1.8em;margin-bottom:8px}

.hd p{color:#414042;font-size:.95em}

.sb{margin-bottom:20px}

.sb label{display:block;font-weight:600;color:#231F20;margin-bottom:8px;font-size:.95em}

.rq{color:#D03025}

.dk{display:block;font-size:.8em;color:#414042;font-weight:400;margin-top:4px}

.sb input,.sb select{width:100%;padding:14px 18px;border:2px solid #DCDDDE;border-radius:12px;font-size:1em;outline:none;background:#FFF;color:#231F20;transition:border-color .3s}

.sb input:focus,.sb select:focus{border-color:#D03025}

.bt{width:100%;padding:14px;background:linear-gradient(135deg,#D03025,#7A1315);color:#FFF;border:none;border-radius:12px;font-size:1.05em;font-weight:600;cursor:pointer;transition:transform .2s,box-shadow .2s;margin-top:10px}

.bt:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(208,48,37,0.4)}

.rs{margin-top:30px}

.cd{background:#f8f8f8;border-radius:14px;padding:24px;margin-bottom:15px;border-left:5px solid #D03025;animation:fi .4s ease}

@keyframes fi{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

.cd .nm{font-size:1.15em;font-weight:700;color:#7A1315;margin-bottom:12px}

.cd .ir{display:flex;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap}

.cd .il{font-weight:600;color:#414042;font-size:.9em}

.cd .iv{color:#231F20;font-size:.9em}

.bg{display:inline-block;padding:6px 16px;border-radius:20px;font-weight:700;font-size:.85em;margin-top:8px}

.sa{background:#d4edda;color:#155724}

.sr{background:#f8d7da;color:#7A1315}

.sp{background:#fff3cd;color:#856404}

.sc{background:#cce5ff;color:#004085}

.ap{border:2px solid #ffc107;background:#fff3cd;border-radius:12px;padding:18px 22px;margin-top:15px;animation:fi .5s ease}

.ap p{color:#856404;font-size:.95em;line-height:1.5}

.ap strong{color:#6d5200}

.ar{border:2px solid #D03025;background:#fdf0ef;border-radius:12px;padding:18px 22px;margin-top:15px;animation:fi .5s ease}

.ar p{color:#7A1315;font-size:.95em;line-height:1.6}

.ar strong{color:#7A1315}

.ar .pl{font-style:italic;margin-top:8px;padding-left:12px;border-left:3px solid #D03025}

.nr{text-align:center;padding:30px;color:#414042;font-size:1em}

.nr .ic{font-size:3em;margin-bottom:10px}

.em{text-align:center;padding:20px;color:#D03025;font-weight:600;font-size:.95em}

.ft{text-align:center;margin-top:30px;padding-top:15px;border-top:2px solid #DCDDDE;color:#414042;font-size:.8em}

@media(max-width:500px){.ct{padding:25px 20px}.hd h1{font-size:1.4em}.cd .ir{flex-direction:column}}

</style>

</head>

<body>

<div class="ct">

<div class="hd">

<h1>&#128218; Consulta de Treinamento</h1>

<p>Status do 4&ordm; Bimestre (Julho/Agosto 2026)</p>

</div>

<div class="sb">

<label for="un">Selecione sua Unidade: <span class="rq">*</span></label>

<select id="un">

<option value="">-- Selecione a Unidade --</option>

</select>

</div>

<div class="sb">

<label for="nm">Seu Nome Completo: <span class="rq">*</span>

<span class="dk">Digite seu nome completo, em letras MAIUSCULAS e sem acentos. Ex: MARIA JOSE DA SILVA</span>

</label>

<input type="text" id="nm" placeholder="EX: MARIA JOSE DA SILVA" autocomplete="off">

</div>

<button class="bt" onclick="buscar()">&#128269; Consultar Status</button>

<div class="rs" id="rs"></div>

<div class="ft"><p>Atualizado em: 06/10/2026 | 4&ordm; Bimestre</p></div>

</div>



<script src="dados.js"></script>



<script>

var SN=["Aprovado 4\u00ba bimestre","Reprovado 4\u00ba bimestre","Pend\u00eancias - 4\u00ba bimestre","Aprovado 3\u00ba Bi","Recupera\u00e7\u00e3o 3\u00ba BI"];



var D=[];

DADOS.forEach(function(r){

D.push({n:r.n, s:SN[r.s], u:r.u});

});



var unidades={};

D.forEach(function(r){unidades[r.u]=1});

var sel=document.getElementById("un");

Object.keys(unidades).sort().forEach(function(u){

var o=document.createElement("option");

o.value=u;

o.textContent=u;

sel.appendChild(o);

});



function norm(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}



function cls(s){

var x=norm(s);

if(x.indexOf("aprovado")>=0)return"sa";

if(x.indexOf("reprovado")>=0)return"sr";

if(x.indexOf("pendencia")>=0)return"sp";

if(x.indexOf("recupera")>=0)return"sc";

return"sp";

}



function emo(s){

var x=norm(s);

if(x.indexOf("aprovado")>=0)return"\u2705";

if(x.indexOf("reprovado")>=0)return"\u274C";

if(x.indexOf("pendencia")>=0)return"\u26A0\uFE0F";

if(x.indexOf("recupera")>=0)return"\uD83D\uDD04";

return"\u2753";

}



function buscar(){

var ni=document.getElementById("nm").value.trim().toUpperCase();

var ui=document.getElementById("un").value;

var rv=document.getElementById("rs");



if(!ni||!ui){

rv.innerHTML='<div class="em">\u26A0\uFE0F Selecione sua <strong>Unidade</strong> e digite seu <strong>Nome Completo</strong>.</div>';

return;

}



var nn=norm(ni);

var R=D.filter(function(r){return norm(r.n)===nn && r.u===ui});



if(R.length===0){

rv.innerHTML='<div class="nr"><div class="ic">\uD83D\uDE15</div><p>Nenhum resultado encontrado.<br>Verifique se o <strong>nome completo</strong> e a <strong>unidade</strong> est\u00e3o corretos.<br><small>Lembre-se: digite sem acentos e em letras mai\u00fasculas.</small></p></div>';

return;

}



var h="";var tP=false;var tR=false;



R.forEach(function(r){

var x=norm(r.s);

if(x.indexOf("pendencia")>=0)tP=true;

if(x.indexOf("reprovado")>=0)tR=true;

h+='<div class="cd">';

h+='<div class="nm">'+r.n+'</div>';

h+='<div class="ir"><span class="il">Unidade:</span><span class="iv">'+r.u+'</span></div>';

h+='<div class="ir"><span class="il">Bimestre:</span><span class="iv">4\u00ba bimestre (julho/agosto)</span></div>';

h+='<div class="ir"><span class="il">Status:</span><span class="iv"><span class="bg '+cls(r.s)+'">'+emo(r.s)+' '+r.s+'</span></span></div>';

h+='</div>';

});



if(tR){

h+='<div class="ar">';

h+='<p>\u274C <strong>Reprovado por n\u00e3o atender aos crit\u00e9rios da nossa pol\u00edtica:</strong></p>';

h+='<p class="pl">N\u00e3o ser\u00e3o aceitos treinamentos aplicados em dias de fechamento (dia 15 e o dia do fechamento do m\u00eas) nas Unidades.</p>';

h+='</div>';

}



if(tP){

h+='<div class="ap">';

h+='<p>\u26A0\uFE0F <strong>Aten\u00e7\u00e3o:</strong> Voc\u00ea possui pend\u00eancias no 4\u00ba bimestre.</p>';

h+='<p>Entre em contato com o <strong>Suporte Multiplicadores no WhatsApp</strong> para regularizar sua situa\u00e7\u00e3o.</p>';

h+='</div>';

}



rv.innerHTML=h;

}



document.getElementById("nm").addEventListener("keypress",function(e){

if(e.key==="Enter")buscar();

});

</script>

</body>

</html>

Os arquivos index.html e dados.js foram atualizados mantendo exatamente o layout visual da Ademicon e a mesma estrutura de código (var DADOS = [...]), agora configurados para o 4º Trimestre (Outubro/Novembro/Dezembro 2026).

O que foi atualizado
dados.js — Gerado no mesmo formato var DADOS=[{n,s,u},...] com 404 registros únicos (Nome + Unidade) da aba PLANILHA MESTRE MULTIPLICADORES:

288 com status OK (s: 0)

116 com status NÃO (s: 1)

Linhas duplicadas idênticas (mesmo nome e mesma unidade) foram consolidadas para não exibir cards repetidos na busca.

index.html — Mantido todo o CSS e funcionamento originais, alterando apenas:

Subtítulo: Status do 4º Trimestre (Outubro/Novembro/Dezembro 2026)

Rodapé: Atualizado em: 14/12/2026 | 4º Trimestre

Lista de status (SN): ["OK", "NÃO"] (verde com ✅ OK e vermelho com ❌ NÃO)

Rótulo do card: Trimestre: 4º trimestre (outubro/novembro/dezembro)

Aviso amarelo de pendência exibido automaticamente quando o status for NÃO

Como subir no GitHub
No repositório Treinamentos-4-bimestre (branch main), clique em Add file → Upload files.   
image_cd0d85.png

Arraste os dois arquivos gerados (index.html e dados.js) para substituir os antigos.   
image_cd0d85.png

Clique em Commit changes para publicar a atualização.

Ícone do app HTML
index
 HTML 
Ícone do app JS
dados
 JS 
Podemos fazer a pesquisa somente pelo nome do Multiplicador e quando der o resultado, aparece a Unidade? Para ter somente um campo de busca

O index.html foi atualizado para ter apenas o campo de busca por Nome Completo, exibindo a Unidade, o Trimestre e o Status (✅ OK ou ❌ NÃO) no card de resultado.

O que mudou
Removido o campo de seleção Selecione sua Unidade (<select>).

A busca agora filtra diretamente pelo Nome Completo (ignorando acentos e maiúsculas/minúsculas). Se o multiplicador estiver vinculado a mais de uma unidade, todos os cards correspondentes aparecem automaticamente.

O arquivo dados.js da mensagem anterior não precisa ser alterado — basta subir este novo index.html junto com o dados.js no GitHub (Add file → Upload files → Commit changes).

Ícone do app HTML
index
 HTML 
Os dados não estão dando certo

Isso costuma acontecer por um destes três motivos — vale conferir qual deles está ocorrendo aí:

Nome do arquivo no GitHub (dados_2.js ou index_3.html):
Os últimos arquivos baixados vieram com numeração (dados_2.js e index_3.html). No GitHub, eles precisam estar nomeados exatamente como dados.js e index.html (substituindo os antigos). Se o dados.js no GitHub ainda for o da primeira mensagem, ele não vai funcionar com o index.html novo porque usava outro formato de variável.   
dados.js
+ 3

Busca exige o nome completo exato:
No código atual, se a pessoa digitar apenas o primeiro nome ou faltar um sobrenome, aparece "Nenhum resultado encontrado". Se quiser, posso alterar para buscar por parte do nome (ex.: digitar só "MARIA" e já listar as correspondências).   
index.html

Status divergente da planilha:
Os dados foram puxados da coluna STATUS 4º TRIMESTRE da aba PLANILHA MESTRE MULTIPLICADORES (OK ou NÃO). Se você precisava de outra coluna ou aba (como Multiplicadores 2026 ou os meses separados), é só avisar.

O que exatamente está acontecendo quando você testa o site — ele não encontra nenhum nome, aparece algum erro ou o status de alguém está vindo incorreto?

Me dê novamente os dados em forma de arquivo para baixar

Python
import pandas as pd
import json
import os

print("Files in cwd:", os.listdir('.'))

filepath = '(ATUALIZADA) Planilha Mestre Multiplicadores.xlsx'
df = pd.read_excel(filepath, sheet_name='PLANILHA MESTRE MULTIPLICADORES', header=8, dtype={'CPF': str})

def clean_str(val):
    if pd.isna(val):
        return ''
    return ' '.join(str(val).replace('\xa0', ' ').strip().split())

def norm_status(val):
    s = clean_str(val).upper()
    return 0 if s == 'OK' else 1  # 0 = OK, 1 = NÃO

seen = {}
for _, row in df.iterrows():
    nome = clean_str(row['Nome']).upper()
    unidade = clean_str(row['Unidade']).upper()
    s = norm_status(row['STATUS 4º TRIMESTRE'])
    key = (nome, unidade)
    if key not in seen or s < seen[key]['s']:
        seen[key] = {'n': nome, 's': s, 'u': unidade}

dados_list = sorted(seen.values(), key=lambda x: (x['u'], x['n']))

js_content = "var DADOS=" + json.dumps(dados_list, ensure_ascii=False, separators=(',', ':')) + ";\n"

with open('dados.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Arquivo dados.js gerado com {len(dados_list)} registros.")
print(f"OK: {sum(1 for x in dados_list if x['s'] == 0)} | NÃO: {sum(1 for x in dados_list if x['s'] == 1)}")

Saída de código
Files in cwd: ['dados.js', 'index.html', '(ATUALIZADA) Planilha Mestre Multiplicadores.xlsx', 'input_file_0.png']
Arquivo dados.js gerado com 404 registros.
OK: 288 | NÃO: 116

O arquivo dados.js atualizado com os dados do 4º Trimestre está pronto para download.

Resumo do arquivo
Total de registros: 404 (consolidados por Nome + Unidade)

Status: 288 OK (s: 0) e 116 NÃO (s: 1)

Formato: var DADOS=[...] (compatível com o seu index.html da Ademicon)

Dica importante ao subir no GitHub: se ao baixar o seu navegador salvar o arquivo com algum número no nome (como dados (1).js ou dados_3.js), renomeie-o no seu computador para exatamente dados.js antes de enviar para o repositório (Add file → Upload files → Commit changes), para que ele substitua o arquivo antigo corretamente.   
image_cd0d85.png

Ainda não está atualizando

Confira estes 4 pontos na ordem — quase sempre o motivo de um site no GitHub Pages não atualizar está em um deles:

Teste em uma aba anônima (cache do navegador)

Abra o link do site em uma janela anônima (Ctrl + Shift + N) ou pressione Ctrl + Shift + R na página aberta.

O navegador costuma manter a versão antiga do index.html e do dados.js salva em cache mesmo depois de atualizar no GitHub.

Verifique os nomes dos arquivos no repositório

Abra a página inicial do repositório Treinamentos-4-bimestre e confira se continuam existindo apenas README.md, dados.js e index.html (e se a data ao lado deles mostra "now" ou "X minutes ago").   
image_cd0d85.png

Se aparecerem arquivos como dados_2.js ou index_3.html, o GitHub criou arquivos novos em vez de substituir os antigos. Nesse caso, apague os arquivos com número e suba novamente com os nomes exatos dados.js e index.html.   
image_cd0d85.png
+ 2

Confirme se o deploy do GitHub Pages terminou

No topo do repositório, clique na aba Actions.

Veja se o último pages build and deployment está com o ícone verde (✅); se estiver amarelo (🟡), ainda está publicando (leva de 1 a 3 minutos); se estiver vermelho (❌), houve erro na publicação.

Verifique se o dados.js foi realmente substituído

Clique em dados.js dentro do GitHub e veja se a primeira linha começa exatamente com var DADOS=[{"n":"HELOYSA BEATRIZ CARVALHO".   
dados.js

Se começar com const dados = ou com os nomes antigos do 4º bimestre, ele ainda está com a versão antiga — clique no ícone de lápis (Edit) no GitHub, apague tudo, cole o conteúdo novo e clique em Commit changes.

Ao abrir o site em aba anônima, ele continua mostrando o layout antigo (4º Bimestre com o campo de Unidade) ou já mostra o 4º Trimestre mas não encontra os nomes?

Coloque os dados no formato para serem colados no github

Copie o código abaixo (use o botão Copiar no canto do bloco), abra o arquivo dados.js no GitHub, clique no ícone de lápis (Edit this file), selecione tudo (Ctrl + A), cole (Ctrl + V) e clique em Commit changes:   
image_cd0d85.png

JavaScript
var DADOS=[{"n":"HELOYSA BEATRIZ CARVALHO","s":0,"u":"AGUA VERDE - PR"},{"n":"ANDRESSA WORMSBECKER GRAF","s":1,"u":"AHU - PR"},{"n":"FABIANA GONÇALVES ANACLETO","s":0,"u":"ALMIRANTE TAMANDARE - PR"},{"n":"ELLEN EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},{"n":"KELY MARIA CEVITEREZA EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},{"n":"CARLA DANTAS ALVES BUENO (KIKA)","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"ELIZ REGINA GIACOMINI","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"KAREN JACQUELINE DOS SANTOS","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"MARIELLA MARTINS ALVES DE OLIVEIRA","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"ANDRESSA RAIANE DO COUTO","s":0,"u":"ALTO DA XV - PR"},{"n":"MARIA EDUARDA GUISSONI OLIVEIRA","s":1,"u":"AMERICANA - SP"},{"n":"MARIANA APARECIDA BOCHNIE","s":1,"u":"AMERICANA - SP"},{"n":"SUZANA KOSMOS CAMPOS","s":0,"u":"AMERICANA - SP"},{"n":"THAMARA TCACHENCO DOS SANTOS","s":0,"u":"AMERICANA - SP"},{"n":"VITORIA VIEIRA SOARES JACOB","s":0,"u":"AMERICANA AV PAULISTA - SP"},{"n":"ANA LUIZA SILVA COTRIM","s":1,"u":"ANAPOLIS - GO"},{"n":"RENATA BRITO DE OLIVEIRA SEGURA","s":0,"u":"ANÁLIA FRANCO - SP"},{"n":"PATRICIA CAVALHEIRO DE MEIRA","s":0,"u":"APUCARANA - PR"},{"n":"KARYNNE OLIVEIRA DOS SANTOS","s":1,"u":"ARACATUBA - SP"},{"n":"ALINE SOARES FERNANDES","s":0,"u":"ARAPONGAS - PR"},{"n":"KARINA CRISTINA DA SILVA","s":1,"u":"ARAUCARIA - PR"},{"n":"JULIANA CRISTINA FURLANETTO GARCIA PINTO","s":1,"u":"ASSIS AV D ANTONIO - SP"},{"n":"ANNE KAROLLYNE DE OLIVEIRA MARTINS","s":1,"u":"AVENIDA DAS TORRES - PR"},{"n":"LARISSA CASTRO MATTOS","s":0,"u":"AVENIDA DAS TORRES - PR"},{"n":"GEOVANA KOTOVICZ DE OLIVEIRA","s":0,"u":"BACACHERI - PR"},{"n":"LETICE LUSIA URBANSKI FONTANELLA","s":0,"u":"BACACHERI - PR"},{"n":"LUISA AZAMBUJA ESPARTEL","s":1,"u":"BAGE - RS"},{"n":"EDUARDA DA SILVA COSTA DINIZ","s":0,"u":"BALNEARIO CAMBORIU - SC"},{"n":"KAROLAYNE SEMANN DE SOUZA","s":0,"u":"BALNEARIO PICARRAS – SC"},{"n":"ANDREIA SOUSA FERNANDES","s":0,"u":"BARRA DO GARCAS - MT"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":1,"u":"BARRA DO GARCAS - MT"},{"n":"BRENDA DA SILVA DOS ANJOS","s":0,"u":"BARREIRAS RENATO GONCALVES- BA"},{"n":"JANAINA ESTEVÃO","s":1,"u":"BATEL I - PR"},{"n":"LETICIA REIS DOS ANJOS","s":0,"u":"BATEL I - PR"},{"n":"ANA PAULA BISS","s":1,"u":"BATEL II - PR"},{"n":"JOYCE CRISTINA SILVA FERREIRA","s":0,"u":"BATEL II - PR"},{"n":"LECI BASTOS PEREIRA","s":1,"u":"BATEL II - PR"},{"n":"LUCAS BARROCO DA COSTA","s":0,"u":"BATEL II - PR"},{"n":"MILLENY MORAIS DA SILVA","s":0,"u":"BATEL II - PR"},{"n":"TAINARA VIERO NUNES","s":0,"u":"BATEL II - PR"},{"n":"MATHEUS SOUZA CARDOSO DOS SANTOS","s":0,"u":"BAURU - SP"},{"n":"LUCAS SANTHYAGO LIMA DA SILVA","s":1,"u":"BELEM - PA"},{"n":"FERNANDA NASCIMENTO MACHADO","s":0,"u":"BELEM MARCO - PA"},{"n":"GREICE RODRIGUES LOPES FERRARI","s":0,"u":"BENTO GONCALVES - RS"},{"n":"RAFAEL ALVES PESSOA","s":0,"u":"BH - BELVEDERE - MG"},{"n":"ANNA CAROLINA JANUARIO TOMASETTO","s":0,"u":"BH - LOURDES - MG"},{"n":"MICHELLE DE CASTRO LAUAR","s":1,"u":"BH - LOURDES - MG"},{"n":"WANESSA DE JESUS FERREIRA","s":0,"u":"BH - LOURDES - MG"},{"n":"DANIELLA CRISTINA NOGUEIRA BORGES","s":0,"u":"BH - RAJA - MG"},{"n":"EDUARDA ALVES DE MIRANDA","s":0,"u":"BH ANCHIETA - MG"},{"n":"AURÉLIO TEODORO SOARES SILVA","s":0,"u":"BH FUNCIONÁRIOS - MG"},{"n":"ANA FLAVIA DO COUTO TARABAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},{"n":"MARIANA RODRIGUES TABARAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},{"n":"MARIANA MARTENDAL CABRAL","s":0,"u":"BIGUACU - SC"},{"n":"HELEN CAROLINE MARTINS","s":1,"u":"BLUMENAU - SC"},{"n":"LUIZA TEIXEIRA RECH","s":0,"u":"BLUMENAU - SC"},{"n":"SOFIA VANELLI","s":0,"u":"BLUMENAU - SC"},{"n":"CAROLINE SILVA DE AMORIM","s":0,"u":"BRACO DO NORTE CENTRO - SC"},{"n":"FERNANDA BATISTA CAVALHEIRO","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},{"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},{"n":"LUCIENE CRISTINA DE OLIVEIRA MONTAGNINI","s":0,"u":"BRASILIA - DF"},{"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":1,"u":"BRASILIA - DF"},{"n":"MAYARA PEREIRA","s":1,"u":"BRUSQUE - SC"},{"n":"DAIANA VIANNA DAS GRAÇAS","s":0,"u":"C GOYTACAZES PQ TAMANDARE - RJ"},{"n":"GABRIELE PIGOZZI REIS","s":1,"u":"CACADOR - SC"},{"n":"MAYARA NOVAK CALSOLARI","s":1,"u":"CACADOR - SC"},{"n":"IASMIM CRISTINA DE PAULA DA SILVA","s":0,"u":"CACOAL CENTRO - RO"},{"n":"BRUNA MORAIS STICA","s":0,"u":"CAJURU - PR"},{"n":"JOSIANE CRISTINA GOTARDO","s":0,"u":"CAMBORIU - SC"},{"n":"PATRICIA PAIVA PEREIRA","s":0,"u":"CAMBORIU - SC"},{"n":"MARIA EDUARDA MELHADO VERGINIO","s":0,"u":"CAMBÉ CENTRO - PR"},{"n":"ÉTORE LOURENÇO SPEZAMIGLIO","s":0,"u":"CAMPINA GRANDE CATOLE - PB"},{"n":"DANIELA RAMOS","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"JULIA PARDINI FRANÇA","s":0,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"LARISSA RAFAELLE GAIOSKI MARINHO","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"CATIA DA SILVA COELHO MOREIRA","s":0,"u":"CAMPINAS - SP"},{"n":"CAMILA MORENO","s":0,"u":"CAMPINAS TAQUARAL - SP"},{"n":"JOÃO VICTOR ANTUNES DORNELES MENDONÇA","s":0,"u":"CAMPO GRANDE - MS"},{"n":"TAIS PEREZ DE MELO","s":1,"u":"CAMPO GRANDE - MS"},{"n":"JULIANA DOS SANTOS SANTANA","s":0,"u":"CAMPO GRANDE - RJ"},{"n":"MARCELE SILVA BRASIL SAMPAIO","s":0,"u":"CAMPO GRANDE - RJ"},{"n":"JANAINA VIANA DE AMORIM","s":0,"u":"CAMPO GRANDE CENTRO - MS"},{"n":"TATIANE APARECIDA DE SOUZA NASCIMENTO","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN - MS"},{"n":"MARIANE SOUZA LUCAS MANDU","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN- MS"},{"n":"REINALDO CARRETONI FIGLIOLINO","s":0,"u":"CAMPO GRANDE II - MS"},{"n":"TASSIANE ALEXIA LEANDRO DE AZEVEDO","s":0,"u":"CAMPO GRANDE JD AUTONOMISTA - MS"},{"n":"ELOIZE BEATRIZ POLISTCHUK","s":1,"u":"CAMPO LARGO - PR"},{"n":"ERICA RENALDIN","s":0,"u":"CAMPO LARGO - PR"},{"n":"FERNANDA CRISTINA GABRIEL RODRIGUES DA SILVA","s":0,"u":"CAMPO LARGO - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CAMPO MOURAO - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":0,"u":"CAMPO MOURAO - PR"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":0,"u":"CAMPO VERDE - MT"},{"n":"PRINCIA COSTA SOUZA","s":0,"u":"CAMPOS DOS GOYTACAZES - RJ"},{"n":"DHIEYNI JANINI DOS SANTOS COIMBRA","s":0,"u":"CANOAS - RS"},{"n":"EMANUELE DOS SANTOS BORCATE","s":1,"u":"CANOINHAS - SC"},{"n":"JULIANA BRESSANELLI FINGER","s":0,"u":"CAPAO DA CANOA - RS"},{"n":"ARIANE APARECIDA DA SILVA DE MACEDO","s":0,"u":"CAPAO RASO - PR"},{"n":"AMANDA ROSSONI ZENI","s":1,"u":"CASCAVEL - PR"},{"n":"TATIANA DE FATIMA BOTELHO","s":0,"u":"CASCAVEL - PR"},{"n":"TIAGO QUADROS DOS SANTOS","s":0,"u":"CASTRO - PR"},{"n":"SILVANA LOIDE SPITZER","s":0,"u":"CAXIAS DO SUL - RS"},{"n":"AMANDA PANTOJA DE ASSUNCAO","s":0,"u":"CHAMPAGNAT - PR"},{"n":"KAUANI MARTINELLI PEREIRA","s":0,"u":"CHAPECO - SC"},{"n":"MAIRA MARA GROSBELLI","s":0,"u":"CHAPECO - SC"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CIANORTE - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"CIANORTE - PR"},{"n":"SANDRA MARA CIRINO","s":0,"u":"CIANORTE - PR"},{"n":"NATASHA MARTINI","s":0,"u":"COLOMBO - PR"},{"n":"KEMILI CAROLINI AZEVEDO","s":1,"u":"CONCORDIA - SC"},{"n":"PAULA LIONELLA DE KASSIA CHAVES SOUZA","s":0,"u":"CONS. LAFAIETE CENTRO - MG"},{"n":"TAILANE PRISCILLA ALVES FREITAS","s":0,"u":"CONTAGEM - MG"},{"n":"JAMILE DA SILVA SERAFIM","s":0,"u":"CRICIUMA - SC"},{"n":"KARINA VASCONSELOS CARDOSO","s":0,"u":"CRICIUMA - SC"},{"n":"LAVINIA DE FÁTIMA SILVA DE SOUZA","s":0,"u":"CUIABA - MT"},{"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"CUIABA - MT"},{"n":"VANESSA DE LIMA LEANDRO","s":0,"u":"CURITIBANOS - SC"},{"n":"BEATRIZ SCHULTZ RUMOR","s":1,"u":"CWB - AGUA VERDE - PR"},{"n":"ANA BEATRIZ DE OLIVEIRA LIMA","s":0,"u":"CWB - CENTRO - PR"},{"n":"BRUNA VANESSA DOS SANTOS DE OLIVEIRA","s":0,"u":"CWB - CENTRO - PR"},{"n":"EMILI FERREIRA DE BARROS","s":1,"u":"CWB - CENTRO - PR"},{"n":"LOUISE FERNANDA SOARES EUZEBIO","s":1,"u":"CWB - CENTRO - PR"},{"n":"ALINE CRISTINA DE OLIVEIRA","s":1,"u":"CWB - ESTACAO - PR"},{"n":"RITA DE CÁSSIA KNOLL","s":1,"u":"CWB - ESTACAO - PR"},{"n":"VIVIANE DA SILVA CAVALCANTE","s":0,"u":"CWB - FAZENDINHA - PR"},{"n":"ISABELLA CRISTINA RIBEIRO DE SIQUEIRA","s":0,"u":"CWB - HUGO LANGE - PR"},{"n":"FRANCIELE TOBLER","s":1,"u":"CWB - UBERABA - PR"},{"n":"MAYARA RISSON NESI","s":0,"u":"DOIS VIZINHOS - CENTRO"},{"n":"GEOVANA MARIA SANTOS GIARETA","s":0,"u":"DOURADOS - MS"},{"n":"TAIS PEREZ DE MELO","s":1,"u":"DOURADOS - MS"},{"n":"NATHALIA BELFORT COELHO PEREIRA","s":0,"u":"ECOVILLE - PR"},{"n":"SANDRA CEZINANDO DO PRADO","s":0,"u":"ECOVILLE - PR"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"ERECHIM - RS"},{"n":"MÔNICA RODRIGUES DA SILVA","s":1,"u":"ERECHIM - RS"},{"n":"RAPHAELA BARANKIEVICZ","s":0,"u":"FAZ. RIO GRANDE EUCALIPTOS -PR"},{"n":"EVELYN FRANCINE DE LIMA","s":1,"u":"FAZENDA RIO GRANDE - PR"},{"n":"MAYSA CRISTINA DA SILVA DAS NEVES","s":0,"u":"FAZENDA RIO GRANDE - PR"},{"n":"MIRELA DOMINGOS DE OLIVEIRA","s":0,"u":"FORTALEZA - CE"},{"n":"VIVIAN MARCELY LOBO PENA","s":0,"u":"FORTALEZA - CE"},{"n":"ALINE CRISTIANE FERREIRA DE OLIVEIRA","s":1,"u":"FORTALEZA EDSON QUEIROZ - CE"},{"n":"TAIS DE LIMA SILVA","s":0,"u":"FOZ DO IGUACU - PR"},{"n":"VITÓRIA LOUIZE DE SOUZA DOS SANTOS","s":1,"u":"FOZ DO IGUACU - PR"},{"n":"IAGO OLIVEIRA FRANÇA","s":0,"u":"GARANHUNS - PE"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"GARIBALDI - RS"},{"n":"TAIS RODRIGUES MARTINS","s":1,"u":"GASPAR - SC"},{"n":"CAMILA GOULART OLIVEIRA","s":0,"u":"GOIANIA - GO"},{"n":"THAIS CHRISTINA FERREIRA SOL","s":0,"u":"GOIANIA - GO"},{"n":"ANA LUISA BRITO DOS SANTOS","s":0,"u":"GOIANIA - JARDIM GOIAS - GO"},{"n":"EDUARDA MONTEIRO MACIEL","s":0,"u":"GOIANIA - PRACA DO SOL - GO"},{"n":"MARYANA DO AMARAL SALLA MACHADO","s":1,"u":"GOIANIA BUENO - GO"},{"n":"FLAVIA CRISTINA MENDES DA SILVA","s":0,"u":"GOIANIA MARISTA - GO"},{"n":"ISABELLI KUNHASKI FERREIRA","s":1,"u":"GRAMADO - RS"},{"n":"ARYELI ABADE NEPOMUCENO LEWIN","s":0,"u":"GUARAMIRIM - SC"},{"n":"KAUANI CAROLINE KLEIN","s":0,"u":"GUARAMIRIM - SC"},{"n":"MARIA VITÓRIA VISSOCI CAVAZANA","s":0,"u":"GUARAPUAVA - PR"},{"n":"SABRINA APARECIDA SOUZA HARDT","s":0,"u":"GUARAPUAVA - PR"},{"n":"BRUNA JORDELINO SILVESTRI","s":0,"u":"GUARATUBA - PR"},{"n":"EMILLY ANDRADE SEMENTE DA SILVA","s":0,"u":"GUARUJA - SP"},{"n":"MICAELLY ALEXANDRE DA SILVA LIMA","s":0,"u":"GUARULHOS - SP"},{"n":"EMANUELE CAROLINE OLIVEIRA NASCIMENTO","s":0,"u":"HAUER - PR"},{"n":"FLAVIANA MOREIRA DA SILVA CARDOSO","s":0,"u":"HAUER - PR"},{"n":"JULIANA LAYSA DOS SANTOS DE OLIVEIRA","s":0,"u":"HAUER - PR"},{"n":"LUÍZA KOTWSKI BONFIM","s":1,"u":"HAUER - PR"},{"n":"MARTA REGIANE MARTINS FERREIRA","s":1,"u":"HAUER - PR"},{"n":"STHEFANY AMANDA ROSA KOGITSKEI","s":1,"u":"HAUER - PR"},{"n":"NATHALIA DE PAULA ALFF","s":0,"u":"IMBITUBA - RS"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"IMBITUBA - SC"},{"n":"ADRIANA MOULIN DE ALENCAR PICOLI","s":0,"u":"IMPERATRIZ AV. BER. SAYAO - MA"},{"n":"AMANDA BUENO BAUNER BACK","s":0,"u":"INDAIAL CENTRO - SC"},{"n":"SILVIA SOBUTKA","s":0,"u":"IRATI - PR"},{"n":"LAUANA KELLY SILVÉRIO AUGUSTO","s":0,"u":"ITAJAI - SC"},{"n":"RAQUEL MAZUREK DE SOUZA","s":0,"u":"ITAJAI - SC"},{"n":"WILLIAN RENAN XAVIER","s":1,"u":"ITAJAI - SC"},{"n":"MIKAELLY MOREIRA DA SILVA","s":0,"u":"ITAPEMA - SC"},{"n":"VITORIA CAMILI DA SILVA EUGENIO","s":1,"u":"ITAPEMA - SC"},{"n":"RYAN BORGES BARBOSA","s":0,"u":"ITAPERUNA CIDADE NOVA - RJ"},{"n":"HANNE KELLY P ELIAS RIBEIRO","s":0,"u":"ITAPOA - SC"},{"n":"ALINE CRISTINA PEREIRA","s":0,"u":"ITARARE - SP"},{"n":"FRANCIELLE DOS SANTOS DELFINO","s":0,"u":"ITUMBIARA - GO"},{"n":"JHULIANY HELENA DE ABREU PEREIRA","s":1,"u":"JAGUARIAIVA - PR"},{"n":"JULIANA DE CÁSSIA FERREIRA GOULART","s":1,"u":"JARAGUA DO SUL - BAEPENDI - SC"},{"n":"ANA CAROLINE ECKERT","s":0,"u":"JARAGUA DO SUL - VL NOVA - SC"},{"n":"INGRID DE OLIVEIRA CECCACCI","s":1,"u":"JARDIM PAULISTA - SP"},{"n":"JESSICA SABINO SIMOES","s":0,"u":"JARDIM SOCIAL - PR"},{"n":"EMANUELE DE JESUS RAMOS CORREIA","s":0,"u":"JOACABA CENTRO - SC"},{"n":"ANA LUIZA SOARES PRANDINI ASSIS","s":0,"u":"JOAO MONLEVADE CENTRO - MG"},{"n":"ANDERSON MATEUS RIBEIRO MARINI","s":1,"u":"JOINVILLE - AMERICA - SC"},{"n":"MARQUELLY BASTOS NASCIMENTO","s":0,"u":"JOINVILLE - AMERICA - SC"},{"n":"ANDRE LUIZ DOS SANTOS","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"JULIA GRACIETE PISKE","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"PAMELA SIMONE DA SILVA","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"GIULIA FABIA RIBEIRO DE SIQUEIRA","s":0,"u":"JOINVILLE SANTO ANTONIO - SC"},{"n":"LAURA LOURENÇO SPEZAMIGLIO","s":0,"u":"JOÃO PESSOA TAMBAU- PB"},{"n":"GIULIANA OLIVEIRA GRANDE PANCINI","s":0,"u":"JUIZ DE FORA - MG"},{"n":"MARIAH DE OLIVEIRA FERREIRA MONEDEIRO","s":1,"u":"JUIZ DE FORA - MG"},{"n":"JANAINE DOS SANTOS","s":0,"u":"JUNDIAI - SP"},{"n":"AMANDA RAFAELE DA ROSA","s":1,"u":"JUVEVE - PR"},{"n":"LETICIA GABRIELLE PERINAZZO","s":0,"u":"JUVEVE - PR"},{"n":"JACKELINE DE AZEVEDO CANESTRARO","s":0,"u":"KENNEDY - PR"},{"n":"ISABELE APARECIDA MONTEIRO VENTURA","s":0,"u":"LAGES - SC"},{"n":"RAFAELA RIBEIRO DAS NEVES","s":0,"u":"LAGES - SC"},{"n":"AMANDA SANTA CRUZ GENTIL","s":0,"u":"LONDRINA - PR"},{"n":"DAYANE KEILA COMAS","s":1,"u":"LONDRINA CENTRO - PR"},{"n":"LUIS FERNANDO FURTADO DA CRUZ CARDOSO","s":0,"u":"LONDRINA CENTRO - PR"},{"n":"VITÓRIA HELENA GONÇALVES","s":1,"u":"LONDRINA CENTRO - PR"},{"n":"GABRIELA ROBERTA CANDIDO COSTA","s":0,"u":"LONDRINA ZONA NORTE - PR"},{"n":"RHUANA GONÇALVES RODRIGUES","s":0,"u":"LONDRINA ZONA NORTE - PR"},{"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"LUCAS DO RIO VERDE - MT"},{"n":"GABRIELLE SILVA DE OLIVEIRA","s":0,"u":"LUIS EDUARDO MAGALHAES - BA"},{"n":"IORRALLY QUEIROZ COSTA DE LIMA","s":1,"u":"MACEIO - AL"},{"n":"LAVÍNIA LAIS CALHEIROS REBOUÇAS SANTOS","s":0,"u":"MACEIO PAJUCARA - AL"},{"n":"LUIZA ANDRECOVICZ","s":0,"u":"MAFRA - SC"},{"n":"PATRICIA DE OLIVEIRA CARVALHO","s":1,"u":"MAFRA - SC"},{"n":"LETICIA EMANUELLI FABRO","s":1,"u":"MAL CANDIDO RONDON - PR"},{"n":"AMANDA CRISTINA MOURA DOS SANTOS","s":0,"u":"MANAUS - AM"},{"n":"BRUNA LUIZA DOS SANTOS","s":0,"u":"MARAU - RS"},{"n":"CLAUDINEIA FRANCISCO BATISTA","s":0,"u":"MARILIA POLON - SP"},{"n":"VANESSA BORGES JARDIM","s":0,"u":"MARINGA - PR"},{"n":"PRISCILA DI PAULA ARAUJO SILVA","s":0,"u":"MARINGA CARLOS BORGES - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":0,"u":"MARINGA CENTRO - PR"},{"n":"CAROLINE CORRÊA INGLÊZ","s":0,"u":"MARINGA CENTRO - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"MARINGA CENTRO - PR"},{"n":"JAINE REGINA DE OLIVEIRA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"JEANE STEFANE ALVES DE LIMA CARVALHO","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"LUANA GABRIELA SILVA DE SOUSA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"KETLIN CRISTIANE STEMPINHAKI","s":1,"u":"MEDIANEIRA - PR"},{"n":"LUANA CRISTINA MAINARDI","s":0,"u":"MEDIANEIRA - PR"},{"n":"CLAUDIA MIMBELA FLORES","s":1,"u":"MERCES - PR"},{"n":"PAOLA CAROLINE ROCHA SANTIAGO","s":1,"u":"MERCES - PR"},{"n":"SHAINE REVUELTA YANEZ","s":0,"u":"MERCES - PR"},{"n":"ARTHUR PIMENTEL LISBOA","s":1,"u":"MIAMI - FL"},{"n":"CAMILA GABRIELA FERREIRA MONTEIRO MAIA","s":0,"u":"MURIAE - MG"},{"n":"HELIA DE ARAUJO GOMES","s":0,"u":"MURIAE - MG"},{"n":"JOSIANE DA SILVA MENDES","s":0,"u":"MURIAE - MG"},{"n":"YASMIN MENDES REIS","s":0,"u":"MURIAE BARRA - MG"},{"n":"KATIA DE MEDEIROS VALÉRIO","s":0,"u":"NATAL - RN"},{"n":"BRUNA GODOI TELLES CALUMBI DA SILVA","s":0,"u":"NAVEGANTES - SC"},{"n":"CRISTIANE VIANA DE AZEVEDO","s":0,"u":"NOVA IGUACU - RJ"},{"n":"ANDRESSA CORRÊA BATISTA","s":0,"u":"NOVA MUTUM - MT"},{"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"NOVA MUTUM - MT"},{"n":"MARLUANNY NAELLY LOPES DA SILVA","s":0,"u":"NOVA PARNAMIRIM - RN"},{"n":"GIOVANNA ESPIRINI VOLPI MEDEIROS","s":0,"u":"NOVO HAMBURGO - RS"},{"n":"SABRINA BETTINAZZI","s":0,"u":"OSASCO - SP"},{"n":"NICOLLY FERRAZ","s":1,"u":"OSASCO CENTRO - SP"},{"n":"NATASHA ZENARO DELLAMEA","s":0,"u":"OURINHOS - SP"},{"n":"ANGELICA LOPES DE FRAGA","s":0,"u":"PALHOCA - SC"},{"n":"MAYARA MELO SANTOS","s":0,"u":"PALMAS - PRACA GIRASSOIS - TO"},{"n":"JULIA RICO SENTOAMORE","s":0,"u":"PALMAS - TO"},{"n":"BRUNA PERSIN TAVARES DA SILVA","s":1,"u":"PARANAGUA - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"PARANAVAI - PR"},{"n":"EMILY CARLA MARRAFÃO INÁCIO DE CARVALHO","s":1,"u":"PARANAVAI - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"PARANAVAI - PR"},{"n":"ANDRESSA BORGES","s":0,"u":"PASSO FUNDO - RS"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"PASSO FUNDO - RS"},{"n":"FELIPE AUGUSTO RUARO","s":0,"u":"PATO BRANCO - PR"},{"n":"RICHERD ARAUJO COSTA","s":0,"u":"PELOTAS - RS"},{"n":"ADRIANA DE CRISTO","s":1,"u":"PINHAIS - PR"},{"n":"GISELE PIRES DOS SANTOS","s":0,"u":"PINHAIS - PR"},{"n":"CAROLINE DUBAS","s":1,"u":"PINHAIS CENTRO - PR"},{"n":"ANA JULLIA RODRIGUES DA SILVA","s":0,"u":"PINHEIRINHO - PR"},{"n":"DENISE MATSUYAMA ROSA","s":0,"u":"PIRACICABA - SP"},{"n":"JANAINA LEONIDES DA SILVA SANTOS LIMA","s":1,"u":"PIRACICABA VILA REZENDE - SP"},{"n":"ALANYS DA CUNHA DE CAMPOS","s":0,"u":"PIRAQUARA CENTRO - PR"},{"n":"JOYCE KAWANE DA PAZ","s":0,"u":"PIRAQUARA CENTRO - PR"},{"n":"KELY CRISTINA SANTOS DA SILVA","s":0,"u":"PIRAQUARA CENTRO - PR"},{"n":"MAINÃ MAKALLA","s":0,"u":"POMERODE - SC"},{"n":"MICHELE DORN","s":1,"u":"POMERODE - SC"},{"n":"CARLOS HENRIQUE DE SOUZA","s":1,"u":"PONTA GROSSA - PR"},{"n":"LUCAS DANIEL MATOS ALMEIDA","s":1,"u":"PONTA GROSSA - PR"},{"n":"MARIENE SUZINA","s":0,"u":"PONTA GROSSA - PR"},{"n":"PAULO KLIVEN MACHADO PINHEIRO","s":1,"u":"PONTA GROSSA - PR"},{"n":"ANGELICA BRASIL VIEGAS","s":0,"u":"PORTO ALEGRE - MOINHOS - RS"},{"n":"FERNANDA DAVID DOS SANTOS","s":0,"u":"PORTO ALEGRE - RS"},{"n":"MARIA EDUARDA LUIZ ALVES","s":0,"u":"PORTO BELO CENTRO - SC"},{"n":"MARIANE DOS SANTOS","s":0,"u":"PORTO BELO CENTRO - SC"},{"n":"ANA PAULA PEIXOTO","s":0,"u":"PORTO RICO RIV BOULEVARD - PR"},{"n":"NATHALIA BEATRIZ DA SILVA SCHAEFER","s":0,"u":"PORTO VELHO - RO"},{"n":"LUCIANO TAIJI DE OLIVEIRA CAMPOS","s":0,"u":"PORTÃO - PR"},{"n":"MESSIAS RIBEIRO DO AMARAL","s":0,"u":"PORTÃO - PR"},{"n":"INGRID DA COSTA RISSO","s":0,"u":"PRAIA GRANDE - SP"},{"n":"CARLA MARIANE DE MOURA","s":0,"u":"PRESIDENTE PRUDENTE - SP"},{"n":"LEONARDO BARBOSA BURSSONARO","s":0,"u":"PRESIDENTE PRUDENTE - SP"},{"n":"NAYARA ALMEIDA DE SOUZA","s":1,"u":"PRIMAVERA DO LESTE - MEGA INVESTIMENTO - MT"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":1,"u":"PRIMAVERA DO LESTE - MT"},{"n":"BRUNA SIMÃO MENDES","s":1,"u":"REBOUCAS - PR"},{"n":"LARISSA PELONIO ARTIGAS","s":0,"u":"REBOUCAS - PR"},{"n":"MARIANA GUEDES DE SENA","s":0,"u":"RECIFE - PE"},{"n":"RODRIGO VALENTIM DOS SANTOS CARNEIRO","s":1,"u":"RECIFE - PE"},{"n":"THAMIRES GABRIELI CARDOSO GONÇALVES","s":1,"u":"RIBEIRAO INDEPENDENCIA - SP"},{"n":"LAÍS EDUARDA MEDRADE DE CARVALHO","s":0,"u":"RIBEIRAO JD BOTANICO - SP"},{"n":"ANA JULIA FREITAS GONÇALVES","s":1,"u":"RIBEIRAO P - ALTO B VISTA - SP"},{"n":"TASSILA PINTO CAPRETZ","s":0,"u":"RIBEIRAO P - ALTO B VISTA - SP"},{"n":"ARIADNE DE LIMA SILVA","s":0,"u":"RIBEIRAO P INDEPENDENCIA - SP"},{"n":"AMANDA DIAS GONCALVES","s":0,"u":"RIBEIRAO PRETO - SP"},{"n":"ALINE SANTOS DA SILVA","s":0,"u":"RIO BRANCO - AC"},{"n":"VITOR HUGO PEREIRA PLACIDO","s":0,"u":"RIO DE JANEIRO - AMERICAS - RJ"},{"n":"DANIELLE THAIS OLIVEIRA","s":0,"u":"RIO DE JANEIRO - ARPOADOR - RJ"},{"n":"JOICE TAVARES DA SILVA","s":0,"u":"RIO DE JANEIRO - ARPOADOR - RJ"},{"n":"DEBORA DOS SANTOS SILVA MENDES DA SILVA","s":1,"u":"RIO DE JANEIRO - BARRA - RJ"},{"n":"VINICIUS DE JESUS FERREIRA DA SILVA","s":1,"u":"RIO DE JANEIRO - BARRA - RJ"},{"n":"LETYCIA DE CASTRO TRAJANO","s":0,"u":"RIO DE JANEIRO - CENTRO - RJ"},{"n":"ARTHUR PIMENTEL LISBOA","s":0,"u":"RIO DE JANEIRO - LEBLON - RJ"},{"n":"FABIO VINICIUS SOUZA DE SANTANA","s":0,"u":"RIO DE JANEIRO - SAO CONR - RJ"},{"n":"KARINA RODRIGUES SILVA","s":0,"u":"RIO DE JANEIRO CENTRO - RJ"},{"n":"ELISABET GAERTNER","s":0,"u":"RIO DO SUL - SC"},{"n":"ESTEFANI ALVES DO PRADO DE LIMA","s":0,"u":"RIO NEGRINHO - SC"},{"n":"INGRID LIMA BARBOSA","s":0,"u":"RIO VERDE - GO"},{"n":"LAYLA FERNANDES DE MORAES","s":0,"u":"RJ - BARRA OLIMPICA - RJ"},{"n":"RENATA DE OLIVEIRA FERREIRA","s":0,"u":"RJ - JACAREPAGUA - RJ"},{"n":"MONIQUE CASTRO DE CARVALHO","s":0,"u":"RJ - SHOPPING METROPOLITANO"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":0,"u":"RONDONOPOLIS - MT"},{"n":"MARIANA CAROLINA DA COSTA","s":0,"u":"RONDONOPOLIS - MT"},{"n":"BRUNO SCHLEDER FALVO RIBEIRO","s":0,"u":"SANTA CANDIDA - PR"},{"n":"EMILLY SOUZA SKRUCHINSKI","s":0,"u":"SANTA CANDIDA - PR"},{"n":"KETLYN DA SILVA GOBE","s":1,"u":"SANTA FELICIDADE - PR"},{"n":"LETICIA DAS NEVES","s":0,"u":"SANTA FELICIDADE - PR"},{"n":"ADRIANA PATRICIA GIACOMINI","s":0,"u":"SANTA MARIA - RS"},{"n":"CAMILA FRANÇA SALVIANO","s":0,"u":"SANTO ANDRE - JARDIM - SP"},{"n":"MARIANA LORENZON REGIS DE PINA","s":0,"u":"SANTO ANDRE - JARDIM - SP"},{"n":"THALITA DORIA DA SILVA","s":0,"u":"SANTOS - SP"},{"n":"PATRICIA GOMES MACIEL","s":0,"u":"SANTOS GONZAGA - SP"},{"n":"MILLENY KOBUS DA SILVA","s":0,"u":"SAO BENTO DO SUL - SC"},{"n":"MARIA EDUARDA BELIBELLI PRATES","s":0,"u":"SAO BERN. DO CAMPO CENTRO - SP"},{"n":"GABRIELA JULIA DE MENEZES ALVES NUNES","s":1,"u":"SAO BERNARDO DO CAMPO - SP"},{"n":"LUCAS ROSSETO FLORENCIO","s":1,"u":"SAO BERNARDO DO CAMPO - SP"},{"n":"CAMILA BATISTA DE JESUS","s":0,"u":"SAO CAETANO DO SUL - SP"},{"n":"MARIANE SILVA SANTOS","s":0,"u":"SAO CAETANO STA. PAULA -SP"},{"n":"FERNANDA RAMOS DA SILVA","s":0,"u":"SAO CARLOS - SP"},{"n":"YASMIN JULIANA KOSMANN FRITZ","s":0,"u":"SAO FRANCISCO DO SUL - SC"},{"n":"LUCAS HENRIQUE CANDIDO","s":0,"u":"SAO J DO RIO PRETO CENTRO - SP"},{"n":"THAYANE CRISTINA SILVA DE CASTRO","s":0,"u":"SAO J DO RIO PRETO CENTRO - SP"},{"n":"MARIANE ZANDONADI FARIA RIBEIRO","s":0,"u":"SAO J DOS CAMPOS -J.MARIN - SP"},{"n":"GIOVANNA MIRELA SANTOS SILVA","s":0,"u":"SAO J DOS CAMPOS-AQUARIU - SP"},{"n":"ISABELLE ALVES BARRETO","s":0,"u":"SAO J DOS CAMPOS-AQUARIUS - SP"},{"n":"ANA CAROLINA HOELZLE BAETA DA COSTA","s":0,"u":"SAO JOAO DEL REI - MG"},{"n":"JULIA DA COSTA PINHEIRO","s":0,"u":"SAO JOAO DEL REI - MG"},{"n":"RENATO DOS PASSOS ROSA","s":0,"u":"SAO JOSE - SC"},{"n":"ALESSANDRA ALLINORO","s":1,"u":"SAO JOSE DO RIO PRETO - SP"},{"n":"NATIELLE JACQUES CAETANO PACHECO","s":1,"u":"SAO JOSE DO RIO PRETO - SP"},{"n":"ARYANE CARDOSO DOS SANTOS","s":0,"u":"SAO JOSE DOS PINHAIS - PR"},{"n":"CATIUSSA FERNANDES DE SOUZA","s":1,"u":"SAO JOSE DOS PINHAIS - PR"},{"n":"LEIDE PATRICIA DE OLIVEIRA SANTOS","s":0,"u":"SAO JOSE DOS PINHAIS - PR"},{"n":"ANA PAULA DE LIMA MARTINS","s":0,"u":"SAO JOSE DOS PINHAIS II - PR"},{"n":"LUCAS SANTHYAGO LIMA DA SILVA","s":0,"u":"SAO LUIS - MA"},{"n":"GIOVANNA DOS SANTOS MARTINS","s":0,"u":"SAO PAULO - ANALIA FRANCO - SP"},{"n":"FABIANA BATISTA DA SILVA","s":0,"u":"SAO PAULO - BROOKLIN - SP"},{"n":"ALEXANDRA DE ALMEIDA FERREIRA LOPES","s":0,"u":"SAO PAULO - CHAC S ANTONI - SP"},{"n":"ADRIANE DE QUADROS SMANGORZEWSKI","s":0,"u":"SAO PAULO - FARIA LIMA - SP"},{"n":"FERNANDA ROSA RIOS","s":0,"u":"SAO PAULO - FARIA LIMA - SP"},{"n":"RAFAEL DA SILVA HENRIQUE","s":0,"u":"SAO PAULO - JARDINS - SP"},{"n":"BIANCA ABRANTES CANELOI","s":0,"u":"SAO PAULO - JD AVELINO - SP"},{"n":"LETICIA NORONHA FORESTI","s":0,"u":"SAO PAULO - JD AVELINO - SP"},{"n":"LETICIA REGINA LIMA DA COSTA","s":0,"u":"SAO PAULO - JD AVELINO - SP"},{"n":"LUANE BACELLAR","s":1,"u":"SAO PAULO - JD AVELINO - SP"},{"n":"CINTHIA CARDOSO PAGIATO","s":1,"u":"SAO PAULO - MOEMA - SP"},{"n":"EMILY COSTA LUIZ","s":0,"u":"SAO PAULO - MOEMA - SP"},{"n":"KARINA FERREIRA JARDIM CARDOSO","s":1,"u":"SAO PAULO - MOEMA - SP"},{"n":"BIANCA LOPES","s":0,"u":"SAO PAULO - MOOCA - SP"},{"n":"GABRIELLI RIOS GALLI","s":0,"u":"SAO PAULO - MOOCA - SP"},{"n":"KELLY CRISTINA DA CAMARA PINHEIRO","s":1,"u":"SAO PAULO - MOOCA - SP"},{"n":"CINTIA CIBELE ALENCAR DE ARAUJO","s":0,"u":"SAO PAULO - MORUMBI - SP"},{"n":"GIVANILDE ARIEL SILVA FERREIRA","s":1,"u":"SAO PAULO - MORUMBI - SP"},{"n":"MIRIAM ZAMPANI","s":0,"u":"SAO PAULO - OSCAR FREIRE - SP"},{"n":"JULIANA SANTOS MADUREIRA","s":0,"u":"SAO PAULO - PENHA - SP"},{"n":"CAMILE FRAGOSO FIRMINO MACEDO","s":0,"u":"SAO PAULO - TATUAPE - SP"},{"n":"RAFAELA DE CASSIA DA SILVA","s":0,"u":"SAO PAULO - TATUAPE - SP"},{"n":"KELLY DAIANY DE OLIVEIRA ANDRADE BRAGA","s":0,"u":"SARANDI - PR"},{"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"SINOP - MT"},{"n":"DEBORAH STEGER PEREIRA DE LIMA","s":0,"u":"SITIO CERCADO - PR"},{"n":"FLAVIA AMANTINO","s":0,"u":"SITIO CERCADO - PR"},{"n":"JACKELINI CRISTINA ALEXANDRE EVANGELISTA","s":0,"u":"SITIO CERCADO - PR"},{"n":"LEONARDO GABRIEL DE SOUZA CORREIA","s":0,"u":"SITIO CERCADO - PR"},{"n":"JULIA VON VERDE FERREIRA","s":0,"u":"SOROCABA - SP"},{"n":"KAROLINE ANTUNES RESENDE MACHADO","s":1,"u":"SOROCABA - SP"},{"n":"LETICIA DA SILVA OLIVEIRA","s":1,"u":"SOROCABA - SP"},{"n":"LUCIMARA ALMEIDA GOMES","s":1,"u":"SOROCABA - SP"},{"n":"MARIA EDUARDA CHINCHO DE OLIVEIRA","s":0,"u":"SOROCABA ITAVUVU - SP"},{"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"SORRISO - MT"},{"n":"AMANDA DIAS GONCALVES","s":0,"u":"SP - RIBEIRAO JD BOTANICO - SP"},{"n":"ANDREZA MARTINS MONTEIRO","s":0,"u":"SÃO PAULO - FARIA LIMA - SP"},{"n":"MAIARA SANTOS DA ASSUNÇÃO","s":1,"u":"SÃO PAULO - JARDIM PAULISTA"},{"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"TANGARA DA SERRA - MT"},{"n":"MARIANE ZANDONADI FARIA RIBEIRO","s":1,"u":"TAUBATE - SP"},{"n":"DEBORA CHAVES SOARES","s":1,"u":"TERESOPOLIS - RJ"},{"n":"MÔNICA ANDRADE BRAGA","s":0,"u":"TERESOPOLIS V. MUQUI - RJ"},{"n":"LETICIA EMANUELLI FABRO","s":1,"u":"TOLEDO - PR"},{"n":"ÍSIS ALINE CÂMARA DA SILVA","s":0,"u":"TORRES - RS"},{"n":"ALICE SOARES PEREIRA","s":0,"u":"TUBARAO - SC"},{"n":"THAIANE CARDOSO MACHADO","s":0,"u":"TUBARAO - SC"},{"n":"FABRICIA MACHADO DIAS","s":1,"u":"UBERABA - MG"},{"n":"JENNIFER CRISTINA EUGENIO DE SOUZA","s":0,"u":"UBERLANDIA - MG"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"UMUARAMA - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":0,"u":"UMUARAMA - PR"},{"n":"FRANCIELI KAPCZUK","s":0,"u":"UNIAO DA VITORIA - PR"},{"n":"NICOLLE DUARTE SILVA","s":0,"u":"VIDEIRA - SC"},{"n":"PATRICIA LENIESKY","s":0,"u":"VIDEIRA - SC"},{"n":"PATRICIA PERI","s":0,"u":"VIDEIRA - SC"},{"n":"JULIA GOMES ARAUJO","s":0,"u":"VILA VELHA ITAPUA - ES"},{"n":"MARIANA CROCE RIBEIRO","s":0,"u":"VILA VELHA PRAIA DA COSTA - ES"},{"n":"EDYANE RODRIGUES COUTO","s":1,"u":"VILHENA - RO"},{"n":"KELLI CRISTINA PEREZ ROSABONI","s":1,"u":"VILHENA - RO"},{"n":"CARLOS EDUARDO DE ALMEIDA","s":0,"u":"VOLTA REDONDA - RJ"},{"n":"NUCIELEN RODRIGUES DOS ANJOS FEIJO","s":0,"u":"VOLTA REDONDA - RJ"},{"n":"PATRICIA SILVA MARIZ NARDIM","s":0,"u":"VOTORANTIM JD CLARICE - SP"},{"n":"TAIS KARINA WERMEIER","s":0,"u":"XANXERE - SC"}];
Depois de salvar, aguarde 1 a 2 minutos e teste o site em uma aba anônima (Ctrl + Shift + N). Se quiser, também posso colocar o código do index.html aqui no mesmo formato para colar direto.

Ainda não aparece

Isso geralmente acontece por dois motivos: cache do navegador (que continua puxando o dados.js antigo) ou busca exata (se faltar um sobrenome ou sobrar um espaço, o site não encontrava o nome).   
index.html

Para resolver os dois de uma vez, copie o código abaixo, abra o arquivo index.html no GitHub, clique no ícone de lápis (Edit this file), selecione tudo (Ctrl + A), cole (Ctrl + V) e clique em Commit changes:   
image_cd0d85.png

HTML
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Consulta de Status - Ademicon</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;background:linear-gradient(135deg,#231F20,#414042,#231F20);min-height:100vh;display:flex;justify-content:center;align-items:flex-start;padding:40px 20px}
.ct{background:#FFF;border-radius:20px;padding:40px;max-width:700px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,0.4)}
.hd{text-align:center;margin-bottom:30px;border-bottom:3px solid #D03025;padding-bottom:20px}
.hd h1{color:#7A1315;font-size:1.8em;margin-bottom:8px}
.hd p{color:#414042;font-size:.95em}
.sb{margin-bottom:20px}
.sb label{display:block;font-weight:600;color:#231F20;margin-bottom:8px;font-size:.95em}
.rq{color:#D03025}
.dk{display:block;font-size:.8em;color:#414042;font-weight:400;margin-top:4px}
.sb input{width:100%;padding:14px 18px;border:2px solid #DCDDDE;border-radius:12px;font-size:1em;outline:none;background:#FFF;color:#231F20;transition:border-color .3s}
.sb input:focus{border-color:#D03025}
.bt{width:100%;padding:14px;background:linear-gradient(135deg,#D03025,#7A1315);color:#FFF;border:none;border-radius:12px;font-size:1.05em;font-weight:600;cursor:pointer;transition:transform .2s,box-shadow .2s;margin-top:10px}
.bt:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(208,48,37,0.4)}
.rs{margin-top:30px}
.cd{background:#f8f8f8;border-radius:14px;padding:24px;margin-bottom:15px;border-left:5px solid #D03025;animation:fi .4s ease}
@keyframes fi{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.cd .nm{font-size:1.15em;font-weight:700;color:#7A1315;margin-bottom:12px}
.cd .ir{display:flex;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap}
.cd .il{font-weight:600;color:#414042;font-size:.9em}
.cd .iv{color:#231F20;font-size:.9em}
.bg{display:inline-block;padding:6px 16px;border-radius:20px;font-weight:700;font-size:.85em;margin-top:8px}
.sa{background:#d4edda;color:#155724}
.sr{background:#f8d7da;color:#7A1315}
.ap{border:2px solid #ffc107;background:#fff3cd;border-radius:12px;padding:18px 22px;margin-top:15px;animation:fi .5s ease}
.ap p{color:#856404;font-size:.95em;line-height:1.5}
.ap strong{color:#6d5200}
.nr{text-align:center;padding:30px;color:#414042;font-size:1em}
.nr .ic{font-size:3em;margin-bottom:10px}
.em{text-align:center;padding:20px;color:#D03025;font-weight:600;font-size:.95em}
.ft{text-align:center;margin-top:30px;padding-top:15px;border-top:2px solid #DCDDDE;color:#414042;font-size:.8em}
@media(max-width:500px){.ct{padding:25px 20px}.hd h1{font-size:1.4em}.cd .ir{flex-direction:column}}
</style>
</head>
<body>
<div class="ct">
  <div class="hd">
    <h1>&#128218; Consulta de Treinamento</h1>
    <p>Status do 4&ordm; Trimestre (Outubro/Novembro/Dezembro 2026)</p>
  </div>
  <div class="sb">
    <label for="nm">Nome do Multiplicador: <span class="rq">*</span>
      <span class="dk">Digite o nome completo ou parte do nome. Ex: MARIA JOSE</span>
    </label>
    <input type="text" id="nm" placeholder="EX: MARIA JOSE DA SILVA" autocomplete="off">
  </div>
  <button class="bt" onclick="buscar()">&#128269; Consultar Status</button>
  <div class="rs" id="rs"></div>
  <div class="ft"><p>Atualizado em: 14/12/2026 | 4&ordm; Trimestre</p></div>
</div>

<script src="dados.js?v=4tri"></script>

<script>
var SN=["OK","NÃO"];

var D=[];
if(typeof DADOS!=="undefined"){
  DADOS.forEach(function(r){
    D.push({n:r.n, s:SN[r.s], u:r.u});
  });
}

function norm(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}

function cls(s){
  return norm(s)==="ok"?"sa":"sr";
}

function emo(s){
  return norm(s)==="ok"?"\u2705":"\u274C";
}

function buscar(){
  var ni=document.getElementById("nm").value.trim();
  var rv=document.getElementById("rs");

  if(ni.length<3){
    rv.innerHTML='<div class="em">\u26A0\uFE0F Digite pelo menos <strong>3 letras</strong> do nome para consultar.</div>';
    return;
  }

  var nn=norm(ni);
  var R=D.filter(function(r){return norm(r.n).indexOf(nn)>=0});

  if(R.length===0){
    rv.innerHTML='<div class="nr"><div class="ic">\uD83D\uDE15</div><p>Nenhum resultado encontrado.<br>Verifique se o <strong>nome</strong> est\u00e1 escrito corretamente.</p></div>';
    return;
  }

  var h="";var tN=false;

  R.forEach(function(r){
    if(norm(r.s)!=="ok")tN=true;
    h+='<div class="cd">';
    h+='<div class="nm">'+r.n+'</div>';
    h+='<div class="ir"><span class="il">Unidade:</span><span class="iv">'+r.u+'</span></div>';
    h+='<div class="ir"><span class="il">Trimestre:</span><span class="iv">4\u00ba trimestre (outubro/novembro/dezembro)</span></div>';
    h+='<div class="ir"><span class="il">Status:</span><span class="iv"><span class="bg '+cls(r.s)+'">'+emo(r.s)+' '+r.s+'</span></span></div>';
    h+='</div>';
  });

  if(tN){
    h+='<div class="ap">';
    h+='<p>\u26A0\uFE0F <strong>Aten\u00e7\u00e3o:</strong> Voc\u00ea possui pend\u00eancias no 4\u00ba trimestre.</p>';
    h+='<p>Entre em contato com o <strong>Suporte Multiplicadores no WhatsApp</strong> para regularizar sua situa\u00e7\u00e3o.</p>';
    h+='</div>';
  }

  rv.innerHTML=h;
}

document.getElementById("nm").addEventListener("keypress",function(e){
  if(e.key==="Enter")buscar();
});
</script>
</body>
</html>
O que esse novo index.html corrige
Força o carregamento dos dados novos (dados.js?v=4tri), eliminando o cache antigo do navegador.

Busca por parte do nome: basta digitar 3 ou mais letras (ex.: HELOYSA) para listar os resultados com a Unidade e o Status (✅ OK ou ❌ NÃO).

Se mesmo após colar o index.html e aguardar 2 minutos ainda não aparecer, me diga o que aparece na tela (ou mande um print) que eu identifico na hora.

Preciso do código com os nomes/unidades/status

Abaixo está o código completo do arquivo dados.js com todos os 404 registros (nomes, unidades e status — onde 0 = OK e 1 = NÃO), pronto para colar no GitHub:   
dados.js

JavaScript
var DADOS=[{"n":"HELOYSA BEATRIZ CARVALHO","s":0,"u":"AGUA VERDE - PR"},{"n":"ANDRESSA WORMSBECKER GRAF","s":1,"u":"AHU - PR"},{"n":"FABIANA GONÇALVES ANACLETO","s":0,"u":"ALMIRANTE TAMANDARE - PR"},{"n":"ELLEN EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},{"n":"KELY MARIA CEVITEREZA EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},{"n":"CARLA DANTAS ALVES BUENO (KIKA)","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"ELIZ REGINA GIACOMINI","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"KAREN JACQUELINE DOS SANTOS","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"MARIELLA MARTINS ALVES DE OLIVEIRA","s":0,"u":"ALPHAVILLE MURANO - SP"},{"n":"ANDRESSA RAIANE DO COUTO","s":0,"u":"ALTO DA XV - PR"},{"n":"MARIA EDUARDA GUISSONI OLIVEIRA","s":1,"u":"AMERICANA - SP"},{"n":"MARIANA APARECIDA BOCHNIE","s":1,"u":"AMERICANA - SP"},{"n":"SUZANA KOSMOS CAMPOS","s":0,"u":"AMERICANA - SP"},{"n":"THAMARA TCACHENCO DOS SANTOS","s":0,"u":"AMERICANA - SP"},{"n":"VITORIA VIEIRA SOARES JACOB","s":0,"u":"AMERICANA AV PAULISTA - SP"},{"n":"ANA LUIZA SILVA COTRIM","s":1,"u":"ANAPOLIS - GO"},{"n":"RENATA BRITO DE OLIVEIRA SEGURA","s":0,"u":"ANÁLIA FRANCO - SP"},{"n":"PATRICIA CAVALHEIRO DE MEIRA","s":0,"u":"APUCARANA - PR"},{"n":"KARYNNE OLIVEIRA DOS SANTOS","s":1,"u":"ARACATUBA - SP"},{"n":"ALINE SOARES FERNANDES","s":0,"u":"ARAPONGAS - PR"},{"n":"KARINA CRISTINA DA SILVA","s":1,"u":"ARAUCARIA - PR"},{"n":"JULIANA CRISTINA FURLANETTO GARCIA PINTO","s":1,"u":"ASSIS AV D ANTONIO - SP"},{"n":"ANNE KAROLLYNE DE OLIVEIRA MARTINS","s":1,"u":"AVENIDA DAS TORRES - PR"},{"n":"LARISSA CASTRO MATTOS","s":0,"u":"AVENIDA DAS TORRES - PR"},{"n":"GEOVANA KOTOVICZ DE OLIVEIRA","s":0,"u":"BACACHERI - PR"},{"n":"LETICE LUSIA URBANSKI FONTANELLA","s":0,"u":"BACACHERI - PR"},{"n":"LUISA AZAMBUJA ESPARTEL","s":1,"u":"BAGE - RS"},{"n":"EDUARDA DA SILVA COSTA DINIZ","s":0,"u":"BALNEARIO CAMBORIU - SC"},{"n":"KAROLAYNE SEMANN DE SOUZA","s":0,"u":"BALNEARIO PICARRAS – SC"},{"n":"ANDREIA SOUSA FERNANDES","s":0,"u":"BARRA DO GARCAS - MT"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":1,"u":"BARRA DO GARCAS - MT"},{"n":"BRENDA DA SILVA DOS ANJOS","s":0,"u":"BARREIRAS RENATO GONCALVES- BA"},{"n":"JANAINA ESTEVÃO","s":1,"u":"BATEL I - PR"},{"n":"LETICIA REIS DOS ANJOS","s":0,"u":"BATEL I - PR"},{"n":"ANA PAULA BISS","s":1,"u":"BATEL II - PR"},{"n":"JOYCE CRISTINA SILVA FERREIRA","s":0,"u":"BATEL II - PR"},{"n":"LECI BASTOS PEREIRA","s":1,"u":"BATEL II - PR"},{"n":"LUCAS BARROCO DA COSTA","s":0,"u":"BATEL II - PR"},{"n":"MILLENY MORAIS DA SILVA","s":0,"u":"BATEL II - PR"},{"n":"TAINARA VIERO NUNES","s":0,"u":"BATEL II - PR"},{"n":"MATHEUS SOUZA CARDOSO DOS SANTOS","s":0,"u":"BAURU - SP"},{"n":"LUCAS SANTHYAGO LIMA DA SILVA","s":1,"u":"BELEM - PA"},{"n":"FERNANDA NASCIMENTO MACHADO","s":0,"u":"BELEM MARCO - PA"},{"n":"GREICE RODRIGUES LOPES FERRARI","s":0,"u":"BENTO GONCALVES - RS"},{"n":"RAFAEL ALVES PESSOA","s":0,"u":"BH - BELVEDERE - MG"},{"n":"ANNA CAROLINA JANUARIO TOMASETTO","s":0,"u":"BH - LOURDES - MG"},{"n":"MICHELLE DE CASTRO LAUAR","s":1,"u":"BH - LOURDES - MG"},{"n":"WANESSA DE JESUS FERREIRA","s":0,"u":"BH - LOURDES - MG"},{"n":"DANIELLA CRISTINA NOGUEIRA BORGES","s":0,"u":"BH - RAJA - MG"},{"n":"EDUARDA ALVES DE MIRANDA","s":0,"u":"BH ANCHIETA - MG"},{"n":"AURÉLIO TEODORO SOARES SILVA","s":0,"u":"BH FUNCIONÁRIOS - MG"},{"n":"ANA FLAVIA DO COUTO TARABAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},{"n":"MARIANA RODRIGUES TABARAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},{"n":"MARIANA MARTENDAL CABRAL","s":0,"u":"BIGUACU - SC"},{"n":"HELEN CAROLINE MARTINS","s":1,"u":"BLUMENAU - SC"},{"n":"LUIZA TEIXEIRA RECH","s":0,"u":"BLUMENAU - SC"},{"n":"SOFIA VANELLI","s":0,"u":"BLUMENAU - SC"},{"n":"CAROLINE SILVA DE AMORIM","s":0,"u":"BRACO DO NORTE CENTRO - SC"},{"n":"FERNANDA BATISTA CAVALHEIRO","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},{"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},{"n":"LUCIENE CRISTINA DE OLIVEIRA MONTAGNINI","s":0,"u":"BRASILIA - DF"},{"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":1,"u":"BRASILIA - DF"},{"n":"MAYARA PEREIRA","s":1,"u":"BRUSQUE - SC"},{"n":"DAIANA VIANNA DAS GRAÇAS","s":0,"u":"C GOYTACAZES PQ TAMANDARE - RJ"},{"n":"GABRIELE PIGOZZI REIS","s":1,"u":"CACADOR - SC"},{"n":"MAYARA NOVAK CALSOLARI","s":1,"u":"CACADOR - SC"},{"n":"IASMIM CRISTINA DE PAULA DA SILVA","s":0,"u":"CACOAL CENTRO - RO"},{"n":"BRUNA MORAIS STICA","s":0,"u":"CAJURU - PR"},{"n":"JOSIANE CRISTINA GOTARDO","s":0,"u":"CAMBORIU - SC"},{"n":"PATRICIA PAIVA PEREIRA","s":0,"u":"CAMBORIU - SC"},{"n":"MARIA EDUARDA MELHADO VERGINIO","s":0,"u":"CAMBÉ CENTRO - PR"},{"n":"ÉTORE LOURENÇO SPEZAMIGLIO","s":0,"u":"CAMPINA GRANDE CATOLE - PB"},{"n":"DANIELA RAMOS","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"JULIA PARDINI FRANÇA","s":0,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"LARISSA RAFAELLE GAIOSKI MARINHO","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},{"n":"CATIA DA SILVA COELHO MOREIRA","s":0,"u":"CAMPINAS - SP"},{"n":"CAMILA MORENO","s":0,"u":"CAMPINAS TAQUARAL - SP"},{"n":"JOÃO VICTOR ANTUNES DORNELES MENDONÇA","s":0,"u":"CAMPO GRANDE - MS"},{"n":"TAIS PEREZ DE MELO","s":1,"u":"CAMPO GRANDE - MS"},{"n":"JULIANA DOS SANTOS SANTANA","s":0,"u":"CAMPO GRANDE - RJ"},{"n":"MARCELE SILVA BRASIL SAMPAIO","s":0,"u":"CAMPO GRANDE - RJ"},{"n":"JANAINA VIANA DE AMORIM","s":0,"u":"CAMPO GRANDE CENTRO - MS"},{"n":"TATIANE APARECIDA DE SOUZA NASCIMENTO","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN - MS"},{"n":"MARIANE SOUZA LUCAS MANDU","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN- MS"},{"n":"REINALDO CARRETONI FIGLIOLINO","s":0,"u":"CAMPO GRANDE II - MS"},{"n":"TASSIANE ALEXIA LEANDRO DE AZEVEDO","s":0,"u":"CAMPO GRANDE JD AUTONOMISTA - MS"},{"n":"ELOIZE BEATRIZ POLISTCHUK","s":1,"u":"CAMPO LARGO - PR"},{"n":"ERICA RENALDIN","s":0,"u":"CAMPO LARGO - PR"},{"n":"FERNANDA CRISTINA GABRIEL RODRIGUES DA SILVA","s":0,"u":"CAMPO LARGO - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CAMPO MOURAO - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":0,"u":"CAMPO MOURAO - PR"},{"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":0,"u":"CAMPO VERDE - MT"},{"n":"PRINCIA COSTA SOUZA","s":0,"u":"CAMPOS DOS GOYTACAZES - RJ"},{"n":"DHIEYNI JANINI DOS SANTOS COIMBRA","s":0,"u":"CANOAS - RS"},{"n":"EMANUELE DOS SANTOS BORCATE","s":1,"u":"CANOINHAS - SC"},{"n":"JULIANA BRESSANELLI FINGER","s":0,"u":"CAPAO DA CANOA - RS"},{"n":"ARIANE APARECIDA DA SILVA DE MACEDO","s":0,"u":"CAPAO RASO - PR"},{"n":"AMANDA ROSSONI ZENI","s":1,"u":"CASCAVEL - PR"},{"n":"TATIANA DE FATIMA BOTELHO","s":0,"u":"CASCAVEL - PR"},{"n":"TIAGO QUADROS DOS SANTOS","s":0,"u":"CASTRO - PR"},{"n":"SILVANA LOIDE SPITZER","s":0,"u":"CAXIAS DO SUL - RS"},{"n":"AMANDA PANTOJA DE ASSUNCAO","s":0,"u":"CHAMPAGNAT - PR"},{"n":"KAUANI MARTINELLI PEREIRA","s":0,"u":"CHAPECO - SC"},{"n":"MAIRA MARA GROSBELLI","s":0,"u":"CHAPECO - SC"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CIANORTE - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"CIANORTE - PR"},{"n":"SANDRA MARA CIRINO","s":0,"u":"CIANORTE - PR"},{"n":"NATASHA MARTINI","s":0,"u":"COLOMBO - PR"},{"n":"KEMILI CAROLINI AZEVEDO","s":1,"u":"CONCORDIA - SC"},{"n":"PAULA LIONELLA DE KASSIA CHAVES SOUZA","s":0,"u":"CONS. LAFAIETE CENTRO - MG"},{"n":"TAILANE PRISCILLA ALVES FREITAS","s":0,"u":"CONTAGEM - MG"},{"n":"JAMILE DA SILVA SERAFIM","s":0,"u":"CRICIUMA - SC"},{"n":"KARINA VASCONSELOS CARDOSO","s":0,"u":"CRICIUMA - SC"},{"n":"LAVINIA DE FÁTIMA SILVA DE SOUZA","s":0,"u":"CUIABA - MT"},{"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"CUIABA - MT"},{"n":"VANESSA DE LIMA LEANDRO","s":0,"u":"CURITIBANOS - SC"},{"n":"BEATRIZ SCHULTZ RUMOR","s":1,"u":"CWB - AGUA VERDE - PR"},{"n":"ANA BEATRIZ DE OLIVEIRA LIMA","s":0,"u":"CWB - CENTRO - PR"},{"n":"BRUNA VANESSA DOS SANTOS DE OLIVEIRA","s":0,"u":"CWB - CENTRO - PR"},{"n":"EMILI FERREIRA DE BARROS","s":1,"u":"CWB - CENTRO - PR"},{"n":"LOUISE FERNANDA SOARES EUZEBIO","s":1,"u":"CWB - CENTRO - PR"},{"n":"ALINE CRISTINA DE OLIVEIRA","s":1,"u":"CWB - ESTACAO - PR"},{"n":"RITA DE CÁSSIA KNOLL","s":1,"u":"CWB - ESTACAO - PR"},{"n":"VIVIANE DA SILVA CAVALCANTE","s":0,"u":"CWB - FAZENDINHA - PR"},{"n":"ISABELLA CRISTINA RIBEIRO DE SIQUEIRA","s":0,"u":"CWB - HUGO LANGE - PR"},{"n":"FRANCIELE TOBLER","s":1,"u":"CWB - UBERABA - PR"},{"n":"MAYARA RISSON NESI","s":0,"u":"DOIS VIZINHOS - CENTRO"},{"n":"GEOVANA MARIA SANTOS GIARETA","s":0,"u":"DOURADOS - MS"},{"n":"TAIS PEREZ DE MELO","s":1,"u":"DOURADOS - MS"},{"n":"NATHALIA BELFORT COELHO PEREIRA","s":0,"u":"ECOVILLE - PR"},{"n":"SANDRA CEZINANDO DO PRADO","s":0,"u":"ECOVILLE - PR"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"ERECHIM - RS"},{"n":"MÔNICA RODRIGUES DA SILVA","s":1,"u":"ERECHIM - RS"},{"n":"RAPHAELA BARANKIEVICZ","s":0,"u":"FAZ. RIO GRANDE EUCALIPTOS -PR"},{"n":"EVELYN FRANCINE DE LIMA","s":1,"u":"FAZENDA RIO GRANDE - PR"},{"n":"MAYSA CRISTINA DA SILVA DAS NEVES","s":0,"u":"FAZENDA RIO GRANDE - PR"},{"n":"MIRELA DOMINGOS DE OLIVEIRA","s":0,"u":"FORTALEZA - CE"},{"n":"VIVIAN MARCELY LOBO PENA","s":0,"u":"FORTALEZA - CE"},{"n":"ALINE CRISTIANE FERREIRA DE OLIVEIRA","s":1,"u":"FORTALEZA EDSON QUEIROZ - CE"},{"n":"TAIS DE LIMA SILVA","s":0,"u":"FOZ DO IGUACU - PR"},{"n":"VITÓRIA LOUIZE DE SOUZA DOS SANTOS","s":1,"u":"FOZ DO IGUACU - PR"},{"n":"IAGO OLIVEIRA FRANÇA","s":0,"u":"GARANHUNS - PE"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"GARIBALDI - RS"},{"n":"TAIS RODRIGUES MARTINS","s":1,"u":"GASPAR - SC"},{"n":"CAMILA GOULART OLIVEIRA","s":0,"u":"GOIANIA - GO"},{"n":"THAIS CHRISTINA FERREIRA SOL","s":0,"u":"GOIANIA - GO"},{"n":"ANA LUISA BRITO DOS SANTOS","s":0,"u":"GOIANIA - JARDIM GOIAS - GO"},{"n":"EDUARDA MONTEIRO MACIEL","s":0,"u":"GOIANIA - PRACA DO SOL - GO"},{"n":"MARYANA DO AMARAL SALLA MACHADO","s":1,"u":"GOIANIA BUENO - GO"},{"n":"FLAVIA CRISTINA MENDES DA SILVA","s":0,"u":"GOIANIA MARISTA - GO"},{"n":"ISABELLI KUNHASKI FERREIRA","s":1,"u":"GRAMADO - RS"},{"n":"ARYELI ABADE NEPOMUCENO LEWIN","s":0,"u":"GUARAMIRIM - SC"},{"n":"KAUANI CAROLINE KLEIN","s":0,"u":"GUARAMIRIM - SC"},{"n":"MARIA VITÓRIA VISSOCI CAVAZANA","s":0,"u":"GUARAPUAVA - PR"},{"n":"SABRINA APARECIDA SOUZA HARDT","s":0,"u":"GUARAPUAVA - PR"},{"n":"BRUNA JORDELINO SILVESTRI","s":0,"u":"GUARATUBA - PR"},{"n":"EMILLY ANDRADE SEMENTE DA SILVA","s":0,"u":"GUARUJA - SP"},{"n":"MICAELLY ALEXANDRE DA SILVA LIMA","s":0,"u":"GUARULHOS - SP"},{"n":"EMANUELE CAROLINE OLIVEIRA NASCIMENTO","s":0,"u":"HAUER - PR"},{"n":"FLAVIANA MOREIRA DA SILVA CARDOSO","s":0,"u":"HAUER - PR"},{"n":"JULIANA LAYSA DOS SANTOS DE OLIVEIRA","s":0,"u":"HAUER - PR"},{"n":"LUÍZA KOTWSKI BONFIM","s":1,"u":"HAUER - PR"},{"n":"MARTA REGIANE MARTINS FERREIRA","s":1,"u":"HAUER - PR"},{"n":"STHEFANY AMANDA ROSA KOGITSKEI","s":1,"u":"HAUER - PR"},{"n":"NATHALIA DE PAULA ALFF","s":0,"u":"IMBITUBA - RS"},{"n":"METISA DARTORA DE AGUIAR","s":1,"u":"IMBITUBA - SC"},{"n":"ADRIANA MOULIN DE ALENCAR PICOLI","s":0,"u":"IMPERATRIZ AV. BER. SAYAO - MA"},{"n":"AMANDA BUENO BAUNER BACK","s":0,"u":"INDAIAL CENTRO - SC"},{"n":"SILVIA SOBUTKA","s":0,"u":"IRATI - PR"},{"n":"LAUANA KELLY SILVÉRIO AUGUSTO","s":0,"u":"ITAJAI - SC"},{"n":"RAQUEL MAZUREK DE SOUZA","s":0,"u":"ITAJAI - SC"},{"n":"WILLIAN RENAN XAVIER","s":1,"u":"ITAJAI - SC"},{"n":"MIKAELLY MOREIRA DA SILVA","s":0,"u":"ITAPEMA - SC"},{"n":"VITORIA CAMILI DA SILVA EUGENIO","s":1,"u":"ITAPEMA - SC"},{"n":"RYAN BORGES BARBOSA","s":0,"u":"ITAPERUNA CIDADE NOVA - RJ"},{"n":"HANNE KELLY P ELIAS RIBEIRO","s":0,"u":"ITAPOA - SC"},{"n":"ALINE CRISTINA PEREIRA","s":0,"u":"ITARARE - SP"},{"n":"FRANCIELLE DOS SANTOS DELFINO","s":0,"u":"ITUMBIARA - GO"},{"n":"JHULIANY HELENA DE ABREU PEREIRA","s":1,"u":"JAGUARIAIVA - PR"},{"n":"JULIANA DE CÁSSIA FERREIRA GOULART","s":1,"u":"JARAGUA DO SUL - BAEPENDI - SC"},{"n":"ANA CAROLINE ECKERT","s":0,"u":"JARAGUA DO SUL - VL NOVA - SC"},{"n":"INGRID DE OLIVEIRA CECCACCI","s":1,"u":"JARDIM PAULISTA - SP"},{"n":"JESSICA SABINO SIMOES","s":0,"u":"JARDIM SOCIAL - PR"},{"n":"EMANUELE DE JESUS RAMOS CORREIA","s":0,"u":"JOACABA CENTRO - SC"},{"n":"ANA LUIZA SOARES PRANDINI ASSIS","s":0,"u":"JOAO MONLEVADE CENTRO - MG"},{"n":"ANDERSON MATEUS RIBEIRO MARINI","s":1,"u":"JOINVILLE - AMERICA - SC"},{"n":"MARQUELLY BASTOS NASCIMENTO","s":0,"u":"JOINVILLE - AMERICA - SC"},{"n":"ANDRE LUIZ DOS SANTOS","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"JULIA GRACIETE PISKE","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"PAMELA SIMONE DA SILVA","s":0,"u":"JOINVILLE - ATIRADORES - SC"},{"n":"GIULIA FABIA RIBEIRO DE SIQUEIRA","s":0,"u":"JOINVILLE SANTO ANTONIO - SC"},{"n":"LAURA LOURENÇO SPEZAMIGLIO","s":0,"u":"JOÃO PESSOA TAMBAU- PB"},{"n":"GIULIANA OLIVEIRA GRANDE PANCINI","s":0,"u":"JUIZ DE FORA - MG"},{"n":"MARIAH DE OLIVEIRA FERREIRA MONEDEIRO","s":1,"u":"JUIZ DE FORA - MG"},{"n":"JANAINE DOS SANTOS","s":0,"u":"JUNDIAI - SP"},{"n":"AMANDA RAFAELE DA ROSA","s":1,"u":"JUVEVE - PR"},{"n":"LETICIA GABRIELLE PERINAZZO","s":0,"u":"JUVEVE - PR"},{"n":"JACKELINE DE AZEVEDO CANESTRARO","s":0,"u":"KENNEDY - PR"},{"n":"ISABELE APARECIDA MONTEIRO VENTURA","s":0,"u":"LAGES - SC"},{"n":"RAFAELA RIBEIRO DAS NEVES","s":0,"u":"LAGES - SC"},{"n":"AMANDA SANTA CRUZ GENTIL","s":0,"u":"LONDRINA - PR"},{"n":"DAYANE KEILA COMAS","s":1,"u":"LONDRINA CENTRO - PR"},{"n":"LUIS FERNANDO FURTADO DA CRUZ CARDOSO","s":0,"u":"LONDRINA CENTRO - PR"},{"n":"VITÓRIA HELENA GONÇALVES","s":1,"u":"LONDRINA CENTRO - PR"},{"n":"GABRIELA ROBERTA CANDIDO COSTA","s":0,"u":"LONDRINA ZONA NORTE - PR"},{"n":"RHUANA GONÇALVES RODRIGUES","s":0,"u":"LONDRINA ZONA NORTE - PR"},{"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"LUCAS DO RIO VERDE - MT"},{"n":"GABRIELLE SILVA DE OLIVEIRA","s":0,"u":"LUIS EDUARDO MAGALHAES - BA"},{"n":"IORRALLY QUEIROZ COSTA DE LIMA","s":1,"u":"MACEIO - AL"},{"n":"LAVÍNIA LAIS CALHEIROS REBOUÇAS SANTOS","s":0,"u":"MACEIO PAJUCARA - AL"},{"n":"LUIZA ANDRECOVICZ","s":0,"u":"MAFRA - SC"},{"n":"PATRICIA DE OLIVEIRA CARVALHO","s":1,"u":"MAFRA - SC"},{"n":"LETICIA EMANUELLI FABRO","s":1,"u":"MAL CANDIDO RONDON - PR"},{"n":"AMANDA CRISTINA MOURA DOS SANTOS","s":0,"u":"MANAUS - AM"},{"n":"BRUNA LUIZA DOS SANTOS","s":0,"u":"MARAU - RS"},{"n":"CLAUDINEIA FRANCISCO BATISTA","s":0,"u":"MARILIA POLON - SP"},{"n":"VANESSA BORGES JARDIM","s":0,"u":"MARINGA - PR"},{"n":"PRISCILA DI PAULA ARAUJO SILVA","s":0,"u":"MARINGA CARLOS BORGES - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":0,"u":"MARINGA CENTRO - PR"},{"n":"CAROLINE CORRÊA INGLÊZ","s":0,"u":"MARINGA CENTRO - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"MARINGA CENTRO - PR"},{"n":"JAINE REGINA DE OLIVEIRA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"JEANE STEFANE ALVES DE LIMA CARVALHO","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"LUANA GABRIELA SILVA DE SOUSA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},{"n":"KETLIN CRISTIANE STEMPINHAKI","s":1,"u":"MEDIANEIRA - PR"},{"n":"LUANA CRISTINA MAINARDI","s":0,"u":"MEDIANEIRA - PR"},{"n":"CLAUDIA MIMBELA FLORES","s":1,"u":"MERCES - PR"},{"n":"PAOLA CAROLINE ROCHA SANTIAGO","s":1,"u":"MERCES - PR"},{"n":"SHAINE REVUELTA YANEZ","s":0,"u":"MERCES - PR"},{"n":"ARTHUR PIMENTEL LISBOA","s":1,"u":"MIAMI - FL"},{"n":"CAMILA GABRIELA FERREIRA MONTEIRO MAIA","s":0,"u":"MURIAE - MG"},{"n":"HELIA DE ARAUJO GOMES","s":0,"u":"MURIAE - MG"},{"n":"JOSIANE DA SILVA MENDES","s":0,"u":"MURIAE - MG"},{"n":"YASMIN MENDES REIS","s":0,"u":"MURIAE BARRA - MG"},{"n":"KATIA DE MEDEIROS VALÉRIO","s":0,"u":"NATAL - RN"},{"n":"BRUNA GODOI TELLES CALUMBI DA SILVA","s":0,"u":"NAVEGANTES - SC"},{"n":"CRISTIANE VIANA DE AZEVEDO","s":0,"u":"NOVA IGUACU - RJ"},{"n":"ANDRESSA CORRÊA BATISTA","s":0,"u":"NOVA MUTUM - MT"},{"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"NOVA MUTUM - MT"},{"n":"MARLUANNY NAELLY LOPES DA SILVA","s":0,"u":"NOVA PARNAMIRIM - RN"},{"n":"GIOVANNA ESPIRINI VOLPI MEDEIROS","s":0,"u":"NOVO HAMBURGO - RS"},{"n":"SABRINA BETTINAZZI","s":0,"u":"OSASCO - SP"},{"n":"NICOLLY FERRAZ","s":1,"u":"OSASCO CENTRO - SP"},{"n":"NATASHA ZENARO DELLAMEA","s":0,"u":"OURINHOS - SP"},{"n":"ANGELICA LOPES DE FRAGA","s":0,"u":"PALHOCA - SC"},{"n":"MAYARA MELO SANTOS","s":0,"u":"PALMAS - PRACA GIRASSOIS - TO"},{"n":"JULIA RICO SENTOAMORE","s":0,"u":"PALMAS - TO"},{"n":"BRUNA PERSIN TAVARES DA SILVA","s":1,"u":"PARANAGUA - PR"},{"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"PARANAVAI - PR"},{"n":"EMILY CARLA MARRAFÃO INÁCIO DE CARVALHO","s":1,"u":"PARANAVAI - PR"},{"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"PARANAVAI - PR"},{"n":"ANDRESSA BORGES","s":0,"u":"PASSO FUNDO - RS"},{"n
Você interrompeu a resposta
Eles devem ser linha a linha

Seu arquivo dados-v2.js formatado linha a linha está pronto:

Ícone do app JS
dados-v2
var DADOS = [
  {"n":"HELOYSA BEATRIZ CARVALHO","s":0,"u":"AGUA VERDE - PR"},
  {"n":"ANDRESSA WORMSBECKER GRAF","s":1,"u":"AHU - PR"},
  {"n":"FABIANA GONÇALVES ANACLETO","s":0,"u":"ALMIRANTE TAMANDARE - PR"},
  {"n":"ELLEN EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},
  {"n":"KELY MARIA CEVITEREZA EMILIANO RAMOS","s":0,"u":"ALPHAVILLE BARUERI - SP"},
  {"n":"CARLA DANTAS ALVES BUENO (KIKA)","s":0,"u":"ALPHAVILLE MURANO - SP"},
  {"n":"ELIZ REGINA GIACOMINI","s":0,"u":"ALPHAVILLE MURANO - SP"},
  {"n":"KAREN JACQUELINE DOS SANTOS","s":0,"u":"ALPHAVILLE MURANO - SP"},
  {"n":"MARIELLA MARTINS ALVES DE OLIVEIRA","s":0,"u":"ALPHAVILLE MURANO - SP"},
  {"n":"ANDRESSA RAIANE DO COUTO","s":0,"u":"ALTO DA XV - PR"},
  {"n":"MARIA EDUARDA GUISSONI OLIVEIRA","s":1,"u":"AMERICANA - SP"},
  {"n":"MARIANA APARECIDA BOCHNIE","s":1,"u":"AMERICANA - SP"},
  {"n":"SUZANA KOSMOS CAMPOS","s":0,"u":"AMERICANA - SP"},
  {"n":"THAMARA TCACHENCO DOS SANTOS","s":0,"u":"AMERICANA - SP"},
  {"n":"VITORIA VIEIRA SOARES JACOB","s":0,"u":"AMERICANA AV PAULISTA - SP"},
  {"n":"ANA LUIZA SILVA COTRIM","s":1,"u":"ANAPOLIS - GO"},
  {"n":"RENATA BRITO DE OLIVEIRA SEGURA","s":0,"u":"ANÁLIA FRANCO - SP"},
  {"n":"PATRICIA CAVALHEIRO DE MEIRA","s":0,"u":"APUCARANA - PR"},
  {"n":"KARYNNE OLIVEIRA DOS SANTOS","s":1,"u":"ARACATUBA - SP"},
  {"n":"ALINE SOARES FERNANDES","s":0,"u":"ARAPONGAS - PR"},
  {"n":"KARINA CRISTINA DA SILVA","s":1,"u":"ARAUCARIA - PR"},
  {"n":"JULIANA CRISTINA FURLANETTO GARCIA PINTO","s":1,"u":"ASSIS AV D ANTONIO - SP"},
  {"n":"ANNE KAROLLYNE DE OLIVEIRA MARTINS","s":1,"u":"AVENIDA DAS TORRES - PR"},
  {"n":"LARISSA CASTRO MATTOS","s":0,"u":"AVENIDA DAS TORRES - PR"},
  {"n":"GEOVANA KOTOVICZ DE OLIVEIRA","s":0,"u":"BACACHERI - PR"},
  {"n":"LETICE LUSIA URBANSKI FONTANELLA","s":0,"u":"BACACHERI - PR"},
  {"n":"LUISA AZAMBUJA ESPARTEL","s":1,"u":"BAGE - RS"},
  {"n":"EDUARDA DA SILVA COSTA DINIZ","s":0,"u":"BALNEARIO CAMBORIU - SC"},
  {"n":"KAROLAYNE SEMANN DE SOUZA","s":0,"u":"BALNEARIO PICARRAS – SC"},
  {"n":"ANDREIA SOUSA FERNANDES","s":0,"u":"BARRA DO GARCAS - MT"},
  {"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":1,"u":"BARRA DO GARCAS - MT"},
  {"n":"BRENDA DA SILVA DOS ANJOS","s":0,"u":"BARREIRAS RENATO GONCALVES- BA"},
  {"n":"JANAINA ESTEVÃO","s":1,"u":"BATEL I - PR"},
  {"n":"LETICIA REIS DOS ANJOS","s":0,"u":"BATEL I - PR"},
  {"n":"ANA PAULA BISS","s":1,"u":"BATEL II - PR"},
  {"n":"JOYCE CRISTINA SILVA FERREIRA","s":0,"u":"BATEL II - PR"},
  {"n":"LECI BASTOS PEREIRA","s":1,"u":"BATEL II - PR"},
  {"n":"LUCAS BARROCO DA COSTA","s":0,"u":"BATEL II - PR"},
  {"n":"MILLENY MORAIS DA SILVA","s":0,"u":"BATEL II - PR"},
  {"n":"TAINARA VIERO NUNES","s":0,"u":"BATEL II - PR"},
  {"n":"MATHEUS SOUZA CARDOSO DOS SANTOS","s":0,"u":"BAURU - SP"},
  {"n":"LUCAS SANTHYAGO LIMA DA SILVA","s":1,"u":"BELEM - PA"},
  {"n":"FERNANDA NASCIMENTO MACHADO","s":0,"u":"BELEM MARCO - PA"},
  {"n":"GREICE RODRIGUES LOPES FERRARI","s":0,"u":"BENTO GONCALVES - RS"},
  {"n":"RAFAEL ALVES PESSOA","s":0,"u":"BH - BELVEDERE - MG"},
  {"n":"ANNA CAROLINA JANUARIO TOMASETTO","s":0,"u":"BH - LOURDES - MG"},
  {"n":"MICHELLE DE CASTRO LAUAR","s":1,"u":"BH - LOURDES - MG"},
  {"n":"WANESSA DE JESUS FERREIRA","s":0,"u":"BH - LOURDES - MG"},
  {"n":"DANIELLA CRISTINA NOGUEIRA BORGES","s":0,"u":"BH - RAJA - MG"},
  {"n":"EDUARDA ALVES DE MIRANDA","s":0,"u":"BH ANCHIETA - MG"},
  {"n":"AURÉLIO TEODORO SOARES SILVA","s":0,"u":"BH FUNCIONÁRIOS - MG"},
  {"n":"ANA FLAVIA DO COUTO TARABAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},
  {"n":"MARIANA RODRIGUES TABARAL","s":1,"u":"BH NOVA LIMA VILA DA SERRA - MG"},
  {"n":"MARIANA MARTENDAL CABRAL","s":0,"u":"BIGUACU - SC"},
  {"n":"HELEN CAROLINE MARTINS","s":1,"u":"BLUMENAU - SC"},
  {"n":"LUIZA TEIXEIRA RECH","s":0,"u":"BLUMENAU - SC"},
  {"n":"SOFIA VANELLI","s":0,"u":"BLUMENAU - SC"},
  {"n":"CAROLINE SILVA DE AMORIM","s":0,"u":"BRACO DO NORTE CENTRO - SC"},
  {"n":"FERNANDA BATISTA CAVALHEIRO","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},
  {"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":0,"u":"BRASILIA - AGUAS CLARAS - DF"},
  {"n":"LUCIENE CRISTINA DE OLIVEIRA MONTAGNINI","s":0,"u":"BRASILIA - DF"},
  {"n":"PAULO ALEXANDRE DA FONSECA ARIOZA","s":1,"u":"BRASILIA - DF"},
  {"n":"MAYARA PEREIRA","s":1,"u":"BRUSQUE - SC"},
  {"n":"DAIANA VIANNA DAS GRAÇAS","s":0,"u":"C GOYTACAZES PQ TAMANDARE - RJ"},
  {"n":"GABRIELE PIGOZZI REIS","s":1,"u":"CACADOR - SC"},
  {"n":"MAYARA NOVAK CALSOLARI","s":1,"u":"CACADOR - SC"},
  {"n":"IASMIM CRISTINA DE PAULA DA SILVA","s":0,"u":"CACOAL CENTRO - RO"},
  {"n":"BRUNA MORAIS STICA","s":0,"u":"CAJURU - PR"},
  {"n":"JOSIANE CRISTINA GOTARDO","s":0,"u":"CAMBORIU - SC"},
  {"n":"PATRICIA PAIVA PEREIRA","s":0,"u":"CAMBORIU - SC"},
  {"n":"MARIA EDUARDA MELHADO VERGINIO","s":0,"u":"CAMBÉ CENTRO - PR"},
  {"n":"ÉTORE LOURENÇO SPEZAMIGLIO","s":0,"u":"CAMPINA GRANDE CATOLE - PB"},
  {"n":"DANIELA RAMOS","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},
  {"n":"JULIA PARDINI FRANÇA","s":0,"u":"CAMPINAS - NOVA CAMPINAS - SP"},
  {"n":"LARISSA RAFAELLE GAIOSKI MARINHO","s":1,"u":"CAMPINAS - NOVA CAMPINAS - SP"},
  {"n":"CATIA DA SILVA COELHO MOREIRA","s":0,"u":"CAMPINAS - SP"},
  {"n":"CAMILA MORENO","s":0,"u":"CAMPINAS TAQUARAL - SP"},
  {"n":"JOÃO VICTOR ANTUNES DORNELES MENDONÇA","s":0,"u":"CAMPO GRANDE - MS"},
  {"n":"TAIS PEREZ DE MELO","s":1,"u":"CAMPO GRANDE - MS"},
  {"n":"JULIANA DOS SANTOS SANTANA","s":0,"u":"CAMPO GRANDE - RJ"},
  {"n":"MARCELE SILVA BRASIL SAMPAIO","s":0,"u":"CAMPO GRANDE - RJ"},
  {"n":"JANAINA VIANA DE AMORIM","s":0,"u":"CAMPO GRANDE CENTRO - MS"},
  {"n":"TATIANE APARECIDA DE SOUZA NASCIMENTO","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN - MS"},
  {"n":"MARIANE SOUZA LUCAS MANDU","s":0,"u":"CAMPO GRANDE ELIAS ZAHRAN- MS"},
  {"n":"REINALDO CARRETONI FIGLIOLINO","s":0,"u":"CAMPO GRANDE II - MS"},
  {"n":"TASSIANE ALEXIA LEANDRO DE AZEVEDO","s":0,"u":"CAMPO GRANDE JD AUTONOMISTA - MS"},
  {"n":"ELOIZE BEATRIZ POLISTCHUK","s":1,"u":"CAMPO LARGO - PR"},
  {"n":"ERICA RENALDIN","s":0,"u":"CAMPO LARGO - PR"},
  {"n":"FERNANDA CRISTINA GABRIEL RODRIGUES DA SILVA","s":0,"u":"CAMPO LARGO - PR"},
  {"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CAMPO MOURAO - PR"},
  {"n":"FRANCIELLE PEREIRA PRESTES","s":0,"u":"CAMPO MOURAO - PR"},
  {"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":0,"u":"CAMPO VERDE - MT"},
  {"n":"PRINCIA COSTA SOUZA","s":0,"u":"CAMPOS DOS GOYTACAZES - RJ"},
  {"n":"DHIEYNI JANINI DOS SANTOS COIMBRA","s":0,"u":"CANOAS - RS"},
  {"n":"EMANUELE DOS SANTOS BORCATE","s":1,"u":"CANOINHAS - SC"},
  {"n":"JULIANA BRESSANELLI FINGER","s":0,"u":"CAPAO DA CANOA - RS"},
  {"n":"ARIANE APARECIDA DA SILVA DE MACEDO","s":0,"u":"CAPAO RASO - PR"},
  {"n":"AMANDA ROSSONI ZENI","s":1,"u":"CASCAVEL - PR"},
  {"n":"TATIANA DE FATIMA BOTELHO","s":0,"u":"CASCAVEL - PR"},
  {"n":"TIAGO QUADROS DOS SANTOS","s":0,"u":"CASTRO - PR"},
  {"n":"SILVANA LOIDE SPITZER","s":0,"u":"CAXIAS DO SUL - RS"},
  {"n":"AMANDA PANTOJA DE ASSUNCAO","s":0,"u":"CHAMPAGNAT - PR"},
  {"n":"KAUANI MARTINELLI PEREIRA","s":0,"u":"CHAPECO - SC"},
  {"n":"MAIRA MARA GROSBELLI","s":0,"u":"CHAPECO - SC"},
  {"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"CIANORTE - PR"},
  {"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"CIANORTE - PR"},
  {"n":"SANDRA MARA CIRINO","s":0,"u":"CIANORTE - PR"},
  {"n":"NATASHA MARTINI","s":0,"u":"COLOMBO - PR"},
  {"n":"KEMILI CAROLINI AZEVEDO","s":1,"u":"CONCORDIA - SC"},
  {"n":"PAULA LIONELLA DE KASSIA CHAVES SOUZA","s":0,"u":"CONS. LAFAIETE CENTRO - MG"},
  {"n":"TAILANE PRISCILLA ALVES FREITAS","s":0,"u":"CONTAGEM - MG"},
  {"n":"JAMILE DA SILVA SERAFIM","s":0,"u":"CRICIUMA - SC"},
  {"n":"KARINA VASCONSELOS CARDOSO","s":0,"u":"CRICIUMA - SC"},
  {"n":"LAVINIA DE FÁTIMA SILVA DE SOUZA","s":0,"u":"CUIABA - MT"},
  {"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"CUIABA - MT"},
  {"n":"VANESSA DE LIMA LEANDRO","s":0,"u":"CURITIBANOS - SC"},
  {"n":"BEATRIZ SCHULTZ RUMOR","s":1,"u":"CWB - AGUA VERDE - PR"},
  {"n":"ANA BEATRIZ DE OLIVEIRA LIMA","s":0,"u":"CWB - CENTRO - PR"},
  {"n":"BRUNA VANESSA DOS SANTOS DE OLIVEIRA","s":0,"u":"CWB - CENTRO - PR"},
  {"n":"EMILI FERREIRA DE BARROS","s":1,"u":"CWB - CENTRO - PR"},
  {"n":"LOUISE FERNANDA SOARES EUZEBIO","s":1,"u":"CWB - CENTRO - PR"},
  {"n":"ALINE CRISTINA DE OLIVEIRA","s":1,"u":"CWB - ESTACAO - PR"},
  {"n":"RITA DE CÁSSIA KNOLL","s":1,"u":"CWB - ESTACAO - PR"},
  {"n":"VIVIANE DA SILVA CAVALCANTE","s":0,"u":"CWB - FAZENDINHA - PR"},
  {"n":"ISABELLA CRISTINA RIBEIRO DE SIQUEIRA","s":0,"u":"CWB - HUGO LANGE - PR"},
  {"n":"FRANCIELE TOBLER","s":1,"u":"CWB - UBERABA - PR"},
  {"n":"MAYARA RISSON NESI","s":0,"u":"DOIS VIZINHOS - CENTRO"},
  {"n":"GEOVANA MARIA SANTOS GIARETA","s":0,"u":"DOURADOS - MS"},
  {"n":"TAIS PEREZ DE MELO","s":1,"u":"DOURADOS - MS"},
  {"n":"NATHALIA BELFORT COELHO PEREIRA","s":0,"u":"ECOVILLE - PR"},
  {"n":"SANDRA CEZINANDO DO PRADO","s":0,"u":"ECOVILLE - PR"},
  {"n":"METISA DARTORA DE AGUIAR","s":1,"u":"ERECHIM - RS"},
  {"n":"MÔNICA RODRIGUES DA SILVA","s":1,"u":"ERECHIM - RS"},
  {"n":"RAPHAELA BARANKIEVICZ","s":0,"u":"FAZ. RIO GRANDE EUCALIPTOS -PR"},
  {"n":"EVELYN FRANCINE DE LIMA","s":1,"u":"FAZENDA RIO GRANDE - PR"},
  {"n":"MAYSA CRISTINA DA SILVA DAS NEVES","s":0,"u":"FAZENDA RIO GRANDE - PR"},
  {"n":"MIRELA DOMINGOS DE OLIVEIRA","s":0,"u":"FORTALEZA - CE"},
  {"n":"VIVIAN MARCELY LOBO PENA","s":0,"u":"FORTALEZA - CE"},
  {"n":"ALINE CRISTIANE FERREIRA DE OLIVEIRA","s":1,"u":"FORTALEZA EDSON QUEIROZ - CE"},
  {"n":"TAIS DE LIMA SILVA","s":0,"u":"FOZ DO IGUACU - PR"},
  {"n":"VITÓRIA LOUIZE DE SOUZA DOS SANTOS","s":1,"u":"FOZ DO IGUACU - PR"},
  {"n":"IAGO OLIVEIRA FRANÇA","s":0,"u":"GARANHUNS - PE"},
  {"n":"METISA DARTORA DE AGUIAR","s":1,"u":"GARIBALDI - RS"},
  {"n":"TAIS RODRIGUES MARTINS","s":1,"u":"GASPAR - SC"},
  {"n":"CAMILA GOULART OLIVEIRA","s":0,"u":"GOIANIA - GO"},
  {"n":"THAIS CHRISTINA FERREIRA SOL","s":0,"u":"GOIANIA - GO"},
  {"n":"ANA LUISA BRITO DOS SANTOS","s":0,"u":"GOIANIA - JARDIM GOIAS - GO"},
  {"n":"EDUARDA MONTEIRO MACIEL","s":0,"u":"GOIANIA - PRACA DO SOL - GO"},
  {"n":"MARYANA DO AMARAL SALLA MACHADO","s":1,"u":"GOIANIA BUENO - GO"},
  {"n":"FLAVIA CRISTINA MENDES DA SILVA","s":0,"u":"GOIANIA MARISTA - GO"},
  {"n":"ISABELLI KUNHASKI FERREIRA","s":1,"u":"GRAMADO - RS"},
  {"n":"ARYELI ABADE NEPOMUCENO LEWIN","s":0,"u":"GUARAMIRIM - SC"},
  {"n":"KAUANI CAROLINE KLEIN","s":0,"u":"GUARAMIRIM - SC"},
  {"n":"MARIA VITÓRIA VISSOCI CAVAZANA","s":0,"u":"GUARAPUAVA - PR"},
  {"n":"SABRINA APARECIDA SOUZA HARDT","s":0,"u":"GUARAPUAVA - PR"},
  {"n":"BRUNA JORDELINO SILVESTRI","s":0,"u":"GUARATUBA - PR"},
  {"n":"EMILLY ANDRADE SEMENTE DA SILVA","s":0,"u":"GUARUJA - SP"},
  {"n":"MICAELLY ALEXANDRE DA SILVA LIMA","s":0,"u":"GUARULHOS - SP"},
  {"n":"EMANUELE CAROLINE OLIVEIRA NASCIMENTO","s":0,"u":"HAUER - PR"},
  {"n":"FLAVIANA MOREIRA DA SILVA CARDOSO","s":0,"u":"HAUER - PR"},
  {"n":"JULIANA LAYSA DOS SANTOS DE OLIVEIRA","s":0,"u":"HAUER - PR"},
  {"n":"LUÍZA KOTWSKI BONFIM","s":1,"u":"HAUER - PR"},
  {"n":"MARTA REGIANE MARTINS FERREIRA","s":1,"u":"HAUER - PR"},
  {"n":"STHEFANY AMANDA ROSA KOGITSKEI","s":1,"u":"HAUER - PR"},
  {"n":"NATHALIA DE PAULA ALFF","s":0,"u":"IMBITUBA - RS"},
  {"n":"METISA DARTORA DE AGUIAR","s":1,"u":"IMBITUBA - SC"},
  {"n":"ADRIANA MOULIN DE ALENCAR PICOLI","s":0,"u":"IMPERATRIZ AV. BER. SAYAO - MA"},
  {"n":"AMANDA BUENO BAUNER BACK","s":0,"u":"INDAIAL CENTRO - SC"},
  {"n":"SILVIA SOBUTKA","s":0,"u":"IRATI - PR"},
  {"n":"LAUANA KELLY SILVÉRIO AUGUSTO","s":0,"u":"ITAJAI - SC"},
  {"n":"RAQUEL MAZUREK DE SOUZA","s":0,"u":"ITAJAI - SC"},
  {"n":"WILLIAN RENAN XAVIER","s":1,"u":"ITAJAI - SC"},
  {"n":"MIKAELLY MOREIRA DA SILVA","s":0,"u":"ITAPEMA - SC"},
  {"n":"VITORIA CAMILI DA SILVA EUGENIO","s":1,"u":"ITAPEMA - SC"},
  {"n":"RYAN BORGES BARBOSA","s":0,"u":"ITAPERUNA CIDADE NOVA - RJ"},
  {"n":"HANNE KELLY P ELIAS RIBEIRO","s":0,"u":"ITAPOA - SC"},
  {"n":"ALINE CRISTINA PEREIRA","s":0,"u":"ITARARE - SP"},
  {"n":"FRANCIELLE DOS SANTOS DELFINO","s":0,"u":"ITUMBIARA - GO"},
  {"n":"JHULIANY HELENA DE ABREU PEREIRA","s":1,"u":"JAGUARIAIVA - PR"},
  {"n":"JULIANA DE CÁSSIA FERREIRA GOULART","s":1,"u":"JARAGUA DO SUL - BAEPENDI - SC"},
  {"n":"ANA CAROLINE ECKERT","s":0,"u":"JARAGUA DO SUL - VL NOVA - SC"},
  {"n":"INGRID DE OLIVEIRA CECCACCI","s":1,"u":"JARDIM PAULISTA - SP"},
  {"n":"JESSICA SABINO SIMOES","s":0,"u":"JARDIM SOCIAL - PR"},
  {"n":"EMANUELE DE JESUS RAMOS CORREIA","s":0,"u":"JOACABA CENTRO - SC"},
  {"n":"ANA LUIZA SOARES PRANDINI ASSIS","s":0,"u":"JOAO MONLEVADE CENTRO - MG"},
  {"n":"ANDERSON MATEUS RIBEIRO MARINI","s":1,"u":"JOINVILLE - AMERICA - SC"},
  {"n":"MARQUELLY BASTOS NASCIMENTO","s":0,"u":"JOINVILLE - AMERICA - SC"},
  {"n":"ANDRE LUIZ DOS SANTOS","s":0,"u":"JOINVILLE - ATIRADORES - SC"},
  {"n":"JULIA GRACIETE PISKE","s":0,"u":"JOINVILLE - ATIRADORES - SC"},
  {"n":"PAMELA SIMONE DA SILVA","s":0,"u":"JOINVILLE - ATIRADORES - SC"},
  {"n":"GIULIA FABIA RIBEIRO DE SIQUEIRA","s":0,"u":"JOINVILLE SANTO ANTONIO - SC"},
  {"n":"LAURA LOURENÇO SPEZAMIGLIO","s":0,"u":"JOÃO PESSOA TAMBAU- PB"},
  {"n":"GIULIANA OLIVEIRA GRANDE PANCINI","s":0,"u":"JUIZ DE FORA - MG"},
  {"n":"MARIAH DE OLIVEIRA FERREIRA MONEDEIRO","s":1,"u":"JUIZ DE FORA - MG"},
  {"n":"JANAINE DOS SANTOS","s":0,"u":"JUNDIAI - SP"},
  {"n":"AMANDA RAFAELE DA ROSA","s":1,"u":"JUVEVE - PR"},
  {"n":"LETICIA GABRIELLE PERINAZZO","s":0,"u":"JUVEVE - PR"},
  {"n":"JACKELINE DE AZEVEDO CANESTRARO","s":0,"u":"KENNEDY - PR"},
  {"n":"ISABELE APARECIDA MONTEIRO VENTURA","s":0,"u":"LAGES - SC"},
  {"n":"RAFAELA RIBEIRO DAS NEVES","s":0,"u":"LAGES - SC"},
  {"n":"AMANDA SANTA CRUZ GENTIL","s":0,"u":"LONDRINA - PR"},
  {"n":"DAYANE KEILA COMAS","s":1,"u":"LONDRINA CENTRO - PR"},
  {"n":"LUIS FERNANDO FURTADO DA CRUZ CARDOSO","s":0,"u":"LONDRINA CENTRO - PR"},
  {"n":"VITÓRIA HELENA GONÇALVES","s":1,"u":"LONDRINA CENTRO - PR"},
  {"n":"GABRIELA ROBERTA CANDIDO COSTA","s":0,"u":"LONDRINA ZONA NORTE - PR"},
  {"n":"RHUANA GONÇALVES RODRIGUES","s":0,"u":"LONDRINA ZONA NORTE - PR"},
  {"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"LUCAS DO RIO VERDE - MT"},
  {"n":"GABRIELLE SILVA DE OLIVEIRA","s":0,"u":"LUIS EDUARDO MAGALHAES - BA"},
  {"n":"IORRALLY QUEIROZ COSTA DE LIMA","s":1,"u":"MACEIO - AL"},
  {"n":"LAVÍNIA LAIS CALHEIROS REBOUÇAS SANTOS","s":0,"u":"MACEIO PAJUCARA - AL"},
  {"n":"LUIZA ANDRECOVICZ","s":0,"u":"MAFRA - SC"},
  {"n":"PATRICIA DE OLIVEIRA CARVALHO","s":1,"u":"MAFRA - SC"},
  {"n":"LETICIA EMANUELLI FABRO","s":1,"u":"MAL CANDIDO RONDON - PR"},
  {"n":"AMANDA CRISTINA MOURA DOS SANTOS","s":0,"u":"MANAUS - AM"},
  {"n":"BRUNA LUIZA DOS SANTOS","s":0,"u":"MARAU - RS"},
  {"n":"CLAUDINEIA FRANCISCO BATISTA","s":0,"u":"MARILIA POLON - SP"},
  {"n":"VANESSA BORGES JARDIM","s":0,"u":"MARINGA - PR"},
  {"n":"PRISCILA DI PAULA ARAUJO SILVA","s":0,"u":"MARINGA CARLOS BORGES - PR"},
  {"n":"ANA CAROLINE RIBEIRO GOMES","s":0,"u":"MARINGA CENTRO - PR"},
  {"n":"CAROLINE CORRÊA INGLÊZ","s":0,"u":"MARINGA CENTRO - PR"},
  {"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"MARINGA CENTRO - PR"},
  {"n":"JAINE REGINA DE OLIVEIRA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},
  {"n":"JEANE STEFANE ALVES DE LIMA CARVALHO","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},
  {"n":"LUANA GABRIELA SILVA DE SOUSA","s":0,"u":"MARINGA TEIXEIRA MENDES - PR"},
  {"n":"KETLIN CRISTIANE STEMPINHAKI","s":1,"u":"MEDIANEIRA - PR"},
  {"n":"LUANA CRISTINA MAINARDI","s":0,"u":"MEDIANEIRA - PR"},
  {"n":"CLAUDIA MIMBELA FLORES","s":1,"u":"MERCES - PR"},
  {"n":"PAOLA CAROLINE ROCHA SANTIAGO","s":1,"u":"MERCES - PR"},
  {"n":"SHAINE REVUELTA YANEZ","s":0,"u":"MERCES - PR"},
  {"n":"ARTHUR PIMENTEL LISBOA","s":1,"u":"MIAMI - FL"},
  {"n":"CAMILA GABRIELA FERREIRA MONTEIRO MAIA","s":0,"u":"MURIAE - MG"},
  {"n":"HELIA DE ARAUJO GOMES","s":0,"u":"MURIAE - MG"},
  {"n":"JOSIANE DA SILVA MENDES","s":0,"u":"MURIAE - MG"},
  {"n":"YASMIN MENDES REIS","s":0,"u":"MURIAE BARRA - MG"},
  {"n":"KATIA DE MEDEIROS VALÉRIO","s":0,"u":"NATAL - RN"},
  {"n":"BRUNA GODOI TELLES CALUMBI DA SILVA","s":0,"u":"NAVEGANTES - SC"},
  {"n":"CRISTIANE VIANA DE AZEVEDO","s":0,"u":"NOVA IGUACU - RJ"},
  {"n":"ANDRESSA CORRÊA BATISTA","s":0,"u":"NOVA MUTUM - MT"},
  {"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"NOVA MUTUM - MT"},
  {"n":"MARLUANNY NAELLY LOPES DA SILVA","s":0,"u":"NOVA PARNAMIRIM - RN"},
  {"n":"GIOVANNA ESPIRINI VOLPI MEDEIROS","s":0,"u":"NOVO HAMBURGO - RS"},
  {"n":"SABRINA BETTINAZZI","s":0,"u":"OSASCO - SP"},
  {"n":"NICOLLY FERRAZ","s":1,"u":"OSASCO CENTRO - SP"},
  {"n":"NATASHA ZENARO DELLAMEA","s":0,"u":"OURINHOS - SP"},
  {"n":"ANGELICA LOPES DE FRAGA","s":0,"u":"PALHOCA - SC"},
  {"n":"MAYARA MELO SANTOS","s":0,"u":"PALMAS - PRACA GIRASSOIS - TO"},
  {"n":"JULIA RICO SENTOAMORE","s":0,"u":"PALMAS - TO"},
  {"n":"BRUNA PERSIN TAVARES DA SILVA","s":1,"u":"PARANAGUA - PR"},
  {"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"PARANAVAI - PR"},
  {"n":"EMILY CARLA MARRAFÃO INÁCIO DE CARVALHO","s":1,"u":"PARANAVAI - PR"},
  {"n":"FRANCIELLE PEREIRA PRESTES","s":1,"u":"PARANAVAI - PR"},
  {"n":"ANDRESSA BORGES","s":0,"u":"PASSO FUNDO - RS"},
  {"n":"METISA DARTORA DE AGUIAR","s":1,"u":"PASSO FUNDO - RS"},
  {"n":"FELIPE AUGUSTO RUARO","s":0,"u":"PATO BRANCO - PR"},
  {"n":"RICHERD ARAUJO COSTA","s":0,"u":"PELOTAS - RS"},
  {"n":"ADRIANA DE CRISTO","s":1,"u":"PINHAIS - PR"},
  {"n":"GISELE PIRES DOS SANTOS","s":0,"u":"PINHAIS - PR"},
  {"n":"CAROLINE DUBAS","s":1,"u":"PINHAIS CENTRO - PR"},
  {"n":"ANA JULLIA RODRIGUES DA SILVA","s":0,"u":"PINHEIRINHO - PR"},
  {"n":"DENISE MATSUYAMA ROSA","s":0,"u":"PIRACICABA - SP"},
  {"n":"JANAINA LEONIDES DA SILVA SANTOS LIMA","s":1,"u":"PIRACICABA VILA REZENDE - SP"},
  {"n":"ALANYS DA CUNHA DE CAMPOS","s":0,"u":"PIRAQUARA CENTRO - PR"},
  {"n":"JOYCE KAWANE DA PAZ","s":0,"u":"PIRAQUARA CENTRO - PR"},
  {"n":"KELY CRISTINA SANTOS DA SILVA","s":0,"u":"PIRAQUARA CENTRO - PR"},
  {"n":"MAINÃ MAKALLA","s":0,"u":"POMERODE - SC"},
  {"n":"MICHELE DORN","s":1,"u":"POMERODE - SC"},
  {"n":"CARLOS HENRIQUE DE SOUZA","s":1,"u":"PONTA GROSSA - PR"},
  {"n":"LUCAS DANIEL MATOS ALMEIDA","s":1,"u":"PONTA GROSSA - PR"},
  {"n":"MARIENE SUZINA","s":0,"u":"PONTA GROSSA - PR"},
  {"n":"PAULO KLIVEN MACHADO PINHEIRO","s":1,"u":"PONTA GROSSA - PR"},
  {"n":"ANGELICA BRASIL VIEGAS","s":0,"u":"PORTO ALEGRE - MOINHOS - RS"},
  {"n":"FERNANDA DAVID DOS SANTOS","s":0,"u":"PORTO ALEGRE - RS"},
  {"n":"MARIA EDUARDA LUIZ ALVES","s":0,"u":"PORTO BELO CENTRO - SC"},
  {"n":"MARIANE DOS SANTOS","s":0,"u":"PORTO BELO CENTRO - SC"},
  {"n":"ANA PAULA PEIXOTO","s":0,"u":"PORTO RICO RIV BOULEVARD - PR"},
  {"n":"NATHALIA BEATRIZ DA SILVA SCHAEFER","s":0,"u":"PORTO VELHO - RO"},
  {"n":"LUCIANO TAIJI DE OLIVEIRA CAMPOS","s":0,"u":"PORTÃO - PR"},
  {"n":"MESSIAS RIBEIRO DO AMARAL","s":0,"u":"PORTÃO - PR"},
  {"n":"INGRID DA COSTA RISSO","s":0,"u":"PRAIA GRANDE - SP"},
  {"n":"CARLA MARIANE DE MOURA","s":0,"u":"PRESIDENTE PRUDENTE - SP"},
  {"n":"LEONARDO BARBOSA BURSSONARO","s":0,"u":"PRESIDENTE PRUDENTE - SP"},
  {"n":"NAYARA ALMEIDA DE SOUZA","s":1,"u":"PRIMAVERA DO LESTE - MEGA INVESTIMENTO - MT"},
  {"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":1,"u":"PRIMAVERA DO LESTE - MT"},
  {"n":"BRUNA SIMÃO MENDES","s":1,"u":"REBOUCAS - PR"},
  {"n":"LARISSA PELONIO ARTIGAS","s":0,"u":"REBOUCAS - PR"},
  {"n":"MARIANA GUEDES DE SENA","s":0,"u":"RECIFE - PE"},
  {"n":"RODRIGO VALENTIM DOS SANTOS CARNEIRO","s":1,"u":"RECIFE - PE"},
  {"n":"THAMIRES GABRIELI CARDOSO GONÇALVES","s":1,"u":"RIBEIRAO INDEPENDENCIA - SP"},
  {"n":"LAÍS EDUARDA MEDRADE DE CARVALHO","s":0,"u":"RIBEIRAO JD BOTANICO - SP"},
  {"n":"ANA JULIA FREITAS GONÇALVES","s":1,"u":"RIBEIRAO P - ALTO B VISTA - SP"},
  {"n":"TASSILA PINTO CAPRETZ","s":0,"u":"RIBEIRAO P - ALTO B VISTA - SP"},
  {"n":"ARIADNE DE LIMA SILVA","s":0,"u":"RIBEIRAO P INDEPENDENCIA - SP"},
  {"n":"AMANDA DIAS GONCALVES","s":0,"u":"RIBEIRAO PRETO - SP"},
  {"n":"ALINE SANTOS DA SILVA","s":0,"u":"RIO BRANCO - AC"},
  {"n":"VITOR HUGO PEREIRA PLACIDO","s":0,"u":"RIO DE JANEIRO - AMERICAS - RJ"},
  {"n":"DANIELLE THAIS OLIVEIRA","s":0,"u":"RIO DE JANEIRO - ARPOADOR - RJ"},
  {"n":"JOICE TAVARES DA SILVA","s":0,"u":"RIO DE JANEIRO - ARPOADOR - RJ"},
  {"n":"DEBORA DOS SANTOS SILVA MENDES DA SILVA","s":1,"u":"RIO DE JANEIRO - BARRA - RJ"},
  {"n":"VINICIUS DE JESUS FERREIRA DA SILVA","s":1,"u":"RIO DE JANEIRO - BARRA - RJ"},
  {"n":"LETYCIA DE CASTRO TRAJANO","s":0,"u":"RIO DE JANEIRO - CENTRO - RJ"},
  {"n":"ARTHUR PIMENTEL LISBOA","s":0,"u":"RIO DE JANEIRO - LEBLON - RJ"},
  {"n":"FABIO VINICIUS SOUZA DE SANTANA","s":0,"u":"RIO DE JANEIRO - SAO CONR - RJ"},
  {"n":"KARINA RODRIGUES SILVA","s":0,"u":"RIO DE JANEIRO CENTRO - RJ"},
  {"n":"ELISABET GAERTNER","s":0,"u":"RIO DO SUL - SC"},
  {"n":"ESTEFANI ALVES DO PRADO DE LIMA","s":0,"u":"RIO NEGRINHO - SC"},
  {"n":"INGRID LIMA BARBOSA","s":0,"u":"RIO VERDE - GO"},
  {"n":"LAYLA FERNANDES DE MORAES","s":0,"u":"RJ - BARRA OLIMPICA - RJ"},
  {"n":"RENATA DE OLIVEIRA FERREIRA","s":0,"u":"RJ - JACAREPAGUA - RJ"},
  {"n":"MONIQUE CASTRO DE CARVALHO","s":0,"u":"RJ - SHOPPING METROPOLITANO"},
  {"n":"ANNE CAROLINE ALMEIDA DA COSTA BEFFA","s":0,"u":"RONDONOPOLIS - MT"},
  {"n":"MARIANA CAROLINA DA COSTA","s":0,"u":"RONDONOPOLIS - MT"},
  {"n":"BRUNO SCHLEDER FALVO RIBEIRO","s":0,"u":"SANTA CANDIDA - PR"},
  {"n":"EMILLY SOUZA SKRUCHINSKI","s":0,"u":"SANTA CANDIDA - PR"},
  {"n":"KETLYN DA SILVA GOBE","s":1,"u":"SANTA FELICIDADE - PR"},
  {"n":"LETICIA DAS NEVES","s":0,"u":"SANTA FELICIDADE - PR"},
  {"n":"ADRIANA PATRICIA GIACOMINI","s":0,"u":"SANTA MARIA - RS"},
  {"n":"CAMILA FRANÇA SALVIANO","s":0,"u":"SANTO ANDRE - JARDIM - SP"},
  {"n":"MARIANA LORENZON REGIS DE PINA","s":0,"u":"SANTO ANDRE - JARDIM - SP"},
  {"n":"THALITA DORIA DA SILVA","s":0,"u":"SANTOS - SP"},
  {"n":"PATRICIA GOMES MACIEL","s":0,"u":"SANTOS GONZAGA - SP"},
  {"n":"MILLENY KOBUS DA SILVA","s":0,"u":"SAO BENTO DO SUL - SC"},
  {"n":"MARIA EDUARDA BELIBELLI PRATES","s":0,"u":"SAO BERN. DO CAMPO CENTRO - SP"},
  {"n":"GABRIELA JULIA DE MENEZES ALVES NUNES","s":1,"u":"SAO BERNARDO DO CAMPO - SP"},
  {"n":"LUCAS ROSSETO FLORENCIO","s":1,"u":"SAO BERNARDO DO CAMPO - SP"},
  {"n":"CAMILA BATISTA DE JESUS","s":0,"u":"SAO CAETANO DO SUL - SP"},
  {"n":"MARIANE SILVA SANTOS","s":0,"u":"SAO CAETANO STA. PAULA -SP"},
  {"n":"FERNANDA RAMOS DA SILVA","s":0,"u":"SAO CARLOS - SP"},
  {"n":"YASMIN JULIANA KOSMANN FRITZ","s":0,"u":"SAO FRANCISCO DO SUL - SC"},
  {"n":"LUCAS HENRIQUE CANDIDO","s":0,"u":"SAO J DO RIO PRETO CENTRO - SP"},
  {"n":"THAYANE CRISTINA SILVA DE CASTRO","s":0,"u":"SAO J DO RIO PRETO CENTRO - SP"},
  {"n":"MARIANE ZANDONADI FARIA RIBEIRO","s":0,"u":"SAO J DOS CAMPOS -J.MARIN - SP"},
  {"n":"GIOVANNA MIRELA SANTOS SILVA","s":0,"u":"SAO J DOS CAMPOS-AQUARIU - SP"},
  {"n":"ISABELLE ALVES BARRETO","s":0,"u":"SAO J DOS CAMPOS-AQUARIUS - SP"},
  {"n":"ANA CAROLINA HOELZLE BAETA DA COSTA","s":0,"u":"SAO JOAO DEL REI - MG"},
  {"n":"JULIA DA COSTA PINHEIRO","s":0,"u":"SAO JOAO DEL REI - MG"},
  {"n":"RENATO DOS PASSOS ROSA","s":0,"u":"SAO JOSE - SC"},
  {"n":"ALESSANDRA ALLINORO","s":1,"u":"SAO JOSE DO RIO PRETO - SP"},
  {"n":"NATIELLE JACQUES CAETANO PACHECO","s":1,"u":"SAO JOSE DO RIO PRETO - SP"},
  {"n":"ARYANE CARDOSO DOS SANTOS","s":0,"u":"SAO JOSE DOS PINHAIS - PR"},
  {"n":"CATIUSSA FERNANDES DE SOUZA","s":1,"u":"SAO JOSE DOS PINHAIS - PR"},
  {"n":"LEIDE PATRICIA DE OLIVEIRA SANTOS","s":0,"u":"SAO JOSE DOS PINHAIS - PR"},
  {"n":"ANA PAULA DE LIMA MARTINS","s":0,"u":"SAO JOSE DOS PINHAIS II - PR"},
  {"n":"LUCAS SANTHYAGO LIMA DA SILVA","s":0,"u":"SAO LUIS - MA"},
  {"n":"GIOVANNA DOS SANTOS MARTINS","s":0,"u":"SAO PAULO - ANALIA FRANCO - SP"},
  {"n":"FABIANA BATISTA DA SILVA","s":0,"u":"SAO PAULO - BROOKLIN - SP"},
  {"n":"ALEXANDRA DE ALMEIDA FERREIRA LOPES","s":0,"u":"SAO PAULO - CHAC S ANTONI - SP"},
  {"n":"ADRIANE DE QUADROS SMANGORZEWSKI","s":0,"u":"SAO PAULO - FARIA LIMA - SP"},
  {"n":"FERNANDA ROSA RIOS","s":0,"u":"SAO PAULO - FARIA LIMA - SP"},
  {"n":"RAFAEL DA SILVA HENRIQUE","s":0,"u":"SAO PAULO - JARDINS - SP"},
  {"n":"BIANCA ABRANTES CANELOI","s":0,"u":"SAO PAULO - JD AVELINO - SP"},
  {"n":"LETICIA NORONHA FORESTI","s":0,"u":"SAO PAULO - JD AVELINO - SP"},
  {"n":"LETICIA REGINA LIMA DA COSTA","s":0,"u":"SAO PAULO - JD AVELINO - SP"},
  {"n":"LUANE BACELLAR","s":1,"u":"SAO PAULO - JD AVELINO - SP"},
  {"n":"CINTHIA CARDOSO PAGIATO","s":1,"u":"SAO PAULO - MOEMA - SP"},
  {"n":"EMILY COSTA LUIZ","s":0,"u":"SAO PAULO - MOEMA - SP"},
  {"n":"KARINA FERREIRA JARDIM CARDOSO","s":1,"u":"SAO PAULO - MOEMA - SP"},
  {"n":"BIANCA LOPES","s":0,"u":"SAO PAULO - MOOCA - SP"},
  {"n":"GABRIELLI RIOS GALLI","s":0,"u":"SAO PAULO - MOOCA - SP"},
  {"n":"KELLY CRISTINA DA CAMARA PINHEIRO","s":1,"u":"SAO PAULO - MOOCA - SP"},
  {"n":"CINTIA CIBELE ALENCAR DE ARAUJO","s":0,"u":"SAO PAULO - MORUMBI - SP"},
  {"n":"GIVANILDE ARIEL SILVA FERREIRA","s":1,"u":"SAO PAULO - MORUMBI - SP"},
  {"n":"MIRIAM ZAMPANI","s":0,"u":"SAO PAULO - OSCAR FREIRE - SP"},
  {"n":"JULIANA SANTOS MADUREIRA","s":0,"u":"SAO PAULO - PENHA - SP"},
  {"n":"CAMILE FRAGOSO FIRMINO MACEDO","s":0,"u":"SAO PAULO - TATUAPE - SP"},
  {"n":"RAFAELA DE CASSIA DA SILVA","s":0,"u":"SAO PAULO - TATUAPE - SP"},
  {"n":"KELLY DAIANY DE OLIVEIRA ANDRADE BRAGA","s":0,"u":"SARANDI - PR"},
  {"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"SINOP - MT"},
  {"n":"DEBORAH STEGER PEREIRA DE LIMA","s":0,"u":"SITIO CERCADO - PR"},
  {"n":"FLAVIA AMANTINO","s":0,"u":"SITIO CERCADO - PR"},
  {"n":"JACKELINI CRISTINA ALEXANDRE EVANGELISTA","s":0,"u":"SITIO CERCADO - PR"},
  {"n":"LEONARDO GABRIEL DE SOUZA CORREIA","s":0,"u":"SITIO CERCADO - PR"},
  {"n":"JULIA VON VERDE FERREIRA","s":0,"u":"SOROCABA - SP"},
  {"n":"KAROLINE ANTUNES RESENDE MACHADO","s":1,"u":"SOROCABA - SP"},
  {"n":"LETICIA DA SILVA OLIVEIRA","s":1,"u":"SOROCABA - SP"},
  {"n":"LUCIMARA ALMEIDA GOMES","s":1,"u":"SOROCABA - SP"},
  {"n":"MARIA EDUARDA CHINCHO DE OLIVEIRA","s":0,"u":"SOROCABA ITAVUVU - SP"},
  {"n":"LUCIANA ALVES TEIXEIRA","s":1,"u":"SORRISO - MT"},
  {"n":"AMANDA DIAS GONCALVES","s":0,"u":"SP - RIBEIRAO JD BOTANICO - SP"},
  {"n":"ANDREZA MARTINS MONTEIRO","s":0,"u":"SÃO PAULO - FARIA LIMA - SP"},
  {"n":"MAIARA SANTOS DA ASSUNÇÃO","s":1,"u":"SÃO PAULO - JARDIM PAULISTA"},
  {"n":"LUANA VITORIA FERREIRA DOS SANTOS","s":0,"u":"TANGARA DA SERRA - MT"},
  {"n":"MARIANE ZANDONADI FARIA RIBEIRO","s":1,"u":"TAUBATE - SP"},
  {"n":"DEBORA CHAVES SOARES","s":1,"u":"TERESOPOLIS - RJ"},
  {"n":"MÔNICA ANDRADE BRAGA","s":0,"u":"TERESOPOLIS V. MUQUI - RJ"},
  {"n":"LETICIA EMANUELLI FABRO","s":1,"u":"TOLEDO - PR"},
  {"n":"ÍSIS ALINE CÂMARA DA SILVA","s":0,"u":"TORRES - RS"},
  {"n":"ALICE SOARES PEREIRA","s":0,"u":"TUBARAO - SC"},
  {"n":"THAIANE CARDOSO MACHADO","s":0,"u":"TUBARAO - SC"},
  {"n":"FABRICIA MACHADO DIAS","s":1,"u":"UBERABA - MG"},
  {"n":"JENNIFER CRISTINA EUGENIO DE SOUZA","s":0,"u":"UBERLANDIA - MG"},
  {"n":"ANA CAROLINE RIBEIRO GOMES","s":1,"u":"UMUARAMA - PR"},
  {"n":"FRANCIELLE PEREIRA PRESTES","s":0,"u":"UMUARAMA - PR"},
  {"n":"FRANCIELI KAPCZUK","s":0,"u":"UNIAO DA VITORIA - PR"},
  {"n":"NICOLLE DUARTE SILVA","s":0,"u":"VIDEIRA - SC"},
  {"n":"PATRICIA LENIESKY","s":0,"u":"VIDEIRA - SC"},
  {"n":"PATRICIA PERI","s":0,"u":"VIDEIRA - SC"},
  {"n":"JULIA GOMES ARAUJO","s":0,"u":"VILA VELHA ITAPUA - ES"},
  {"n":"MARIANA CROCE RIBEIRO","s":0,"u":"VILA VELHA PRAIA DA COSTA - ES"},
  {"n":"EDYANE RODRIGUES COUTO","s":1,"u":"VILHENA - RO"},
  {"n":"KELLI CRISTINA PEREZ ROSABONI","s":1,"u":"VILHENA - RO"},
  {"n":"CARLOS EDUARDO DE ALMEIDA","s":0,"u":"VOLTA REDONDA - RJ"},
  {"n":"NUCIELEN RODRIGUES DOS ANJOS FEIJO","s":0,"u":"VOLTA REDONDA - RJ"},
  {"n":"PATRICIA SILVA MARIZ NARDIM","s":0,"u":"VOTORANTIM JD CLARICE - SP"},
  {"n":"TAIS KARINA WERMEIER","s":0,"u":"XANXERE - SC"}
];
Como são 404 registros (406 linhas ao todo), colar o código inteiro direto aqui no chat acaba sendo cortado pelo limite de tamanho da mensagem (como aconteceu na resposta anterior). Baixando o arquivo acima, o código vem 100% completo e sem nenhum corte.

Prévia do formato dentro do arquivo
JavaScript
var DADOS = [
  {"n":"HELOYSA BEATRIZ CARVALHO","s":0,"u":"AGUA VERDE - PR"},
  {"n":"ANDRESSA WORMSBECKER GRAF","s":1,"u":"AHU - PR"},
  {"n":"FABIANA GONÇALVES ANACLETO","s":0,"u":"ALMIRANTE TAMANDARE - PR"},
  ...
  {"n":"PATRICIA SILVA MARIZ NARDIM","s":0,"u":"VOTORANTIM JD CLARICE - SP"},
  {"n":"TAIS KARINA WERMEIER","s":0,"u":"XANXERE - SC"}
];
(Onde "s":0 = OK e "s":1 = NÃO)








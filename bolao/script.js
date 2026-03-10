let jogadores = JSON.parse(localStorage.getItem("jogadores")) || [];

let jogos = [
"Flamengo x Palmeiras",
"Corinthians x São Paulo",
"Santos x Grêmio",
"Internacional x Atlético MG",
"Bahia x Vasco",
"Botafogo x Fluminense",
"Cruzeiro x Fortaleza",
"Bragantino x Cuiabá",
"Goiás x Coritiba",
"América MG x Athletico PR"
];

gerarJogos();
gerarResultados();
atualizarLista();

function gerarJogos(){

let tabela = document.getElementById("tabelaJogos");

if(!tabela) return;

tabela.innerHTML="";

for(let i=0;i<jogos.length;i++){

let partes=jogos[i].split(" x ");

let linha=document.createElement("tr");

linha.innerHTML=
"<td class='time'>"+partes[0]+"</td>"+
"<td><input class='placar' type='number' id='j"+(i+1)+"t1'></td>"+
"<td>x</td>"+
"<td><input class='placar' type='number' id='j"+(i+1)+"t2'></td>"+
"<td class='time'>"+partes[1]+"</td>";

tabela.appendChild(linha);

}

}

function gerarResultados(){

let area=document.getElementById("resultados");

if(!area) return;

area.innerHTML="";

for(let i=0;i<jogos.length;i++){

let bloco=document.createElement("p");

bloco.innerHTML=
jogos[i]+"<br>"+
"<input class='placar' type='number' id='r"+(i+1)+"t1'> x "+
"<input class='placar' type='number' id='r"+(i+1)+"t2'>";

area.appendChild(bloco);

}

}

function enviarAposta(){

let nome=document.getElementById("nome").value;

if(nome==""){
alert("Digite seu nome");
return;
}

let apostas=[];

for(let i=1;i<=jogos.length;i++){

let t1=Number(document.getElementById("j"+i+"t1").value);
let t2=Number(document.getElementById("j"+i+"t2").value);

apostas.push({t1:t1,t2:t2});

}

let jogador={

nome:nome,
apostas:apostas,
pontos:0

};

jogadores.push(jogador);

localStorage.setItem("jogadores",JSON.stringify(jogadores));

document.getElementById("msg").innerText="Aposta enviada!";

}

function atualizarLista(){

let lista=document.getElementById("listaJogadores");

if(!lista) return;

lista.innerHTML="";

for(let jogador of jogadores){

let li=document.createElement("li");

li.innerText=jogador.nome;

lista.appendChild(li);

}

let total=document.getElementById("totalJogadores");

if(total){
total.innerText="Total de jogadores: "+jogadores.length;
}

}

function calcularPontos(){

let resultados=[];

for(let i=1;i<=jogos.length;i++){

let t1=Number(document.getElementById("r"+i+"t1").value);
let t2=Number(document.getElementById("r"+i+"t2").value);

resultados.push({t1:t1,t2:t2});

}

for(let jogador of jogadores){

let pontos=0;

for(let i=0;i<jogos.length;i++){

let a1=jogador.apostas[i].t1;
let a2=jogador.apostas[i].t2;

let r1=resultados[i].t1;
let r2=resultados[i].t2;

if(a1==r1 && a2==r2){

pontos+=3;

}else{

let resultadoAposta=Math.sign(a1-a2);
let resultadoReal=Math.sign(r1-r2);

if(resultadoAposta==resultadoReal){

pontos+=1;

}

}

}

jogador.pontos=pontos;

}

mostrarRanking();

}

function mostrarRanking(){

let ranking=document.getElementById("ranking");

if(!ranking) return;

ranking.innerHTML="";

jogadores.sort((a,b)=>b.pontos-a.pontos);

for(let i=0;i<jogadores.length;i++){

let medalha="";

if(i==0) medalha="🥇 ";
else if(i==1) medalha="🥈 ";
else if(i==2) medalha="🥉 ";

let li=document.createElement("li");

li.innerText=medalha+jogadores[i].nome+" - "+jogadores[i].pontos+" pontos";

ranking.appendChild(li);

}

}

function calcularPremio(){

let total=jogadores.length*5;

let vencedor=total*0.8;

let app=total*0.2;

document.getElementById("premio").innerText=
"Total arrecadado: R$ "+total+
" | Vencedor: R$ "+vencedor+
" | App: R$ "+app;

}

function resetarBolao(){

if(confirm("Tem certeza que deseja apagar todas as apostas?")){

localStorage.removeItem("jogadores");

jogadores=[];

atualizarLista();

document.getElementById("ranking").innerHTML="";
document.getElementById("premio").innerText="";

}

}
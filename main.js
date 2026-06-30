function calcular(){
 
let n1 = Number(document.getElementById("n1").value);
let n2 = Number(document.getElementById("n2").value);
let n3 = Number(document.getElementById("n3").value);
let n4 = Number(document.getElementById("n4").value);
 
let media = (n1+n2+n3+n4)/4;
 
let resultado = document.getElementById("resultado");
 
if(media < 5){
 
resultado.className = "vermelho";
resultado.innerHTML =
`Média: ${media.toFixed(2)}<br>Aluno Reprovado`;
 
}else if(media < 7){
 
resultado.className = "laranja";
resultado.innerHTML =
`Média: ${media.toFixed(2)}<br>Aluno em Recuperação`;
 
}else{
 
resultado.className = "verde";
resultado.innerHTML =
`Média: ${media.toFixed(2)}<br>Aluno Aprovado`;
 
}
 
}
 
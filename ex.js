function criarDivs(){
    for (let i = 1; i <= 10; i++) {
      let div = document.createElement("div");      // cria uma nova div
      let p = document.createElement("p");        // cria um novo parágrafo
      p.innerText = "Parágrafo " + i;              // adiciona texto
      div.appendChild(p);                           // adiciona o parágrafo na div
      document.body.appendChild(div);               // adiciona a div no body
    }
}
function removerDivs(){
  for (let i = 1; i <= 10; i++) { 
   let div = document.querySelector("div");
   div.remove(i);
}  
}
function criarParagrafos( nome){
    let p = document.createElement("p");
    p.innerText = nome; // adiciona o texto ao parágrafo
    document.body.appendChild(p);
  }
function removerParagrafos(){
   let p = document.querySelector("p");
   p.remove();
}  
function criarDivContainer() {
  let container = document.createElement("div");
  container.className = "container";
  container.innerText = "Este é o container!";
  container.style.width = "100%";
  container.style.height = "400px";
  container.style.backgroundColor = "black";
  container.style.display = "flex";
  container.style.justifyContent = "space-around";
  container.style.alignItems = "center";
 
  document.body.appendChild(container);
  
  for (let i = 1; i <= 5; i++) {
    let div = document.createElement("div");
    div.id = "div-" + i;
    div.innerText = "Este é o div número " + i + " dentro do container!";
    div.style.width = "300px";
    div.style.height = "300px";
    div.style.margin = "10px";
    div.style.backgroundColor = `hsl(${i * 60}, 70%, 50%)`;
    container.appendChild(div);
  }
  
}
function removerDivsFilhas() {
  for (let i = 1; i <= 5; i++) {
    let divFilhas = document.querySelectorAll("#div-" + i);
    divFilhas.forEach(divFilha => divFilha.remove()); // Remove each child div
  }
} 

function mudarCorDivsContainer(cor) {
  let containers = document.querySelectorAll(".container");
  containers.forEach(container => container.style.backgroundColor = cor);
}

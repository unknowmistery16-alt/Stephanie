const botao = document.querySelector("button");
const mensagem = document.getElementById("mensagem");
const carta = document.getElementById("carta");
const container = document.querySelector(".container");







botao.addEventListener("click", () => {
    carta.src = "img/carta_aberta-removebg-preview.png"; 
    mensagem.style.display = "block";
    for(let i = 0;i<10;i++){
        criarCoracao();
    }
    
    
});



function criarCoracao() {
    const heart = document.createElement("img");
    heart.src = "img/img_coracao.png";
    heart.classList.add("heart");

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = Math.random() * window.innerHeight + "px";


    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

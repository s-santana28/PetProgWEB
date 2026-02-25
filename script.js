const imagens = [
    "./img/dog1.jpg",
    "./img/dog2.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREegf6nw81v6paKTAAlKHKyW-tPMApmJNIIg&s"
];

document.getElementById("btn-galeria"),addEventListener("click",() => {
    const galeria = document.getElementById("imagens-galeria");
    galeria.innerHTML = " "; //Limpa conteúdo anterior
   
    imagens.forEach((src)=>{
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Foto de um cachorro";
        galeria.appendChild(img);
    })
});
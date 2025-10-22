'use strict'

const Imagem = [

    { id: 1, url: "/imagens/Gachiakuta.webp" },

    { id: 2, url: "/imagens/bonito.jpeg" },

    { id: 3, url: "/imagens/gojo.jpeg" },

    { id: 4, url: "/imagens/L.jpeg" },

    { id: 5, url: "/imagens/scale.webp" },

    { id: 6, url: "/imagens/gojo.jpeg" }
]



const containerItem = document.querySelector(".container_item")

const LoadImagem = (Imagem, containerItem) => {
    Imagem.forEach(image => {
        containerItem.innerHTML += `
         <div class="item"> 
            <img src="${image.url}">
         </div>
        `
    });
}

LoadImagem(Imagem, containerItem)

let items = document.querySelectorAll(".item")

const Next = () => {
    containerItem.appendChild(items[0])
    items = document.querySelectorAll(".item")
}

const Previous = () => {
    let LastItem = items[items.length - 1]
    containerItem.insertBefore(LastItem, items[0])
    items = document.querySelectorAll(".item")
}

document.querySelector("#anterior").addEventListener("click", Previous)
document.querySelector("#proximo").addEventListener("click", Next)
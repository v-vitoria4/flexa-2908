// fetch("https://dog.ceo/api/breeds/image/random")
// .then((response) => response.json())
// .then((data) => console.log(data))
// .catch((error) => console.error("erro ao buscar os dados", error));

async function CarregarUsuario(){
    try {
        let response = await fetch("https://dog.ceo/api/breeds/image/random");
        let data = await response.json();
        let img = document.getElementById("dogImage")
        img.src = data.message;
    }catch (error) {
        console.log("erro ao buscar os dados:", error);
    }
}
let botao = document.getElementById("btn-dog");
botao.addEventListener("click", CarregarUsuario);

setInterval(CarregarUsuario, 3000);

CarregarUsuario();

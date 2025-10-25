const btn = document.getElementById('btn');
const chiste = document.getElementById('meme');
const imagen = document.getElementById('imagen');
btn.addEventListener('click', () => {
fetch('https://api.chucknorris.io/jokes/random')
    .then(response => response.json())
    .then(data => {
          meme.innerText = data.value;
            imagen.src = data.icon_url;
        })
    .catch(error => {
          meme.innerText = "Error al obtener los datos.";

          console.error(error);
        });
    });
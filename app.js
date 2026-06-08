let contenedor = document.querySelector('#contenedor-cards')
let formPeliculas = document.querySelector('#peliculas-Nuevas')
let nombreIngresado = document.querySelector('#agregar')
let imgPredefinida = document.querySelector('#defecto')
let indicadorLider = document.querySelector('#lider')

let peliculas = []

const pedirImagen = async (nombre) => {
    //Le agrego async para que esta funcion sea sincrona
    //y le agrego await para esperar la respuesta de una promesa
    let url = await fetch(`https://www.omdbapi.com/?t=${nombre}&apikey=fa3599a`)
    let data = await url.json()

    return data.Poster
}

const idUnico = (peliculas) => {
    let id = 1

    if (peliculas.length > 0) {
        id = peliculas[peliculas.length - 1].id + 1
    }

    return id
}

const dibujar = (peliculas) => {
    let html = ''

    if (peliculas.length > 0) {
        peliculas.forEach(peli => {
            if (peli.img != undefined) {
                html += `
            <div class="col-auto">
                <div class="card" style="width: 18rem;">
                    <img src="${peli.img}" class="card-img-top h-50" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${peli.nombre}</h5>
                        <p class="card-text">Votos: ${peli.votos}</p>
                        <button id=${peli.id} class="votar btn btn-primary">Votar</button>
                        <button id=${peli.id} class="eliminar btn btn-danger">Eliminar Película</button>
                    </div>
                </div>
            </div>
            `
            } else {
                html += `
            <div class="col-auto">
                <div class="card" style="width: 18rem;">
                    <img src="${imgPredefinida.src}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${peli.nombre}</h5>
                        <p class="card-text">Votos: ${peli.votos}</p>
                        <button id=${peli.id} class="votar btn btn-primary">Votar</button>
                        <button id=${peli.id} class="eliminar btn btn-danger">Eliminar Película</button>
                    </div>
                </div>
            </div>
            `
            }
        })
        buscarLider(peliculas)
    } else {
        html = '<h1> No hay ninguna película registrada!</h1>'
        indicadorLider.textContent = 'Película líder: ninguna'
    }

    contenedor.innerHTML = html
}

formPeliculas.addEventListener('submit', async (event) => {
    event.preventDefault()

    if (nombreIngresado.value.trim() != '') {
        let img = await pedirImagen(nombreIngresado.value.trim())
        peliculas.push({ id: idUnico(peliculas), nombre: nombreIngresado.value, votos: 0, img: img })
        nombreIngresado.value = ''
        dibujar(peliculas)
    } else {
        alert('No ingreso ninguna pelicula')
    }
})

const buscarLider = (peliculas) => {
    let cont = 0
    peliculas.forEach(peli => {
        if (peli.votos != 0) {
            cont++
        }
    })
    if (cont > 0) {
        let copiaPeliculas = [...peliculas]
        copiaPeliculas.sort((a, b) => b.votos - a.votos)
        indicadorLider.textContent = `Película líder: ${copiaPeliculas[0].nombre} con ${copiaPeliculas[0].votos} votos`
    }else{
        indicadorLider.textContent = 'Película líder: Ninguna'
    }
}

contenedor.addEventListener('click', (event) => {
    if (event.target.classList.contains('votar')) {
        peliculas.forEach(peli => peli.id == event.target.id ? peli.votos += 1 : peli.votos += 0)
        dibujar(peliculas)
    } else if (event.target.classList.contains('eliminar')) {
        peliculas = peliculas.filter(peli => peli.id != event.target.id)
        buscarLider(peliculas)
        dibujar(peliculas)
    }
})

dibujar(peliculas)
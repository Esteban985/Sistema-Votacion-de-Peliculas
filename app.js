let nombrePelicula = document.querySelector('#nombre-Pelicula')
let btnPelicula = document.querySelector('#crear-Pelicula')
let contenedor = document.querySelector('#contenedor')
let lider = document.querySelector('#lider')


let peliculas = []

const generadorId = (peliculas) => {
    let id = 0
    if (peliculas.length == 0) {
        id = 1
    } else {
        id = peliculas[peliculas.length - 1].id + 1
    }

    return id
}

const peliculaLider = (peliculas) => {
    let lider = ''
    let votos = 0
    let mayor = 0
    let final = ''
    if (peliculas.length > 0) {
        for (let i = 0; i < peliculas.length; i++) {
            if (peliculas[i].Votos > mayor) {
                mayor = peliculas[i].Votos
                lider = peliculas[i].nombre
                votos = peliculas[i].Votos
            }
        }
        final = `Pelicual Lider: ${lider} (${votos} votos)`
    } else {
        final = 'Pelicual Lider: Ninguna'
    }
    return final
}

const dibujarElemento = (contenedor) => {
    if (peliculas.length > 0) {
        for (let i = 0; i < peliculas.length; i++) {
            let elementoNuevo = document.createElement('div')
            elementoNuevo.className = 'd-flex justify-content-center flex-column text-center card'

            let nombre = document.createElement('h2')
            nombre.textContent = peliculas[i].nombre

            let spanContador = document.createElement('span')
            spanContador.textContent = `Votos: ${peliculas[i].Votos}`

            let botonVotar = document.createElement('button')
            botonVotar.textContent = 'Votar'
            botonVotar.className = 'votar btn btn-info mt-2 align-self-center'
            botonVotar.setAttribute('id', i + 1)

            let botonEliminar = document.createElement('button')
            botonEliminar.textContent = 'Eliminar'
            botonEliminar.className = 'eliminar btn btn-danger mt-2 align-self-center'
            botonEliminar.setAttribute('id', i + 1)

            elementoNuevo.append(nombre)
            elementoNuevo.append(spanContador)
            elementoNuevo.append(botonVotar)
            elementoNuevo.append(botonEliminar)

            contenedor.append(elementoNuevo)

            nombrePelicula.value = ''
        }
    } else {
        contenedor.innerHTML = '<h1>No hay películas registradas.</h1>'
    }
}


//Evento para poder agregar peliculas
btnPelicula.addEventListener('click', (event) => {
    if (nombrePelicula.value.trim() != '') {
        peliculas.push({ id: generadorId(peliculas), nombre: nombrePelicula.value, Votos: 0 })
        contenedor.innerHTML = ''
        dibujarElemento(contenedor)
    }else{
        alert ('No ingreso nada')
    }
})

//Evento para los botones
contenedor.addEventListener('click', (event) => {
    if (event.target.classList.contains('votar')) {
        console.log(event.target.id)
        for (let i = 0; i < peliculas.length; i++) {
            if (peliculas[i].id == event.target.id) {
                peliculas[i].Votos += 1
            }
        }
        contenedor.innerHTML = ''
        dibujarElemento(contenedor)
        console.log(peliculas)
        console.log(peliculaLider(peliculas))
        lider.textContent = peliculaLider(peliculas)
    } else if (event.target.classList.contains('eliminar')) {
        console.log(event.target.id)
        let temporal = []
        if (peliculas.length > 0) {
            let contador = 0
            for (let i = 0; i < peliculas.length; i++) {
                contador++
                if (peliculas[i].id != event.target.id) {
                    temporal.push({ id: contador, nombre: peliculas[i].nombre, Votos: peliculas[i].Votos })
                } else {
                    contador--
                }
            }
            peliculas = temporal
            contenedor.innerHTML = ''
            dibujarElemento(contenedor)
            lider.textContent = peliculaLider(peliculas)
        } else {
            peliculas = []
            contenedor.innerHTML = ''
            dibujarElemento(contenedor)
            lider.textContent = 'Pelicual lider: Ninguna'
        }
    }
})


dibujarElemento(contenedor)
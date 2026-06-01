let nombrePelicula = document.querySelector('#nombre-Pelicula')
let btnPelicula = document.querySelector('#crear-Pelicula')
let contenedor = document.querySelector('#contenedor')

let peliculas = [
    { id: 1, nombre: 'Rambo', Votos: 2 },
    { id: 2, nombre: 'Rambo2', Votos: 0 }
]

const generadorId = (peliculas) =>{
    let id = peliculas[peliculas.length -1].id +1

    return id
}

const dibujarElemento = (contenedor) => {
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
        botonVotar.setAttribute('id', i+1)

        let botonEliminar = document.createElement('button')
        botonEliminar.textContent = 'Eliminar'
        botonEliminar.className = 'eliminar btn btn-danger mt-2 align-self-center'
        botonEliminar.setAttribute('id', i+1)

        elementoNuevo.append(nombre)
        elementoNuevo.append(spanContador)
        elementoNuevo.append(botonVotar)
        elementoNuevo.append(botonEliminar)

        contenedor.append(elementoNuevo)

        nombrePelicula.value = ''
    }
}


//Evento para poder agregar peliculas
btnPelicula.addEventListener('click', (event) => {
    contenedor.innerHTML = ''
    peliculas.push({ id: generadorId(peliculas), nombre: nombrePelicula.value, Votos: 0 })
    dibujarElemento(contenedor)
})

//Evento para los botones
contenedor.addEventListener('click', (event) => {
    if (event.target.classList.contains('votar')) {
        for (let i = 0; i < peliculas.length; i++) {
            if (peliculas[i].id == event.target.id) {
                peliculas[i].Votos += 1
            }
        }
        contenedor.innerHTML = ''
        dibujarElemento(contenedor)
    }else if(event.target.classList.contains('eliminar')){
        let temporal = []
        for(let i=0; i<peliculas.length; i++){
            if(peliculas[i].id != event.target.id){
                temporal.push(peliculas[i])
            }
        }
        peliculas = temporal
        contenedor.innerHTML = ''
        dibujarElemento(contenedor)
    }
})

dibujarElemento(contenedor)
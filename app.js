let nombrePelicula = document.querySelector('#nombre-Pelicula')
let btnPelicula = document.querySelector('#crear-Pelicula')
let contenedor = document.querySelector('#contenedor')
let botonesEliminar = document.querySelectorAll('.eliminar')
let botonesVotar = document.querySelectorAll('.votar')


const validaciones = (nombrePelicula) => {
    if (nombrePelicula.value.trim() == '') {
        return false
    }else{
        return true
    }
}

const dibujarElemento = (contenedor) => {
    let elementoNuevo = document.createElement('div')
    elementoNuevo.className = 'd-flex justify-content-center flex-column text-center card'

    let nombre = document.createElement('h2')
    nombre.textContent = nombrePelicula.value

    let spanContador = document.createElement('span')
    spanContador.textContent = 'Votos: 0'

    let botonVotar = document.createElement('button')
    botonVotar.textContent = 'Votar'
    botonVotar.className = 'votar btn btn-info mt-2 align-self-center'

    let botonEliminar = document.createElement('button')
    botonEliminar.textContent = 'Eliminar'
    botonEliminar.className = 'eliminar btn btn-danger mt-2 align-self-center'

    elementoNuevo.append(nombre)
    elementoNuevo.append(spanContador)
    elementoNuevo.append(botonVotar)
    elementoNuevo.append(botonEliminar)

    contenedor.append(elementoNuevo)

    nombrePelicula.value = ''
}

btnPelicula.addEventListener('click', (event) => {
    if (validaciones(nombrePelicula)) {
        dibujarElemento(contenedor)
    } else {
        alert('No ingreso nada')
    }
})
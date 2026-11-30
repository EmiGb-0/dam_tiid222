import * as usuariosRepository from '../repositories/usuariosRepository';

function validarEntero(valor, minimo, mensaje) {
    const texto = typeof valor === 'string' ? valor.trim() : valor;
    const numero = typeof texto === 'string' && /^\d+$/.test(texto) ? Number(texto) : texto;

    if (typeof numero !== 'number' || !Number.isSafeInteger(numero) || numero < minimo) {
        throw new Error(mensaje);
    }
    return numero;
}

function validarId(id) {
    return validarEntero(id, 1, 'El identificador del usuario es inválido.');
}


function validarDatos(nombre, edad) {
    const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';
    if (!nombreLimpio) {
        throw new Error('Escribe el nombre del usuario.');
    }

    return {
        nombre: nombreLimpio,
        edad: validarEntero(edad, 0, 'Escribe una edad entera no negativa.'),
    };
}

function verificarExistencia(resultado) {
    if (!resultado) {
        throw new Error('El usuario ya no existe.');
    }
    return resultado;
}

export async function listarUsuarios() {
    return usuariosRepository.listar();
}

export async function obtenerUsuario(id) {
    return verificarExistencia(await usuariosRepository.buscar(validarId(id)));
}

export async function agregarUsuario(nombre, edad) {
    return usuariosRepository.insertar(validarDatos(nombre, edad));
}

export async function actualizarUsuario(id, nombre, edad) {
    const datos = validarDatos(nombre, edad);
    verificarExistencia(await usuariosRepository.actualizar(validarId(id), datos));
}

export async function eliminarUsuario(id) {
    verificarExistencia(await usuariosRepository.eliminar(validarId(id)));
}

import { eliminarDato, guardarDato, recuperarDato } from '../storage/localStorage';

const CLAVE_USUARIOS = 'usuarios';

async function leerUsuarios() {
    const usuarios = await recuperarDato(CLAVE_USUARIOS);
    if (usuarios === null) {
        return [];
    }

    if (!Array.isArray(usuarios)) {
        throw new Error('Los usuarios guardados tienen un formato inválido.');
    }

    return usuarios;
}

function validarDatosUsuario(datos) {
    const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
    const edadTexto = String(datos.edad ?? '').trim();
    const edad = Number(edadTexto);

    if (!nombre) {
        throw new Error('El nombre es obligatorio.');
    }

    if (!edadTexto || !Number.isInteger(edad) || edad < 0) {
        throw new Error('La edad debe ser un número entero igual o mayor que cero.');
    }

    return { nombre, edad };
}

export async function obtenerUsuarios() {
    return leerUsuarios();
}

export async function obtenerUsuario(id) {
    const usuarios = await leerUsuarios();
    return usuarios.find((usuario) => String(usuario.id) === String(id)) ?? null;
}

export async function crearUsuario(datos) {
    const datosValidados = validarDatosUsuario(datos);
    const usuarios = await leerUsuarios();
    const id = globalThis.crypto?.randomUUID?.()
        ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const usuario = { id, ...datosValidados };

    await guardarDato(CLAVE_USUARIOS, [...usuarios, usuario]);
    return usuario;
}

export async function actualizarUsuario(id, datos) {
    const datosValidados = validarDatosUsuario(datos);
    const usuarios = await leerUsuarios();
    const indice = usuarios.findIndex((usuario) => String(usuario.id) === String(id));

    if (indice === -1) {
        throw new Error('No se encontró el usuario que se quiere actualizar.');
    }

    const usuarioActualizado = { ...usuarios[indice], ...datosValidados };
    usuarios[indice] = usuarioActualizado;
    await guardarDato(CLAVE_USUARIOS, usuarios);
    return usuarioActualizado;
}

export async function eliminarUsuario(id) {
    const usuarios = await leerUsuarios();
    const usuariosActualizados = usuarios.filter((usuario) => String(usuario.id) !== String(id));

    if (usuariosActualizados.length === usuarios.length) {
        throw new Error('No se encontró el usuario que se quiere eliminar.');
    }

    await guardarDato(CLAVE_USUARIOS, usuariosActualizados);
}

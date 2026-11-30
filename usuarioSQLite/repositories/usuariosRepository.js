import { obtenerBaseDeDatos } from '../database/database';


export async function listar() {
    const db = await obtenerBaseDeDatos();
    return db.getAllAsync('SELECT id, nombre, edad FROM usuarios ORDER BY id DESC');
}


export async function buscar(id) {
    const db = await obtenerBaseDeDatos();
    return db.getFirstAsync('SELECT id, nombre, edad FROM usuarios WHERE id = ?', id);
}

export async function insertar({ nombre, edad }) {
    const db = await obtenerBaseDeDatos();
    const resultado = await db.runAsync(
        'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)', nombre, edad
    );
    return resultado.lastInsertRowId;
}


export async function actualizar(id, { nombre, edad }) {
    const db = await obtenerBaseDeDatos();
    const resultado = await db.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?', nombre, edad, id
    );
    return resultado.changes;
}

export async function eliminar(id) {
    const db = await obtenerBaseDeDatos();
    const resultado = await db.runAsync('DELETE FROM usuarios WHERE id = ?', id);
    return resultado.changes;
}

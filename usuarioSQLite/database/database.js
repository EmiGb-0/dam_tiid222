import { openDatabaseAsync } from 'expo-sqlite';

let conexion;

async function inicializarBaseDeDatos() {
    const db = await openDatabaseAsync('usuarios.db');

    try {
        // Segun internet pragma journal_mode = WAL; sirve para mejorar el rendimiento de la base de datos y permitir múltiples conexiones de lectura y escritura simultáneamente. Esto es especialmente útil en aplicaciones móviles donde puede haber varias operaciones de base de datos ocurriendo al mismo tiempo.
        await db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS usuarios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre TEXT NOT NULL CHECK (length(trim(nombre)) > 0),
                edad INTEGER NOT NULL CHECK (typeof(edad) = 'integer' AND edad >= 0)
            );
        `);
        return db;
    } catch (error) {
        await db.closeAsync().catch(() => {});
        throw error;
    }
}

export async function obtenerBaseDeDatos() {
    conexion ??= inicializarBaseDeDatos().catch((error) => {
        conexion = undefined;
        throw error;
    });

    return conexion;
}

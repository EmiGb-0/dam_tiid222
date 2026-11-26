
const obtenerLocalStorage = () => {
    if (typeof window === 'undefined' || !window.localStorage) {
        throw new Error('LocalStorage solo está disponible en el navegador.');
    }

    return window.localStorage;
};

export async function guardarDato(clave, valor) {
    const valorSerializado = JSON.stringify(valor);
    if (valorSerializado === undefined) {
        throw new Error('No se puede guardar un valor sin formato JSON.');
    }

    obtenerLocalStorage().setItem(clave, valorSerializado);
}

export async function recuperarDato(clave) {
    const valorSerializado = obtenerLocalStorage().getItem(clave);
    if (valorSerializado === null) {
        return null;
    }

    try {
        return JSON.parse(valorSerializado);
    } catch (error) {
        throw new Error(`No se pudo leer el dato "${clave}" guardado en el navegador.`, { cause: error });
    }
}

export async function eliminarDato(clave) {
    obtenerLocalStorage().removeItem(clave);
}